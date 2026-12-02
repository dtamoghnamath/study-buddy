// Built-in topics (Mathematics, graduate, Differential geometry and manifolds, part 3): differential forms.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "differential-forms-wedge-product-exterior-derivative-pullback-generalized-stokes-theorem-and-the-poincare-lemma",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Differential Forms: the Wedge Product, Exterior Derivative, Pullback, the Generalized Stokes Theorem and the Poincare Lemma",
      keywords: ["differential k-forms on a manifold", "wedge product of differential forms anticommutes", "exterior derivative d squared equals zero", "pullback of differential forms commutes with d", "generalized stokes theorem integral of d omega over boundary", "closed and exact forms and the poincare lemma", "de rham cohomology of the circle and the sphere", "volume form and orientation of a manifold", "cartan formula for the lie derivative", "interior product contraction of a form", "form of degree one dtheta on the circle is closed not exact", "forms in r3 give gradient curl and divergence"],
      intro: [
        "A **differential $k$-form** assigns to each point of a manifold an alternating multilinear function of $k$ tangent vectors. Forms are exactly what can be integrated over $k$-dimensional submanifolds, independent of parametrization: a $1$-form is integrated along curves ($\\int f\\,dx+g\\,dy$), a $2$-form over surfaces, an $n$-form over the whole manifold (as a volume).",
        "The **exterior derivative** $d$ raises degree by one, satisfies $d^2=0$, and unifies gradient, curl and divergence of vector calculus. The **generalized Stokes theorem** $\\int_M d\\omega=\\int_{\\partial M}\\omega$ contains the fundamental theorem of calculus, Green's, Stokes's and the divergence theorems as special cases.",
        "Since $d^2=0$, every exact form ($\\omega=d\\eta$) is closed ($d\\omega=0$); the failure of the converse, measured by **de Rham cohomology**, detects the topology of the manifold. The $1$-form $d\\theta$ on the circle is closed but not exact, because its integral around the circle is $2\\pi$.",
      ],
      key: [
        "**Forms.** $\\Omega^k(M)$ = smooth sections of $\\Lambda^kT^\\ast M$. In coordinates $\\omega=\\sum_{I}f_I\\,dx^{i_1}\\wedge\\cdots\\wedge dx^{i_k}$ over increasing multi-indices, so the rank of $\\Lambda^k$ is $\\binom nk$: on a $4$-manifold the ranks are $1,4,6,4,1$; on $\\mathbb R^3$: $1,3,3,1$.",
        "**Wedge product.** $\\alpha\\wedge\\beta$ is bilinear, associative, and graded commutative: $\\alpha\\wedge\\beta=(-1)^{kl}\\beta\\wedge\\alpha$ for $\\deg\\alpha=k$, $\\deg\\beta=l$. In particular $dx\\wedge dx=0$, $dx\\wedge dy=-dy\\wedge dx$. In $\\mathbb R^2$: $(a\\,dx+b\\,dy)\\wedge(c\\,dx+e\\,dy)=(ae-bc)\\,dx\\wedge dy$ (a determinant).",
        "**Exterior derivative.** $d(f\\,dx^I)=df\\wedge dx^I$ with $df=\\sum\\partial_if\\,dx^i$. Properties: linear, Leibniz $d(\\alpha\\wedge\\beta)=d\\alpha\\wedge\\beta+(-1)^k\\alpha\\wedge d\\beta$, and $d^2=0$ because mixed partials commute. Example: $d(x\\,dy)=dx\\wedge dy$; $d(x^2y\\,dz)=2xy\\,dx\\wedge dz+x^2dy\\wedge dz$.",
        "**Vector calculus in $\\mathbb R^3$.** $d$ on $0,1,2$-forms is grad, curl, div (via $\\Omega^1\\cong$ vector fields, $\\Omega^2\\cong$ vector fields, $\\Omega^3\\cong$ functions); $d^2=0$ encodes $\\operatorname{curl}\\nabla f=0$ and $\\operatorname{div}\\operatorname{curl}F=0$. A curl-free field on a simply connected domain is a gradient: the Poincare lemma.",
        "**Pullback.** For smooth $F:M\\to N$ and $\\omega\\in\\Omega^k(N)$, $F^\\ast\\omega$ is defined by evaluating on pushed-forward vectors. It commutes with wedge and with $d$: $F^\\ast d\\omega=dF^\\ast\\omega$. Change of variables: $F^\\ast(dx\\wedge dy)=\\det(DF)\\,du\\wedge dv$; polar coordinates give $dx\\wedge dy=r\\,dr\\wedge d\\theta$.",
        "**Integration and Stokes.** On an oriented $n$-manifold with boundary, $\\int_M d\\omega=\\int_{\\partial M}\\omega$ for compactly supported $\\omega\\in\\Omega^{n-1}$. Check: $\\omega=x\\,dy$ on the unit disc: $\\int_Dd\\omega=\\int_Ddx\\wedge dy=\\pi$ and $\\oint_{S^1}x\\,dy=\\int_0^{2\\pi}\\cos^2t\\,dt=\\pi$ ✓. If $M$ is closed, $\\int_Md\\omega=0$.",
        "**Closed vs exact and the Poincare lemma.** On a star-shaped (or contractible) open set every closed form of positive degree is exact. On the punctured plane, $d\\theta=\\frac{x\\,dy-y\\,dx}{x^2+y^2}$ is closed but not exact: $\\oint d\\theta=2\\pi\\ne0$ (and $\\theta$ is not a global function).",
        "**de Rham cohomology.** $H^k_{dR}(M)=\\{\\text{closed }k\\text{-forms}\\}/\\{\\text{exact}\\}$. Homotopy invariant. Examples: $H^0=\\mathbb R^{\\#\\text{components}}$; $H^k_{dR}(\\mathbb R^n)=0$ for $k>0$; $H^k(S^n)=\\mathbb R$ for $k=0,n$ and $0$ otherwise; $H^\\ast(T^2)$ has ranks $1,2,1$ ($dx$, $dy$ and $dx\\wedge dy$); a closed oriented surface of genus $g$ has $b_1=2g$.",
        "**Cartan calculus.** The interior product $\\iota_X$ contracts a form with a vector field. Cartan's magic formula: $\\mathcal L_X\\omega=d\\iota_X\\omega+\\iota_Xd\\omega$. For a volume form $\\mu=dx^1\\wedge\\cdots\\wedge dx^n$ it gives $\\mathcal L_X\\mu=(\\operatorname{div}X)\\mu$: divergence-free fields have volume-preserving flows.",
      ],
      theory: [
        "**Alternating algebra.** $\\Lambda^kV^\\ast$ is the space of alternating $k$-linear maps; $\\dim=\\binom nk$ and the wedge is $\\alpha\\wedge\\beta=\\frac{(k+l)!}{k!l!}\\operatorname{Alt}(\\alpha\\otimes\\beta)$ in one common convention. Top-degree forms transform by the determinant under change of basis, which is why $n$-forms measure oriented volume.",
        "**Why $d$ is well defined and $d^2=0$.** The coordinate formula is shown to be independent of the chart using the chain rule and the symmetry of second derivatives; $d(df)=\\sum\\partial_i\\partial_jf\\,dx^j\\wedge dx^i=0$ since $\\partial_i\\partial_j$ is symmetric and the wedge antisymmetric.",
        "**Integration of forms.** On an oriented chart, $\\int\\omega=\\int f\\,dx^1\\cdots dx^n$ with $\\omega=f\\,dx^1\\wedge\\cdots\\wedge dx^n$; independence of the chart is the change-of-variables formula (orientation-preserving diffeomorphisms have positive Jacobian). A partition of unity patches charts together.",
        "**Proof idea of Stokes.** By a partition of unity reduce to a form supported in a half-space $\\{x^n\\le0\\}$ or $\\mathbb R^n$. For $\\omega=f\\,dx^1\\wedge\\cdots\\widehat{dx^i}\\cdots\\wedge dx^n$ compute $d\\omega=(-1)^{i-1}\\partial_if\\,dx^1\\wedge\\cdots\\wedge dx^n$; integrate $\\partial_if$ in $x^i$ by the fundamental theorem of calculus. All terms vanish except at the boundary face $x^n=0$.",
        "**Poincare lemma by homotopy operator.** On a star-shaped domain define $K\\omega=\\int_0^1t^{k-1}\\,\\iota_{x}\\omega(tx)\\,dt$ (contract with the radial field). Then $dK+Kd=\\operatorname{id}$ on positive-degree forms, so a closed form equals $d(K\\omega)$.",
        "**Homotopy invariance and de Rham's theorem.** Homotopic maps $F\\simeq G$ induce the same map on $H^\\ast_{dR}$ (a chain homotopy built from integration along $[0,1]$). De Rham's theorem: $H^k_{dR}(M)\\cong H^k(M;\\mathbb R)$ (singular cohomology) via integration over singular chains, and the wedge product corresponds to the cup product.",
      ],
      proofs: [
        "**$d^2=0$ example.** $f=x^2y$: $df=2xy\\,dx+x^2dy$; $d(df)=2x\\,dy\\wedge dx+2x\\,dx\\wedge dy=0$ ✓. For the $1$-form $\\alpha=-y\\,dx+x\\,dy$: $d\\alpha=-dy\\wedge dx+dx\\wedge dy=2\\,dx\\wedge dy$, not zero, so $\\alpha$ is not closed (hence not exact).",
        "**$d\\theta$ is closed but not exact.** $\\omega=\\frac{-y\\,dx+x\\,dy}{x^2+y^2}$: $\\partial_y\\!\\left(\\frac{-y}{r^2}\\right)=\\frac{y^2-x^2}{r^4}=\\partial_x\\!\\left(\\frac x{r^2}\\right)$, so $d\\omega=0$; and on the unit circle $\\oint\\omega=\\int_0^{2\\pi}(\\sin^2t+\\cos^2t)\\,dt=2\\pi\\ne0$ so no primitive exists. Hence $H^1_{dR}(\\mathbb R^2\\setminus0)\\cong\\mathbb R$, generated by $[d\\theta]$.",
        "**Stokes in the plane (Green).** $\\omega=P\\,dx+Q\\,dy$: $d\\omega=(Q_x-P_y)\\,dx\\wedge dy$, so $\\oint_{\\partial D}P\\,dx+Q\\,dy=\\iint_D(Q_x-P_y)\\,dA$. With $P=-\\frac y2$, $Q=\\frac x2$: area $=\\frac12\\oint x\\,dy-y\\,dx$; for the unit circle $\\frac12\\cdot2\\pi=\\pi$ ✓.",
        "**Polar coordinates.** $x=r\\cos\\theta$, $y=r\\sin\\theta$: $dx=\\cos\\theta\\,dr-r\\sin\\theta\\,d\\theta$, $dy=\\sin\\theta\\,dr+r\\cos\\theta\\,d\\theta$, so $dx\\wedge dy=(r\\cos^2\\theta+r\\sin^2\\theta)\\,dr\\wedge d\\theta=r\\,dr\\wedge d\\theta$ ✓; the area form on the unit disc integrates to $\\int_0^{2\\pi}\\int_0^1r\\,dr\\,d\\theta=\\pi$.",
        "**Betti numbers of the torus.** On $T^2=\\mathbb R^2/\\mathbb Z^2$ the forms $1$, $dx$, $dy$, $dx\\wedge dy$ are closed and not exact (their integrals over the circles and over $T^2$ are nonzero), giving $b_0,b_1,b_2=1,2,1$ and $\\chi=1-2+1=0$ ✓.",
      ],
      example: [
        "**Physics.** Maxwell's equations become $dF=0$ and $d{\\ast}F=J$ for the field-strength $2$-form $F$; gauge potentials are $1$-forms with $F=dA$; the Aharonov-Bohm effect is the non-exactness of a closed $1$-form on a punctured plane.",
        "**Engineering and computing.** Discrete exterior calculus on meshes mirrors $d$ with incidence matrices satisfying $d\\circ d=0$; Hodge decomposition of vector fields (gradient + curl + harmonic) is used in fluid simulation and mesh processing.",
        "**Topology and data.** The cohomology of a manifold is computed from closed forms; persistent cohomology applies the same ideas to point clouds to detect loops and voids.",
      ],
      mistakes: [
        "Ignoring signs: $dx\\wedge dy=-dy\\wedge dx$, and $\\alpha\\wedge\\beta=(-1)^{kl}\\beta\\wedge\\alpha$, so odd-degree forms square to zero.",
        "Believing every closed form is exact: $d\\theta$ on $\\mathbb R^2\\setminus0$ is the standard counterexample; exactness depends on the topology.",
        "Writing $\\theta$ as a function on the punctured plane: $d\\theta$ is a form, but $\\theta$ itself is multivalued.",
        "Forgetting orientation: Stokes needs an oriented manifold with the induced boundary orientation; forms of top degree on non-orientable manifolds cannot be integrated.",
        "Applying $d(\\alpha\\wedge\\beta)=d\\alpha\\wedge\\beta+\\alpha\\wedge d\\beta$ without the sign $(-1)^k$.",
      ],
      formulas: [
        "$\\alpha\\wedge\\beta=(-1)^{kl}\\beta\\wedge\\alpha$; $d^2=0$; $d(\\alpha\\wedge\\beta)=d\\alpha\\wedge\\beta+(-1)^k\\alpha\\wedge d\\beta$; $F^\\ast d=dF^\\ast$",
        "Stokes: $\\int_Md\\omega=\\int_{\\partial M}\\omega$; Green: $\\oint P\\,dx+Q\\,dy=\\iint(Q_x-P_y)\\,dA$",
        "$\\mathcal L_X=d\\iota_X+\\iota_Xd$; $\\mathcal L_X\\mu=(\\operatorname{div}X)\\mu$; $dx\\wedge dy=r\\,dr\\wedge d\\theta$",
        "$H^k_{dR}(S^n)=\\mathbb R$ for $k=0,n$; $H^k(T^2)$: ranks $1,2,1$; genus-$g$ surface: $1,2g,1$",
      ],
      deep: {
        intro: [
          "**Hodge theory.** On a compact oriented Riemannian manifold the Hodge star $\\ast$ and Laplacian $\\Delta=d\\delta+\\delta d$ give a decomposition $\\Omega^k=\\mathcal H^k\\oplus d\\Omega^{k-1}\\oplus\\delta\\Omega^{k+1}$ with $\\mathcal H^k=\\ker\\Delta\\cong H^k_{dR}$: every cohomology class has a unique harmonic representative, and Poincare duality is $\\ast:\\mathcal H^k\\to\\mathcal H^{n-k}$.",
          "**Characteristic classes and Chern-Weil.** Curvature $2$-forms of a connection give closed forms whose classes are the Chern and Pontryagin classes, independent of the connection; Gauss-Bonnet-Chern expresses $\\chi(M)$ as an integral of the Pfaffian of the curvature.",
        ],
        key: [
          "**Hodge theorem:** harmonic forms represent each de Rham class uniquely.",
          "**Chern-Weil theory:** curvature polynomials define characteristic classes.",
          "**Gauss-Bonnet-Chern:** $\\chi(M)=\\int_M\\operatorname{Pf}(\\Omega/2\\pi)$ for even-dimensional closed $M$.",
        ],
        example: [
          "**Betti numbers.** $\\Omega^k$ harmonic on the flat torus $T^n$: constant-coefficient forms, $b_k=\\binom nk$.",
          "**Surface curvature.** For a closed surface $\\frac1{2\\pi}\\int K\\,dA=\\chi=2-2g$.",
          "**Chern class.** On $\\mathbb{CP}^1$ the first Chern class of $\\mathcal O(1)$ integrates to $1$.",
        ],
        mistakes: [
          "Using the Hodge theorem on noncompact or non-oriented manifolds without modification.",
          "Believing characteristic classes depend on the chosen connection.",
          "Confusing the Hodge Laplacian with the rough (connection) Laplacian; they differ by curvature terms (Weitzenbock).",
        ],
        formulas: [
          "$\\Delta=d\\delta+\\delta d$; $\\mathcal H^k\\cong H^k_{dR}$; $\\ast:\\mathcal H^k\\cong\\mathcal H^{n-k}$",
          "$b_k(T^n)=\\binom nk$",
          "$\\frac1{2\\pi}\\int_\\Sigma K\\,dA=2-2g$",
        ],
      },
      quiz: [
        mc("Basics", "A $2$-form on a $3$-manifold has how many independent components in coordinates?", "$3$", ["$1$", "$2$", "$6$"], "$\\binom32=3$."),
        mc("Basics", "The wedge product satisfies $dx\\wedge dy=$", "$-dy\\wedge dx$", ["$dy\\wedge dx$", "$dx\\,dy$", "$0$"], "Alternating."),
        mc("Key ideas", "The exterior derivative satisfies", "$d^2=0$", ["$d^2=d$", "$d^2=-1$", "$d=0$"], "Mixed partials are symmetric."),
        mc("Key ideas", "$d(x\\,dy)=$", "$dx\\wedge dy$", ["$x\\,dx\\wedge dy$", "$dy$", "$0$"], "$df\\wedge dy$ with $f=x$."),
        mc("Worked examples", "$\\oint_{S^1}\\frac{x\\,dy-y\\,dx}{x^2+y^2}=$", "$2\\pi$", ["$0$", "$\\pi$", "$1$"], "It is $\\int d\\theta$."),
        mc("Worked examples", "By Stokes, $\\int_Dd(x\\,dy)$ over the unit disc equals", "$\\pi$", ["$2\\pi$", "$0$", "$1$"], "$\\oint x\\,dy=\\pi$."),
        mc("Worked examples", "In polar coordinates $dx\\wedge dy=$", "$r\\,dr\\wedge d\\theta$", ["$dr\\wedge d\\theta$", "$r^2dr\\wedge d\\theta$", "$d\\theta$"], "The Jacobian is $r$."),
        mc("Theory and proofs", "The Poincare lemma says closed forms of positive degree are exact on", "star-shaped (contractible) domains", ["every manifold", "compact manifolds", "only $\\mathbb R^1$"], "A homotopy operator gives $dK+Kd=\\mathrm{id}$."),
        mc("Theory and proofs", "The generalized Stokes theorem states", "$\\int_Md\\omega=\\int_{\\partial M}\\omega$", ["$\\int_M\\omega=\\int_{\\partial M}\\omega$", "$\\int_Md\\omega=0$", "$d\\int_M\\omega=\\omega$"], "Unifies the classical theorems."),
        mc("Theory and proofs", "de Rham cohomology is invariant under", "homotopy equivalence", ["only diffeomorphism", "nothing", "scalar multiplication only"], "Homotopic maps induce the same map."),
        mc("Common mistakes", "On $\\mathbb R^2\\setminus0$ the form $d\\theta$ is", "closed but not exact", ["exact", "not closed", "zero"], "$\\theta$ is not a global function."),
        mc("Common mistakes", "Cartan's formula is", "$\\mathcal L_X=d\\iota_X+\\iota_Xd$", ["$\\mathcal L_X=d\\iota_X$", "$\\mathcal L_X=\\iota_X$", "$\\mathcal L_X=d+\\iota_X$"], "Both orders of the composition appear."),
        mc("Common mistakes", "A volume form exists on $M$ iff $M$ is", "orientable", ["compact", "simply connected", "flat"], "A nowhere-zero top form orients $M$.", true),
        mc("Quick reference", "$H^1_{dR}(T^2)$ has dimension", "$2$", ["$1$", "$0$", "$4$"], "Spanned by $[dx],[dy]$."),
        mc("Quick reference", "$H^n_{dR}(S^n)=$", "$\\mathbb R$", ["$0$", "$\\mathbb Z$", "$\\mathbb R^n$"], "The volume form is not exact."),
      ],
    },
  );

  // ---- Figures: the de Rham complex in R^3 with grad/curl/div; Stokes on the unit disc. ----
  const deRhamComplex = (() => {
    let inner = text(240, 14, "The de Rham complex of R^3: d o d = 0 is curl grad = 0 and div curl = 0", label("fg-ta", "middle", 12));
    const xs = [60, 170, 280, 390]; const names = ["Omega0", "Omega1", "Omega2", "Omega3"]; const subs = ["functions", "1-forms (fields)", "2-forms (fields)", "3-forms"];
    xs.forEach((x, i) => { inner += rect(x - 40, 60, 80, 40, i % 2 ? "fg-fill-b" : "fg-fill-a", 3) + text(x, 78, names[i], label("fg-t", "middle", 12)) + text(x, 92, subs[i], label("fg-tm", "middle", 8)); });
    ["grad", "curl", "div"].forEach((n, i) => { inner += arrow(xs[i] + 42, 80, xs[i + 1] - 42, 80, "fg-c") + text((xs[i] + xs[i + 1]) / 2, 70, n, label("fg-tc", "middle", 11)); });
    inner += text(240, 130, "closed = kernel of d,  exact = image of d,  H^k = closed / exact", label("fg-tb", "middle", 11));
    inner += text(240, 152, "H^k(R^3) = 0 for k > 0: curl-free fields are gradients, div-free fields are curls", label("fg-t", "middle", 10));
    return FG.svg(inner, "A row of four boxes labelled with spaces of differential forms on three-dimensional space, functions, one-forms, two-forms and three-forms, joined by arrows labelled gradient, curl and divergence, with text explaining that closed forms are the kernel of d, exact forms are the image of d and the cohomology is their quotient", { w: 480, h: 176 });
  })();
  const stokesDisc = (() => {
    let inner = text(240, 14, "Stokes on the disc: oint x dy = int dx^dy", label("fg-ta", "middle", 11));
    inner += circle(150, 92, 55, "fg-fill-a") + text(150, 92, "D: area pi", label("fg-ta", "middle", 12));
    for (let k = 0; k < 8; k += 1) { const t = (2 * Math.PI * k) / 8 + 0.4; const x = 150 + 55 * Math.cos(t); const y = 92 - 55 * Math.sin(t); inner += arrow(x, y, x - 12 * Math.sin(t), y - 12 * Math.cos(t), "fg-b"); }
    inner += text(150, 162, "boundary oriented counterclockwise", label("fg-tb", "middle", 10));
    inner += text(290, 70, "omega = x dy", label("fg-tc", "start", 12)) + text(290, 90, "d omega = dx ^ dy", label("fg-t", "start", 12)) + text(290, 112, "oint x dy = int cos^2 t dt = pi", label("fg-tb", "start", 10)) + text(290, 130, "int_D dx^dy = area = pi", label("fg-ta", "start", 10));
    return FG.svg(inner, "A shaded unit disc with arrows around its boundary pointing counterclockwise and a label that its area is pi, and on the right the one-form x dy with exterior derivative dx wedge dy and the two integrals, the boundary integral of cosine squared over zero to two pi and the area integral, both equal to pi", { w: 480, h: 176 });
  })();
  FIGURES["differential-forms-wedge-product-exterior-derivative-pullback-generalized-stokes-theorem-and-the-poincare-lemma"] = [
    { section: "Key ideas", caption: "The de Rham complex of space: grad, curl and div are all the same operator d.", svg: deRhamComplex },
    { section: "Worked examples", caption: "Stokes on the unit disc: both sides equal pi.", svg: stokesDisc },
  ];
})();
