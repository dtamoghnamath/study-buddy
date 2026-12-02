// Built-in topics (Mathematics, graduate, Differential geometry and manifolds, part 5): connections and parallel transport.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "connections-and-parallel-transport-covariant-derivative-levi-civita-connection-holonomy-and-gauge-theory",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Connections and Parallel Transport: the Covariant Derivative, the Levi-Civita Connection, Holonomy and Gauge Theory",
      keywords: ["covariant derivative of a vector field along another", "connection on a vector bundle", "levi civita connection torsion free and metric compatible", "koszul formula for the levi civita connection", "parallel transport along a curve", "holonomy group of a connection", "holonomy of parallel transport on a sphere equals enclosed area", "foucault pendulum rotation and holonomy", "ambrose singer theorem and curvature", "connection one form and curvature two form", "gauge theory and the aharonov bohm phase", "berger classification of holonomy groups"],
      intro: [
        "Differentiating a vector field $Y$ along a direction $X$ on a manifold is not canonical: tangent spaces at different points are different vector spaces, so $Y(q)-Y(p)$ makes no sense. A **connection** $\\nabla$ supplies the missing rule: $\\nabla_XY$ is the rate of change of $Y$ in the direction $X$ relative to a notion of 'constant' vector fields. It generalizes the directional derivative of calculus and works on any vector bundle.",
        "A connection lets you **parallel transport** a vector along a curve by solving a linear ODE. On a curved manifold the result depends on the path: transporting a vector around a closed loop rotates it by the **holonomy**. This path-dependence is exactly what **curvature** measures, which is how curvature appears in general relativity (tidal effects), in the Foucault pendulum, and in gauge theory (the electromagnetic field strength).",
        "This guide defines connections and the Levi-Civita connection of a Riemannian metric, constructs parallel transport and holonomy with the sphere as the key example, relates curvature to holonomy through the Ambrose-Singer theorem, and connects the picture to gauge theory.",
      ],
      key: [
        "**Connection axioms.** $\\nabla_XY$ is $C^\\infty$-linear in $X$, additive in $Y$, and satisfies the Leibniz rule $\\nabla_X(fY)=(Xf)Y+f\\nabla_XY$. In coordinates $\\nabla_{\\partial_i}\\partial_j=\\Gamma^k_{ij}\\partial_k$, so $(\\nabla_XY)^k=X(Y^k)+\\Gamma^k_{ij}X^iY^j$. The Christoffel symbols are not a tensor: they change under coordinate changes and can vanish at a point.",
        "**Torsion and metric compatibility.** Torsion $T(X,Y)=\\nabla_XY-\\nabla_YX-[X,Y]$. A connection is metric if $X\\,g(Y,Z)=g(\\nabla_XY,Z)+g(Y,\\nabla_XZ)$. **Levi-Civita theorem:** a Riemannian manifold has a unique torsion-free metric connection, given by $\\Gamma^k_{ij}=\\frac12g^{kl}(\\partial_ig_{jl}+\\partial_jg_{il}-\\partial_lg_{ij})$ (Koszul formula).",
        "**Polar coordinates in the flat plane.** $g=dr^2+r^2d\\theta^2$ gives $\\Gamma^r_{\\theta\\theta}=-r$ and $\\Gamma^\\theta_{r\\theta}=\\Gamma^\\theta_{\\theta r}=\\frac1r$. Although these are nonzero the curvature is $0$: the Christoffel symbols depend on the coordinates, curvature does not.",
        "**Parallel transport.** A vector field $V$ along a curve $\\gamma$ is parallel if $\\nabla_{\\gamma'}V=0$; in coordinates $\\dot V^k+\\Gamma^k_{ij}\\dot\\gamma^iV^j=0$, a linear ODE, so for each $\\gamma$ there is a linear map $P_\\gamma:T_{\\gamma(0)}M\\to T_{\\gamma(1)}M$ (an isometry for a metric connection). A **geodesic** is a curve whose velocity is parallel: $\\nabla_{\\gamma'}\\gamma'=0$.",
        "**Curvature as holonomy.** $R(X,Y)=[\\nabla_X,\\nabla_Y]-\\nabla_{[X,Y]}$. Transporting $V$ around the small parallelogram with edges $\\varepsilon X,\\varepsilon Y$ changes it by $-\\varepsilon^2R(X,Y)V+o(\\varepsilon^2)$. The connection is **flat** ($R=0$) iff parallel transport is locally path-independent, iff there are local parallel frames.",
        "**Holonomy group.** $\\operatorname{Hol}_p=\\{P_\\gamma:\\gamma\\text{ a loop at }p\\}\\subset O(T_pM)$. For a generic Riemannian metric on an oriented $n$-manifold it is $SO(n)$; reductions are rare and important: $U(n)$ (Kahler), $SU(n)$ (Calabi-Yau, Ricci flat), $Sp(n)$ (hyperkahler), $G_2$ (dimension $7$), $\\operatorname{Spin}(7)$ (dimension $8$) (Berger's list).",
        "**The sphere.** Transport a vector around the latitude at colatitude $\\theta_0$: the angle by which it has turned relative to its start is $2\\pi(1-\\cos\\theta_0)$, equal to the **area enclosed** (a spherical cap has area $2\\pi(1-\\cos\\theta_0)$, $K=1$). At $\\theta_0=\\frac\\pi3$: $\\pi$; at $\\theta_0=\\frac\\pi6$: $0.842$ rad $=48.2^\\circ$; on the equator: $2\\pi\\equiv0$ (a geodesic loop). For the octant triangle: $\\frac\\pi2$.",
        "**Foucault pendulum.** The plane of a pendulum at latitude $\\phi$ is parallel transported around the circle of latitude as the Earth rotates, so it turns by $2\\pi\\sin\\phi$ per day: $0^\\circ$ at the equator, $271^\\circ$ per day at Paris ($48.85^\\circ$N, period about $31.9$ hours), $360^\\circ$ at the pole (period $24$ h). Same formula as above with $\\theta_0=\\frac\\pi2-\\phi$.",
        "**Gauge theory.** In a vector bundle with local frame, $\\nabla=d+A$ with a connection $1$-form $A$ (matrix valued), curvature $F=dA+A\\wedge A$, and Bianchi identity $d_AF=0$. For $U(1)$: $A$ is the electromagnetic potential, $F=dA$ the field, and the holonomy of a loop is the phase $e^{iq\\oint A}$: the Aharonov-Bohm effect.",
      ],
      theory: [
        "**Existence of connections.** Locally $\\nabla=d$ in a trivialization is a connection; patch with a partition of unity (the set of connections is an affine space modeled on $\\Omega^1(\\operatorname{End}E)$). Two connections differ by a tensor, $A=\\nabla'-\\nabla$, which is why the Christoffel symbols of two coordinate systems differ by an inhomogeneous term.",
        "**Proof of Levi-Civita (Koszul).** Metric compatibility cyclically permuted and torsion-freeness give $2g(\\nabla_XY,Z)=X g(Y,Z)+Yg(X,Z)-Zg(X,Y)+g([X,Y],Z)-g([X,Z],Y)-g([Y,Z],X)$. The right side defines $\\nabla_XY$ uniquely since $g$ is nondegenerate. In coordinates all brackets vanish and this gives the formula for $\\Gamma$.",
        "**Parallel transport is a linear ODE.** For $\\dot V=-A(\\dot\\gamma)V$ solutions exist for all time and are unique; $P_\\gamma$ is a linear isomorphism, an isometry if $\\nabla g=0$ because $\\frac d{dt}g(V,W)=g(\\nabla V,W)+g(V,\\nabla W)=0$. The path-ordered exponential solves it: $P_\\gamma=\\mathcal P\\exp(-\\int A)$.",
        "**Ambrose-Singer theorem.** The Lie algebra of $\\operatorname{Hol}_p$ is spanned by the curvature endomorphisms $P_\\gamma^{-1}R(X,Y)P_\\gamma$ over all paths $\\gamma$ from $p$. In particular, on a simply connected manifold the connection is flat iff the holonomy is trivial, and curvature in a plane produces rotation in that plane.",
        "**Bianchi identities.** The first: $R(X,Y)Z+R(Y,Z)X+R(Z,X)Y=0$ (torsion-free); the second: $d_\\nabla R=0$. Contractions of the second give $\\operatorname{div}\\operatorname{Ric}=\\frac12ds$, so Einstein's tensor $G=\\operatorname{Ric}-\\frac12sg$ is divergence free, the origin of energy conservation in general relativity.",
        "**Curvature from the connection form.** With a local frame $e_a$, $\\nabla e_a=\\omega^b{}_a\\,e_b$ and the curvature $2$-form is $\\Omega=d\\omega+\\omega\\wedge\\omega$ (Cartan structure equation). For $S^2$ with frame $e_1=\\partial_\\theta$, $e_2=\\frac1{\\sin\\theta}\\partial_\\varphi$ one finds $\\omega^2{}_1=\\cos\\theta\\,d\\varphi$ and $\\Omega=-\\sin\\theta\\,d\\theta\\wedge d\\varphi=-dA$ (the area form).",
      ],
      proofs: [
        "**Polar Christoffel symbols.** $g_{rr}=1$, $g_{\\theta\\theta}=r^2$. $\\Gamma^r_{\\theta\\theta}=-\\frac12\\partial_rg_{\\theta\\theta}=-r$; $\\Gamma^\\theta_{r\\theta}=\\frac1{2r^2}\\partial_rg_{\\theta\\theta}=\\frac1r$ ✓. Then $\\nabla_{\\partial_\\theta}\\partial_\\theta=-r\\partial_r$: the acceleration of motion on a circle points toward the centre, as it should.",
        "**Holonomy on a latitude.** Along $\\theta=\\theta_0$, $\\varphi=t$, the parallel equation for the components $(a,b)$ in the orthonormal frame $(e_1,e_2)$ becomes $\\dot a=\\cos\\theta_0\\,b$, $\\dot b=-\\cos\\theta_0\\,a$ (using $\\Gamma^\\varphi_{\\theta\\varphi}=\\cot\\theta$ and $|\\partial_\\varphi|=\\sin\\theta$), a rotation at rate $\\cos\\theta_0$. After $t=2\\pi$ the vector has rotated by $2\\pi\\cos\\theta_0$ relative to the frame; the frame itself turned once, so the net holonomy is $2\\pi-2\\pi\\cos\\theta_0=2\\pi(1-\\cos\\theta_0)=\\text{area}$ ✓.",
        "**Octant loop.** Start at the north pole with vector pointing along the meridian toward $\\varphi=0$; go down to the equator (geodesic), along the equator by $\\frac\\pi2$, up the meridian back to the pole. Each leg is a geodesic so the vector keeps a fixed angle with the tangent: after the loop it has turned by $\\frac\\pi2$, equal to the enclosed area $\\frac{4\\pi}8$ ✓ and to the angle excess $\\frac{3\\pi}2-\\pi$.",
        "**Foucault.** $\\theta_0=\\frac\\pi2-\\phi$ so $1-\\cos\\theta_0=1-\\sin\\phi$ and the holonomy angle is $2\\pi(1-\\sin\\phi)$; the pendulum plane's rotation relative to the Earth is the Earth's turn $2\\pi$ minus that, $2\\pi\\sin\\phi$ per day: at $\\phi=30^\\circ$, $180^\\circ$ (period $48$ h); at $60^\\circ$, $312^\\circ$ ($27.7$ h).",
        "**Flat check in polar coordinates.** Transport $V=a\\partial_r+b\\partial_\\theta$ around the circle $r=1$, $\\gamma(t)=(1,t)$: $\\dot a-b=0$ (from $\\Gamma^r_{\\theta\\theta}=-r$) and $\\dot b+a=0$ (from $\\Gamma^\\theta_{\\theta r}=\\frac1r$), so $a=\\cos t$, $b=-\\sin t$ and $a^2+b^2=1$ is constant ✓. In the rotating frame the vector turns by $-t$, exactly undoing the frame's own turn, so after one loop $V$ returns to itself: holonomy $0$, as the plane is flat.",
      ],
      example: [
        "**General relativity.** Free particles follow geodesics of the Levi-Civita connection; the Riemann tensor gives tidal forces (geodesic deviation); gyroscope precession (geodetic and frame-dragging effects measured by Gravity Probe B) is parallel transport along the orbit.",
        "**Particle physics.** The Standard Model is a gauge theory with connections for $U(1)\\times SU(2)\\times SU(3)$; the field strengths are curvatures, and the Wilson loop is a holonomy. The Aharonov-Bohm phase is observed with electrons circling a solenoid where $F=0$ but the holonomy is not.",
        "**Robotics and graphics.** Parallel transport defines consistent frames along curves (Bishop frames) and on meshes; the holonomy of rolling a ball or turning a cat (falling cat problem) explains how changing shape alone can produce rotation.",
      ],
      mistakes: [
        "Treating Christoffel symbols as tensors, or concluding a space is curved because they are nonzero (polar coordinates in the plane).",
        "Assuming parallel transport is path independent: on a curved manifold different paths give different results, which is what curvature means.",
        "Mixing the holonomy of a loop with its angle excess on a different surface: the formula holds for the transported vector relative to the loop in the geodesic-triangle sense, with the sign fixed by orientation.",
        "Assuming a connection must come from a metric: general connections can have torsion or fail to preserve any inner product.",
        "Believing flat means globally trivial: the flat torus has trivial local holonomy but the Moebius-band connection can have nontrivial global holonomy ($\\pm1$) because the manifold is not simply connected.",
      ],
      formulas: [
        "$(\\nabla_XY)^k=X(Y^k)+\\Gamma^k_{ij}X^iY^j$; $T(X,Y)=\\nabla_XY-\\nabla_YX-[X,Y]$; $\\nabla g=0$",
        "parallel: $\\dot V^k+\\Gamma^k_{ij}\\dot\\gamma^iV^j=0$; geodesic: $\\nabla_{\\gamma'}\\gamma'=0$; $R(X,Y)=[\\nabla_X,\\nabla_Y]-\\nabla_{[X,Y]}$",
        "sphere: holonomy of a loop $=$ enclosed area $=2\\pi(1-\\cos\\theta_0)$ for a latitude; Foucault: $2\\pi\\sin\\phi$ per day",
        "gauge: $\\nabla=d+A$, $F=dA+A\\wedge A$, $d_AF=0$; $U(1)$ holonomy $e^{iq\\oint A}$",
      ],
      deep: {
        intro: [
          "**Principal bundles and Chern-Weil.** A connection on a principal $G$-bundle $P\\to M$ is a $\\mathfrak g$-valued $1$-form on $P$ giving horizontal lifts; vector-bundle connections are associated. Invariant polynomials of the curvature give closed forms whose cohomology classes, the characteristic classes, do not depend on the connection: $c_1$ of a line bundle is $\\frac i{2\\pi}[F]$.",
          "**Yang-Mills and instantons.** The Yang-Mills functional $\\int|F|^2$ has critical points $d_A\\ast F=0$; self-dual solutions on $\\mathbb R^4$ (instantons, characterized by $\\int\\operatorname{tr}F\\wedge F\\in\\mathbb Z$) led Donaldson to invariants of smooth $4$-manifolds and the existence of exotic $\\mathbb R^4$'s.",
        ],
        key: [
          "**Principal bundles:** connections are equivariant horizontal distributions.",
          "**Chern-Weil:** curvature gives characteristic classes, e.g. $c_1=\\frac i{2\\pi}[F]$.",
          "**Instantons:** self-dual Yang-Mills solutions with integer topological charge.",
        ],
        example: [
          "**Dirac monopole.** On $S^2$ the line bundle with $\\int_{S^2}\\frac F{2\\pi}=n$ has Chern number $n\\in\\mathbb Z$; Dirac quantization of magnetic charge.",
          "**Hopf bundle.** $S^3\\to S^2$ with connection from the round metric has Chern number $\\pm1$.",
          "**BPST instanton.** On $S^4$, the $SU(2)$ instanton has $\\frac1{8\\pi^2}\\int\\operatorname{tr}F\\wedge F=1$.",
        ],
        mistakes: [
          "Confusing the Chern class (cohomology) with the curvature form (a representative, connection dependent).",
          "Assuming instanton numbers can be fractional on closed manifolds.",
          "Treating the curvature of a connection on a trivial bundle as automatically zero: $F=dA+A\\wedge A$ may be nonzero.",
        ],
        formulas: [
          "$c_1(L)=\\frac i{2\\pi}[F]$; Dirac: $\\int_{S^2}\\frac F{2\\pi}\\in\\mathbb Z$",
          "$d_A\\ast F=0$ (Yang-Mills); $F=\\ast F$ (instanton)",
          "$k=\\frac1{8\\pi^2}\\int\\operatorname{tr}(F\\wedge F)\\in\\mathbb Z$",
        ],
      },
      quiz: [
        mc("Basics", "A connection $\\nabla$ lets you", "differentiate vector fields along vector fields", ["integrate functions", "multiply vector fields", "define a metric"], "It compares nearby tangent spaces."),
        mc("Basics", "Parallel transport along a curve is obtained by solving", "a linear ODE", ["an integral equation of the first kind", "a polynomial equation", "nothing: it is automatic"], "$\\nabla_{\\gamma'}V=0$."),
        mc("Key ideas", "The Levi-Civita connection is the unique connection that is", "torsion free and metric compatible", ["flat and metric", "torsion free only", "constant"], "Koszul formula."),
        mc("Key ideas", "Christoffel symbols", "are not tensors", ["are always zero", "are tensors", "are the curvature"], "They depend on coordinates."),
        mc("Worked examples", "Transporting a vector around a latitude at colatitude $\\theta_0$ rotates it by", "$2\\pi(1-\\cos\\theta_0)$", ["$2\\pi\\cos\\theta_0$", "$\\theta_0$", "$0$"], "Equals the enclosed area."),
        mc("Worked examples", "The holonomy around the octant triangle on the unit sphere is", "$\\pi/2$", ["$\\pi$", "$3\\pi/2$", "$0$"], "Area $\\frac{4\\pi}8$."),
        mc("Worked examples", "The Foucault pendulum at the north pole rotates", "$360^\\circ$ per day", ["$0^\\circ$ per day", "$180^\\circ$ per day", "$90^\\circ$ per day"], "$2\\pi\\sin90^\\circ$."),
        mc("Theory and proofs", "The Ambrose-Singer theorem says the holonomy algebra is generated by", "the curvature transported along paths", ["the torsion", "the metric only", "the Christoffel symbols at one point"], "Curvature produces holonomy."),
        mc("Theory and proofs", "A metric connection preserves lengths because", "$\\frac d{dt}g(V,W)=0$ for parallel $V,W$", ["it is flat", "$\\Gamma=0$", "it is torsion free"], "That is metric compatibility."),
        mc("Theory and proofs", "The curvature $2$-form of a connection form $\\omega$ is", "$d\\omega+\\omega\\wedge\\omega$", ["$d\\omega$ only", "$\\omega\\wedge\\omega$ only", "$\\omega+d\\omega$"], "Cartan's structure equation."),
        mc("Common mistakes", "Nonzero Christoffel symbols in polar coordinates on the plane mean", "nothing about curvature", ["the plane is curved", "the metric is wrong", "the plane is not flat"], "The curvature is $0$."),
        mc("Common mistakes", "On a curved manifold parallel transport is", "path dependent", ["path independent", "the identity", "undefined"], "That is curvature."),
        mc("Common mistakes", "The holonomy of a generic Riemannian metric on an oriented $n$-manifold is", "$SO(n)$", ["$U(n)$", "trivial", "$SU(n)$"], "Smaller holonomy is special.", true),
        mc("Quick reference", "In gauge theory the field strength is the", "curvature $F=dA+A\\wedge A$", ["potential $A$", "metric", "torsion"], "Maxwell: $F=dA$."),
        mc("Quick reference", "The Aharonov-Bohm phase is the holonomy", "$e^{iq\\oint A}$", ["$e^{iqF}$", "$q\\oint F$", "$1$"], "Even where $F=0$."),
      ],
    },
  );

  // ---- Figures: holonomy on the sphere (octant); Foucault rotation vs latitude. ----
  const octant = (() => {
    let inner = text(240, 14, "Parallel transport around the octant: the vector turns by pi/2", label("fg-ta", "middle", 12));
    inner += circle(150, 92, 60, "fg-fill-a");
    inner += path("M150,32 Q172,60 210,92 Q172,100 150,92 Q150,70 150,32 Z", "fg-b");
    inner += circle(150, 32, 3.5, "fg-fill-c") + text(150, 22, "N", label("fg-tc", "middle", 10)) + text(222, 96, "equator", label("fg-tm", "start", 9));
    inner += arrow(154, 40, 168, 44, "fg-c") + text(176, 40, "v", label("fg-tc", "start", 9));
    inner += arrow(194, 84, 204, 72, "fg-c") + text(210, 70, "v turned", label("fg-tc", "start", 9));
    inner += text(290, 60, "three right angles: 270 total", label("fg-t", "start", 10)) + text(290, 80, "angle excess = 270 - 180 = 90", label("fg-ta", "start", 10)) + text(290, 100, "area = 4 pi / 8 = pi/2", label("fg-tb", "start", 10)) + text(290, 120, "holonomy = area = pi/2", label("fg-tc", "start", 11));
    return FG.svg(inner, "A sphere with a shaded octant triangle running from the north pole down a meridian to the equator, a quarter of the way along the equator and back up another meridian, with a vector at the start and the same vector after transport turned by ninety degrees, and text saying the three angles are right angles, the angle excess and the enclosed area are both pi over two and equal the holonomy", { w: 480, h: 176 });
  })();
  const foucault = (() => {
    let inner = text(240, 14, "Foucault pendulum: rotation per day = 360 deg x sin(latitude)", label("fg-ta", "middle", 12));
    const ox = 60; const oy = 140; const sx = 4; const sy = 0.28;
    inner += line(ox, oy, ox + 90 * sx, oy, "fg-axis") + line(ox, oy, ox, 26, "fg-axis");
    let d = ""; for (let lat = 0; lat <= 90; lat += 2) d += `${lat === 0 ? "M" : "L"}${FG.n(ox + lat * sx)},${FG.n(oy - 360 * Math.sin((lat * Math.PI) / 180) * sy)} `;
    inner += path(d, "fg-a");
    [[0, "equator 0"], [30, "30 N = 180"], [48.85, "Paris = 271"], [90, "pole = 360"]].forEach(([lat, t], k) => { const v = 360 * Math.sin((lat * Math.PI) / 180); inner += circle(ox + lat * sx, oy - v * sy, 3.5, "fg-fill-c") + text(ox + lat * sx + (k === 3 ? -6 : 6), oy - v * sy - (k === 0 ? -14 : 6), t, label("fg-tc", k === 3 ? "end" : "start", 10)); });
    inner += text(ox + 45 * sx, oy + 16, "latitude (degrees)", label("fg-tm", "middle", 10)) + text(ox + 6, 40, "deg/day", label("fg-tm", "start", 9));
    inner += text(430, 70, "holonomy of the", label("fg-t", "end", 10)) + text(430, 84, "latitude circle", label("fg-t", "end", 10));
    return FG.svg(inner, "A sine curve of the daily rotation of a Foucault pendulum plane against latitude from the equator to the pole, rising from 0 degrees at the equator through 180 degrees at latitude 30 and 271 degrees at Paris to 360 degrees at the pole", { w: 480, h: 176 });
  })();
  FIGURES["connections-and-parallel-transport-covariant-derivative-levi-civita-connection-holonomy-and-gauge-theory"] = [
    { section: "Key ideas", caption: "Parallel transport around the octant turns a vector by a quarter turn, the area of the loop.", svg: octant },
    { section: "Worked examples", caption: "The Foucault pendulum's daily rotation is the holonomy of the circle of latitude.", svg: foucault },
  ];
})();
