// Built-in topics (Mathematics, graduate, Differential geometry and manifolds, part 2): tangent bundles and vector fields.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "tangent-bundles-and-vector-fields-derivations-flows-lie-bracket-frobenius-theorem-and-the-hairy-ball-theorem",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Tangent Bundles and Vector Fields: Derivations, Flows, the Lie Bracket, Frobenius and the Hairy Ball Theorem",
      keywords: ["frobenius theorem", "poincare hopf theorem", "tangent space as derivations at a point", "tangent bundle tm of a manifold", "differential or pushforward of a smooth map", "vector field as a section of the tangent bundle", "flow of a vector field and integral curves", "lie bracket of vector fields", "lie derivative of a vector field", "frobenius theorem on involutive distributions", "hairy ball theorem", "poincare hopf index theorem", "parallelizable manifolds s1 s3 s7", "vector bundle and its sections"],
      intro: [
        "At each point $p$ of a manifold $M$ the **tangent space** $T_pM$ is the vector space of velocities of curves through $p$: an $n$-dimensional linear approximation of the manifold. Assembling all tangent spaces gives the **tangent bundle** $TM$, itself a smooth manifold of dimension $2n$. A **vector field** is a smooth choice of tangent vector at every point, a section of $TM$; it is also an ordinary differential equation on $M$, whose solutions are the **integral curves** and whose **flow** moves points around.",
        "Two facts organize the subject. First, vector fields are **derivations** of the algebra of smooth functions, so they can be commuted: the **Lie bracket** $[X,Y]=XY-YX$ measures failure of the flows to commute and makes the space of vector fields a Lie algebra. Second, topology constrains vector fields: a sphere $S^2$ has no nowhere-vanishing vector field (the **hairy ball theorem**), by the **Poincare-Hopf theorem** because $\\chi(S^2)=2\\ne0$.",
        "This guide defines tangent vectors and the differential, constructs flows, computes brackets, states Frobenius's integrability theorem, and relates zeros of vector fields to the Euler characteristic.",
      ],
      key: [
        "**Tangent vectors as derivations.** $v\\in T_pM$ is a linear map $v:C^\\infty(M)\\to\\mathbb R$ with $v(fg)=f(p)v(g)+g(p)v(f)$. In a chart, $v=\\sum v^i\\partial_i|_p$. A curve $\\gamma$ with $\\gamma(0)=p$ gives $\\gamma'(0)(f)=\\frac d{dt}f(\\gamma(t))|_0$. $\\dim T_pM=n$.",
        "**Differential.** For smooth $F:M\\to N$, $dF_p:T_pM\\to T_{F(p)}N$, $(dF_pv)(g)=v(g\\circ F)$; in coordinates it is the Jacobian matrix. The chain rule $d(G\\circ F)=dG\\circ dF$ makes $M\\mapsto TM$ a functor. $F$ is an immersion/submersion iff $dF$ is injective/surjective.",
        "**Tangent bundle.** $TM=\\bigsqcup_pT_pM$ with charts $(x^i,v^i)$ has dimension $2n$. $TS^1\\cong S^1\\times\\mathbb R$ is trivial; $TS^2$ is **not** trivial; $T\\mathbb R^n=\\mathbb R^{2n}$; for a submanifold $M\\subset\\mathbb R^N$, $T_pM=\\ker df_p$ when $M=f^{-1}(c)$ (for the unit sphere, $T_pS^{n}=p^\\perp$).",
        "**Vector fields and flows.** $X$ is a smooth section of $TM$. An integral curve satisfies $\\gamma'(t)=X(\\gamma(t))$; by ODE existence and uniqueness there is a local flow $\\phi_t$ with $\\phi_{s+t}=\\phi_s\\phi_t$. On a compact manifold flows are complete. Examples on $\\mathbb R^2$: $x\\partial_x$ has flow $(e^tx,y)$; the rotation field $R=x\\partial_y-y\\partial_x$ has flow the rotation by angle $t$.",
        "**Lie bracket.** $[X,Y]f=X(Yf)-Y(Xf)$ is again a vector field; in coordinates $[X,Y]^k=X^i\\partial_iY^k-Y^i\\partial_iX^k$. It is bilinear, antisymmetric and satisfies the Jacobi identity. Examples: $[\\partial_x,x\\partial_y]=\\partial_y$; $[\\partial_x,R]=\\partial_y$, $[\\partial_y,R]=-\\partial_x$; $[x\\partial_x,y\\partial_y]=0$.",
        "**Lie derivative.** $\\mathcal L_XY=\\frac d{dt}|_0(\\phi_{-t})_\\ast Y=[X,Y]$. The flows of $X$ and $Y$ commute iff $[X,Y]=0$, and then there are coordinates in which $X=\\partial_1$, $Y=\\partial_2$. Brackets also give the infinitesimal group structure: the Lie algebra of a Lie group is the left-invariant vector fields.",
        "**Distributions and Frobenius.** A rank-$k$ distribution $\\mathcal D\\subset TM$ is **involutive** if $[X,Y]\\in\\mathcal D$ for $X,Y\\in\\mathcal D$. **Frobenius:** $\\mathcal D$ is integrable (through every point passes a $k$-dimensional submanifold tangent to $\\mathcal D$, a foliation) iff it is involutive. The plane field spanned by $\\partial_x$ and $\\partial_y+x\\partial_z$ is not involutive ($[\\partial_x,\\partial_y+x\\partial_z]=\\partial_z$), the contact structure.",
        "**Hairy ball and Poincare-Hopf.** If $X$ has isolated zeros $p_i$ on a compact manifold without boundary, $\\sum\\operatorname{ind}_{p_i}X=\\chi(M)$. Since $\\chi(S^2)=2$ every vector field on $S^2$ vanishes somewhere; the torus ($\\chi=0$) has nowhere-zero fields; a genus-$g$ surface needs total index $2-2g$.",
        "**Parallelizable spheres.** $TM$ is trivial iff $M$ has $n$ pointwise-independent vector fields. $S^n$ is parallelizable only for $n=1,3,7$ (unit complex numbers, quaternions, octonions; Bott-Milnor and Kervaire). Radon-Hurwitz: $S^n$ has exactly $\\rho(n+1)-1$ independent fields; $S^3$: $3$, $S^5$: $1$, $S^7$: $7$, $S^{15}$: $8$.",
      ],
      theory: [
        "**Equivalence of definitions.** The derivation definition is intrinsic; the velocity-of-curves definition and the chart definition ($n$-tuples transforming by the Jacobian) agree: $\\sum v^i\\partial_i$ with $v^i=\\gamma'^i(0)$. The chain rule is the statement that $v^i$ transforms contravariantly.",
        "**Flows from ODE theory.** In a chart $\\gamma'=X(\\gamma)$ is an autonomous ODE with smooth right-hand side, so solutions exist, are unique and depend smoothly on initial conditions; maximal integral curves exist, and a compactly supported vector field has a complete global flow, giving a one-parameter group of diffeomorphisms.",
        "**Why the bracket is a vector field.** $[X,Y](fg)=f[X,Y]g+g[X,Y]f$ because second-order terms $X(f)Y(g)$ cancel; so $[X,Y]$ is a derivation. In coordinates the second derivatives of $f$ cancel by symmetry of mixed partials.",
        "**Commuting flows.** $\\frac d{dt}\\phi_t^\\ast Y=\\phi_t^\\ast[X,Y]$. If $[X,Y]=0$ then $Y$ is invariant under the flow of $X$, so $\\phi_s^X\\phi_t^Y=\\phi_t^Y\\phi_s^X$ and $(s,t)\\mapsto\\phi^X_s\\phi_t^Y(p)$ is a coordinate chart.",
        "**Proof sketch of Frobenius.** Involutivity lets one choose local generators $X_1,\\dots,X_k$ of $\\mathcal D$ with $[X_i,X_j]=0$ (use a basis dual to a coordinate projection), and then commuting flows give leaves of dimension $k$. Conversely if leaves exist, tangent fields stay tangent under brackets, so $\\mathcal D$ is involutive.",
        "**Index and Poincare-Hopf.** In $\\mathbb R^n$ the index of an isolated zero is the degree of $X/|X|:S_\\varepsilon\\to S^{n-1}$: $+1$ for the sink/source $x\\partial_x+y\\partial_y$, $-1$ for the saddle $x\\partial_x-y\\partial_y$, $+1$ for the center $-y\\partial_x+x\\partial_y$. The sum over zeros is independent of $X$ and equals $\\chi(M)$ (homotope to the gradient of a Morse function: index $=(-1)^{\\text{Morse index}}$).",
      ],
      proofs: [
        "**Brackets in the plane.** $X=\\partial_x$, $Y=x\\partial_y$: $XY f=\\partial_x(xf_y)=f_y+xf_{xy}$ and $YXf=xf_{xy}$, so $[X,Y]=\\partial_y$ ✓. For $R=x\\partial_y-y\\partial_x$: $[\\partial_x,R]=\\partial_y$ and $[\\partial_y,R]=-\\partial_x$, so $\\{\\partial_x,\\partial_y,R\\}$ spans the Lie algebra of $E(2)$ (translations and rotations).",
        "**Flow of the rotation field.** $\\gamma'=R(\\gamma)$ means $x'=-y$, $y'=x$: $\\gamma(t)=(x_0\\cos t-y_0\\sin t,\\,x_0\\sin t+y_0\\cos t)$, rotation by $t$, period $2\\pi$ ✓.",
        "**Euler characteristic by indices on $S^2$.** The height function's gradient field has a source at the south pole and sink at the north pole, each of index $+1$: total $2=\\chi(S^2)$ ✓. On the torus standing on end, the gradient has $1$ source ($+1$), $2$ saddles ($-1$ each), $1$ sink ($+1$): $1-2+1=0=\\chi(T^2)$ ✓.",
        "**Why $TS^2$ is nontrivial.** A trivialization gives two independent nowhere-zero fields, but already one nowhere-zero field is impossible by Poincare-Hopf, since $\\chi(S^2)=2\\ne0$. By contrast $TS^3$ is trivial: at $q\\in S^3\\subset\\mathbb H$ the fields $qi,qj,qk$ are orthonormal tangent vectors.",
        "**A non-integrable plane field.** $\\mathcal D=\\operatorname{span}\\{\\partial_x,\\partial_y+x\\partial_z\\}$ has $[\\partial_x,\\partial_y+x\\partial_z]=\\partial_z\\notin\\mathcal D$, so no surface $z=h(x,y)$ is tangent to $\\mathcal D$: the slope $h_x=0$, $h_y=x$ would force $h_{xy}=1\\ne h_{yx}=0$.",
      ],
      example: [
        "**Mechanics and control.** Hamiltonian flows $X_H$ on phase space preserve energy and volume; reachability of a nonholonomic system (a car, a robot arm, a satellite) is decided by the Lie algebra generated by the input vector fields (Chow-Rashevskii) because $[X,Y]$ represents motion that is not generated directly, as in parallel parking.",
        "**Dynamical systems and fluids.** Phase portraits of vector fields on surfaces are constrained by Poincare-Hopf: a wind field on Earth must have a calm point, and a smooth field on a torus can have no zeros. Combing a hairy sphere always leaves a cowlick.",
        "**Computer graphics and mesh processing.** Smooth direction fields on surfaces (for quad meshes, hair, texture synthesis) must have singularities whose indices sum to $\\chi(M)$; cross fields use fractional indices $\\pm\\frac14$.",
      ],
      mistakes: [
        "Treating the bracket as a pointwise operation: $[X,Y]_p$ depends on the fields near $p$, not just their values at $p$.",
        "Believing all vector fields have complete flows: on a noncompact manifold $x^2\\partial_x$ on $\\mathbb R$ blows up in finite time ($x'=x^2$, $x=\\frac1{c-t}$).",
        "Applying Poincare-Hopf to manifolds with boundary without an outward-pointing condition, or to non-isolated zeros.",
        "Confusing a trivial tangent bundle with a trivial manifold: $TT^2$ is trivial although $T^2$ is not $\\mathbb R^2$.",
        "Assuming a rank-$k$ distribution always has integral submanifolds; the contact plane field of the example has none.",
      ],
      formulas: [
        "$[X,Y]f=X(Yf)-Y(Xf)$; $[X,Y]^k=X^i\\partial_iY^k-Y^i\\partial_iX^k$; $\\mathcal L_XY=[X,Y]$",
        "$\\dim TM=2n$; $d(G\\circ F)=dG\\circ dF$; $T_pS^n=p^\\perp$",
        "Frobenius: $\\mathcal D$ integrable $\\iff[\\mathcal D,\\mathcal D]\\subset\\mathcal D$",
        "Poincare-Hopf: $\\sum\\operatorname{ind}_{p_i}X=\\chi(M)$; $S^n$ parallelizable iff $n=1,3,7$",
      ],
      deep: {
        intro: [
          "**Vector bundles and characteristic classes.** $TM$ is the prototype of a vector bundle; obstructions to trivializing or finding sections are measured by characteristic classes: the Euler class of $TM$ gives $\\chi(M)$ and the Stiefel-Whitney and Pontryagin classes distinguish manifolds (Pontryagin classes detect exotic structures, as in Milnor's original construction).",
          "**Symplectic and contact geometry.** Hamiltonian vector fields on a symplectic manifold satisfy $\\iota_{X_H}\\omega=dH$ and $[X_F,X_G]=X_{\\{F,G\\}}$ with the Poisson bracket. A contact structure is a maximally non-integrable hyperplane field, the geometry of the example above.",
        ],
        key: [
          "**Euler class:** $\\langle e(TM),[M]\\rangle=\\chi(M)$.",
          "**Hamiltonian fields:** $\\iota_{X_H}\\omega=dH$ and brackets give Poisson brackets.",
          "**Contact structures:** $\\ker(dz-y\\,dx)$ on $\\mathbb R^3$ is the model non-integrable plane field.",
        ],
        example: [
          "**Poisson bracket.** For $F=q$, $G=p$ on $\\mathbb R^2$: $\\{q,p\\}=1$ is constant, so $[X_q,X_p]=X_1=0$: the two translation fields commute.",
          "**Pontryagin class.** For $S^4$, $p_1=0$ but $\\mathbb{CP}^2$ has $p_1=3x^2$.",
          "**Contact planes.** The kernel of $dz-y\\,dx$ is spanned by $\\partial_y$ and $\\partial_x+y\\partial_z$.",
        ],
        mistakes: [
          "Confusing the Euler class with a differential form of degree $n$ on non-orientable manifolds.",
          "Treating every plane field on $\\mathbb R^3$ as integrable.",
          "Equating the vanishing of $\\chi(M)$ with triviality of $TM$ (the Klein bottle has $\\chi=0$ and nonvanishing fields but is not parallelizable).",
        ],
        formulas: [
          "$\\chi(M)=\\int_Me(TM)$",
          "$[X_F,X_G]=X_{\\{F,G\\}}$",
          "$\\alpha\\wedge d\\alpha\\ne0$ for a contact form $\\alpha$ on a $3$-manifold",
        ],
      },
      quiz: [
        mc("Basics", "The tangent bundle of an $n$-manifold is a manifold of dimension", "$2n$", ["$n$", "$n^2$", "$n+1$"], "A base point plus a tangent vector."),
        mc("Basics", "A vector field on $M$ is", "a smooth section of $TM$", ["a function on $M$", "a curve in $M$", "a map $M\\to M$"], "It assigns a tangent vector to each point."),
        mc("Key ideas", "The Lie bracket $[X,Y]$ of vector fields is defined by", "$XY-YX$ acting on functions", ["$X+Y$", "$XY+YX$", "$X\\cdot Y$ pointwise"], "The second derivatives cancel, leaving a derivation."),
        mc("Key ideas", "$[\\partial_x,x\\partial_y]=$", "$\\partial_y$", ["$0$", "$x\\partial_x$", "$\\partial_x$"], "Differentiate the coefficient $x$."),
        mc("Worked examples", "The flow of the rotation field $x\\partial_y-y\\partial_x$ is", "rotation by angle $t$", ["translation", "scaling by $e^t$", "a reflection"], "Solving $x'=-y$, $y'=x$."),
        mc("Worked examples", "The gradient of the height function on a torus standing on end has zeros of total index", "$0$", ["$2$", "$1$", "$4$"], "$1-1-1+1=0=\\chi$."),
        mc("Worked examples", "The vector field $x^2\\partial_x$ on $\\mathbb R$", "has a finite-time blow-up (incomplete flow)", ["is complete", "has no integral curves", "is not smooth"], "$x=1/(c-t)$."),
        mc("Theory and proofs", "The flows of $X$ and $Y$ commute iff", "$[X,Y]=0$", ["$X=Y$", "$X\\perp Y$", "$X$ and $Y$ are both constant"], "Because $\\frac d{dt}\\phi_t^\\ast Y=\\phi_t^\\ast[X,Y]$."),
        mc("Theory and proofs", "Frobenius's theorem says a distribution is integrable iff it is", "involutive", ["nowhere zero", "of rank one", "orientable"], "Closed under the Lie bracket."),
        mc("Theory and proofs", "Poincare-Hopf says the sum of indices of isolated zeros equals", "$\\chi(M)$", ["$0$", "$\\dim M$", "the number of zeros"], "A topological invariant."),
        mc("Common mistakes", "The sphere $S^2$ has", "no nowhere-vanishing vector field", ["exactly one", "two independent fields", "a trivial tangent bundle"], "Hairy ball: $\\chi=2$."),
        mc("Common mistakes", "The plane field $\\operatorname{span}\\{\\partial_x,\\partial_y+x\\partial_z\\}$ is", "not integrable", ["integrable by planes $z=$const", "a foliation", "zero"], "Its bracket gives $\\partial_z$."),
        mc("Common mistakes", "The $n$-sphere is parallelizable only for", "$n=1,3,7$", ["all $n$", "even $n$", "$n=2$"], "Division algebras $\\mathbb C,\\mathbb H,\\mathbb O$.", true),
        mc("Quick reference", "The Lie derivative $\\mathcal L_XY$ equals", "$[X,Y]$", ["$XY$", "$X+Y$", "$dX(Y)$"], "Derivative of $Y$ along the flow of $X$."),
        mc("Quick reference", "For the unit sphere, $T_pS^n=$", "$p^\\perp$", ["$\\mathbb Rp$", "$\\mathbb R^{n+1}$", "$0$"], "Vectors orthogonal to $p$."),
      ],
    },
  );

  // ---- Figures: vector fields on the plane with their zero types; flow and Lie bracket (non-commuting flows). ----
  const zeroTypes = (() => {
    let inner = text(240, 14, "Isolated zeros and their indices (sum = Euler characteristic)", label("fg-ta", "middle", 12));
    const panels = [[80, "source/sink", "+1", 1, 1], [240, "saddle", "-1", 1, -1], [400, "center", "+1", 0, 0]];
    panels.forEach(([cx, name, idx, a, b], k) => {
      inner += circle(cx, 90, 3.5, "fg-fill-c");
      for (let i = -2; i <= 2; i += 1) for (let j = -2; j <= 2; j += 1) {
        if (i === 0 && j === 0) continue;
        const x = cx + i * 18; const y = 90 + j * 16;
        let dx; let dy;
        if (k === 0) { dx = i; dy = j; } else if (k === 1) { dx = i; dy = -j; } else { dx = -j; dy = i; }
        const L = Math.hypot(dx, dy); const sx = (dx / L) * 6; const sy = (dy / L) * 6;
        inner += arrow(x - sx, y - sy, x + sx, y + sy, k === 0 ? "fg-a" : k === 1 ? "fg-b" : "fg-c");
      }
      inner += text(cx, 148, name, label("fg-t", "middle", 11)) + text(cx, 164, "index " + idx, label("fg-tc", "middle", 11));
    });
    return FG.svg(inner, "Three small vector field pictures: a source with arrows pointing away from the origin with index plus one, a saddle with arrows approaching along one axis and leaving along the other with index minus one, and a center with arrows circulating around the origin with index plus one", { w: 480, h: 176 });
  })();
  const bracketFig = (() => {
    let inner = text(240, 14, "Non-commuting flows: [d/dx, x d/dy] = d/dy", label("fg-ta", "middle", 12));
    const ox = 110; const oy = 130;
    inner += line(60, oy, 260, oy, "fg-axis") + line(ox, 150, ox, 28, "fg-axis");
    inner += circle(ox, oy, 4, "fg-fill-c") + text(ox - 6, oy + 14, "p", label("fg-tm", "end", 10));
    inner += arrow(ox, oy, ox + 80, oy, "fg-a") + text(ox + 40, oy - 8, "X: right 1", label("fg-ta", "middle", 10));
    inner += arrow(ox + 80, oy, ox + 80, oy - 80, "fg-b") + text(ox + 124, oy - 40, "Y: up x", label("fg-tb", "middle", 10));
    inner += circle(ox + 80, oy - 80, 4, "fg-fill-a") + circle(ox + 80, oy, 4, "fg-fill-a");
    inner += text(330, 54, "X then Y: (1,0) -> (1,1)", label("fg-ta", "start", 10)) + text(330, 74, "Y then X: (0,0) -> (1,0)", label("fg-tb", "start", 10)) + text(330, 100, "the gap is the bracket:", label("fg-t", "start", 10)) + text(330, 116, "[X,Y] = d/dy, height 1", label("fg-tc", "start", 10));
    return FG.svg(inner, "Coordinate axes with a base point p at the origin; flowing first along the field d by dx for time 1 moves p to the point (1,0) and then flowing along x d by dy for time 1 moves it up to (1,1), whereas flowing along x d by dy first does not move the point because x is zero, so the two orders end at different points and the gap is the vector d by dy equal to the Lie bracket", { w: 480, h: 176 });
  })();
  FIGURES["tangent-bundles-and-vector-fields-derivations-flows-lie-bracket-frobenius-theorem-and-the-hairy-ball-theorem"] = [
    { section: "Key ideas", caption: "The three basic zeros of a vector field and their indices.", svg: zeroTypes },
    { section: "Worked examples", caption: "Flowing along two fields in different orders ends at different points; the gap is the bracket.", svg: bracketFig },
  ];
})();
