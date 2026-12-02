// Built-in topics (Mathematics, graduate, Differential geometry and manifolds, part 1): smooth manifolds.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "smooth-manifolds-charts-atlases-regular-value-theorem-submanifolds-sard-and-whitney-embedding",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Smooth Manifolds: Charts, Atlases, the Regular Value Theorem, Submanifolds, Sard and Whitney Embedding",
      keywords: ["smooth manifold atlas of charts with smooth transition maps", "stereographic projection charts on the sphere", "regular value theorem preimage is a submanifold", "dimension of so(n) and of the grassmannian k(n-k)", "sard theorem critical values have measure zero", "whitney embedding theorem into r 2n", "partition of unity on a manifold", "smooth structure and exotic spheres", "orientable manifold and orientation atlas", "immersion submersion and embedding", "real projective space as a quotient manifold", "hausdorff and second countable manifold"],
      intro: [
        "A **topological manifold** of dimension $n$ is a Hausdorff, second countable space locally homeomorphic to $\\mathbb R^n$: near every point it looks like flat space. To do calculus we need more: a **smooth structure**, a maximal collection of charts $\\varphi_\\alpha:U_\\alpha\\to\\mathbb R^n$ whose **transition maps** $\\varphi_\\beta\\circ\\varphi_\\alpha^{-1}$ are $C^\\infty$. Then derivatives, vector fields, differential forms and integration make sense on the manifold, independent of the chart.",
        "Examples abound: spheres $S^n$, tori, projective spaces $\\mathbb{RP}^n,\\mathbb{CP}^n$, matrix groups, Grassmannians, level sets of smooth functions. The workhorse for producing them is the **regular value theorem**: if $c$ is a regular value of $f:\\mathbb R^m\\to\\mathbb R^k$ then $f^{-1}(c)$ is a submanifold of dimension $m-k$.",
        "This guide defines manifolds and smooth maps, shows how to build manifolds (charts, quotients, regular values), counts dimensions of familiar examples, and states the structural theorems: **Sard's theorem**, partitions of unity, and **Whitney's embedding theorem**, which says abstract manifolds are just submanifolds of $\\mathbb R^N$.",
      ],
      key: [
        "**Charts and atlases.** A smooth atlas is a cover by charts with $C^\\infty$ transition maps. The circle $S^1$ needs two charts (e.g. angle on $S^1\\setminus\\{p\\}$ for two different $p$); the sphere $S^n$ has two **stereographic charts** $x\\mapsto\\frac{x'}{1\\mp x_{n+1}}$, with transition map $y\\mapsto\\frac{y}{|y|^2}$ (inversion, smooth away from $0$).",
        "**Smooth maps.** $f:M\\to N$ is smooth if in charts it is smooth; it is a **diffeomorphism** if it has a smooth inverse. $f$ is an **immersion** if $df_p$ is injective, a **submersion** if surjective, an **embedding** if an immersion that is a homeomorphism onto its image. The figure eight is an immersed (not embedded) image of $S^1$.",
        "**Regular value theorem.** If $f:M^m\\to N^k$ is smooth and $c$ is a regular value ($df_p$ onto for all $p\\in f^{-1}(c)$), then $f^{-1}(c)$ is an embedded submanifold of dimension $m-k$. Example: $f(x)=|x|^2$ on $\\mathbb R^{n+1}$, $c=1$ gives $S^n$; $\\det$ and $A\\mapsto A^TA$ give $SL_n$ and $O(n)$.",
        "**Dimensions of examples.** $\\dim S^n=n$; $\\dim\\mathbb{RP}^n=n$; $\\dim T^n=n$; $\\dim O(n)=\\dim SO(n)=\\frac{n(n-1)}2$ ($n=2,3,4,5$: $1,3,6,10$); $\\dim SL_n=n^2-1$; $\\dim U(n)=n^2$; $\\dim SU(n)=n^2-1$; the Grassmannian $G(k,n)$ of $k$-planes in $\\mathbb R^n$ has dimension $k(n-k)$ ($G(2,4)$: $4$, $G(2,5)$: $6$).",
        "**Quotients.** If a group $\\Gamma$ acts freely and properly discontinuously on $M$ then $M/\\Gamma$ is a manifold. $\\mathbb{RP}^n=S^n/\\{\\pm1\\}$; the torus $\\mathbb R^2/\\mathbb Z^2$; the Klein bottle; lens spaces $L(p,q)=S^3/\\mathbb Z_p$. The covering $S^n\\to\\mathbb{RP}^n$ is a local diffeomorphism.",
        "**Partitions of unity.** On a manifold (Hausdorff, second countable) every open cover $\\{U_\\alpha\\}$ has a smooth partition of unity $\\{\\rho_\\alpha\\}$ with $\\operatorname{supp}\\rho_\\alpha\\subset U_\\alpha$, locally finite, $\\sum\\rho_\\alpha=1$. This glues local constructions (metrics, connections, extension of functions) into global ones and fails for real-analytic functions.",
        "**Sard's theorem.** The set of critical values of a smooth map $f:M\\to N$ has measure zero in $N$ (so regular values are dense). It gives transversality: a generic smooth map is transverse to a given submanifold, and generic level sets are manifolds.",
        "**Whitney embedding.** Every smooth $n$-manifold embeds in $\\mathbb R^{2n}$ (strong version) and immerses in $\\mathbb R^{2n-1}$. The bound $2n$ is sharp for $n=2^k$: $\\mathbb{RP}^2$ does not embed in $\\mathbb R^3$ but embeds in $\\mathbb R^4$, and the Klein bottle embeds in $\\mathbb R^4$ only.",
        "**Smooth structures can be strange.** $\\mathbb R^n$ has a unique smooth structure for $n\\ne4$, but $\\mathbb R^4$ has uncountably many (Donaldson, Freedman, Taubes). $S^7$ has $28$ smooth structures (Milnor's exotic spheres). Dimensions $\\le3$ have unique smooth structures; $S^4$ is open (the smooth Poincare conjecture).",
      ],
      theory: [
        "**Well-definedness.** A function $f:M\\to\\mathbb R$ is smooth if $f\\circ\\varphi^{-1}$ is smooth for every chart; this does not depend on the chart because transition maps are smooth. Passing to the maximal atlas removes the choice of a particular atlas.",
        "**Proof of the regular value theorem.** At $p\\in f^{-1}(c)$, $df_p$ is onto, so by the implicit function theorem (rank theorem) there are charts in which $f$ is the projection $(x_1,\\dots,x_m)\\mapsto(x_1,\\dots,x_k)$; then $f^{-1}(c)$ is the coordinate slice $x_1=\\dots=x_k=0$, a submanifold of dimension $m-k$.",
        "**Why $SO(3)$ is $3$-dimensional.** $O(n)=F^{-1}(I)$ for $F(A)=A^TA$ into symmetric matrices (dimension $\\frac{n(n+1)}2$). $dF_A(X)=A^TX+X^TA$ is onto (take $X=\\frac12AS$ for symmetric $S$), so $\\dim O(n)=n^2-\\frac{n(n+1)}2=\\frac{n(n-1)}2$.",
        "**Sard in outline.** For $f:\\mathbb R^m\\to\\mathbb R^n$ one covers the critical set by small cubes and uses the mean value inequality; induction on $m$ handles points where lower-order derivatives also vanish. Manifolds are second countable, so countably many charts suffice.",
        "**Whitney via general position.** Embed first in a large $\\mathbb R^N$ using a finite atlas and a partition of unity, then project along a generic direction: the projection fails to be an embedding only on a set of directions of dimension $\\le2n$, so a generic projection to $\\mathbb R^{N-1}$ remains an embedding while $N-1\\ge 2n+1$; the strong version $2n$ uses the Whitney trick.",
        "**Orientation.** $M$ is orientable if it has an atlas with all transition Jacobians positive. $\\mathbb{RP}^n$ is orientable iff $n$ is odd; the Moebius band and Klein bottle are not. Equivalently, $M$ has a nowhere-vanishing $n$-form.",
      ],
      proofs: [
        "**Stereographic charts on $S^1$.** $\\varphi_N(x,y)=\\frac x{1-y}$, $\\varphi_S(x,y)=\\frac x{1+y}$. Their product is $\\frac{x^2}{1-y^2}=1$ since $x^2+y^2=1$, so the transition map is $t\\mapsto1/t$ on $\\mathbb R\\setminus0$, smooth ✓. For $(x,y)=(\\frac35,\\frac45)$: $\\varphi_N=3$, $\\varphi_S=\\frac13$.",
        "**$S^2$ via the regular value theorem.** $f(x,y,z)=x^2+y^2+z^2$, $df=(2x,2y,2z)$ is onto except at the origin, so every $c>0$ is regular and $f^{-1}(1)$ is a $2$-manifold. The cone $x^2+y^2=z^2$ is **not** a manifold at the origin (there $df=0$ and $0$ is a critical value).",
        "**Dimension of $SO(4)$.** $\\frac{4\\cdot3}2=6$, matching $\\mathfrak{so}(4)$ = antisymmetric $4\\times4$ matrices ($6$ entries above the diagonal); $SO(4)$ is double covered by $S^3\\times S^3$ (dimension $3+3$ ✓).",
        "**Grassmannian chart.** A $2$-plane in $\\mathbb R^4$ not meeting the span of $e_3,e_4$ is the row space of $[I_2\\,|\\,B]$ with $B\\in M_{2\\times2}$: $4$ coordinates $=k(n-k)$ ✓; the transition between two such charts is rational in the entries (matrix inversion), hence smooth.",
        "**$\\mathbb{RP}^2$ does not embed in $\\mathbb R^3$ but immerses.** The Boy surface and Steiner's Roman surface are immersions in $\\mathbb R^3$ (with $n=2$: $2n-1=3$ ✓); embedding in $\\mathbb R^4$ is given by $[x:y:z]\\mapsto(x^2-y^2,xy,xz,yz)$ on the unit sphere.",
      ],
      example: [
        "**Physics.** Spacetime is a $4$-manifold; phase spaces are symplectic manifolds; the configuration space of a rigid body is $SO(3)\\times\\mathbb R^3$ and of a double pendulum is the torus $T^2$.",
        "**Robotics and graphics.** Rotations live on $SO(3)$ (or its double cover $S^3$ of unit quaternions), poses on $SE(3)$; the topology of $SO(3)\\cong\\mathbb{RP}^3$ explains gimbal lock and the need for quaternions.",
        "**Data and optimization.** Optimizing over orthogonal matrices (Stiefel manifolds) or low-rank matrices uses Riemannian gradient descent; manifold learning assumes data lie near a low-dimensional submanifold of $\\mathbb R^N$.",
      ],
      mistakes: [
        "Forgetting Hausdorff and second countability: the line with two origins is locally Euclidean but not a manifold; without second countability there are non-metrizable examples (long line).",
        "Assuming a homeomorphism of smooth manifolds is a diffeomorphism: exotic spheres are homeomorphic but not diffeomorphic to the standard sphere.",
        "Calling the zero set of any smooth function a manifold: it must be a regular level set ($df\\ne0$ on the set), as the cone and the figure-eight curve $x^2=x^4+y^2$ show.",
        "Confusing immersion with embedding: an immersion can self-intersect (figure eight, Klein bottle in $\\mathbb R^3$).",
        "Using the dimension count $\\dim O(n)=n^2$ rather than $\\frac{n(n-1)}2$: the equation $A^TA=I$ imposes $\\frac{n(n+1)}2$ conditions.",
      ],
      formulas: [
        "$f^{-1}(c)$ regular $\\Rightarrow$ submanifold of dimension $m-k$; $\\dim O(n)=\\frac{n(n-1)}2$; $\\dim G(k,n)=k(n-k)$",
        "stereographic charts on $S^n$: transition $y\\mapsto\\frac y{|y|^2}$",
        "Sard: critical values have measure $0$; Whitney: $M^n\\hookrightarrow\\mathbb R^{2n}$, $M^n\\looparrowright\\mathbb R^{2n-1}$",
        "$\\dim SL_n=n^2-1$, $\\dim U(n)=n^2$, $\\dim SU(n)=n^2-1$, $\\dim Sp(n)=n(2n+1)$",
      ],
      deep: {
        intro: [
          "**Manifolds with extra structure.** Replacing smooth by analytic, complex-analytic, or by adding a symplectic or Riemannian structure gives the main geometries; Kahler manifolds combine all three. Complex manifolds are rigid: compact ones need not embed in projective space unless they carry a positive line bundle (Kodaira).",
          "**Classification.** Surfaces are classified by genus and orientability; $3$-manifolds by Thurston's geometrization (Perelman); simply connected smooth manifolds of dimension $\\ge5$ by surgery theory (smooth Poincare holds there); dimension $4$ is exceptional with wild phenomena (Donaldson invariants, Seiberg-Witten).",
        ],
        key: [
          "**Surgery theory** classifies high-dimensional manifolds via the h-cobordism theorem.",
          "**Geometrization** says every closed $3$-manifold decomposes into eight geometries.",
          "**Dimension $4$** has exotic smooth structures even on $\\mathbb R^4$.",
        ],
        example: [
          "**Milnor's exotic spheres.** There are $28$ oriented diffeomorphism classes of smooth $7$-spheres; $S^{11}$ has $992$.",
          "**Geometrization.** $S^3/\\Gamma$ (spherical), the torus bundles (Nil, Sol) and hyperbolic manifolds exhaust closed $3$-manifold pieces.",
          "**Complex projective embedding.** Every compact Riemann surface embeds in $\\mathbb{CP}^3$ (and every smooth projective curve embeds in $\\mathbb P^3$).",
        ],
        mistakes: [
          "Applying the smooth Poincare conjecture in dimension $4$, where it is open.",
          "Assuming every complex manifold is algebraic or projective.",
          "Treating the h-cobordism theorem as valid in dimension $4$.",
        ],
        formulas: [
          "exotic $7$-spheres: $|\\Theta_7|=28$; $|\\Theta_{11}|=992$",
          "Euler characteristic of a closed surface of genus $g$: $\\chi=2-2g$",
          "$h$-cobordism theorem: $\\dim\\ge6$, simply connected",
        ],
      },
      quiz: [
        mc("Basics", "A smooth manifold is a space covered by charts whose transition maps are", "$C^\\infty$", ["linear", "continuous only", "constant"], "Smooth overlaps make calculus chart-independent."),
        mc("Basics", "The dimension of $SO(3)$ is", "$3$", ["$9$", "$6$", "$2$"], "$\\frac{3\\cdot2}2=3$."),
        mc("Key ideas", "The regular value theorem says $f^{-1}(c)$ is", "a submanifold of dimension $m-k$", ["always a point", "a vector space", "a manifold of dimension $k$"], "For $f:M^m\\to N^k$ with $c$ regular."),
        mc("Key ideas", "The Grassmannian $G(2,5)$ has dimension", "$6$", ["$10$", "$4$", "$5$"], "$k(n-k)=2\\cdot3$."),
        mc("Worked examples", "The stereographic transition map on $S^1$ is", "$t\\mapsto1/t$", ["$t\\mapsto-t$", "$t\\mapsto t^2$", "the identity"], "$\\varphi_N\\varphi_S=1$."),
        mc("Worked examples", "The cone $x^2+y^2=z^2$ in $\\mathbb R^3$ is not a manifold at the origin because", "$0$ is a critical point and the cone is not locally Euclidean there", ["it is not closed", "it is unbounded", "it has no chart"], "A regular level set is needed."),
        mc("Worked examples", "$\\dim SU(2)$ equals", "$3$", ["$4$", "$2$", "$8$"], "$n^2-1=3$; $SU(2)\\cong S^3$."),
        mc("Theory and proofs", "Sard's theorem states that critical values", "have measure zero", ["are empty", "are dense", "form a submanifold"], "So regular values are generic."),
        mc("Theory and proofs", "The regular value theorem is proved with", "the implicit function (rank) theorem", ["Stokes' theorem", "Zorn's lemma", "the Hahn-Banach theorem"], "Charts make $f$ a coordinate projection."),
        mc("Theory and proofs", "Whitney's strong embedding theorem embeds an $n$-manifold in", "$\\mathbb R^{2n}$", ["$\\mathbb R^n$", "$\\mathbb R^{n+1}$", "$\\mathbb R^{3n}$"], "The bound is sharp for powers of $2$."),
        mc("Common mistakes", "The line with two origins is not a manifold because it is not", "Hausdorff", ["connected", "locally Euclidean", "smooth"], "The two origins cannot be separated."),
        mc("Common mistakes", "Exotic spheres are", "homeomorphic but not diffeomorphic to the standard sphere", ["not spheres", "diffeomorphic to it", "not manifolds"], "$S^7$ has $28$ smooth structures."),
        mc("Common mistakes", "An immersion that is also a homeomorphism onto its image is a", "smooth embedding", ["submersion", "covering map only", "constant map"], "Injective differential plus topological embedding.", true),
        mc("Quick reference", "$\\dim O(n)=$", "$n(n-1)/2$", ["$n^2$", "$n(n+1)/2$", "$n-1$"], "$n^2$ minus $\\frac{n(n+1)}2$ conditions."),
        mc("Quick reference", "$\\mathbb{RP}^n$ is orientable iff", "$n$ is odd", ["$n$ is even", "always", "never"], "$\\mathbb{RP}^2$ is not orientable; $\\mathbb{RP}^3\\cong SO(3)$ is."),
      ],
    },
  );

  // ---- Figures: stereographic charts on a circle; manifolds vs non-manifolds. ----
  const stereo = (() => {
    let inner = text(240, 14, "Two stereographic charts cover the circle", label("fg-ta", "middle", 12));
    inner += circle(130, 90, 50, "fg-fill-a") + circle(130, 90, 3, "fg-fill-c");
    inner += circle(130, 40, 4, "fg-fill-c") + text(130, 30, "N", label("fg-tc", "middle", 11)) + circle(130, 140, 4, "fg-fill-b") + text(130, 156, "S", label("fg-tb", "middle", 11));
    inner += circle(178, 66, 3.5, "fg-fill-a") + line(130, 40, 178, 66, "fg-c", true) + line(178, 66, 250, 90, "fg-c", true) + text(180, 60, "p", label("fg-tm", "start", 10));
    inner += line(60, 90, 440, 90, "fg-axis") + circle(250, 90, 3.5, "fg-fill-c") + text(250, 106, "phi_N(p)", label("fg-tc", "middle", 10));
    inner += text(330, 130, "phi_N = x/(1-y), phi_S = x/(1+y)", label("fg-tb", "middle", 10)) + text(330, 146, "phi_N * phi_S = 1: transition t -> 1/t", label("fg-ta", "middle", 10));
    return FG.svg(inner, "A circle with north pole N and south pole S, a point p on the circle, a dashed line from N through p meeting the horizontal line through the centre at its stereographic image, and the formulas for the two charts whose product is one so the transition map is t to one over t", { w: 480, h: 176 });
  })();
  const manifoldsOrNot = (() => {
    let inner = text(240, 14, "Regular level sets are manifolds; critical points can break it", label("fg-ta", "middle", 12));
    inner += circle(90, 90, 40, "fg-fill-a") + text(90, 90, "S^1", label("fg-ta", "middle", 12)) + text(90, 150, "x^2+y^2 = 1", label("fg-t", "middle", 10)) + text(90, 164, "manifold", label("fg-tb", "middle", 10));
    inner += line(210, 50, 300, 130, "fg-c") + line(300, 50, 210, 130, "fg-c") + circle(255, 90, 4, "fg-fill-c") + text(255, 150, "xy = 0", label("fg-t", "middle", 10)) + text(255, 164, "not a manifold at 0", label("fg-tc", "middle", 10));
    let d = ""; for (let i = 0; i <= 80; i += 1) { const t = (2 * Math.PI * i) / 80; const w = 1 + Math.sin(t) ** 2; d += `${i === 0 ? "M" : "L"}${FG.n(390 + (50 * Math.cos(t)) / w)},${FG.n(90 + (50 * Math.sin(t) * Math.cos(t)) / w)} `; }
    inner += path(d, "fg-b") + circle(390, 90, 3.5, "fg-fill-b") + text(390, 150, "figure eight", label("fg-t", "middle", 10)) + text(390, 164, "immersed, not embedded", label("fg-tb", "middle", 10));
    return FG.svg(inner, "Three small pictures: a circle labelled S1 given by x squared plus y squared equal one which is a manifold, two crossing lines xy equal zero which are not a manifold at the crossing point, and a figure eight curve that is an immersed but not embedded image of the circle", { w: 480, h: 176 });
  })();
  FIGURES["smooth-manifolds-charts-atlases-regular-value-theorem-submanifolds-sard-and-whitney-embedding"] = [
    { section: "Key ideas", caption: "Two stereographic charts cover the circle, and the transition map is t to 1/t.", svg: stereo },
    { section: "Worked examples", caption: "Which zero sets are manifolds: regular level sets only.", svg: manifoldsOrNot },
  ];
})();
