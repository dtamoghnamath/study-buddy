// Built-in topics (Mathematics, graduate, Complex analysis (graduate), part 1): the Riemann mapping theorem;
// harmonic functions; entire and meromorphic functions.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "riemann-mapping-theorem-schwarz-lemma-disc-automorphisms-normal-families-and-the-koebe-quarter-theorem",
      subject: "Mathematics",
      stage: "Graduate",
      title: "The Riemann Mapping Theorem: Schwarz Lemma, Disc Automorphisms, Normal Families and the Koebe Quarter Theorem",
      keywords: ["riemann mapping theorem simply connected domain to the unit disc", "schwarz lemma and schwarz pick inequality", "automorphisms of the unit disc are blaschke factors", "montel theorem normal families of holomorphic functions", "upper half plane to the disc by z minus i over z plus i", "koebe function and the one quarter theorem", "extremal problem maximizing the derivative at a point", "annuli are not conformally equivalent unless the radii agree", "carathedory theorem boundary extension of conformal maps", "hyperbolic metric on the disc", "bieberbach conjecture and univalent functions", "joukowski map from exterior of the disc"],
      intro: [
        "A **conformal map** is a holomorphic bijection between domains in the plane; it preserves angles and has a holomorphic inverse. The **Riemann mapping theorem** says that conformal geometry of planar domains has essentially no moduli at the simply connected level: **every simply connected domain $\\Omega\\subsetneq\\mathbb C$ is conformally equivalent to the open unit disc $\\mathbb D$.** The statement is surprising: a square, a half-plane, a strip and a crescent are all the same disc in disguise. The theorem is the foundation of conformal mapping in fluid dynamics, potential theory and the uniformization of Riemann surfaces.",
        "The proof is an **extremal argument**: among all injective holomorphic maps $f:\\Omega\\to\\mathbb D$ with $f(z_0)=0$ choose the one with largest $|f'(z_0)|$, using **Montel's theorem** (uniformly bounded families of holomorphic functions are normal) to show a maximizer exists and a square-root trick to show it is onto. Its uniqueness (once $f'(z_0)>0$ is fixed) comes from the **Schwarz lemma** and the fact that the **automorphisms of the disc** are exactly the Moebius maps preserving it, a three-real-parameter family.",
        "This guide proves the Schwarz lemma and the description of disc automorphisms, states and proves the Riemann mapping theorem, works examples (half-plane, strip, quadrant, the Joukowski map), explains why the hypothesis simply connected is needed, and presents the Koebe $\\frac14$ theorem.",
      ],
      key: [
        "**Schwarz lemma.** If $f:\\mathbb D\\to\\mathbb D$ is holomorphic with $f(0)=0$ then $|f(z)|\\le|z|$ for all $z$ and $|f'(0)|\\le1$. If equality $|f(z_0)|=|z_0|$ holds at some $z_0\\ne0$, or $|f'(0)|=1$, then $f(z)=e^{i\\alpha}z$ is a rotation.",
        "**Schwarz-Pick and the hyperbolic metric.** For any holomorphic $f:\\mathbb D\\to\\mathbb D$: $\\left|\\dfrac{f(z)-f(w)}{1-\\overline{f(w)}f(z)}\\right|\\le\\left|\\dfrac{z-w}{1-\\bar wz}\\right|$ and $|f'(z)|\\le\\dfrac{1-|f(z)|^2}{1-|z|^2}$. So every holomorphic self-map of the disc is a contraction of the **hyperbolic metric** $\\frac{2|dz|}{1-|z|^2}$, and the conformal automorphisms are its isometries.",
        "**Automorphisms of the disc.** $\\operatorname{Aut}(\\mathbb D)=\\{e^{i\\alpha}\\varphi_a(z):|a|<1\\}$ with $\\varphi_a(z)=\\dfrac{z-a}{1-\\bar az}$, which sends $a\\mapsto0$ and swaps $0\\leftrightarrow a$ ($\\varphi_a^{-1}=\\varphi_a$ up to sign). $\\operatorname{Aut}(\\mathbb D)\\cong PSU(1,1)\\cong PSL_2(\\mathbb R)$ has real dimension $3$; for $a=\\frac12$: $\\varphi_a(0)=-\\frac12$.",
        "**Riemann mapping theorem.** If $\\Omega\\subsetneq\\mathbb C$ is a simply connected domain and $z_0\\in\\Omega$, there is a **unique** conformal map $f:\\Omega\\to\\mathbb D$ with $f(z_0)=0$ and $f'(z_0)>0$. Consequently any two simply connected proper subdomains are conformally equivalent. ($\\mathbb C$ itself is not equivalent to $\\mathbb D$: Liouville's theorem.)",
        "**Standard maps.** Upper half-plane to disc: $w=\\dfrac{z-i}{z+i}$ sends $i\\mapsto0$, $0\\mapsto-1$, $1\\mapsto-i$, the real axis to the unit circle ($|w|=1$ when $z$ is real). Quadrant: $z\\mapsto z^2$ takes $\\{\\operatorname{Re}z>0,\\operatorname{Im}z>0\\}$ onto the upper half-plane. Strip $\\{|\\operatorname{Im}z|<\\frac\\pi2\\}$: $z\\mapsto e^z$ onto the right half-plane $\\{\\operatorname{Re}w>0\\}$, then Moebius to the disc. Sector of angle $\\alpha$: $z^{\\pi/\\alpha}$ to the half-plane.",
        "**The Joukowski map.** $J(z)=z+\\frac1z$ maps the exterior $\\{|z|>1\\}$ conformally onto $\\mathbb C\\setminus[-2,2]$ (the circle $|z|=1$ collapses onto the slit $[-2,2]$ as $z=e^{i\\theta}\\mapsto2\\cos\\theta$); circles centered off the origin map to airfoil shapes, the classical application to fluid flow past a wing.",
        "**Why simply connected.** A conformal map $\\Omega\\to\\mathbb D$ preserves simple connectivity, so a domain with a hole, e.g. an annulus, cannot be equivalent to $\\mathbb D$. Doubly connected annuli $A(r)=\\{r<|z|<1\\}$ are conformally equivalent to $A(r')$ iff $r=r'$: the **modulus** $\\frac1{2\\pi}\\log\\frac1r$ is a conformal invariant, so multiply connected domains have moduli (finitely many parameters), unlike the simply connected case.",
        "**Koebe function and the $\\frac14$ theorem.** A univalent (injective holomorphic) $f(z)=z+a_2z^2+\\cdots$ on $\\mathbb D$ has image containing the disc $\\{|w|<\\frac14\\}$. Sharpness: $k(z)=\\dfrac{z}{(1-z)^2}=z+2z^2+3z^3+\\cdots$ maps $\\mathbb D$ onto $\\mathbb C\\setminus(-\\infty,-\\frac14]$ ($k(-1)=-\\frac14$). Bieberbach conjectured (de Branges proved in 1984) $|a_n|\\le n$, with equality for $k$.",
        "**Boundary behavior.** If $\\partial\\Omega$ is a Jordan curve, the Riemann map extends to a homeomorphism $\\overline\\Omega\\to\\overline{\\mathbb D}$ (Caratheodory); for a corner of angle $\\alpha$ the map behaves like $w^{\\alpha/\\pi}$ (Schwarz-Christoffel for polygons: $f'(z)=C\\prod(z-z_k)^{\\alpha_k-1}$ maps the half-plane onto a polygon with interior angles $\\alpha_k\\pi$).",
      ],
      theory: [
        "**Proof of the Schwarz lemma.** $g(z)=f(z)/z$ is holomorphic on $\\mathbb D$ (removable singularity at $0$ since $f(0)=0$) with $g(0)=f'(0)$. On $|z|=r<1$, $|g|\\le\\frac1r$; by the maximum principle $|g|\\le\\frac1r$ on $|z|\\le r$; letting $r\\to1$, $|g|\\le1$. If $|g(z_0)|=1$ at an interior point, $g$ is constant of modulus $1$ by the maximum principle.",
        "**Automorphisms of the disc.** $\\varphi_a$ is a holomorphic bijection of $\\mathbb D$ ($|z|=1\\Rightarrow|\\varphi_a(z)|=1$). If $f\\in\\operatorname{Aut}(\\mathbb D)$ with $f(a)=0$, then $h=f\\circ\\varphi_a^{-1}$ fixes $0$, and Schwarz applied to $h$ and $h^{-1}$ gives $|h(z)|\\le|z|$ and $|z|\\le|h(z)|$, so $h$ is a rotation: $f=e^{i\\alpha}\\varphi_a$.",
        "**Montel's theorem.** A family $\\mathcal F$ of holomorphic functions on $\\Omega$ that is locally uniformly bounded is **normal**: every sequence has a subsequence converging locally uniformly. Proof: Cauchy estimates bound the derivatives locally, so $\\mathcal F$ is equicontinuous on compact sets, and Arzela-Ascoli with a diagonal argument gives a subsequence; Weierstrass's theorem shows the limit is holomorphic.",
        "**Proof of the Riemann mapping theorem.** (1) *Reduce:* since $\\Omega\\ne\\mathbb C$ pick $c\\notin\\Omega$; $\\sqrt{z-c}$ has a holomorphic branch on simply connected $\\Omega$, injective, and its image misses a disc (if $w$ is in the image so is not $-w$), so a Moebius map embeds $\\Omega$ injectively into $\\mathbb D$ with $z_0\\mapsto0$. (2) *Extremal:* among injective $f:\\Omega\\to\\mathbb D$ with $f(z_0)=0$ choose a sequence with $|f_n'(z_0)|\\to\\sup=s<\\infty$; Montel gives a limit $f$, injective by Hurwitz's theorem, with $|f'(z_0)|=s>0$. (3) *Onto:* if $f$ missed $b\\in\\mathbb D$, use $\\sqrt{\\varphi_b\\circ f}$ and a rotation/Moebius composition to produce $g$ with $|g'(z_0)|>|f'(z_0)|$, contradicting maximality. Uniqueness follows from the disc automorphisms.",
        "**Why the extremal map must be onto.** If $f$ missed a point $b\\in\\mathbb D$, then $\\varphi_b\\circ f$ is a nonvanishing injective map into $\\mathbb D$ with a holomorphic square root $h$ (simple connectivity). Let $g=\\varphi_{h(z_0)}\\circ h$: it is injective with $g(z_0)=0$, and $f=\\Phi\\circ g$ for a non-injective self-map $\\Phi:\\mathbb D\\to\\mathbb D$ fixing $0$ (built from the squaring map and Moebius maps). The Schwarz lemma gives $|\\Phi^{\\prime}(0)|<1$, hence $|g^{\\prime}(z_0)|=|f^{\\prime}(z_0)|/|\\Phi^{\\prime}(0)|>|f^{\\prime}(z_0)|$, contradicting maximality.",
      ],
      proofs: [
        "**Half-plane to disc.** $w(z)=\\dfrac{z-i}{z+i}$. For real $z=x$: $|x-i|=|x+i|$, so $|w|=1$. For $\\operatorname{Im}z>0$: $|z-i|<|z+i|$ (the point is closer to $i$ than to $-i$), so $|w|<1$. $w(i)=0$, $w(0)=\\frac{-i}{i}=-1$, $w(1)=\\frac{1-i}{1+i}=-i$ ✓ and $w(\\infty)=1$. The inverse is $z=i\\frac{1+w}{1-w}$.",
        "**Schwarz-Pick check.** For $f(z)=z^2$ on $\\mathbb D$: $|f'(z)|=2|z|\\le\\frac{1-|z|^4}{1-|z|^2}=1+|z|^2$ since $(1-|z|)^2\\ge0$ rearranged: $2|z|\\le1+|z|^2$ ✓ with equality only at $|z|=1$. The contraction is strict inside, as for any non-automorphism.",
        "**Koebe function values.** $k(z)=\\frac z{(1-z)^2}$: $k(\\frac12)=\\frac{0.5}{0.25}=2$, $k(-\\frac12)=\\frac{-0.5}{2.25}=-0.2222$, $k(-0.999)\\approx-0.2500$; the limit $k(-1)=-\\frac14$ is not attained inside. The image misses $(-\\infty,-\\frac14]$, whose closest point to $0$ is at distance $\\frac14$: the $\\frac14$ theorem is sharp.",
        "**Joukowski image of a circle.** For $|z|=1$: $z+\\frac1z=2\\cos\\theta$ traverses $[-2,2]$ twice (the circle degenerates to a slit). For $|z|=R>1$: $z=Re^{i\\theta}$ gives $(R+\\frac1R)\\cos\\theta+i(R-\\frac1R)\\sin\\theta$, an ellipse with semi-axes $R+\\frac1R$ and $R-\\frac1R$; for $R=2$: $2.5$ and $1.5$. Off-center circles through $z=1$ give airfoil profiles with a sharp trailing edge.",
        "**Annulus modulus.** $A(r)=\\{r<|z|<1\\}$ and $A(r')$: a conformal bijection extends to the boundary circles and by the reflection principle to a conformal self-map of $\\mathbb C\\setminus\\{0\\}$ of the form $z\\mapsto cz^{\\pm1}$, forcing $r'=r$. Hence the annuli $A(\\frac12)$ and $A(\\frac13)$ are not conformally equivalent even though they are homeomorphic.",
        "**Quadrant map.** $z\\mapsto z^2$ doubles arguments: the quadrant $0<\\arg z<\\frac\\pi2$ goes to $0<\\arg w<\\pi$, the upper half-plane, injectively (as $z^2=\\zeta^2$ forces $\\zeta=\\pm z$ and $-z$ is outside the quadrant). Composing with $\\frac{w-i}{w+i}$ maps the quadrant to the disc; e.g. $z=1+i\\mapsto w=2i\\mapsto\\frac{2i-i}{2i+i}=\\frac13$, inside the disc ✓.",
      ],
      example: [
        "**Fluid dynamics and electrostatics.** Potential flow around an obstacle is solved by mapping the exterior domain conformally onto a simple domain where the flow is known; the Joukowski airfoil gives lift by the Kutta-Joukowski theorem, and the field of a charged conducting wedge uses the power map $z^{\\pi/\\alpha}$.",
        "**Geometry and complex dynamics.** The Riemann mapping theorem underlies the uniformization theorem, the classification of Riemann surfaces, the study of Julia sets via Boettcher coordinates, and conformal welding in Schramm-Loewner evolution (SLE), describing the scaling limits of random curves.",
        "**Numerical conformal mapping and computer graphics.** Schwarz-Christoffel toolboxes map polygons to the disc or half-plane for solving Laplace's equation, mesh generation and texture mapping (conformal parametrization of surfaces preserves angles).",
      ],
      mistakes: [
        "Believing $\\mathbb C$ is conformally equivalent to the disc. Liouville's theorem forbids a bounded entire function; the hypothesis is $\\Omega\\ne\\mathbb C$.",
        "Applying the theorem to multiply connected domains (an annulus or punctured disc). The statement requires simple connectivity.",
        "Forgetting the normalization $f(z_0)=0$, $f'(z_0)>0$: without it the map is only unique up to disc automorphisms (a $3$-real-parameter family).",
        "Assuming the Riemann map extends continuously to the boundary for every domain. It does so for Jordan domains (Caratheodory), not for domains with wild boundaries.",
        "Mixing up the Schwarz lemma's hypotheses: it needs $f:\\mathbb D\\to\\mathbb D$ holomorphic **and** $f(0)=0$; Schwarz-Pick removes the second.",
      ],
      formulas: [
        "Schwarz: $f:\\mathbb D\\to\\mathbb D$, $f(0)=0\\Rightarrow|f(z)|\\le|z|$, $|f'(0)|\\le1$",
        "$\\operatorname{Aut}(\\mathbb D)=\\{e^{i\\alpha}\\frac{z-a}{1-\\bar az}\\}$; Schwarz-Pick: $|f'(z)|\\le\\frac{1-|f(z)|^2}{1-|z|^2}$",
        "Riemann: $\\Omega\\subsetneq\\mathbb C$ simply connected $\\Rightarrow\\exists!f:\\Omega\\to\\mathbb D$ with $f(z_0)=0$, $f'(z_0)>0$",
        "half-plane $\\to\\mathbb D$: $\\frac{z-i}{z+i}$; Joukowski $z+\\frac1z$: $\\{|z|>1\\}\\to\\mathbb C\\setminus[-2,2]$",
        "Koebe: image contains $|w|<\\frac14$; $k(z)=\\frac{z}{(1-z)^2}$; de Branges: $|a_n|\\le n$",
      ],
      deep: {
        intro: [
          "**Univalent functions and Loewner theory.** The class $S$ of normalized univalent functions is compact; Loewner's differential equation describes growing slits and was used by de Branges to prove the Bieberbach conjecture (with Askey-Gasper positivity of Jacobi sums). Schramm's SLE replaces the Loewner driving function by Brownian motion $\\sqrt\\kappa B_t$ and describes scaling limits of percolation interfaces, loop-erased random walk and Ising interfaces.",
          "**Uniformization theorem.** Every simply connected Riemann surface is conformally $\\mathbb D$, $\\mathbb C$ or $\\hat{\\mathbb C}$; hence every Riemann surface is a quotient of one of these by a discrete group acting freely, and surfaces of genus $\\ge2$ are quotients $\\mathbb D/\\Gamma$, giving hyperbolic metrics of curvature $-1$ and Teichmuller spaces of dimension $6g-6$.",
          "**Quasiconformal maps and the measurable Riemann mapping theorem.** A map with bounded dilatation $K=\\frac{1+k}{1-k}$ satisfying the Beltrami equation $\\bar\\partial f=\\mu\\partial f$ ($\\|\\mu\\|_\\infty=k<1$) exists for every measurable $\\mu$ (Morrey-Ahlfors-Bers); it builds Teichmuller theory and Sullivan's no-wandering-domain theorem in complex dynamics.",
        ],
        key: [
          "**Loewner theory and SLE** describe growing curves; de Branges proved Bieberbach.",
          "**Uniformization:** $\\mathbb D$, $\\mathbb C$, $\\hat{\\mathbb C}$ are the only simply connected Riemann surfaces.",
          "**Quasiconformal maps** solve the Beltrami equation for any bounded measurable $\\mu$.",
        ],
        example: [
          "**Teichmuller space.** The space of genus $g\\ge2$ marked hyperbolic structures has complex dimension $3g-3$.",
          "**SLE.** $\\kappa=2$: loop-erased random walk; $\\kappa=6$: percolation; $\\kappa=3$: Ising.",
          "**Beltrami.** $\\mu=0$ gives conformal maps; the affine stretch $f(z)=z+k\\bar z$ has $\\mu=k$.",
        ],
        mistakes: [
          "Confusing conformal with quasiconformal (bounded distortion, not angle preserving).",
          "Applying Loewner's equation to non-simply-connected slit domains.",
          "Using uniformization for non-orientable surfaces without passing to the double cover.",
        ],
        formulas: [
          "$\\partial_tf=zf'(z)\\frac{e^{i\\xi(t)}+z}{e^{i\\xi(t)}-z}\\cdot p(z,t)$ (Loewner)",
          "$\\bar\\partial f=\\mu\\,\\partial f$, $\\|\\mu\\|_\\infty<1$",
          "$\\dim_{\\mathbb C}\\mathcal T_g=3g-3$",
        ],
      },
      quiz: [
        mc("Basics", "The Riemann mapping theorem says every simply connected proper subdomain of $\\mathbb C$ is conformally equivalent to", "the unit disc", ["the whole plane", "an annulus", "the upper half-plane only"], "All simply connected proper subdomains are equivalent."),
        mc("Basics", "The Schwarz lemma gives, for $f:\\mathbb D\\to\\mathbb D$ with $f(0)=0$,", "$|f(z)|\\le|z|$ and $|f'(0)|\\le1$", ["$|f(z)|\\ge|z|$", "$f(z)=z$", "$|f'(0)|\\ge1$"], "Equality forces a rotation."),
        mc("Key ideas", "The automorphisms of the disc are", "$e^{i\\alpha}\\dfrac{z-a}{1-\\bar az}$", ["only rotations", "$z\\mapsto z^2$", "all holomorphic bijections of $\\mathbb C$"], "A $3$-real-parameter family."),
        mc("Key ideas", "The Riemann map is unique once we fix", "$f(z_0)=0$ and $f'(z_0)>0$", ["the image area", "$f(1)=1$", "the boundary only"], "Otherwise unique up to disc automorphisms."),
        mc("Worked examples", "The map $\\dfrac{z-i}{z+i}$ sends the upper half-plane to", "the unit disc, with $i\\mapsto0$", ["the exterior of the disc", "the right half-plane", "an annulus"], "Real $z$ gives $|w|=1$."),
        mc("Worked examples", "The Joukowski map $z+\\frac1z$ sends $\\{|z|>1\\}$ onto", "$\\mathbb C\\setminus[-2,2]$", ["the disc", "the upper half-plane", "$\\mathbb C\\setminus\\{0\\}$"], "The circle collapses to a slit."),
        mc("Worked examples", "The Koebe function $\\frac z{(1-z)^2}$ omits", "$(-\\infty,-\\frac14]$", ["$[0,\\infty)$", "the unit disc", "a single point"], "$k(-1)=-\\frac14$."),
        mc("Theory and proofs", "Montel's theorem says a locally uniformly bounded family of holomorphic functions is", "normal (has locally uniformly convergent subsequences)", ["constant", "equicontinuous only", "periodic"], "Cauchy estimates plus Arzela-Ascoli."),
        mc("Theory and proofs", "The Riemann mapping theorem is proved by maximizing", "$|f'(z_0)|$ among injective maps into the disc fixing $z_0\\mapsto0$", ["the area of the image", "$|f(z)|$ on the boundary", "the winding number"], "An extremal problem."),
        mc("Theory and proofs", "The hypothesis $\\Omega\\ne\\mathbb C$ is needed because", "Liouville's theorem forbids a bounded nonconstant entire map", ["$\\mathbb C$ is not simply connected", "$\\mathbb C$ is compact", "$\\mathbb C$ has a boundary"], "A conformal $\\mathbb C\\to\\mathbb D$ would be bounded entire."),
        mc("Common mistakes", "Annuli $A(r)$ and $A(r')$ are conformally equivalent iff", "$r=r'$", ["always", "never", "$r=1/r'$"], "The modulus is an invariant."),
        mc("Common mistakes", "The Riemann mapping theorem does not apply to", "multiply connected domains such as an annulus", ["a square", "a half-plane", "a disc with a slit removed"], "A conformal map preserves simple connectivity."),
        mc("Common mistakes", "The Koebe $\\frac14$ theorem concerns", "univalent $f$ normalized by $f(0)=0$, $f'(0)=1$", ["all entire functions", "harmonic functions", "rational maps"], "The image contains $|w|<\\frac14$.", true),
        mc("Quick reference", "The quadrant $\\{\\operatorname{Re}z>0,\\operatorname{Im}z>0\\}$ is mapped onto the upper half-plane by", "$z\\mapsto z^2$", ["$z\\mapsto e^z$", "$z\\mapsto\\sqrt z$", "$z\\mapsto1/z$"], "Angles double."),
        mc("Quick reference", "Schwarz-Christoffel maps the half-plane onto", "a polygon, with $f'(z)=C\\prod(z-z_k)^{\\alpha_k-1}$", ["a disc", "an annulus", "a sphere"], "Interior angles $\\alpha_k\\pi$."),
      ],
    },
    {
      id: "harmonic-functions-mean-value-property-poisson-kernel-dirichlet-problem-harnack-inequality-and-perron-method",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Harmonic Functions: Mean Value Property, the Poisson Kernel, the Dirichlet Problem, Harnack's Inequality and the Perron Method",
      keywords: ["harnack inequality", "mean value property characterizes harmonic functions", "poisson kernel and the poisson integral on the disc", "dirichlet problem on the unit disc solved by the poisson integral", "harnack inequality for positive harmonic functions", "harmonic function as the real part of a holomorphic function", "log absolute value is harmonic with no single valued conjugate on an annulus", "perron method subharmonic functions and the dirichlet problem", "bounded harmonic function on the plane is constant", "schwarz reflection principle for harmonic functions", "harmonic measure and brownian motion exit distribution", "removable singularities and weyl lemma for harmonic functions", "maximum principle and uniqueness for the dirichlet problem"],
      intro: [
        "A function $u$ of two real variables is **harmonic** if $\\Delta u=u_{xx}+u_{yy}=0$. Real and imaginary parts of holomorphic functions are harmonic (Cauchy-Riemann), and on a simply connected domain every harmonic function is the real part of a holomorphic function, so harmonic functions in the plane are the real face of complex analysis. They model steady-state heat, electrostatic potential, ideal fluid flow and the expected value of a function of Brownian motion at its exit from a region.",
        "Harmonic functions are rigid: they satisfy the **mean value property** (the value at a point equals the average over any surrounding circle), the **maximum principle**, **Harnack's inequality** and are automatically real-analytic. The central boundary-value problem is the **Dirichlet problem**: given continuous data $f$ on $\\partial\\Omega$ find a harmonic $u$ on $\\Omega$ with $u=f$ on the boundary. On the disc it is solved by the **Poisson integral**; on general domains by **Perron's method** with subharmonic functions, with solvability tied to the regularity of boundary points.",
        "This guide proves the mean value property and maximum principle, derives the Poisson kernel and solves the Dirichlet problem on the disc with worked examples, proves Harnack's inequality, discusses harmonic conjugates and the annulus, and outlines Perron's method.",
      ],
      key: [
        "**Definition and examples.** $u\\in C^2(\\Omega)$ with $\\Delta u=0$. Examples: $x$, $y$, $x^2-y^2=\\operatorname{Re}z^2$, $xy=\\frac12\\operatorname{Im}z^2$, $e^x\\cos y=\\operatorname{Re}e^z$, and $\\log|z|=\\operatorname{Re}\\log z$ on $\\mathbb C\\setminus\\{0\\}$. $u$ is harmonic iff $f=u_x-iu_y$ is holomorphic.",
        "**Mean value property.** If $u$ is harmonic on a neighborhood of $\\overline{D(z_0,r)}$ then $u(z_0)=\\frac1{2\\pi}\\int_0^{2\\pi}u(z_0+re^{i\\theta})\\,d\\theta$ (and also the average over the disc). Conversely a continuous function with the mean value property on every circle is harmonic. Consequence: **maximum principle** (a nonconstant harmonic function on a bounded domain has no interior maximum or minimum) and **uniqueness** for the Dirichlet problem (the difference of two solutions with equal boundary data is $0$).",
        "**Harmonic conjugates.** On a simply connected domain, a real harmonic $u$ has a conjugate $v$ with $f=u+iv$ holomorphic, found by integrating $dv=-u_y\\,dx+u_x\\,dy$. For $u=x^2-y^2$ the conjugate is $v=2xy$ ($f=z^2$). On a multiply connected domain the conjugate may fail to be single-valued: $u=\\log|z|$ on an annulus has conjugate $\\arg z$, which changes by $2\\pi$ around the hole.",
        "**Poisson kernel.** For $|z|=r<1$, $z=re^{i\\theta}$: $P_r(\\theta)=\\dfrac{1-r^2}{1-2r\\cos\\theta+r^2}=\\operatorname{Re}\\dfrac{1+z}{1-z}\\Big|_{z=re^{i\\theta}}$, positive, with $\\frac1{2\\pi}\\int_0^{2\\pi}P_r(\\theta)\\,d\\theta=1$, peaking at $\\theta=0$ with height $\\frac{1+r}{1-r}$ as $r\\to1$ (an approximate identity). For $r=\\frac12$ the peak is $3$ at $\\theta=0$ and the minimum $\\frac13$ at $\\theta=\\pi$.",
        "**Dirichlet problem on the disc.** For continuous $f$ on $\\partial\\mathbb D$ the Poisson integral $u(re^{i\\theta})=\\frac1{2\\pi}\\int_0^{2\\pi}P_r(\\theta-t)f(e^{it})\\,dt$ (and $u=f$ on $\\partial\\mathbb D$) is the unique solution continuous on $\\overline{\\mathbb D}$. In terms of Fourier series $f=\\sum c_ne^{in\\theta}$: $u=\\sum c_nr^{|n|}e^{in\\theta}$. Examples: $f=\\cos\\theta\\Rightarrow u=r\\cos\\theta=x$; $f=\\cos2\\theta\\Rightarrow u=r^2\\cos2\\theta=x^2-y^2$ (at $r=\\frac12,\\theta=0$: $\\frac14$).",
        "**Harnack's inequality.** If $u\\ge0$ is harmonic on $D(0,R)$ and $|z|=r<R$ then $\\dfrac{R-r}{R+r}u(0)\\le u(z)\\le\\dfrac{R+r}{R-r}u(0)$. For the unit disc and $r=\\frac12$: $\\frac13u(0)\\le u(z)\\le3u(0)$. Consequence: positive harmonic functions on a connected domain are comparable on compact sets, and **Liouville**: a harmonic function bounded below on all of $\\mathbb R^2$ is constant (so bounded entire harmonic functions are constant).",
        "**Perron's method.** For a bounded domain $\\Omega$ and continuous boundary data $f$, let $\\mathcal S_f$ be the family of subharmonic functions $v$ ($v(z_0)\\le$ average on circles) with $\\limsup_{z\\to\\xi}v(z)\\le f(\\xi)$ at all boundary points. Then $u=\\sup_{v\\in\\mathcal S_f}v$ is harmonic in $\\Omega$ (use Poisson modification on discs). Whether $u$ attains the boundary values at $\\xi$ depends on $\\xi$ having a **barrier** (a local supersolution); all boundary points are regular for domains with smooth boundary, and the **Lebesgue spine**/punctured disc shows that isolated boundary points are not.",
        "**Reflection and removable singularities.** **Schwarz reflection:** a harmonic $u$ on $\\Omega^+\\cup I$ vanishing continuously on a segment $I$ of the real axis extends by $u(\\bar z)=-u(z)$. **Removable singularity:** a harmonic function bounded near an isolated point extends harmonically; $\\log|z|$ shows boundedness (not just growth) is needed. **Weyl's lemma:** a distribution with $\\Delta u=0$ is a smooth harmonic function.",
        "**Probabilistic interpretation.** $u(z)=\\mathbb E_z[f(B_\\tau)]$, the expected boundary value at the exit point $B_\\tau$ of Brownian motion started at $z$ from $\\Omega$; the **harmonic measure** $\\omega(z,\\cdot)$ is the exit distribution, equal to $P_r(\\theta-t)\\frac{dt}{2\\pi}$ on the disc. The mean value property says Brownian motion started at the center exits a disc uniformly on the circle.",
      ],
      theory: [
        "**Proof of the mean value property.** Let $f$ be holomorphic with $u=\\operatorname{Re}f$ on a disc around $z_0$. Cauchy's integral formula gives $f(z_0)=\\frac1{2\\pi}\\int f(z_0+re^{i\\theta})d\\theta$; taking real parts gives the property for $u$ (the harmonic conjugate exists on a disc). Alternatively differentiate the circle average $A(r)=\\frac1{2\\pi}\\int u(z_0+re^{i\\theta})d\\theta$: $A'(r)=\\frac1{2\\pi r}\\int_{|z-z_0|<r}\\Delta u=0$ by the divergence theorem, and $A(0)=u(z_0)$.",
        "**Maximum principle.** If $u$ attains its maximum at an interior point $z_0$, the mean value property over small circles forces $u=u(z_0)$ on every circle (equality in an average of values $\\le$ the max requires all values equal), so $u$ is constant near $z_0$, and by connectedness constant everywhere.",
        "**Derivation of the Poisson kernel.** For $|z|<1$ and the unit circle, $\\operatorname{Re}\\frac{e^{it}+z}{e^{it}-z}=\\frac{1-|z|^2}{|e^{it}-z|^2}=P_r(\\theta-t)$ where $z=re^{i\\theta}$ (since $\\frac{e^{it}+z}{e^{it}-z}$ is holomorphic in $z$ with real part $\\frac{1-|z|^2}{|e^{it}-z|^2}$). Cauchy's formula $f(z)=\\frac1{2\\pi i}\\oint\\frac{f(\\zeta)}{\\zeta-z}d\\zeta$ combined with the analogous formula using $\\bar z^{-1}$ (reflected point) gives $u(z)=\\frac1{2\\pi}\\int P_r(\\theta-t)u(e^{it})dt$ for harmonic $u$ continuous up to the boundary.",
        "**Why the Poisson integral attains boundary values.** $P_r$ is an **approximate identity**: positive, integral $1$, and for each $\\delta>0$, $\\sup_{|\\theta|\\ge\\delta}P_r(\\theta)\\to0$ as $r\\to1$. So $u(re^{i\\theta})\\to f(e^{i\\theta})$ at every point of continuity of $f$ (and a.e. for $f\\in L^1$, Fatou's theorem). Harmonicity follows because $P_r$ is the real part of a holomorphic kernel in $z$.",
        "**Proof of Harnack.** Apply the Poisson integral on $D(0,R)$: $u(z)=\\frac1{2\\pi}\\int\\frac{R^2-r^2}{R^2-2Rr\\cos(\\theta-t)+r^2}u(Re^{it})dt$. Since $\\frac{R-r}{R+r}\\le\\frac{R^2-r^2}{|Re^{it}-z|^2}\\le\\frac{R+r}{R-r}$ and $u(0)=\\frac1{2\\pi}\\int u(Re^{it})dt$ with $u\\ge0$, the bounds follow by multiplying and integrating.",
      ],
      proofs: [
        "**Poisson kernel normalization.** $\\frac1{2\\pi}\\int_0^{2\\pi}P_r(\\theta)\\,d\\theta$ with $P_r=\\sum_{n\\in\\mathbb Z}r^{|n|}e^{in\\theta}$ (geometric series: $1+2\\sum_{n\\ge1}r^n\\cos n\\theta=\\frac{1-r^2}{1-2r\\cos\\theta+r^2}$). Integrating over a full period kills every $n\\ne0$ term, leaving $1$ (checked numerically for $r=\\frac12$: $1.0000$).",
        "**Dirichlet example $f=\\cos\\theta$.** The Fourier series of $f$ is $\\frac12e^{i\\theta}+\\frac12e^{-i\\theta}$, so $u=\\frac12re^{i\\theta}+\\frac12re^{-i\\theta}=r\\cos\\theta=x$. Numerically the Poisson integral at $r=\\frac12$, $\\theta=0$ is $\\frac1{2\\pi}\\int P_{1/2}(-t)\\cos t\\,dt=0.5000=r$ ✓. For $f=\\cos2\\theta$: $u=r^2\\cos2\\theta$, equal to $\\frac14=0.25$ at $r=\\frac12$, $\\theta=0$ (numerically $0.2500$).",
        "**A discontinuous boundary datum.** Let $f=1$ on the upper semicircle and $0$ on the lower. The mean value property gives $u(0)=\\frac1{2\\pi}\\int f=\\frac12$, and by symmetry $u(re^{i\\theta})+u(re^{-i\\theta})=1$ (the data satisfy $f(t)+f(-t)\\equiv1$). The solution is harmonic in the disc and attains $1$ and $0$ on the open semicircles, but has no limit at the two jump points $\\pm1$ (the Poisson integral is continuous up to the boundary only where $f$ is).",
        "**Harnack numbers.** For $u(z)=\\operatorname{Re}\\frac{1+z}{1-z}=P_r(\\theta)>0$ with $u(0)=1$: at $z=\\frac12$: $u=\\frac{1-\\frac14}{(1-\\frac12)^2}=3$ (the upper Harnack bound $\\frac{1+r}{1-r}=3$, attained: Poisson kernel is extremal) and at $z=-\\frac12$: $u=\\frac{0.75}{2.25}=\\frac13$ (the lower bound $\\frac{1-r}{1+r}$) ✓.",
        "**$\\log|z|$ has no conjugate on an annulus.** On $A=\\{\\frac12<|z|<2\\}$, $\\log|z|$ is harmonic. If $v$ were a single-valued conjugate then $\\log z=\\log|z|+iv$ would be a single-valued logarithm on $A$, so $\\oint_{|z|=1}\\frac{dz}{z}=2\\pi i$ would equal $0$, a contradiction. On any simply connected subdomain the argument works (branch cuts).",
        "**Liouville for harmonic functions.** If $u$ is harmonic on $\\mathbb R^2$ and $u\\ge0$, Harnack with $R\\to\\infty$ gives $\\frac{R-r}{R+r}u(0)\\le u(z)\\le\\frac{R+r}{R-r}u(0)\\to u(0)$, so $u\\equiv u(0)$ is constant. Bounded harmonic functions are constant (add a constant to make them positive).",
      ],
      example: [
        "**Heat, electrostatics and fluids.** The steady-state temperature in a plate with prescribed boundary temperature is the solution of the Dirichlet problem; the electrostatic potential in a charge-free region is harmonic; the real and imaginary parts of a complex potential give equipotentials and streamlines of ideal flow.",
        "**Probability and finance.** Harmonic functions are the martingales of Brownian motion: $u(B_{t\\wedge\\tau})$ is a martingale; the Dirichlet problem's solution is the expected payoff at the first exit time, and the gambler's-ruin probabilities are discrete harmonic functions.",
        "**Image processing and geometry.** Harmonic extension of boundary data is used in image inpainting, mesh smoothing and conformal parameterization; Perron's method and potential theory give the capacity and Green's functions in geometric function theory.",
      ],
      mistakes: [
        "Assuming every harmonic function is the real part of a **single-valued** holomorphic function. This holds on simply connected domains; $\\log|z|$ on an annulus is a counterexample.",
        "Thinking the mean value property over one circle suffices: it must hold on all small circles around every point.",
        "Believing the Dirichlet problem is always solvable with continuous boundary values. It requires regular boundary points (Lebesgue spine, punctured disc counterexamples).",
        "Forgetting the Poisson kernel is applied to the **boundary data**, not to values inside the disc, and has the factor $\\frac1{2\\pi}$.",
        "Using Harnack for functions that change sign; the inequality needs $u\\ge0$.",
      ],
      formulas: [
        "$\\Delta u=0$; $u(z_0)=\\frac1{2\\pi}\\int_0^{2\\pi}u(z_0+re^{i\\theta})d\\theta$; max principle",
        "$P_r(\\theta)=\\dfrac{1-r^2}{1-2r\\cos\\theta+r^2}=\\sum r^{|n|}e^{in\\theta}$; $u=\\frac1{2\\pi}\\int P_r(\\theta-t)f(t)dt=\\sum c_nr^{|n|}e^{in\\theta}$",
        "Harnack: $\\frac{R-r}{R+r}u(0)\\le u(z)\\le\\frac{R+r}{R-r}u(0)$ ($u\\ge0$, $|z|=r$)",
        "$u=\\operatorname{Re}f$, $f'=u_x-iu_y$; $u(z)=\\mathbb E_z[f(B_\\tau)]$",
        "Perron: $u=\\sup\\{v\\ \\text{subharmonic}:\\limsup v\\le f\\}$",
      ],
      deep: {
        intro: [
          "**Green's functions and the Laplacian on domains.** The Green's function $G(z,w)$ of $\\Omega$ solves $\\Delta G=-\\delta_w$ with $G=0$ on the boundary; $u(w)=\\int_{\\partial\\Omega}f\\,\\partial_nG\\,ds$ recovers the Dirichlet solution. In the plane $G(z,w)=\\frac1{2\\pi}\\log\\left|\\frac{1-\\bar wz}{z-w}\\right|$ on the disc, conformally invariant, so Green's functions are transported by conformal maps.",
          "**Fatou's theorem and boundary behavior.** For $f\\in L^1(\\partial\\mathbb D)$ the Poisson integral has nontangential limits $f(e^{i\\theta})$ almost everywhere; harmonic functions with $L^p$ bounds on circles form the Hardy spaces $h^p$, and positive harmonic functions are exactly Poisson integrals of positive measures (Herglotz).",
          "**Potential theory.** Subharmonic functions, capacity and polar sets describe which boundary points are regular (Wiener's criterion); the energy minimization $\\int|\\nabla u|^2$ over functions with given boundary values is the variational Dirichlet principle, justified via Sobolev spaces $H^1$ and Lax-Milgram.",
        ],
        key: [
          "**Green's function** is conformally invariant; $G=\\frac1{2\\pi}\\log\\left|\\frac{1-\\bar wz}{z-w}\\right|$ on the disc.",
          "**Fatou and Herglotz:** boundary limits a.e.; positive harmonic $\\leftrightarrow$ positive measures.",
          "**Wiener's criterion** characterizes regular boundary points via capacity.",
        ],
        example: [
          "**Herglotz.** $u=\\operatorname{Re}\\frac{1+z}{1-z}$ is the Poisson integral of the point mass $\\delta_0$ times $2\\pi$.",
          "**Dirichlet principle.** Minimizing $\\int|\\nabla u|^2$ over $\\{u-g\\in H^1_0\\}$ gives the harmonic function with boundary values $g$.",
          "**Wiener.** The tip of a thin cusp is regular; an isolated point is not.",
        ],
        mistakes: [
          "Expecting pointwise boundary limits everywhere for $L^1$ data (only almost everywhere and nontangentially).",
          "Using the energy principle without specifying the boundary-value space.",
          "Assuming every closed set is regular.",
        ],
        formulas: [
          "$G(z,w)=\\frac1{2\\pi}\\log\\left|\\frac{1-\\bar wz}{z-w}\\right|$ (disc)",
          "positive harmonic $u=\\int P(z,t)\\,d\\mu(t)$ (Herglotz)",
          "Dirichlet energy $\\frac12\\int|\\nabla u|^2$",
        ],
      },
      quiz: [
        mc("Basics", "A function $u$ is harmonic if", "$\\Delta u=u_{xx}+u_{yy}=0$", ["$u_x=u_y$", "$u$ is holomorphic", "$u_{xy}=0$"], "Real and imaginary parts of holomorphic functions are harmonic."),
        mc("Basics", "The mean value property says $u(z_0)$ equals", "the average of $u$ over any circle around $z_0$", ["the maximum on the circle", "the value at the center of a larger circle", "the integral of $u$ over the disc"], "Characterizes harmonic functions."),
        mc("Key ideas", "The Poisson kernel on the disc is", "$\\dfrac{1-r^2}{1-2r\\cos\\theta+r^2}$", ["$\\dfrac1{1-r\\cos\\theta}$", "$r\\cos\\theta$", "$\\dfrac{1+r}{1-r}$"], "Positive with mean $1$."),
        mc("Key ideas", "The solution of the Dirichlet problem on the disc with data $\\cos\\theta$ is", "$r\\cos\\theta=x$", ["$r^2\\cos\\theta$", "$\\cos\\theta$", "$\\cos(r\\theta)$"], "$\\sum c_nr^{|n|}e^{in\\theta}$."),
        mc("Worked examples", "For data $\\cos2\\theta$ at $r=\\frac12,\\theta=0$ the solution equals", "$\\frac14$", ["$\\frac12$", "$1$", "$0$"], "$r^2\\cos2\\theta$."),
        mc("Worked examples", "For a positive harmonic $u$ on the unit disc and $|z|=\\frac12$,", "$\\frac13u(0)\\le u(z)\\le3u(0)$", ["$u(z)=u(0)$", "$u(z)\\le u(0)$", "$u(z)\\ge3u(0)$"], "Harnack with $\\frac{1\\pm r}{1\\mp r}$."),
        mc("Worked examples", "$\\log|z|$ on an annulus is harmonic but", "has no single-valued harmonic conjugate", ["is not harmonic", "is constant", "has a conjugate $\\log|z|$"], "The conjugate $\\arg z$ jumps by $2\\pi$."),
        mc("Theory and proofs", "The maximum principle for harmonic functions follows from", "the mean value property", ["Cauchy's estimate", "Rouche's theorem", "the Riemann mapping theorem"], "Equality in the average forces constancy."),
        mc("Theory and proofs", "The Poisson integral attains the boundary values because the kernel is", "an approximate identity as $r\\to1$", ["constant", "negative", "periodic with period $\\pi$"], "Positive, integral $1$, concentrating."),
        mc("Theory and proofs", "Perron's method defines the solution as", "the supremum of subharmonic functions below the boundary data", ["the infimum of superharmonic functions only", "a Fourier series", "a Green's function integral"], "Then show it is harmonic and regular at the boundary.", true),
        mc("Common mistakes", "Every harmonic function on a simply connected domain is", "the real part of a holomorphic function", ["holomorphic", "constant", "radial"], "On an annulus this can fail."),
        mc("Common mistakes", "Bounded harmonic functions on $\\mathbb R^2$ are", "constant (Liouville via Harnack)", ["unbounded", "radial", "periodic"], "Add a constant to make $u\\ge0$."),
        mc("Common mistakes", "The Dirichlet problem for continuous data on an arbitrary domain", "may fail to attain the data at irregular boundary points", ["always works", "has no solution", "has infinitely many solutions"], "Punctured disc, Lebesgue spine."),
        mc("Quick reference", "The harmonic measure of a domain at $z$ is", "the exit distribution of Brownian motion from $z$", ["the area measure", "the boundary length", "the Green's function"], "On the disc it is $P_r(\\theta-t)\\frac{dt}{2\\pi}$."),
        mc("Quick reference", "In Fourier terms the Poisson extension of $\\sum c_ne^{in\\theta}$ is", "$\\sum c_nr^{|n|}e^{in\\theta}$", ["$\\sum c_nr^ne^{in\\theta}$ only for $n\\ge0$", "$\\sum c_ne^{inr\\theta}$", "$\\sum c_n/r^n$"], "Each mode decays like $r^{|n|}$."),
      ],
    },
    {
      id: "entire-and-meromorphic-functions-weierstrass-factorization-order-of-growth-picard-theorems-and-mittag-leffler",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Entire and Meromorphic Functions: Weierstrass Factorization, Order of Growth, Picard's Theorems and Mittag-Leffler",
      keywords: ["picard theorem", "picards theorem", "weierstrass factorization theorem for entire functions with given zeros", "infinite product for sin pi z", "order of an entire function and hadamard factorization", "picard little theorem entire function omits at most one value", "mittag leffler theorem for prescribed poles", "pi cot pi z partial fractions", "meromorphic function as a quotient of two entire functions", "jensen formula and the counting of zeros", "gamma function reciprocal is entire", "genus of an entire function and the exponents e p", "meromorphic functions on the riemann sphere are rational", "growth of an entire function and the maximum modulus"],
      intro: [
        "Polynomials are determined by their zeros up to a constant, and rational functions by their zeros and poles. For entire functions with infinitely many zeros one asks the same question: given a sequence $a_n\\to\\infty$, is there an entire function vanishing exactly there, and is it unique up to a nonvanishing factor? The **Weierstrass factorization theorem** says yes: $f(z)=e^{g(z)}z^m\\prod E_{p_n}(z/a_n)$ with convergence-producing factors $E_p$. The dual question for poles is answered by the **Mittag-Leffler theorem**: a meromorphic function with prescribed poles and principal parts exists.",
        "The finer theory ties the **zeros** of an entire function to its **growth**. The **order** $\\rho=\\limsup\\frac{\\log\\log M(r)}{\\log r}$ controls how many zeros there can be (Jensen's formula) and how many factors are needed (**Hadamard's factorization**); e.g. $\\sin\\pi z$ has order $1$ and $\\sin\\pi z=\\pi z\\prod(1-\\frac{z^2}{n^2})$. At the extreme, **Picard's theorems** say an entire function omits at most one value ($e^z$ omits $0$), and near an essential singularity every value but one is taken infinitely often.",
        "This guide proves the main existence theorems at the level of constructions, works the key examples ($\\sin\\pi z$, $\\pi\\cot\\pi z$, $\\frac1{\\Gamma}$), explains order and Hadamard's theorem, and states Picard and Nevanlinna-style results.",
      ],
      key: [
        "**Infinite products.** $\\prod(1+u_n)$ converges absolutely iff $\\sum|u_n|<\\infty$; then the product is zero iff a factor is. For $u_n$ holomorphic with $\\sum\\sup_K|u_n|<\\infty$ on compact $K$ the product is holomorphic, with zeros exactly the zeros of the factors.",
        "**Weierstrass elementary factors.** $E_0(z)=1-z$ and $E_p(z)=(1-z)\\exp\\left(z+\\frac{z^2}2+\\cdots+\\frac{z^p}p\\right)$; $E_p(z)=1+O(|z|^{p+1})$ near $0$, so $\\sum|E_p(z/a_n)-1|<\\infty$ when $\\sum|a_n|^{-(p+1)}<\\infty$.",
        "**Weierstrass factorization theorem.** For any sequence $a_n\\to\\infty$ ($a_n\\ne0$) there are integers $p_n$ with $\\sum(r/|a_n|)^{p_n+1}<\\infty$ for all $r$, and every entire function $f$ with zeros $a_n$ (plus a zero of order $m$ at $0$) has the form $f(z)=z^me^{g(z)}\\prod_nE_{p_n}(z/a_n)$ with $g$ entire. If $\\sum|a_n|^{-p-1}<\\infty$ one can take all $p_n=p$.",
        "**Product for the sine.** $\\sin\\pi z=\\pi z\\prod_{n=1}^\\infty\\left(1-\\dfrac{z^2}{n^2}\\right)$ (zeros $\\pm n$, genus $1$ after pairing). At $z=\\frac12$: $\\sin\\frac\\pi2=1$ and the product $\\frac\\pi2\\prod(1-\\frac1{4n^2})=1.0000012$ with $200000$ factors. Wallis's product $\\frac\\pi2=\\prod\\frac{4n^2}{4n^2-1}$ is this identity at $z=\\frac12$. Also $\\frac1{\\Gamma(z)}=ze^{\\gamma z}\\prod(1+\\frac zn)e^{-z/n}$ is entire with simple zeros at $0,-1,-2,\\dots$.",
        "**Order of growth.** $M(r)=\\max_{|z|=r}|f(z)|$; the order is $\\rho=\\limsup_{r\\to\\infty}\\frac{\\log\\log M(r)}{\\log r}$. Polynomials: $0$; $e^{z}$, $\\sin z$, $\\cos z$: $1$; $e^{z^2}$: $2$; $e^{e^z}$: infinite. The sequence of zeros has **exponent of convergence** $\\rho_1=\\inf\\{s:\\sum|a_n|^{-s}<\\infty\\}\\le\\rho$ (Jensen). **Hadamard:** if $f$ has finite order $\\rho$ then $f(z)=z^me^{P(z)}\\prod E_p(z/a_n)$ with $p\\le\\rho$ and $P$ a polynomial of degree $\\le\\rho$; for order $<1$ there is no exponential factor.",
        "**Picard's little theorem.** A nonconstant entire function takes every complex value with at most one exception; $e^z$ omits $0$, while polynomials and $\\sin$ take all values. **Big Picard:** in every neighborhood of an essential singularity a holomorphic function takes every value, with at most one exception, infinitely often ($e^{1/z}$ omits $0$ near $0$). Casorati-Weierstrass (dense image) is the weak form.",
        "**Mittag-Leffler theorem.** Given points $b_n\\to\\infty$ and principal parts $P_n(z)=\\sum_{k=1}^{m_n}\\frac{c_{nk}}{(z-b_n)^k}$ there is a meromorphic function with poles exactly at the $b_n$ with those principal parts: $f(z)=\\sum_n[P_n(z)-q_n(z)]$ with polynomial corrections $q_n$ (Taylor polynomials of $P_n$ at $0$) forcing convergence. Examples: $\\pi\\cot\\pi z=\\frac1z+\\sum_{n\\ge1}\\frac{2z}{z^2-n^2}$ (check at $z=\\frac14$: $3.14160$ with $200000$ terms, equal to $\\pi\\cot\\frac\\pi4=\\pi$); $\\dfrac{\\pi^2}{\\sin^2\\pi z}=\\sum_{n\\in\\mathbb Z}\\dfrac1{(z-n)^2}$ (at $z=\\frac12$ the sum is $\\pi^2=9.8696$).",
        "**Meromorphic functions as quotients.** Every meromorphic function on $\\mathbb C$ is a quotient $f=g/h$ of two entire functions with no common zeros (Weierstrass product for poles gives $h$, then $g=fh$ is entire). Meromorphic functions on the Riemann sphere $\\hat{\\mathbb C}$ are exactly the rational functions. The field of meromorphic functions on $\\mathbb C$ is the fraction field of the entire functions.",
        "**Jensen's formula and counting zeros.** If $f$ is holomorphic on $|z|\\le R$ with $f(0)\\ne0$ and zeros $a_1,\\dots,a_n$ in the disc: $\\log|f(0)|=\\frac1{2\\pi}\\int_0^{2\\pi}\\log|f(Re^{i\\theta})|d\\theta-\\sum\\log\\frac R{|a_k|}$. So $\\int_0^R\\frac{n(t)}t\\,dt\\le\\log M(R)-\\log|f(0)|$: the number $n(r)$ of zeros in $|z|\\le r$ satisfies $n(r)=O(r^{\\rho+\\varepsilon})$. For $f=\\sin\\pi z$: $n(r)\\approx2r$, order $1$.",
      ],
      theory: [
        "**Convergence of the canonical product.** For $|z|\\le\\frac12$: $|E_p(z)-1|\\le C|z|^{p+1}$ (the power series of $\\log E_p(z)=-\\sum_{k>p}\\frac{z^k}k$ starts at degree $p+1$). If $\\sum|a_n|^{-(p+1)}<\\infty$, then on $|z|\\le R$ only finitely many $|a_n|<2R$ are excluded and the rest satisfy $|E_p(z/a_n)-1|\\le C(R/|a_n|)^{p+1}$, summable: uniformly convergent product, zero set $\\{a_n\\}$ exactly.",
        "**Proof of the factorization.** If $f$ is entire with the given zeros, $f/(z^m\\prod E_{p_n}(z/a_n))$ is entire and nowhere zero on the simply connected plane, so equals $e^{g}$ for an entire $g$ (a holomorphic logarithm exists). This is the structure theorem: zeros determine $f$ up to the factor $e^{g}$, and $g$ is a polynomial exactly when $f$ has finite order (Hadamard).",
        "**Why $\\sin\\pi z$ needs no exponential.** $\\sin\\pi z$ has order $1$ and zero exponent $\\rho_1=1$ (the sum $\\sum n^{-s}$ diverges at $s=1$) with $p=1$ factors; pairing $\\pm n$ makes the linear terms cancel, $E_1(z/n)E_1(-z/n)=(1-\\frac{z^2}{n^2})$ with the exponentials cancelling, and Hadamard's polynomial $P$ of degree $\\le1$ is constant because $\\frac{\\sin\\pi z}{\\pi z}$ is even and $=1$ at $0$.",
        "**Mittag-Leffler via Runge.** Choose a compact exhaustion $K_j$ and use Runge's theorem to approximate the principal part $P_n$ on $K_{n-1}$ by a polynomial $q_n$ with $|P_n-q_n|<2^{-n}$ there; then $\\sum(P_n-q_n)$ converges locally uniformly away from the poles, giving a meromorphic function with the prescribed principal parts.",
        "**Proof sketch of Picard.** Little Picard: suppose a nonconstant entire $f$ omits $0$ and $1$. Using the modular function $\\lambda:\\mathbb H\\to\\mathbb C\\setminus\\{0,1\\}$ (universal covering), $f$ lifts to a holomorphic map $\\mathbb C\\to\\mathbb H\\cong\\mathbb D$, which is constant by Liouville. Alternatively Bloch's theorem or normal-family arguments (Montel's theorem: the family omitting $0,1,\\infty$ is normal) give an elementary proof.",
      ],
      proofs: [
        "**The sine product numerically.** At $z=\\frac12$: $\\pi z\\prod_{n=1}^N(1-\\frac{z^2}{n^2})=\\frac\\pi2\\prod(1-\\frac1{4n^2})$. Using $N=200000$ factors the product equals $1.0000012$, matching $\\sin\\frac\\pi2=1$ with error $O(1/N)$; the identity at $z=\\frac12$ is Wallis's product $\\frac\\pi2=\\prod_{n\\ge1}\\frac{(2n)^2}{(2n-1)(2n+1)}$.",
        "**Partial fractions of $\\pi\\cot\\pi z$.** $\\pi\\cot\\pi z=\\frac{d}{dz}\\log\\sin\\pi z=\\frac1z+\\sum_{n\\ge1}\\left(\\frac1{z-n}+\\frac1{z+n}\\right)=\\frac1z+\\sum_{n\\ge1}\\frac{2z}{z^2-n^2}$ (logarithmic derivative of the product). At $z=\\frac14$: $4+\\sum\\frac{0.5}{0.0625-n^2}=3.14159$ (computed with $200000$ terms), and $\\pi\\cot\\frac\\pi4=\\pi$ ✓. Differentiating gives $\\sum\\frac1{(z-n)^2}=\\frac{\\pi^2}{\\sin^2\\pi z}$; at $z=\\frac12$: $\\sum_{n\\in\\mathbb Z}\\frac1{(n-\\frac12)^2}=2\\cdot\\frac{\\pi^2}2=\\pi^2$.",
        "**Euler's $\\zeta(2)$ from the product.** Compare coefficients of $z^3$ in $\\sin\\pi z=\\pi z-\\frac{\\pi^3z^3}6+\\cdots=\\pi z\\left(1-z^2\\sum\\frac1{n^2}+\\cdots\\right)$: $\\sum\\frac1{n^2}=\\frac{\\pi^2}6$. This is Euler's evaluation, now a consequence of Weierstrass factorization.",
        "**Order of $e^{z}$ and $e^{e^z}$.** $M(r)=e^r$ so $\\log\\log M=\\log r$ and $\\rho=1$. For $e^{e^z}$: $M(r)=e^{e^r}$, $\\log\\log M=r$ and $\\frac r{\\log r}\\to\\infty$: infinite order. The Jensen count for $\\cos\\sqrt z$ (order $\\frac12$, zeros $(n+\\frac12)^2\\pi^2$): $n(r)\\sim\\frac{\\sqrt r}\\pi$, consistent with exponent of convergence $\\frac12$.",
        "**Residues of $\\Gamma$.** $\\frac1{\\Gamma}$ is entire with simple zeros at $0,-1,-2,\\dots$, so $\\Gamma$ is meromorphic with simple poles there, and $\\operatorname{Res}_{z=-n}\\Gamma=\\frac{(-1)^n}{n!}$: for $n=0,1,2$: $1,-1,\\frac12$. The reflection formula $\\Gamma(z)\\Gamma(1-z)=\\frac\\pi{\\sin\\pi z}$ expresses $\\frac1\\Gamma$ through the sine product.",
        "**Picard examples.** $e^z$ omits $0$ and takes every other value infinitely often (period $2\\pi i$); polynomials, $\\sin z$ and $z+e^z$ omit no value at all. In each case there is at most one exceptional value, as little Picard asserts.",
      ],
      example: [
        "**Number theory and special functions.** The Gamma function, Riemann zeta function (its completed form $\\xi(s)$ is entire of order $1$ and equals a Hadamard product over its zeros) and Dirichlet $L$-functions are studied through factorization; the zeros of $\\xi$ and the prime number theorem are tied by the explicit formula.",
        "**Physics and signal processing.** Partial fraction expansions of $\\pi\\cot\\pi z$ and $\\frac{\\pi^2}{\\sin^2\\pi z}$ evaluate lattice sums (Casimir energy, Madelung constants) and Fourier series sums ($\\sum\\frac1{n^2}$, $\\sum\\frac1{n^4}=\\frac{\\pi^4}{90}$); entire functions of exponential type are band-limited signals (Paley-Wiener).",
        "**Complex dynamics and value distribution.** The Nevanlinna theory of value distribution quantifies Picard: it counts how often a meromorphic function takes values, with the second main theorem bounding the sum of defects by $2$; the dynamics of entire functions ($e^z$, $\\sin z$) studies Julia sets of transcendental maps.",
      ],
      mistakes: [
        "Assuming an entire function is determined by its zeros. It is determined only up to a factor $e^{g(z)}$ (e.g. $e^z$ has no zeros).",
        "Using $p=0$ when $\\sum|a_n|^{-1}$ diverges: the canonical product needs extra factors, as for $\\frac1\\Gamma$ and $\\sin\\pi z$.",
        "Confusing the order of an entire function with the degree of a polynomial: $e^{z}$ has order $1$ but infinitely many Taylor terms; polynomials have order $0$.",
        "Quoting Picard as 'omits no value': little Picard allows **one** exceptional value ($e^z$ omits $0$).",
        "Adding principal parts without convergence factors in Mittag-Leffler: $\\sum\\frac1{z-b_n}$ typically diverges without corrections.",
      ],
      formulas: [
        "$E_p(z)=(1-z)\\exp(z+\\frac{z^2}2+\\cdots+\\frac{z^p}p)$; $f=z^me^{g}\\prod E_{p_n}(z/a_n)$",
        "$\\sin\\pi z=\\pi z\\prod_{n\\ge1}(1-\\frac{z^2}{n^2})$; $\\frac1{\\Gamma(z)}=ze^{\\gamma z}\\prod(1+\\frac zn)e^{-z/n}$",
        "$\\rho=\\limsup\\frac{\\log\\log M(r)}{\\log r}$; Hadamard: $e^{P(z)}$ with $\\deg P\\le\\rho$",
        "$\\pi\\cot\\pi z=\\frac1z+\\sum\\frac{2z}{z^2-n^2}$; $\\frac{\\pi^2}{\\sin^2\\pi z}=\\sum\\frac1{(z-n)^2}$",
        "Jensen: $\\log|f(0)|=\\frac1{2\\pi}\\int\\log|f(Re^{i\\theta})|d\\theta-\\sum\\log\\frac R{|a_k|}$",
      ],
      deep: {
        intro: [
          "**Nevanlinna theory.** Define the proximity function $m(r,a)$, counting function $N(r,a)$ and characteristic $T(r,f)=m(r,\\infty)+N(r,\\infty)$; the first main theorem says $m(r,a)+N(r,a)=T(r,f)+O(1)$ for every $a$, and the second main theorem controls $\\sum_{k}m(r,a_k)\\le(2+o(1))T(r,f)$, implying Picard and quantifying it. Value distribution theory extends to holomorphic curves (Cartan, Ahlfors) and to Diophantine approximation (Vojta's conjectures).",
          "**Entire functions of exponential type and Paley-Wiener.** An entire function of exponential type $\\le\\sigma$ that is $L^2$ on the real line is the Fourier transform of an $L^2$ function supported in $[-\\sigma,\\sigma]$; zeros of such functions govern the reconstruction of band-limited signals (Shannon sampling with $\\operatorname{sinc}$ interpolation) and the completeness of exponentials.",
          "**Weierstrass sigma and elliptic functions.** For a lattice $\\Lambda$ the Weierstrass sigma function $\\sigma(z)=z\\prod_{\\omega\\ne0}E_2(z/\\omega)$ is entire with zeros at the lattice; $\\wp=-(\\log\\sigma)''$ is the doubly periodic meromorphic function with double poles on $\\Lambda$, and Mittag-Leffler gives $\\wp(z)=\\frac1{z^2}+\\sum_{\\omega\\ne0}\\left(\\frac1{(z-\\omega)^2}-\\frac1{\\omega^2}\\right)$.",
        ],
        key: [
          "**Nevanlinna theory** quantifies Picard through $T(r,f)$ and the second main theorem.",
          "**Paley-Wiener:** exponential type $\\leftrightarrow$ compactly supported Fourier transform; sampling theory.",
          "**Weierstrass $\\wp$ and $\\sigma$** realize elliptic functions via Mittag-Leffler and products.",
        ],
        example: [
          "**Defect relation.** For a meromorphic function the sum of defects $\\sum\\delta(a)\\le2$; $e^z$ has $\\delta(0)=\\delta(\\infty)=1$.",
          "**Sampling.** A signal of bandwidth $\\pi$ is $f(t)=\\sum f(n)\\frac{\\sin\\pi(t-n)}{\\pi(t-n)}$.",
          "**$\\wp$.** $\\wp'^2=4\\wp^3-g_2\\wp-g_3$ links the lattice to an elliptic curve.",
        ],
        mistakes: [
          "Confusing order with exponential type (type refines order $1$).",
          "Applying Paley-Wiener without the $L^2$ condition.",
          "Treating $\\wp$ as entire (it has double poles on the lattice).",
        ],
        formulas: [
          "$T(r,f)=m(r,\\infty)+N(r,\\infty)$; $\\sum\\delta(a)\\le2$",
          "$f(t)=\\sum f(n)\\operatorname{sinc}(t-n)$ (band-limited)",
          "$\\wp(z)=\\frac1{z^2}+\\sum_{\\omega\\ne0}\\left(\\frac1{(z-\\omega)^2}-\\frac1{\\omega^2}\\right)$",
        ],
      },
      quiz: [
        mc("Basics", "The Weierstrass factorization theorem expresses an entire function with given zeros as", "$z^me^{g(z)}\\prod E_{p_n}(z/a_n)$", ["a sum of its zeros", "a polynomial times a sine", "a Taylor series only"], "Up to the factor $e^g$."),
        mc("Basics", "The infinite product for the sine is", "$\\sin\\pi z=\\pi z\\prod(1-z^2/n^2)$", ["$\\sin z=z\\prod(1-z/n)$", "$\\sin\\pi z=\\prod(1+z/n)$", "$\\sin\\pi z=z\\prod n$"], "Zeros at the integers."),
        mc("Key ideas", "The order of $e^{z^2}$ is", "$2$", ["$1$", "$0$", "$\\infty$"], "$\\log\\log M(r)=2\\log r$."),
        mc("Key ideas", "Picard's little theorem says a nonconstant entire function takes every value", "with at most one exception", ["with no exceptions", "with exactly two exceptions", "only finitely many times"], "$e^z$ omits $0$."),
        mc("Worked examples", "$\\pi\\cot\\pi z$ has the partial fraction expansion", "$\\frac1z+\\sum_{n\\ge1}\\frac{2z}{z^2-n^2}$", ["$\\sum\\frac1{z-n}$ without pairing", "$\\frac1z+\\sum z^n$", "$\\sum\\frac{z}{n^2}$"], "From the log derivative of the sine product."),
        mc("Worked examples", "At $z=\\frac12$ the sum $\\sum_{n\\in\\mathbb Z}\\frac1{(z-n)^2}$ equals", "$\\pi^2$", ["$\\pi$", "$\\frac{\\pi^2}6$", "$2$"], "$\\frac{\\pi^2}{\\sin^2(\\pi/2)}$."),
        mc("Worked examples", "$\\frac1{\\Gamma}$ is entire with simple zeros at", "$0,-1,-2,\\dots$", ["the positive integers", "$\\frac12+n$", "all integers"], "So $\\Gamma$ has poles there."),
        mc("Theory and proofs", "The canonical product converges because $E_p(z)=1+O(|z|^{p+1})$ and", "$\\sum|a_n|^{-(p+1)}<\\infty$", ["$a_n$ is bounded", "$p=0$", "the $a_n$ are integers"], "Absolute convergence of the product."),
        mc("Theory and proofs", "Hadamard's theorem says a finite-order entire function has the form", "$z^me^{P(z)}\\prod E_p(z/a_n)$ with $\\deg P\\le\\rho$ and $p\\le\\rho$", ["$e^{g}$ for any entire $g$", "a polynomial", "a rational function"], "The exponential factor is polynomial."),
        mc("Theory and proofs", "Mittag-Leffler's theorem is proved using", "approximation of principal parts by polynomials (Runge)", ["Rouche's theorem", "Liouville's theorem", "Schwarz reflection"], "Convergence factors $q_n$."),
        mc("Common mistakes", "An entire function with prescribed zeros is determined", "only up to a factor $e^{g(z)}$", ["uniquely", "up to a polynomial factor", "up to addition"], "$e^z$ has no zeros."),
        mc("Common mistakes", "The functions meromorphic on the Riemann sphere are", "the rational functions", ["entire functions", "polynomials only", "exponentials"], "Compactness forces finitely many poles."),
        mc("Common mistakes", "Little Picard allows exactly", "at most one omitted value", ["no omitted values", "two omitted values", "all values omitted"], "$e^z$ omits $0$.", true),
        mc("Quick reference", "Jensen's formula relates the zeros in $|z|<R$ to", "the average of $\\log|f|$ on $|z|=R$", ["the derivative at $0$", "the residues of $f$", "the maximum of $|f|$ only"], "$\\log|f(0)|=\\mathrm{avg}\\log|f|-\\sum\\log(R/|a_k|)$."),
        mc("Quick reference", "A meromorphic function on $\\mathbb C$ is a quotient of", "two entire functions", ["two polynomials", "two rational functions", "an entire function and a constant"], "Using a Weierstrass product for the poles."),
      ],
    },
  );

  // ---- Riemann mapping: half-plane to disc; the Koebe function. ----
  const halfPlaneDisc = (() => {
    let inner = text(240, 14, "w = (z - i)/(z + i) maps the upper half-plane to the disc", label("fg-ta", "middle", 12));
    inner += rect(30, 40, 150, 100, "fg-fill-a", 3) + line(30, 140, 180, 140, "fg-a") + circle(105, 62, 4, "fg-fill-c") + text(105, 52, "z = i", label("fg-tc", "middle", 10)) + text(105, 110, "upper half-plane", label("fg-t", "middle", 10)) + text(105, 152, "real axis", label("fg-tb", "middle", 10));
    inner += arrow(190, 90, 250, 90, "fg-b") + text(220, 82, "w", label("fg-tb", "middle", 11));
    inner += circle(340, 90, 50, "fg-fill-b") + circle(340, 90, 4, "fg-fill-c") + text(340, 78, "w = 0", label("fg-tc", "middle", 10)) + text(340, 120, "unit disc", label("fg-t", "middle", 10)) + text(340, 158, "boundary circle = image of the real axis", label("fg-tb", "middle", 9));
    inner += text(430, 40, "z = 0 -> -1", label("fg-tm", "middle", 9)) + text(430, 54, "z = 1 -> -i", label("fg-tm", "middle", 9)) + text(430, 68, "z = inf -> 1", label("fg-tm", "middle", 9));
    return FG.svg(inner, "The upper half-plane on the left with the point i marked, an arrow labelled w, and the unit disc on the right with the centre marked: the Moebius map w equals z minus i over z plus i sends i to 0, the real axis to the unit circle, and the points z equal 0, 1 and infinity to minus 1, minus i and 1", { w: 480, h: 176 });
  })();
  const koebe = (() => {
    const ox = 190; const oy = 90; const sc = 20;
    let d = "";
    for (let k = 0; k <= 200; k += 1) {
      const t = (2 * Math.PI * k) / 200; const zr = 0.97 * Math.cos(t); const zi = 0.97 * Math.sin(t);
      const cr = 1 - zr; const ci = -zi; const dr = cr * cr - ci * ci; const di = 2 * cr * ci; const nn = dr * dr + di * di;
      const qr = (zr * dr + zi * di) / nn; const qi = (zi * dr - zr * di) / nn;
      d += `${k === 0 ? "M" : "L"}${FG.n(ox + Math.max(-8, Math.min(8, qr)) * sc)},${FG.n(oy - Math.max(-4, Math.min(4, qi)) * sc)} `;
    }
    let inner = text(240, 14, "Koebe function z/(1-z)^2: the disc fills the plane minus a ray", label("fg-ta", "middle", 12));
    inner += line(ox - 170, oy, ox + 175, oy, "fg-axis") + line(ox, oy - 70, ox, oy + 70, "fg-axis");
    inner += line(ox - 0.25 * sc, oy, ox - 165, oy, "fg-c") + circle(ox - 0.25 * sc, oy, 3.5, "fg-fill-c") + path(d, "fg-a");
    inner += circle(ox, oy, 0.25 * sc, "fg-fill-b");
    inner += text(ox - 165, oy - 8, "omitted ray (-inf, -1/4]", label("fg-tc", "start", 10)) + text(ox, oy + 62, "disc of radius 1/4 inside every normalized image (Koebe)", label("fg-tb", "middle", 10));
    inner += text(ox + 120, oy - 40, "k(1/2) = 2", label("fg-t", "middle", 10)) + text(ox + 120, oy - 26, "k(-1/2) = -0.222", label("fg-t", "middle", 10));
    return FG.svg(inner, "The image of the unit disc under the Koebe function z over one minus z squared: the whole plane except the ray from minus infinity to minus one quarter, drawn in green on the negative real axis, with a small disc of radius one quarter around the origin shown as the guaranteed disc of the Koebe quarter theorem", { w: 480, h: 176 });
  })();
  FIGURES["riemann-mapping-theorem-schwarz-lemma-disc-automorphisms-normal-families-and-the-koebe-quarter-theorem"] = [
    { section: "Key ideas", caption: "A Moebius map carries the half-plane onto the disc, sending the real axis to the circle.", svg: halfPlaneDisc },
    { section: "Worked examples", caption: "The Koebe function shows the one-quarter radius cannot be improved.", svg: koebe },
  ];

  // ---- Harmonic functions: Poisson kernels; boundary data and its harmonic extension. ----
  const poissonKernels = (() => {
    const ox = 50; const oy = 140; const sx = 62; const sy = 11;
    let inner = text(240, 14, "Poisson kernel P_r(theta): peaks of height (1+r)/(1-r) as r -> 1", label("fg-ta", "middle", 12));
    inner += line(ox, oy, ox + 2 * Math.PI * sx / 1.5, oy, "fg-axis") + line(ox + Math.PI * sx / 1.5, oy, ox + Math.PI * sx / 1.5, 30, "fg-axis");
    [[0.3, "fg-a"], [0.6, "fg-b"], [0.85, "fg-c"]].forEach(([r, k]) => {
      let d = ""; for (let i = 0; i <= 200; i += 1) { const t = -Math.PI + (2 * Math.PI * i) / 200; const v = (1 - r * r) / (1 - 2 * r * Math.cos(t) + r * r); d += `${i === 0 ? "M" : "L"}${FG.n(ox + (t + Math.PI) * sx / 1.5)},${FG.n(oy - Math.min(v, 11) * sy)} `; }
      inner += path(d, k);
    });
    inner += text(400, 52, "r = 0.3: peak 1.86", label("fg-ta", "middle", 10)) + text(400, 68, "r = 0.6: peak 4", label("fg-tb", "middle", 10)) + text(400, 84, "r = 0.85: peak 12.3", label("fg-tc", "middle", 10)) + text(400, 112, "each has mean 1", label("fg-t", "middle", 10)) + text(400, 126, "(approximate identity)", label("fg-t", "middle", 10));
    inner += text(ox + Math.PI * sx / 1.5, oy + 14, "theta = 0", label("fg-tm", "middle", 9));
    return FG.svg(inner, "Three bell-shaped curves of the Poisson kernel for r equal 0.3, 0.6 and 0.85, centred at theta equal 0, increasingly tall and narrow as r approaches 1, with peaks of height (1 plus r) over (1 minus r) and total mean value one, showing the kernel is an approximate identity", { w: 480, h: 176 });
  })();
  const dirichletDisc = (() => {
    const cx = 130; const cy = 92; const R = 58;
    let inner = text(240, 14, "Dirichlet problem: boundary data cos(2 theta) extends to r^2 cos(2 theta)", label("fg-ta", "middle", 11));
    inner += circle(cx, cy, R, "fg-fill-a");
    for (let k = 0; k < 24; k += 1) { const t = (2 * Math.PI * k) / 24; const v = Math.cos(2 * t); const rr = R + v * 9; inner += circle(cx + rr * Math.cos(t), cy + rr * Math.sin(t), 2.5, v > 0 ? "fg-fill-b" : "fg-fill-c"); }
    inner += text(cx, cy + 4, "x^2 - y^2", label("fg-ta", "middle", 11)) + text(cx, cy + 20, "harmonic inside", label("fg-tm", "middle", 9));
    inner += text(350, 54, "data f = cos(2 theta)", label("fg-t", "middle", 10)) + text(350, 72, "u = r^2 cos(2 theta)", label("fg-ta", "middle", 11)) + text(350, 98, "u(1/2, 0) = 1/4", label("fg-tc", "middle", 10)) + text(350, 118, "Poisson integral", label("fg-t", "middle", 10)) + text(350, 132, "agrees: 0.2500", label("fg-tc", "middle", 10));
    return FG.svg(inner, "A disc with the boundary data cosine of 2 theta drawn as dots pushed out where positive and in where negative, and inside the disc the harmonic extension x squared minus y squared equal to r squared cosine 2 theta; at r equal one half on the positive x-axis the value is one quarter, matching the numerical Poisson integral", { w: 480, h: 176 });
  })();
  FIGURES["harmonic-functions-mean-value-property-poisson-kernel-dirichlet-problem-harnack-inequality-and-perron-method"] = [
    { section: "Key ideas", caption: "As r grows the Poisson kernel concentrates at theta = 0 while keeping mean one.", svg: poissonKernels },
    { section: "Worked examples", caption: "Each Fourier mode of the boundary data is multiplied by r to the power of its frequency.", svg: dirichletDisc },
  ];

  // ---- Entire and meromorphic: partial products of sin; poles and zeros of pi cot pi z. ----
  const sinProduct = (() => {
    const ox = 50; const oy = 100; const sx = 160; const sy = 50;
    let inner = text(240, 14, "partial products of the sine product converge to sin(pi x)", label("fg-ta", "middle", 12));
    inner += line(ox, oy, ox + 2 * sx, oy, "fg-axis") + line(ox, oy - 60, ox, oy + 60, "fg-axis");
    const cur = (f, k) => { let d = ""; for (let i = 0; i <= 200; i += 1) { const x = (i / 200) * 2; d += `${i === 0 ? "M" : "L"}${FG.n(ox + x * sx)},${FG.n(oy - Math.max(-1.6, Math.min(1.6, f(x))) * sy)} `; } return path(d, k); };
    const prod = (N) => (x) => { let p = Math.PI * x; for (let n = 1; n <= N; n += 1) p *= 1 - (x * x) / (n * n); return p; };
    inner += cur(prod(1), "fg-c") + cur(prod(3), "fg-b") + cur((x) => Math.sin(Math.PI * x), "fg-a");
    inner += text(ox + 2 * sx + 4, oy + 12, "x", label("fg-tm", "start", 10)) + text(ox + sx, oy + 14, "1", label("fg-tm", "middle", 9));
    inner += text(400, 60, "sin(pi x)", label("fg-ta", "middle", 10)) + text(400, 76, "3 factors", label("fg-tb", "middle", 10)) + text(400, 92, "1 factor", label("fg-tc", "middle", 10)) + text(400, 118, "x = 1/2: product", label("fg-t", "middle", 9)) + text(400, 130, "= 1.0000012", label("fg-tc", "middle", 10));
    return FG.svg(inner, "Graphs on the interval from 0 to 2 of sine of pi x, in blue, and its partial products pi x times (1 minus x squared) for one factor and pi x times the product of the first three factors, which approach the sine curve as more factors are included; at x equal one half the product of 200000 factors equals 1.0000012", { w: 480, h: 176 });
  })();
  const cotPoles = (() => {
    let inner = text(240, 14, "pi cot(pi z): simple poles at every integer, residue 1", label("fg-ta", "middle", 12));
    const ox = 60; const dx = 50; const oy = 100;
    inner += line(ox - 20, oy, ox + 8 * dx, oy, "fg-axis");
    for (let n = -2; n <= 5; n += 1) { const x = ox + (n + 2) * dx + 25; inner += line(x, 40, x, 160, "fg-c", true) + circle(x, oy, 3.5, "fg-fill-c") + text(x, oy + 16, String(n), label("fg-tm", "middle", 10)); if (n < 5) { let d = ""; for (let i = 1; i < 30; i += 1) { const t = i / 30; const v = Math.PI / Math.tan(Math.PI * t); d += `${i === 1 ? "M" : "L"}${FG.n(x + t * dx)},${FG.n(oy - Math.max(-55, Math.min(55, v * 8)))} `; } inner += path(d, "fg-a"); } }
    inner += text(240, 172, "sum of principal parts 1/(z - n) gives the function (Mittag-Leffler); also (1/z) + sum 2z/(z^2 - n^2)", label("fg-tb", "middle", 9));
    return FG.svg(inner, "The graph of pi cotangent of pi z along the real axis showing decreasing branches between consecutive integers with vertical dashed asymptotes and marked poles at every integer, each pole simple with residue 1, illustrating the Mittag-Leffler expansion as a sum of principal parts", { w: 480, h: 176 });
  })();
  FIGURES["entire-and-meromorphic-functions-weierstrass-factorization-order-of-growth-picard-theorems-and-mittag-leffler"] = [
    { section: "Key ideas", caption: "Each extra factor in the product matches the sine on a longer stretch.", svg: sinProduct },
    { section: "Worked examples", caption: "The cotangent has a simple pole at every integer, and its partial fraction expansion records them.", svg: cotPoles },
  ];
})();
