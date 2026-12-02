// Built-in topics (Mathematics, graduate, Differential geometry and manifolds, part 4): Riemannian metrics and curvature.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "riemannian-metrics-and-curvature-geodesics-christoffel-symbols-sectional-ricci-and-scalar-curvature-hopf-rinow-and-bonnet-myers",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Riemannian Metrics and Curvature: Geodesics, Christoffel Symbols, Sectional, Ricci and Scalar Curvature, Hopf-Rinow and Bonnet-Myers",
      keywords: ["riemannian metric tensor on a manifold", "length of a curve and riemannian distance", "geodesic equation and christoffel symbols", "riemann curvature tensor", "sectional curvature of a riemannian manifold", "ricci curvature and scalar curvature", "constant curvature spaces sphere euclidean hyperbolic", "poincare disc model of the hyperbolic plane metric", "hopf rinow theorem complete riemannian manifold", "bonnet myers theorem positive ricci curvature", "cartan hadamard theorem nonpositive curvature", "angle sum of a geodesic triangle and curvature", "exponential map and normal coordinates", "isometry and the isometry group of a riemannian manifold"],
      intro: [
        "A **Riemannian metric** is a smoothly varying inner product $g_p$ on each tangent space $T_pM$. It lets us measure lengths of curves $L(\\gamma)=\\int|\\gamma'|\\,dt$, angles, areas and volumes, and defines a distance $d(p,q)=\\inf L(\\gamma)$ making $M$ a metric space. Every smooth manifold admits a Riemannian metric (use a partition of unity), but only special manifolds admit especially nice ones.",
        "Locally shortest paths are **geodesics**: they solve $\\ddot x^k+\\Gamma^k_{ij}\\dot x^i\\dot x^j=0$, where the **Christoffel symbols** are built from derivatives of the metric. The failure of the geometry to be flat is measured by the **Riemann curvature tensor** and its contractions: **sectional curvature** (the Gaussian curvature of a $2$-plane), **Ricci curvature** and **scalar curvature**.",
        "This guide defines the metric, geodesics and curvature, works the round sphere and the hyperbolic plane in detail, and states the main global theorems: **Hopf-Rinow** (completeness), **Bonnet-Myers** (positive curvature forces compactness) and **Cartan-Hadamard** (nonpositive curvature gives contractible universal cover).",
      ],
      key: [
        "**Metric and distance.** $g=g_{ij}\\,dx^i\\,dx^j$ with $(g_{ij})$ symmetric positive definite. On $S^2$ with $(\\theta,\\varphi)$: $g=d\\theta^2+\\sin^2\\theta\\,d\\varphi^2$; on the hyperbolic disc: $g=\\frac{4(dx^2+dy^2)}{(1-r^2)^2}$. An **isometry** preserves $g$; $\\operatorname{Isom}(S^n)=O(n+1)$ of dimension $\\frac{n(n+1)}2$.",
        "**Christoffel symbols.** $\\Gamma^k_{ij}=\\frac12g^{kl}(\\partial_ig_{jl}+\\partial_jg_{il}-\\partial_lg_{ij})$. For the sphere the only nonzero ones are $\\Gamma^\\theta_{\\varphi\\varphi}=-\\sin\\theta\\cos\\theta$ and $\\Gamma^\\varphi_{\\theta\\varphi}=\\Gamma^\\varphi_{\\varphi\\theta}=\\cot\\theta$.",
        "**Geodesics.** Solutions of $\\ddot x^k+\\Gamma^k_{ij}\\dot x^i\\dot x^j=0$; they have constant speed and are locally length-minimizing. On the sphere: great circles ($\\theta''=\\sin\\theta\\cos\\theta\\,\\varphi'^2$, $\\varphi''=-2\\cot\\theta\\,\\theta'\\varphi'$); on the plane: straight lines; on a cylinder: helices; on the hyperbolic disc: circle arcs meeting the boundary at right angles.",
        "**Exponential map.** $\\exp_p(v)=\\gamma_v(1)$, the point reached by following the geodesic with initial velocity $v$. It is a local diffeomorphism near $0$, giving **normal coordinates** in which $g_{ij}=\\delta_{ij}-\\frac13R_{ikjl}x^kx^l+\\cdots$: curvature is the second-order deviation from flat.",
        "**Curvature tensor.** $R(X,Y)Z=\\nabla_X\\nabla_YZ-\\nabla_Y\\nabla_XZ-\\nabla_{[X,Y]}Z$ measures non-commutation of covariant derivatives. Symmetries cut down its components to $\\frac{n^2(n^2-1)}{12}$: $1$ in dimension $2$, $6$ in dimension $3$, $20$ in dimension $4$.",
        "**Sectional, Ricci, scalar.** $K(\\sigma)=\\frac{g(R(X,Y)Y,X)}{|X|^2|Y|^2-g(X,Y)^2}$ for the plane $\\sigma=\\operatorname{span}(X,Y)$; $\\operatorname{Ric}(Y,Y)=\\sum_iK(Y,e_i)$ and $s=\\operatorname{tr}\\operatorname{Ric}$. Constant curvature $\\kappa$: $\\operatorname{Ric}=(n-1)\\kappa g$ and $s=n(n-1)\\kappa$. For $S^n$ ($\\kappa=1$): $\\operatorname{Ric}=(n-1)g$; $S^2$: $s=2$, $S^3$: $6$, $S^4$: $12$.",
        "**Three model geometries.** Sphere $K=1$, plane $K=0$, hyperbolic space $K=-1$. A geodesic circle of radius $r$ has circumference $2\\pi\\sin r$, $2\\pi r$, $2\\pi\\sinh r$ respectively; at $r=1$: $5.287$, $6.283$, $7.384$. Positive curvature makes geodesics converge, negative makes them diverge.",
        "**Gauss-Bonnet.** For a closed surface $\\int_MK\\,dA=2\\pi\\chi(M)=2\\pi(2-2g)$; for a geodesic triangle the angle sum is $\\pi+\\int_TK\\,dA$. The octant triangle on the unit sphere has three right angles: $\\frac{3\\pi}2=\\pi+\\frac\\pi2$ ($\\text{area}=\\frac{4\\pi}8$) ✓. Hyperbolic triangles have angle sum $<\\pi$.",
        "**Global theorems.** **Hopf-Rinow:** a connected Riemannian manifold is metrically complete iff geodesics extend for all time iff closed bounded sets are compact; then any two points are joined by a minimizing geodesic. **Bonnet-Myers:** complete with $\\operatorname{Ric}\\ge(n-1)\\kappa g$, $\\kappa>0$, implies compact with $\\operatorname{diam}\\le\\pi/\\sqrt\\kappa$ and finite $\\pi_1$. **Cartan-Hadamard:** complete with $K\\le0$ implies $\\exp_p$ is a covering, so $\\tilde M\\cong\\mathbb R^n$.",
      ],
      theory: [
        "**Existence of metrics.** Choose local metrics (pullbacks of the Euclidean one in charts), and combine them with a partition of unity $\\sum\\rho_\\alpha g_\\alpha$; positive combinations of inner products are inner products. By Whitney or Nash, every Riemannian manifold even embeds isometrically in some $\\mathbb R^N$ (Nash).",
        "**Geodesics as critical points.** The energy $E(\\gamma)=\\frac12\\int|\\gamma'|^2dt$ has Euler-Lagrange equation $\\ddot x^k+\\Gamma^k_{ij}\\dot x^i\\dot x^j=0$. A minimizing curve of constant speed is a geodesic, but a geodesic need not minimize globally (the long way around a great circle).",
        "**Jacobi fields and curvature.** The variation field $J$ of a family of geodesics satisfies $J''+R(J,\\dot\\gamma)\\dot\\gamma=0$; on a surface of constant curvature $K$ with $J\\perp\\dot\\gamma$ this reads $J''+KJ=0$, so $|J|=\\sin(\\sqrt Kt)/\\sqrt K$ (converging for $K>0$), $t$ ($K=0$) and $\\sinh(\\sqrt{-K}t)/\\sqrt{-K}$ (diverging for $K<0$). That is the circumference formula above.",
        "**Proof idea of Hopf-Rinow.** Completeness of geodesics from $p$ shows $\\exp_p$ is defined on all of $T_pM$; Gauss's lemma implies radial geodesics minimize among nearby curves; a continuity argument on the set of reachable distances shows every point is $\\exp_p(v)$ with $|v|=d(p,q)$.",
        "**Proof idea of Bonnet-Myers.** If $d(p,q)>\\pi/\\sqrt\\kappa$ take a minimizing geodesic and variations $\\sin(\\pi t/\\ell)E_i(t)$ with parallel orthonormal $E_i$; the second variation of length, summed over $i=1,\\dots,n-1$, is at most $(n-1)\\frac\\ell2\\big(\\frac{\\pi^2}{\\ell^2}-\\kappa\\big)<0$ when $\\ell>\\pi/\\sqrt\\kappa$, contradicting minimality. So $\\operatorname{diam}\\le\\pi/\\sqrt\\kappa$.",
        "**Gauss's Theorema Egregium and intrinsic geometry.** Gaussian curvature is determined by the metric alone, so isometric surfaces (a plane and a cylinder, a catenoid and a helicoid) have the same $K$; a sphere ($K=1$) cannot be flattened without distortion, which is why every flat map of the Earth distorts.",
      ],
      proofs: [
        "**Christoffel symbols and geodesics of the sphere.** $g_{\\theta\\theta}=1$, $g_{\\varphi\\varphi}=\\sin^2\\theta$. $\\Gamma^\\theta_{\\varphi\\varphi}=\\frac12g^{\\theta\\theta}(-\\partial_\\theta g_{\\varphi\\varphi})=-\\sin\\theta\\cos\\theta$ and $\\Gamma^\\varphi_{\\theta\\varphi}=\\frac12g^{\\varphi\\varphi}\\partial_\\theta g_{\\varphi\\varphi}=\\frac{2\\sin\\theta\\cos\\theta}{2\\sin^2\\theta}=\\cot\\theta$ ✓. The equator $\\theta=\\frac\\pi2$, $\\varphi=t$ has $\\theta''=0=\\sin\\theta\\cos\\theta\\varphi'^2$ ✓ (since $\\cos\\frac\\pi2=0$). A latitude $\\theta_0\\ne\\frac\\pi2$ fails: $\\sin\\theta_0\\cos\\theta_0\\varphi'^2\\ne0$, so it is not a geodesic.",
        "**Curvature of the sphere.** $R_{\\theta\\varphi\\theta\\varphi}$ comes out as $\\sin^2\\theta$ (in the convention where $K=R_{\\theta\\varphi\\theta\\varphi}/\\det g$), so $K=\\frac{R_{\\theta\\varphi\\theta\\varphi}}{\\det g}=\\frac{\\sin^2\\theta}{\\sin^2\\theta}=1$. In dimension $n$ every $2$-plane has $K=1$, so $\\operatorname{Ric}=(n-1)g$ and $s=n(n-1)$ ($S^2$: $2$; $S^3$: $6$).",
        "**Circles in the three geometries.** The hyperbolic plane has metric $dr^2+\\sinh^2r\\,d\\varphi^2$: circumference $2\\pi\\sinh r$ and area $2\\pi(\\cosh r-1)$; at $r=1$: $7.384$ and $3.412$, versus $2\\pi=6.283$ and $\\pi=3.142$ in the plane, and $2\\pi\\sin1=5.287$ and $2\\pi(1-\\cos1)=2.89$ on the sphere ✓. Exponential growth of circles in $\\mathbb H^2$ is the signature of negative curvature.",
        "**Gauss-Bonnet check.** Torus: $\\chi=0$ so $\\int K\\,dA=0$ (flat torus ✓); genus $2$: $\\int K\\,dA=2\\pi(-2)=-4\\pi$ (hyperbolic surfaces have area $4\\pi$ when $K=-1$, matching $\\operatorname{area}=2\\pi(2g-2)$); sphere: $4\\pi\\cdot1=2\\pi\\cdot2$ ✓.",
        "**Bonnet-Myers sharpness.** The round $S^n$ has $\\operatorname{Ric}=(n-1)g$, $\\kappa=1$, and diameter exactly $\\pi$: equality holds (Cheng's theorem says equality forces the round sphere). The flat torus has $\\operatorname{Ric}=0$ and is compact, so positivity is sufficient but not necessary.",
      ],
      example: [
        "**General relativity.** Spacetime is a Lorentzian manifold satisfying Einstein's equation $\\operatorname{Ric}-\\frac12sg=8\\pi T$; light and free-falling bodies follow geodesics, and gravitational lensing is the convergence of geodesics under positive Ricci curvature.",
        "**Maps, shapes and graphics.** The Theorema Egregium proves no flat map of the Earth is distance-preserving; mesh processing computes discrete curvature for remeshing, and the geodesic distance underlies shape matching and robot motion planning.",
        "**Data and learning.** Hyperbolic embeddings represent trees and hierarchies with low distortion (exponential growth); optimization on spheres and manifolds uses Riemannian gradient descent, with curvature controlling convergence.",
      ],
      mistakes: [
        "Believing every geodesic is globally shortest: a great circle arc longer than $\\pi$ is a geodesic but not minimizing; geodesics minimize only up to the cut locus.",
        "Confusing the metric $g$ (a tensor you can choose freely) with curvature (determined by $g$): a non-flat $g$ cannot be made flat by a coordinate change.",
        "Forgetting completeness in Bonnet-Myers or Hopf-Rinow: the open disc with the flat metric is not complete and has geodesics that leave in finite time.",
        "Mixing conventions: the sign of $R$ and the index order differ between books; always check with the sphere having $K=+1$.",
        "Treating scalar curvature as determining the geometry: it is one number per point; there are manifolds with $s>0$ and negative sectional curvatures in some planes.",
      ],
      formulas: [
        "$\\Gamma^k_{ij}=\\frac12g^{kl}(\\partial_ig_{jl}+\\partial_jg_{il}-\\partial_lg_{ij})$; geodesic: $\\ddot x^k+\\Gamma^k_{ij}\\dot x^i\\dot x^j=0$",
        "$K=\\frac{g(R(X,Y)Y,X)}{|X|^2|Y|^2-g(X,Y)^2}$; $\\operatorname{Ric}=(n-1)\\kappa g$, $s=n(n-1)\\kappa$ for constant curvature",
        "circle circumference $2\\pi\\sin r,\\,2\\pi r,\\,2\\pi\\sinh r$; $\\int_MK\\,dA=2\\pi\\chi(M)$",
        "Bonnet-Myers: $\\operatorname{Ric}\\ge(n-1)\\kappa g>0\\Rightarrow\\operatorname{diam}\\le\\pi/\\sqrt\\kappa$; Cartan-Hadamard: $K\\le0\\Rightarrow\\tilde M\\cong\\mathbb R^n$",
      ],
      deep: {
        intro: [
          "**Comparison geometry and rigidity.** Rauch and Toponogov comparison theorems bound distances and Jacobi fields by those of constant-curvature models; sphere theorems (Berger, Brendle-Schoen) show that strong pinching of sectional curvature forces a manifold to be a sphere.",
          "**Ricci flow.** Hamilton's flow $\\partial_tg=-2\\operatorname{Ric}$ smooths a metric toward constant curvature; Perelman used it, with surgery, to prove the Poincare and Thurston geometrization conjectures. Einstein metrics ($\\operatorname{Ric}=\\lambda g$) are its fixed points up to scaling.",
        ],
        key: [
          "**Comparison theorems** bound geometry by constant-curvature models.",
          "**Ricci flow** evolves the metric by $-2\\operatorname{Ric}$; Perelman proved geometrization with it.",
          "**Einstein metrics** satisfy $\\operatorname{Ric}=\\lambda g$.",
        ],
        example: [
          "**Ricci flow on $S^2$.** The round sphere of radius $r$ shrinks with $r^2(t)=r_0^2-2(n-1)t$; for $n=2$ it disappears at $t=r_0^2/2$.",
          "**Einstein manifolds.** The round sphere has $\\lambda=n-1$; Calabi-Yau manifolds are Ricci-flat ($\\lambda=0$).",
          "**Pinching.** A sphere theorem: $\\frac14<K\\le1$ implies $M$ is homeomorphic to the sphere (Rauch, Berger, Klingenberg).",
        ],
        mistakes: [
          "Using Ricci flow without surgery on arbitrary $3$-manifolds, where singularities form.",
          "Confusing Einstein with constant curvature (the product $S^2\\times S^2$ is Einstein but not constant curvature).",
          "Treating the pinching constant $\\frac14$ as sharp for diffeomorphism rather than homeomorphism type.",
        ],
        formulas: [
          "$\\partial_tg=-2\\operatorname{Ric}$ (Ricci flow); $\\operatorname{Ric}=\\lambda g$ (Einstein)",
          "round sphere under Ricci flow: $r^2(t)=r_0^2-2(n-1)t$",
          "$\\frac14<K\\le1\\Rightarrow M\\approx S^n$",
        ],
      },
      quiz: [
        mc("Basics", "A Riemannian metric is", "a smoothly varying inner product on tangent spaces", ["a distance between manifolds", "a chart", "a vector field"], "It gives lengths and angles."),
        mc("Basics", "Geodesics on the round sphere are", "great circles", ["all circles", "latitudes", "straight lines in the sphere"], "They are the locally shortest paths."),
        mc("Key ideas", "The geodesic equation is", "$\\ddot x^k+\\Gamma^k_{ij}\\dot x^i\\dot x^j=0$", ["$\\ddot x=0$ always", "$\\dot x^k=\\Gamma^k$", "$x^k=\\Gamma_{ij}$"], "Christoffel symbols encode the metric's derivatives."),
        mc("Key ideas", "A round $S^2$ has Gaussian curvature", "$1$", ["$0$", "$-1$", "$2$"], "$K=\\sin^2\\theta/\\sin^2\\theta=1$."),
        mc("Worked examples", "The Ricci curvature of the unit $S^3$ is", "$2g$", ["$g$", "$3g$", "$0$"], "$(n-1)g$ with $n=3$."),
        mc("Worked examples", "A geodesic triangle with three right angles on the unit sphere has area", "$\\pi/2$", ["$\\pi$", "$4\\pi$", "$0$"], "Angle sum $\\frac{3\\pi}2=\\pi+\\text{area}$."),
        mc("Worked examples", "The circumference of a hyperbolic circle of radius $r$ is", "$2\\pi\\sinh r$", ["$2\\pi r$", "$2\\pi\\sin r$", "$\\pi r^2$"], "It grows exponentially."),
        mc("Theory and proofs", "Hopf-Rinow says a connected manifold is metrically complete iff", "geodesics extend for all time", ["it is compact", "it is flat", "its curvature is positive"], "Then minimizing geodesics exist between any two points."),
        mc("Theory and proofs", "Bonnet-Myers requires", "completeness and $\\operatorname{Ric}\\ge(n-1)\\kappa g$ with $\\kappa>0$", ["only $K=0$", "only compactness", "negative curvature"], "It gives compactness and $\\operatorname{diam}\\le\\pi/\\sqrt\\kappa$."),
        mc("Theory and proofs", "Jacobi fields on a surface of constant curvature $K$ satisfy", "$J''+KJ=0$", ["$J''=0$ always", "$J'=KJ$", "$J=K$"], "Sine, linear, or hyperbolic sine growth."),
        mc("Common mistakes", "A geodesic on a sphere longer than a half great circle", "is still a geodesic but not minimizing", ["is not a geodesic", "is minimizing", "does not exist"], "Geodesics minimize only locally."),
        mc("Common mistakes", "The open flat disc is not complete because", "geodesics leave it in finite time", ["it is curved", "it is compact", "it has no metric"], "Completeness fails."),
        mc("Common mistakes", "The Cartan-Hadamard theorem requires", "complete with $K\\le0$", ["compact with $K>0$", "any metric", "$K\\equiv1$"], "Then the universal cover is $\\mathbb R^n$.", true),
        mc("Quick reference", "The Riemann curvature tensor in dimension $4$ has how many independent components?", "$20$", ["$6$", "$16$", "$10$"], "$\\frac{n^2(n^2-1)}{12}=20$."),
        mc("Quick reference", "Gauss-Bonnet for a closed surface: $\\int K\\,dA=$", "$2\\pi\\chi$", ["$\\chi$", "$4\\pi$", "$0$ always"], "Topological invariant."),
      ],
    },
  );

  // ---- Figures: circles in three geometries; triangle angle sums. ----
  const circleFig = (() => {
    let inner = text(240, 14, "Circumference / (2 pi) of a geodesic circle of radius r", label("fg-ta", "middle", 12));
    const ox = 60; const oy = 150; const sx = 130; const sy = 28;
    inner += line(ox, oy, ox + 2.2 * sx, oy, "fg-axis") + line(ox, oy, ox, 26, "fg-axis");
    const cur = (f, k) => { let d = ""; for (let i = 0; i <= 80; i += 1) { const r = (i / 80) * 2.1; d += `${i === 0 ? "M" : "L"}${FG.n(ox + r * sx)},${FG.n(oy - f(r) * sy)} `; } return path(d, k); };
    inner += cur(Math.sinh, "fg-c") + cur((r) => r, "fg-b") + cur(Math.sin, "fg-a");
    inner += text(ox + 2.2 * sx + 8, 44, "sinh r: K = -1", label("fg-tc", "start", 10)) + text(ox + 2.2 * sx + 8, 58, "(7.38 at r=1)", label("fg-tc", "start", 9)) + text(ox + 2.2 * sx + 8, 90, "r: K = 0", label("fg-tb", "start", 10)) + text(ox + 2.2 * sx + 8, 104, "(6.28)", label("fg-tb", "start", 9)) + text(ox + 2.2 * sx + 8, 130, "sin r: K = +1", label("fg-ta", "start", 10)) + text(ox + 2.2 * sx + 8, 144, "(5.29)", label("fg-ta", "start", 9));
    inner += line(ox + sx, oy - 3, ox + sx, oy + 3, "fg-axis") + text(ox + sx, oy + 14, "r = 1", label("fg-tm", "middle", 9)) + text(ox + sx * 1.9, 170, "radius r", label("fg-tm", "middle", 10));
    return FG.svg(inner, "Three curves of circumference over two pi against radius r: a red curve for hyperbolic sinh r growing fastest, a straight blue line for the plane, and a green sin r curve for the sphere that turns over, with the values at radius one equal to 7.38, 6.28 and 5.29 for curvature minus one, zero and plus one", { w: 480, h: 176 });
  })();
  const triFig = (() => {
    let inner = text(240, 14, "Angle sum of a geodesic triangle = pi + integral of K", label("fg-ta", "middle", 12));
    inner += path("M40,130 L140,130 L90,50 Z", "fg-b") + text(90, 148, "plane: 180", label("fg-tb", "middle", 10)) + text(90, 162, "K = 0", label("fg-tm", "middle", 10));
    inner += path("M190,130 Q240,100 290,130 Q250,60 240,48 Q230,60 190,130 Z", "fg-a") + text(240, 148, "sphere: > 180", label("fg-ta", "middle", 10)) + text(240, 162, "octant: 3 x 90 = 270", label("fg-tm", "middle", 10));
    inner += path("M340,130 Q390,112 440,130 Q398,92 390,56 Q382,92 340,130 Z", "fg-c") + text(390, 148, "hyperbolic: < 180", label("fg-tc", "middle", 10)) + text(390, 162, "K = -1", label("fg-tm", "middle", 10));
    return FG.svg(inner, "Three triangles side by side: a straight-sided triangle in the plane with angle sum 180 degrees, a bulging triangle on the sphere whose angle sum exceeds 180 degrees with the octant having three right angles totalling 270 degrees, and a concave triangle in the hyperbolic plane with angle sum less than 180 degrees", { w: 480, h: 176 });
  })();
  FIGURES["riemannian-metrics-and-curvature-geodesics-christoffel-symbols-sectional-ricci-and-scalar-curvature-hopf-rinow-and-bonnet-myers"] = [
    { section: "Key ideas", caption: "Positive curvature shrinks circles, negative curvature makes them grow exponentially.", svg: circleFig },
    { section: "Worked examples", caption: "Angle sums of geodesic triangles reveal the sign of the curvature.", svg: triFig },
  ];
})();
