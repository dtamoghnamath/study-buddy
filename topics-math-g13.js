// Built-in topics (Mathematics, graduate, Algebraic topology, part 1): covering spaces; simplicial and singular homology;
// cohomology and the cup product.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "covering-spaces-path-lifting-lifting-criterion-deck-transformations-universal-cover-and-classification-by-subgroups",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Covering Spaces: Path Lifting, the Lifting Criterion, Deck Transformations, the Universal Cover and Classification by Subgroups",
      keywords: ["covering spaces and unique path lifting", "lifting criterion for maps into a covering space", "deck transformations of a covering", "universal cover and the fundamental group", "classification of coverings by subgroups of the fundamental group", "covers of the figure eight and index two subgroups", "number of sheets equals the index of a subgroup", "euler characteristic multiplies in a finite cover", "exponential map from r to the circle", "z to the n covering of the circle", "s two double covers the projective plane", "regular covering and normal subgroup"],
      intro: [
        "A **covering space** of $X$ is a space $E$ with a map $p:E\\to X$ that looks locally like a stack of copies of $X$: every point of $X$ has a neighborhood $U$ whose preimage is a disjoint union of copies of $U$, each mapped homeomorphically. The real line covers the circle by wrapping, the circle covers itself by $z\\mapsto z^n$, and the sphere double-covers the projective plane. Coverings are the geometric counterpart of the **fundamental group**: paths and loops in $X$ can be **lifted** to $E$, and the way lifts fail to close up detects the loops that cannot be contracted.",
        "The main theorem of the theory is a **Galois correspondence**: for a nice space $X$, connected covering spaces correspond to **subgroups of $\\pi_1(X)$** (up to conjugacy), with the universal cover (simply connected) corresponding to the trivial subgroup and the space itself to the whole group. The number of sheets is the **index** of the subgroup, and the group of **deck transformations** is a quotient of the normalizer. This turns topology into group theory and back.",
        "This guide proves path lifting and the lifting criterion, computes deck groups, constructs the universal cover, states the classification theorem and works through the circle, the figure-eight and surfaces.",
      ],
      key: [
        "**Definition.** A covering map $p:E\\to X$ is a continuous surjection such that each $x\\in X$ has an open neighborhood $U$ with $p^{-1}(U)=\\bigsqcup_\\alpha V_\\alpha$, each $p|_{V_\\alpha}:V_\\alpha\\to U$ a homeomorphism. The cardinality of a fiber is the number of **sheets**. Examples: $\\mathbb R\\to S^1$, $t\\mapsto e^{2\\pi it}$ (infinitely many sheets); $S^1\\to S^1$, $z\\mapsto z^n$ ($n$ sheets); $S^n\\to\\mathbb{RP}^n$ ($2$ sheets); $\\mathbb R^2\\to T^2$.",
        "**Unique path lifting and homotopy lifting.** For $p:E\\to X$ a covering, every path $\\gamma:[0,1]\\to X$ with a chosen starting lift $e_0\\in p^{-1}(\\gamma(0))$ has a **unique** lift $\\tilde\\gamma$ starting at $e_0$, and the same holds for homotopies. Consequently homotopic loops lift to paths with the same endpoint.",
        "**The fundamental group of the circle.** Lifting a loop $\\gamma$ at $1\\in S^1$ to $\\mathbb R$ starting at $0$ ends at an integer $n$, the winding number, and this gives $\\pi_1(S^1)\\cong\\mathbb Z$. The lifting argument is also the standard proof that $\\pi_1(S^1)=\\mathbb Z$ and hence that there is no retraction $D^2\\to S^1$ (Brouwer's fixed point theorem in dimension $2$).",
        "**Injectivity and index.** $p_*:\\pi_1(E,e)\\to\\pi_1(X,x)$ is **injective**, so $\\pi_1(E)$ is isomorphic to a subgroup $H=p_*\\pi_1(E)$ of $\\pi_1(X)$. For connected $E$ and $X$ the number of sheets equals the **index** $[\\pi_1(X):H]$. Example: $z\\mapsto z^n$ on $S^1$ corresponds to $n\\mathbb Z\\subset\\mathbb Z$ of index $n$.",
        "**Lifting criterion.** Let $Y$ be path-connected and locally path-connected and $f:Y\\to X$ continuous. Then $f$ lifts to $\\tilde f:Y\\to E$ (with $p\\circ\\tilde f=f$) iff $f_*\\pi_1(Y)\\subseteq p_*\\pi_1(E)$. If $Y$ is simply connected, every map lifts: e.g. every map $S^2\\to S^1$ lifts to $\\mathbb R$, hence is null-homotopic.",
        "**Deck transformations.** A deck transformation is a homeomorphism $\\phi:E\\to E$ with $p\\circ\\phi=p$. The deck group $\\operatorname{Deck}(E/X)$ acts on each fiber freely. For the universal cover $\\tilde X$ it is isomorphic to $\\pi_1(X)$: $\\operatorname{Deck}(\\mathbb R/S^1)=\\mathbb Z$ (translations by integers), $\\operatorname{Deck}(S^n/\\mathbb{RP}^n)=\\mathbb Z/2$ (antipodal map), $\\operatorname{Deck}(\\mathbb R^2/T^2)=\\mathbb Z^2$.",
        "**Universal cover.** If $X$ is path-connected, locally path-connected and **semilocally simply connected** (true for manifolds and CW complexes), $X$ has a simply connected covering $\\tilde X\\to X$, constructed as the space of homotopy classes of paths starting at the basepoint. It is unique up to isomorphism and covers every other connected cover.",
        "**Classification.** For such $X$, connected coverings $E\\to X$ up to isomorphism correspond bijectively to **conjugacy classes of subgroups** of $\\pi_1(X)$; $E$ is a **regular** (Galois) cover, with $\\operatorname{Deck}(E/X)\\cong\\pi_1(X)/H$, exactly when $H$ is **normal**. For $X=S^1$ ($\\pi_1=\\mathbb Z$, abelian) every cover is regular: $\\mathbb R$ and the $n$-fold covers $z\\mapsto z^n$.",
        "**The figure eight.** $\\pi_1(S^1\\vee S^1)=F_2$, the free group on $a,b$. Its connected covers are graphs; there are $1,3,13,71,461$ subgroups of index $1,2,3,4,5$ (Hall's formula $a_n=n(n!)-\\sum_{k<n}(n-k)!\\,a_k$). The three index-2 subgroups are the kernels of the three nonzero homomorphisms $F_2\\to\\mathbb Z/2$, giving three different double covers (graphs with $2$ vertices and $4$ edges, $\\chi=-2=2\\cdot(-1)$). Every subgroup of a free group is free (Nielsen-Schreier): an index-$n$ subgroup has rank $n+1$.",
      ],
      theory: [
        "**Path lifting proof.** Cover $[0,1]$ by finitely many intervals $[t_{i-1},t_i]$ whose images lie in evenly covered neighborhoods (Lebesgue number lemma). Starting at $\\tilde\\gamma(0)=e_0$, lift each piece by choosing the sheet containing the previous endpoint and composing with the inverse of the local homeomorphism. Uniqueness: two lifts agree on a clopen subset of $[0,1]$, which is nonempty and hence everything.",
        "**Injectivity of $p_*$.** If a loop $\\tilde\\gamma$ in $E$ has $p\\circ\\tilde\\gamma$ null-homotopic, lift the null-homotopy (homotopy lifting property) starting at the constant lift; it ends at $\\tilde\\gamma$ and is a homotopy of loops, so $\\tilde\\gamma$ is null-homotopic in $E$.",
        "**Proof of the lifting criterion.** Necessity is functoriality: $f_*=p_*\\circ\\tilde f_*$. For sufficiency define $\\tilde f(y)$ by lifting $f\\circ\\sigma$ for a path $\\sigma$ from $y_0$ to $y$, starting at $e_0$ and taking the endpoint; the condition $f_*\\pi_1(Y)\\subseteq p_*\\pi_1(E)$ makes it independent of $\\sigma$, and local path-connectedness gives continuity.",
        "**Deck groups from the group.** For a regular cover with $H=p_*\\pi_1(E)$ normal, an element $[\\gamma]\\in\\pi_1(X)$ determines the deck transformation sending $e_0$ to the endpoint of the lift of $\\gamma$ at $e_0$ (it exists by the lifting criterion because $H$ is normal, so every basepoint in the fiber gives the same subgroup). The kernel of $\\pi_1(X)\\to\\operatorname{Deck}$ is $H$, so $\\operatorname{Deck}\\cong\\pi_1(X)/H$.",
        "**Euler characteristic of covers.** If $E\\to X$ is an $n$-sheeted cover of finite CW complexes, lifting a cell decomposition of $X$ gives $n$ cells above each cell, so $\\chi(E)=n\\chi(X)$. For a closed orientable surface this gives $2-2g_E=n(2-2g_X)$: a genus-$2$ surface ($\\chi=-2$) has a double cover with $\\chi=-4$, genus $3$.",
        "**Algebraic form of the correspondence.** The universal cover $\\tilde X$ carries a free action of $\\pi_1(X)$ by deck transformations with $X=\\tilde X/\\pi_1(X)$. For a subgroup $H$, the intermediate quotient $\\tilde X/H$ is the cover corresponding to $H$. Subgroup lattices therefore mirror lattices of covers (a lattice-reversing bijection on the poset of subgroups and covers).",
      ],
      proofs: [
        "**$\\pi_1(S^1)=\\mathbb Z$.** Let $p(t)=e^{2\\pi it}$. A loop $\\gamma$ at $1$ lifts to a unique path $\\tilde\\gamma$ from $0$ ending at an integer $n=\\tilde\\gamma(1)$. Homotopic loops have lifts with equal endpoints (homotopy lifting), so $[\\gamma]\\mapsto n$ is well defined; it is a homomorphism (concatenate lifts), surjective (take $\\gamma(s)=e^{2\\pi ins}$) and injective (if $n=0$ the lift is a loop in the contractible $\\mathbb R$, so is null-homotopic, and projecting gives a null-homotopy of $\\gamma$).",
        "**Index equals sheets for $z\\mapsto z^n$.** The loop $\\gamma(s)=e^{2\\pi is}$ has lift $s/n$, ending at $1/n\\ne0$, so $\\gamma$ does not lift to a loop; $\\gamma^n$ lifts to a loop. Hence $p_*\\pi_1(S^1)=n\\mathbb Z\\subset\\mathbb Z$, of index $n$, matching the $n$ sheets.",
        "**Index-$2$ subgroups of $F_2$.** An index-$2$ subgroup is normal, the kernel of a surjection $F_2\\to\\mathbb Z/2$. A homomorphism is determined by the images of $a$ and $b$ in $\\mathbb Z/2$ (four choices), and removing the trivial one leaves $2^2-1=3$ surjections, so there are $3$ subgroups. Hall's formula confirms $a_2=2\\cdot2-1\\cdot1=3$, $a_3=3\\cdot6-(2\\cdot1+1\\cdot3)=13$, $a_4=4\\cdot24-(6+6+13)=71$.",
        "**Rank of a finite-index subgroup.** The cover of $S^1\\vee S^1$ with $n$ sheets is a graph with $n$ vertices and $2n$ edges, so $\\chi=n-2n=-n$ and its fundamental group is free of rank $1-\\chi=n+1$. For $n=2$: rank $3$.",
        "**Double cover of a surface.** The torus ($\\chi=0$) has double covers with $\\chi=0$, still tori. The genus-$2$ surface with $\\chi=-2$ has a $2$-fold cover with $\\chi=-4=2-2g$, so $g=3$; and a $3$-fold cover with $\\chi=-6$, genus $4$.",
        "**Maps $S^2\\to S^1$ are null-homotopic.** $S^2$ is simply connected and locally path-connected, so $f:S^2\\to S^1$ lifts through $\\mathbb R\\to S^1$ to $\\tilde f:S^2\\to\\mathbb R$; $\\mathbb R$ is contractible, so $\\tilde f$ and hence $f=p\\circ\\tilde f$ is null-homotopic.",
      ],
      example: [
        "**Geometry and physics.** The universal cover of the rotation group $SO(3)$ is $SU(2)=S^3$ with deck group $\\mathbb Z/2$, which is why spin-$\\frac12$ particles exist; the universal cover of a surface of negative curvature is the hyperbolic plane, so such surfaces are quotients $\\mathbb H^2/\\Gamma$.",
        "**Complex analysis.** The exponential map $\\mathbb C\\to\\mathbb C^*$ is the universal cover of the punctured plane, and branches of $\\log$, $\\sqrt z$ and analytic continuation are lifts through covering maps; monodromy is the action of $\\pi_1$ on fibers.",
        "**Group theory.** Covering space arguments give the simplest proof of the Nielsen-Schreier theorem (subgroups of free groups are free) and let one compute subgroups of $F_n$ by drawing graphs; Galois theory is the algebraic analogue.",
      ],
      mistakes: [
        "Assuming every map into a cover can be lifted. The lifting criterion requires $f_*\\pi_1(Y)\\subseteq p_*\\pi_1(E)$, and fails for the identity $S^1\\to S^1$ through $z\\mapsto z^2$.",
        "Confusing the number of sheets with the rank of the fundamental group; the sheets equal the index of $p_*\\pi_1(E)$.",
        "Forgetting to require locally path-connected and semilocally simply connected, which the classification needs (the Hawaiian earring has no universal cover).",
        "Treating conjugate subgroups as different covers. They give isomorphic covers (different basepoints), and only normal subgroups give regular covers.",
        "Thinking a covering map is the same as a local homeomorphism. A covering is also surjective and evenly covers neighborhoods; $(0,2)\\to S^1$, $t\\mapsto e^{2\\pi it}$ is a local homeomorphism but not a covering.",
      ],
      formulas: [
        "$p:E\\to X$: $p^{-1}(U)=\\bigsqcup V_\\alpha$ with $V_\\alpha\\cong U$; sheets $=[\\pi_1(X):p_*\\pi_1(E)]$",
        "lifting criterion: $f_*\\pi_1(Y)\\subseteq p_*\\pi_1(E)$",
        "$\\operatorname{Deck}(\\tilde X/X)\\cong\\pi_1(X)$; regular cover: $\\operatorname{Deck}\\cong\\pi_1(X)/H$",
        "connected covers $\\leftrightarrow$ conjugacy classes of subgroups of $\\pi_1(X)$",
        "$\\chi(E)=n\\chi(X)$ for an $n$-sheeted cover; $a_n(F_2)=1,3,13,71,461,\\dots$",
      ],
      deep: {
        intro: [
          "**Monodromy and the Galois correspondence in complex analysis.** The action of $\\pi_1(X)$ on a fiber of a cover is the monodromy; it encodes how solutions of an equation permute when the parameter circles a singularity, as the roots of $w^2=z$ swap when $z$ goes once around $0$. Riemann's existence theorem identifies finite covers of a punctured Riemann surface with finite-index subgroups, linking topology to algebraic curves.",
          "**Covering theory for groups acting on spaces.** For a properly discontinuous free action of $G$ on a simply connected $Y$, $Y\\to Y/G$ is the universal cover and $\\pi_1(Y/G)\\cong G$. This realizes every group as a fundamental group (of a $2$-complex) and underlies group cohomology: $H^*(G)=H^*(K(G,1))$.",
          "**Fibrations generalize coverings.** A covering is a fibration with discrete fiber; general fibrations have the homotopy lifting property, produce long exact sequences of homotopy groups and give the correct generalization of $\\pi_1$ computations to higher homotopy.",
        ],
        key: [
          "**Monodromy** is the action of $\\pi_1$ on fibers; it describes branching of algebraic functions.",
          "**Group actions:** $\\pi_1(Y/G)=G$ for free properly discontinuous actions on simply connected $Y$.",
          "**Fibrations** extend coverings and give long exact sequences of homotopy groups.",
        ],
        example: [
          "**Square root.** Going around $z=0$ once swaps the two branches of $\\sqrt z$: monodromy is the nontrivial element of $\\mathbb Z/2$.",
          "**Every group is a $\\pi_1$.** $F_n$ is $\\pi_1$ of a wedge of circles; $\\mathbb Z^n=\\pi_1(T^n)$; any presentation gives a $2$-complex.",
          "**Fibration.** $S^1\\to S^3\\to S^2$ (Hopf) has homotopy exact sequence showing $\\pi_3(S^2)=\\mathbb Z$.",
        ],
        mistakes: [
          "Confusing monodromy with deck transformations (they coincide on universal covers).",
          "Forgetting freeness: an action with fixed points does not give a covering.",
          "Assuming every fibration is a covering.",
        ],
        formulas: [
          "monodromy: $\\pi_1(X,x)\\to\\operatorname{Sym}(p^{-1}(x))$",
          "$\\pi_1(Y/G)\\cong G$ ($Y$ simply connected, $G$ free proper)",
          "fibration $F\\to E\\to B$: $\\cdots\\to\\pi_n(F)\\to\\pi_n(E)\\to\\pi_n(B)\\to\\pi_{n-1}(F)\\to\\cdots$",
        ],
      },
      quiz: [
        mc("Basics", "A covering space $p:E\\to X$ is a space in which", "each point of $X$ has an evenly covered neighborhood", ["every point has a unique preimage", "$E$ is compact", "$p$ is injective"], "Preimage is a disjoint union of copies of the neighborhood."),
        mc("Basics", "The map $z\\mapsto z^n$ on $S^1$ is a covering with", "$n$ sheets", ["$1$ sheet", "infinitely many sheets", "$2n$ sheets"], "It corresponds to the subgroup $n\\mathbb Z$ of $\\mathbb Z$."),
        mc("Key ideas", "Path lifting says that a path in $X$ with a chosen starting point in the fiber has", "a unique lift in $E$", ["no lift", "infinitely many lifts", "a lift only if closed"], "Also homotopies lift uniquely."),
        mc("Key ideas", "The number of sheets of a connected cover equals", "the index of $p_*\\pi_1(E)$ in $\\pi_1(X)$", ["the rank of $\\pi_1(X)$", "the order of $\\pi_1(E)$", "the Euler characteristic"], "For $z\\mapsto z^n$: index of $n\\mathbb Z$ is $n$."),
        mc("Worked examples", "The number of subgroups of index $2$ in the free group $F_2$ is", "$3$", ["$2$", "$4$", "$1$"], "Nonzero homomorphisms $F_2\\to\\mathbb Z/2$."),
        mc("Worked examples", "A $2$-sheeted cover of a genus-$2$ surface has genus", "$3$", ["$2$", "$4$", "$1$"], "$\\chi=-4=2-2g$."),
        mc("Worked examples", "Every map $S^2\\to S^1$ is null-homotopic because", "it lifts to the contractible $\\mathbb R$", ["$S^2$ is compact", "$S^1$ is a group", "$S^2$ has no loops"], "$S^2$ is simply connected."),
        mc("Theory and proofs", "The map $p_*:\\pi_1(E)\\to\\pi_1(X)$ is", "injective", ["surjective", "trivial", "an isomorphism"], "From homotopy lifting."),
        mc("Theory and proofs", "The lifting criterion says $f:Y\\to X$ lifts iff", "$f_*\\pi_1(Y)\\subseteq p_*\\pi_1(E)$", ["$f$ is injective", "$f$ is open", "$Y$ is compact"], "For path-connected, locally path-connected $Y$."),
        mc("Theory and proofs", "The deck group of the universal cover of $X$ is isomorphic to", "$\\pi_1(X)$", ["$\\{1\\}$", "$\\mathbb Z$ always", "$H_1(X)$ always"], "$\\mathbb R\\to S^1$ has deck group $\\mathbb Z$."),
        mc("Common mistakes", "A local homeomorphism need not be a covering, for example", "$(0,2)\\to S^1$, $t\\mapsto e^{2\\pi it}$", ["$\\mathbb R\\to S^1$", "$z\\mapsto z^2$", "the identity"], "Fibers over $1$ have different cardinalities."),
        mc("Common mistakes", "The classification of coverings needs $X$ to be", "locally path-connected and semilocally simply connected", ["compact", "Hausdorff only", "a manifold of dimension $2$"], "The Hawaiian earring has no universal cover.", true),
        mc("Common mistakes", "A cover is regular (Galois) exactly when $p_*\\pi_1(E)$ is", "normal in $\\pi_1(X)$", ["trivial", "finite", "abelian"], "Then $\\operatorname{Deck}\\cong\\pi_1(X)/H$.", true),
        mc("Quick reference", "The Euler characteristic of an $n$-sheeted cover of a finite complex is", "$n\\chi(X)$", ["$\\chi(X)$", "$\\chi(X)+n$", "$\\chi(X)/n$"], "Lift each cell $n$ times."),
        mc("Quick reference", "Connected covers of $X$ correspond to", "conjugacy classes of subgroups of $\\pi_1(X)$", ["elements of $\\pi_1(X)$", "normal subgroups only", "quotients of $H_1$"], "The universal cover is the trivial subgroup."),
      ],
    },
    {
      id: "simplicial-and-singular-homology-chain-complexes-exactness-mayer-vietoris-and-computations-for-spheres-and-surfaces",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Simplicial and Singular Homology: Chain Complexes, Homotopy Invariance, Mayer-Vietoris and Computations for Spheres and Surfaces",
      keywords: ["simplicial homology chain complex boundary map", "homology groups of the circle and the sphere", "homology of the projective plane has torsion z mod 2", "singular homology and homotopy invariance", "mayer vietoris sequence computation", "betti numbers and euler characteristic as alternating sum", "homology of the torus and klein bottle", "reduced homology of spheres", "boundary of a boundary is zero", "smith normal form of boundary matrices", "relative homology and the long exact sequence of a pair", "excision and the homology of a wedge sum"],
      intro: [
        "The fundamental group detects one-dimensional holes but is hard to compute and nonabelian. **Homology** replaces it by a family of **abelian groups** $H_n(X)$, one in each dimension, that count $n$-dimensional holes: $H_0$ counts components, $H_1$ counts loops that are not boundaries (it is the abelianization of $\\pi_1$), $H_2$ counts enclosed cavities. Homology is built algebraically from chains of simplices and computed by linear algebra, which makes it the workhorse invariant of topology.",
        "The construction is a **chain complex** $\\cdots\\to C_2\\xrightarrow{\\partial}C_1\\xrightarrow{\\partial}C_0\\to0$ with $\\partial\\partial=0$, and $H_n=\\ker\\partial_n/\\operatorname{im}\\partial_{n+1}$: cycles modulo boundaries. **Simplicial homology** uses a triangulation; **singular homology** uses all continuous maps of simplices and is manifestly a topological invariant, with the key properties of **homotopy invariance**, **excision** and the **Mayer-Vietoris sequence** for computation.",
        "This guide defines the boundary operator and homology, computes the standard examples (spheres, torus, projective plane, Klein bottle), explains the role of torsion, states the Eilenberg-Steenrod properties and uses Mayer-Vietoris.",
      ],
      key: [
        "**Simplicial chain complex.** For a simplicial complex $K$ with oriented simplices, $C_n(K)$ is the free abelian group on the $n$-simplices and $\\partial[v_0,\\dots,v_n]=\\sum_i(-1)^i[v_0,\\dots,\\hat v_i,\\dots,v_n]$. The identity $\\partial\\partial=0$ ('the boundary of a boundary is zero') holds because each face appears twice with opposite signs.",
        "**Homology groups.** $H_n(K)=\\ker\\partial_n/\\operatorname{im}\\partial_{n+1}$ (cycles mod boundaries). Its rank is the $n$-th **Betti number** $b_n$, and torsion measures non-orientable twisting. The **Euler characteristic** is $\\chi=\\sum(-1)^nb_n=\\sum(-1)^n\\#\\{n\\text{-simplices}\\}$.",
        "**The circle as a triangle.** Boundary of a triangle: $3$ vertices, $3$ edges. $\\partial_1$ has rank $2$, so $H_0=\\mathbb Z^{3-2}=\\mathbb Z$; $\\ker\\partial_1$ has rank $1$ (the loop $e_{12}+e_{23}+e_{31}$) and no $2$-simplices, so $H_1=\\mathbb Z$. For $S^1$: $H_0=\\mathbb Z$, $H_1=\\mathbb Z$.",
        "**Spheres.** The boundary of a tetrahedron ($4$ vertices, $6$ edges, $4$ triangles) triangulates $S^2$: $\\operatorname{rank}\\partial_1=3$, $\\operatorname{rank}\\partial_2=3$, so $H_0=\\mathbb Z$, $H_1=6-3-3=0$, $H_2=4-3=\\mathbb Z$. In general $\\tilde H_n(S^n)=\\mathbb Z$ and $H_k(S^n)=0$ for $0<k<n$; $\\chi(S^n)=1+(-1)^n$.",
        "**Torus and non-orientable surfaces.** $H_*(T^2)=\\mathbb Z,\\ \\mathbb Z^2,\\ \\mathbb Z$ ($\\chi=0$). For the projective plane: $H_0=\\mathbb Z$, $H_1=\\mathbb Z/2$, $H_2=0$ ($\\chi=1$). For the Klein bottle: $H_1=\\mathbb Z\\oplus\\mathbb Z/2$, $H_2=0$ ($\\chi=0$). The torsion $\\mathbb Z/2$ in $H_1$ is the footprint of non-orientability: $2a$ bounds but $a$ does not.",
        "**Projective plane computation.** The $6$-vertex triangulation of $\\mathbb{RP}^2$ has $15$ edges and $10$ triangles ($\\chi=6-15+10=1$). Smith normal form of $\\partial_2$ ($15\\times10$) has nine $1$'s and one $2$, so $H_1=\\mathbb Z/2$ and $H_2=0$; $\\partial_1$ has rank $5$ so $H_0=\\mathbb Z$.",
        "**Singular homology and invariance.** Define chains using continuous maps $\\sigma:\\Delta^n\\to X$. It is functorial and **homotopy invariant**: homotopic maps induce the same map on homology, so homotopy equivalent spaces have isomorphic homology. Hence contractible spaces have the homology of a point: $\\mathbb Z$ in degree $0$ and $0$ elsewhere. Simplicial and singular homology agree for triangulable spaces.",
        "**Relation to $\\pi_1$.** $H_0(X)=\\mathbb Z^{\\text{components}}$, and for path-connected $X$, $H_1(X)\\cong\\pi_1(X)^{ab}$ (Hurewicz). So $H_1(S^1\\vee S^1)=\\mathbb Z^2$ although $\\pi_1=F_2$ is nonabelian; homology forgets the order of generators.",
        "**Mayer-Vietoris and long exact sequences.** If $X=A\\cup B$ with $A,B$ open, there is a long exact sequence $\\cdots\\to H_n(A\\cap B)\\to H_n(A)\\oplus H_n(B)\\to H_n(X)\\to H_{n-1}(A\\cap B)\\to\\cdots$. Example: cover $S^n$ by two contractible caps with intersection $\\simeq S^{n-1}$; the sequence gives $\\tilde H_k(S^n)\\cong\\tilde H_{k-1}(S^{n-1})$, hence $\\tilde H_n(S^n)=\\mathbb Z$ by induction. For a wedge sum, $\\tilde H_n(X\\vee Y)=\\tilde H_n(X)\\oplus\\tilde H_n(Y)$.",
      ],
      theory: [
        "**$\\partial\\partial=0$.** For a simplex $[v_0,\\dots,v_n]$, applying $\\partial$ twice removes two vertices $v_i,v_j$ ($i<j$); the face with both removed occurs twice, once through removing $v_j$ first (sign $(-1)^j(-1)^i$) and once through removing $v_i$ first (sign $(-1)^i(-1)^{j-1}$), and these cancel. So $\\operatorname{im}\\partial_{n+1}\\subseteq\\ker\\partial_n$ and homology is defined.",
        "**Computing homology by Smith normal form.** Put $\\partial_n$ into diagonal form $\\operatorname{diag}(d_1,\\dots,d_r,0,\\dots)$ with $d_1\\mid d_2\\mid\\cdots$. Then $\\operatorname{rank}\\partial_n=r$, the free rank of $H_n$ is $\\dim C_n-r_n-r_{n+1}$, and the torsion subgroup of $H_{n}$ is $\\bigoplus\\mathbb Z/d_i$ for the diagonal entries $d_i>1$ of $\\partial_{n+1}$.",
        "**Homotopy invariance (idea).** A homotopy $F:X\\times[0,1]\\to Y$ between $f,g$ yields a chain homotopy $P$ with $\\partial P+P\\partial=g_\\#-f_\\#$, built by subdividing prisms $\\Delta^n\\times[0,1]$ into $(n+1)$-simplices. A chain homotopy implies equal maps on homology: a cycle $z$ has $g_\\#z-f_\\#z=\\partial Pz$, a boundary.",
        "**Eilenberg-Steenrod axioms.** Homology is characterized (on CW complexes) by: functoriality; homotopy invariance; a natural long exact sequence of a pair $(X,A)$; excision ($H_n(X,A)\\cong H_n(X\\setminus Z,A\\setminus Z)$ for $\\overline Z\\subseteq\\operatorname{int}A$); additivity; and the dimension axiom $H_n(\\text{pt})=0$ for $n>0$. Dropping the dimension axiom gives generalized theories like K-theory and cobordism.",
        "**Derivation of Mayer-Vietoris.** The short exact sequence of chain complexes $0\\to C_*(A\\cap B)\\to C_*(A)\\oplus C_*(B)\\to C_*(A+B)\\to0$, with $C_*(A+B)$ the chains small enough to lie in $A$ or $B$ (quasi-isomorphic to $C_*(X)$ by subdivision), gives a long exact sequence in homology by the snake lemma; the connecting map takes a cycle, writes it as a sum of a chain in $A$ and one in $B$, and takes the boundary.",
      ],
      proofs: [
        "**Triangle boundary.** Vertices $v_1,v_2,v_3$, edges $e_{12},e_{23},e_{13}$. $\\partial e_{ij}=v_j-v_i$. Rank of $\\partial_1$ is $2$ (images $v_2-v_1$, $v_3-v_2$, $v_3-v_1$ span a rank-$2$ lattice). $H_0=\\mathbb Z^3/\\operatorname{im}\\partial_1=\\mathbb Z$. $\\ker\\partial_1$ has rank $3-2=1$, generated by $e_{12}+e_{23}-e_{13}$, and $C_2=0$, so $H_1=\\mathbb Z$.",
        "**Tetrahedron boundary.** $C_0=\\mathbb Z^4$, $C_1=\\mathbb Z^6$, $C_2=\\mathbb Z^4$. $\\operatorname{rank}\\partial_1=3$ and $\\operatorname{rank}\\partial_2=3$ (the four face boundaries sum to zero, leaving rank $3$). $H_0=\\mathbb Z^{4-3}=\\mathbb Z$, $H_1=\\mathbb Z^{6-3-3}=0$, $H_2=\\mathbb Z^{4-3}=\\mathbb Z$. $\\chi=4-6+4=2=1+0+1$ ✓.",
        "**$\\mathbb{RP}^2$ by computer.** For the $6$-vertex triangulation with triangles $123,134,145,156,162,235,346,452,563,624$ every edge lies in exactly two triangles and $\\partial_1\\partial_2=0$ (checked); Smith normal form of $\\partial_2$ is $(1^9,2)$ and of $\\partial_1$ is $(1^5)$. So $H_0=\\mathbb Z$, $H_1=\\mathbb Z/2$ (torsion from the entry $2$), and $H_2=\\mathbb Z^{10-10}=0$.",
        "**Cellular preview: Klein bottle.** One vertex, edges $a,b$, one $2$-cell with boundary word $abab^{-1}$, so $\\partial_2(e^2)=a+b+a-b=2a$ and $\\partial_1=0$. Then $H_1=\\mathbb Z^2/\\langle(2,0)\\rangle=\\mathbb Z/2\\oplus\\mathbb Z$ and $H_2=\\ker\\partial_2=0$. For the torus $aba^{-1}b^{-1}$: $\\partial_2=a+b-a-b=0$, so $H_1=\\mathbb Z^2$ and $H_2=\\mathbb Z$.",
        "**$H_*(S^n)$ by Mayer-Vietoris.** Cover $S^n=A\\cup B$ by slightly enlarged upper and lower hemispheres, both contractible, with $A\\cap B\\simeq S^{n-1}$. For $k\\ge2$: $0=H_k(A)\\oplus H_k(B)\\to H_k(S^n)\\to H_{k-1}(A\\cap B)\\to H_{k-1}(A)\\oplus H_{k-1}(B)=0$, so $H_k(S^n)\\cong H_{k-1}(S^{n-1})$. Starting from $\\tilde H_0(S^0)=\\mathbb Z$, induction gives $\\tilde H_n(S^n)=\\mathbb Z$ and the rest zero.",
        "**$H_1=\\pi_1^{ab}$ for a wedge of circles.** For $\\bigvee_kS^1$, $\\pi_1=F_k$ and $F_k^{ab}=\\mathbb Z^k$; the graph has one vertex and $k$ edges, so $\\partial_1=0$ and $H_1=C_1=\\mathbb Z^k$ ✓.",
      ],
      example: [
        "**Topological data analysis.** Persistent homology computes Betti numbers of point clouds at all scales (connected components, loops, voids), used in shape analysis, materials science and neuroscience.",
        "**Distinguishing spaces.** Homology proves that spheres of different dimensions are not homotopy equivalent ($H_n(S^n)=\\mathbb Z$), that there is no retraction $D^n\\to S^{n-1}$ (Brouwer's fixed point theorem), and that $\\mathbb R^n\\not\\cong\\mathbb R^m$ for $n\\ne m$ by comparing local homology $H_n(\\mathbb R^n,\\mathbb R^n\\setminus\\{0\\})=\\mathbb Z$.",
        "**Physics and engineering.** Kirchhoff's laws and discrete exterior calculus are chain-complex statements: $H_1$ of a circuit graph counts independent loops ($E-V+1$), and the boundary operator on a mesh underlies finite element methods for Maxwell's equations.",
      ],
      mistakes: [
        "Confusing cycles with boundaries. Homology is cycles **modulo** boundaries; a cycle that bounds contributes nothing.",
        "Forgetting torsion. Betti numbers alone miss it: $\\mathbb{RP}^2$ and a point have the same rational homology in positive degrees.",
        "Thinking $H_1$ equals $\\pi_1$. It is the abelianization: the wedge $S^1\\vee S^1$ ($\\pi_1=F_2$, nonabelian) and the torus ($\\pi_1=\\mathbb Z^2$) have different fundamental groups but the same $H_1=\\mathbb Z^2$.",
        "Assuming homotopy equivalent spaces have the same simplicial complex. Only homology (and other homotopy invariants) agree.",
        "Using ordinary instead of reduced homology in Mayer-Vietoris computations where the intersection may be empty or disconnected, which creates off-by-one errors in degree zero.",
      ],
      formulas: [
        "$\\partial[v_0,\\dots,v_n]=\\sum_i(-1)^i[v_0,\\dots,\\hat v_i,\\dots,v_n]$; $\\partial\\partial=0$",
        "$H_n=\\ker\\partial_n/\\operatorname{im}\\partial_{n+1}$; $\\chi=\\sum(-1)^nb_n=\\sum(-1)^n(\\#n\\text{-simplices})$",
        "$\\tilde H_k(S^n)=\\mathbb Z$ for $k=n$, else $0$; $H_*(T^2)=(\\mathbb Z,\\mathbb Z^2,\\mathbb Z)$; $H_*(\\mathbb{RP}^2)=(\\mathbb Z,\\mathbb Z/2,0)$",
        "$H_1(X)\\cong\\pi_1(X)^{ab}$ for path-connected $X$",
        "Mayer-Vietoris: $\\cdots\\to H_n(A\\cap B)\\to H_n(A)\\oplus H_n(B)\\to H_n(X)\\to H_{n-1}(A\\cap B)\\to\\cdots$",
      ],
      deep: {
        intro: [
          "**Homology with coefficients and the universal coefficient theorem.** $H_n(X;G)$ uses chains with coefficients in an abelian group $G$, and $H_n(X;G)\\cong H_n(X)\\otimes G\\oplus\\operatorname{Tor}(H_{n-1}(X),G)$. For $\\mathbb{RP}^2$ with $\\mathbb Z/2$ coefficients all $H_0,H_1,H_2$ equal $\\mathbb Z/2$: the torsion becomes visible as ranks.",
          "**Kunneth formula.** For a product, $H_n(X\\times Y;F)=\\bigoplus_{i+j=n}H_i(X;F)\\otimes H_j(Y;F)$ over a field $F$; so the Poincare polynomial multiplies: $P_{T^2}(t)=(1+t)^2=1+2t+t^2$. Over $\\mathbb Z$ a $\\operatorname{Tor}$ term appears.",
          "**Spectral sequences and generalized homology.** Computations for fibrations and filtrations use spectral sequences; replacing the dimension axiom gives homology theories such as K-theory, bordism and stable homotopy, which see finer information than $H_*$.",
        ],
        key: [
          "**Universal coefficients:** $H_n(X;G)=H_n\\otimes G\\oplus\\operatorname{Tor}(H_{n-1},G)$.",
          "**Kunneth:** Poincare polynomials multiply over a field.",
          "**Generalized homology** drops the dimension axiom (K-theory, bordism).",
        ],
        example: [
          "**$\\mathbb{RP}^2$ mod $2$.** $H_1(\\mathbb{RP}^2;\\mathbb Z/2)=\\mathbb Z/2\\otimes\\mathbb Z/2=\\mathbb Z/2$ and $H_2=\\operatorname{Tor}(\\mathbb Z/2,\\mathbb Z/2)=\\mathbb Z/2$.",
          "**$T^3$.** $P(t)=(1+t)^3=1+3t+3t^2+t^3$, $\\chi=0$.",
          "**Bordism.** Unoriented bordism classes of manifolds form a ring; $\\mathbb{RP}^2$ is a generator not a boundary.",
        ],
        mistakes: [
          "Ignoring Tor terms in the universal coefficient theorem.",
          "Applying Kunneth over $\\mathbb Z$ without the correction.",
          "Assuming generalized homology obeys the dimension axiom.",
        ],
        formulas: [
          "$H_n(X;G)\\cong H_n(X)\\otimes G\\oplus\\operatorname{Tor}(H_{n-1}(X),G)$",
          "$P_{X\\times Y}(t)=P_X(t)P_Y(t)$ over a field",
          "$\\chi(X\\times Y)=\\chi(X)\\chi(Y)$",
        ],
      },
      quiz: [
        mc("Basics", "The boundary operator satisfies", "$\\partial\\partial=0$", ["$\\partial=0$", "$\\partial\\partial=\\mathrm{id}$", "$\\partial^2=\\partial$"], "The boundary of a boundary is zero."),
        mc("Basics", "The homology group $H_n$ is", "cycles modulo boundaries", ["boundaries modulo cycles", "all chains", "the kernel only"], "$\\ker\\partial_n/\\operatorname{im}\\partial_{n+1}$."),
        mc("Key ideas", "The homology of the sphere $S^2$ is", "$\\mathbb Z,\\ 0,\\ \\mathbb Z$", ["$\\mathbb Z,\\ \\mathbb Z,\\ \\mathbb Z$", "$\\mathbb Z,\\ \\mathbb Z^2,\\ \\mathbb Z$", "$0,0,\\mathbb Z$"], "Reduced: only $H_2$."),
        mc("Key ideas", "$H_1$ of the projective plane is", "$\\mathbb Z/2$", ["$\\mathbb Z$", "$0$", "$\\mathbb Z^2$"], "Torsion from non-orientability."),
        mc("Worked examples", "The boundary of a tetrahedron has $\\chi=$", "$2$", ["$1$", "$0$", "$4$"], "$4-6+4$."),
        mc("Worked examples", "The Klein bottle has $H_1=$", "$\\mathbb Z\\oplus\\mathbb Z/2$", ["$\\mathbb Z^2$", "$\\mathbb Z/2$", "$\\mathbb Z$"], "$\\partial_2=2a$."),
        mc("Worked examples", "The torus has Betti numbers", "$1,2,1$", ["$1,1,1$", "$1,0,1$", "$1,2,0$"], "$\\chi=0$."),
        mc("Theory and proofs", "Torsion in $H_n$ is read from", "diagonal entries greater than $1$ in the Smith form of $\\partial_{n+1}$", ["the rank of $\\partial_n$", "the number of simplices", "the kernel of $\\partial_n$"], "Entries $d_i>1$ give $\\mathbb Z/d_i$."),
        mc("Theory and proofs", "Homotopy invariance follows from", "a chain homotopy built from prisms", ["the open mapping theorem", "Tychonoff", "the Euler formula"], "$\\partial P+P\\partial=g_\\#-f_\\#$."),
        mc("Theory and proofs", "Mayer-Vietoris for $S^n=A\\cup B$ with contractible caps gives", "$\\tilde H_k(S^n)\\cong\\tilde H_{k-1}(S^{n-1})$", ["$H_k(S^n)=0$", "$H_k(S^n)=H_k(S^{n-1})$", "$H_k(S^n)=\\mathbb Z$ for all $k$"], "Induction gives $\\tilde H_n(S^n)=\\mathbb Z$.", true),
        mc("Common mistakes", "$H_1(X)$ is related to $\\pi_1(X)$ by", "$H_1=\\pi_1^{ab}$ (abelianization)", ["$H_1=\\pi_1$ always", "$H_1=0$ always", "$H_1=\\pi_2$"], "$H_1(S^1\\vee S^1)=\\mathbb Z^2$ though $\\pi_1=F_2$."),
        mc("Common mistakes", "Betti numbers alone", "miss torsion (e.g. $\\mathbb Z/2$ in $\\mathbb{RP}^2$)", ["determine homology completely", "are always $0$", "equal the Euler characteristic"], "They are ranks of the free parts.", true),
        mc("Common mistakes", "A cycle that is also a boundary", "contributes zero to homology", ["is a generator of $H_n$", "is torsion", "is not allowed"], "Homology kills boundaries."),
        mc("Quick reference", "The Euler characteristic equals", "$\\sum(-1)^nb_n$", ["$\\sum b_n$", "$b_0-b_1$", "$\\prod b_n$"], "Also the alternating count of simplices."),
        mc("Quick reference", "A contractible space has the homology of", "a point", ["a circle", "a sphere", "nothing"], "$\\mathbb Z$ in degree $0$ only."),
      ],
    },
    {
      id: "cohomology-and-the-cup-product-universal-coefficients-ring-structure-of-the-torus-and-projective-spaces",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Cohomology and the Cup Product: Cochains, Universal Coefficients and the Ring Structure of the Torus and Projective Spaces",
      keywords: ["cohomology ring and the cup product", "cochain complex and the coboundary operator", "universal coefficient theorem for cohomology ext term", "cohomology ring of the torus a squared zero", "cohomology of complex projective space polynomial ring", "cohomology of real projective space with z mod 2 coefficients", "cup product distinguishes torus from sphere wedge circles", "graded commutativity of the cup product", "cohomology is contravariant", "ext z mod 2 z equals z mod 2", "kunneth formula for cohomology rings", "de rham cohomology and singular cohomology"],
      intro: [
        "**Cohomology** is the dual of homology: instead of chains of simplices, it uses **cochains**, functions on simplices (or linear functionals on chains), with a **coboundary** $\\delta:C^n\\to C^{n+1}$ dual to $\\partial$. The groups $H^n(X;G)$ carry the same information as homology in a dual form, but cohomology has a decisive extra feature: a multiplication, the **cup product** $H^p\\times H^q\\to H^{p+q}$, making $H^*(X)$ a **graded ring**. This ring structure distinguishes spaces that homology alone cannot.",
        "Cohomology is **contravariant** (a map $f:X\\to Y$ induces $f^*:H^*(Y)\\to H^*(X)$), measures obstructions and classifies geometric objects (line bundles correspond to $H^2$ classes), and its de Rham version is computed from differential forms. The cup product records how classes intersect: on a manifold it is Poincare dual to intersection of submanifolds.",
        "This guide defines cochains and cohomology, states the universal coefficient theorem, introduces the cup product and its graded commutativity, and computes the cohomology rings of spheres, the torus, and complex and real projective spaces.",
      ],
      key: [
        "**Cochains and coboundary.** $C^n(X;G)=\\operatorname{Hom}(C_n(X),G)$ and $\\delta\\varphi=\\varphi\\circ\\partial$ (up to sign), so $\\delta\\delta=0$ and $H^n(X;G)=\\ker\\delta/\\operatorname{im}\\delta$. A map $f$ induces $f^*:H^n(Y)\\to H^n(X)$ in the opposite direction, and homotopic maps induce the same $f^*$.",
        "**Universal coefficient theorem.** $H^n(X;G)\\cong\\operatorname{Hom}(H_n(X),G)\\oplus\\operatorname{Ext}(H_{n-1}(X),G)$. Free parts of homology dualize to free parts of cohomology (same Betti numbers); **torsion shifts up one degree**: a $\\mathbb Z/m$ in $H_{n-1}$ gives $\\operatorname{Ext}(\\mathbb Z/m,\\mathbb Z)=\\mathbb Z/m$ in $H^n$.",
        "**Examples via UCT.** $\\mathbb{RP}^2$: $H_*=(\\mathbb Z,\\mathbb Z/2,0)$ gives $H^0=\\mathbb Z$, $H^1=\\operatorname{Hom}(\\mathbb Z/2,\\mathbb Z)=0$, $H^2=\\operatorname{Ext}(\\mathbb Z/2,\\mathbb Z)=\\mathbb Z/2$. With $\\mathbb Z/2$ coefficients $H^*(\\mathbb{RP}^2;\\mathbb Z/2)=(\\mathbb Z/2,\\mathbb Z/2,\\mathbb Z/2)$. Torus: $H^*=(\\mathbb Z,\\mathbb Z^2,\\mathbb Z)$; Klein bottle: $H^1=\\mathbb Z$, $H^2=\\mathbb Z/2$.",
        "**The cup product.** For cochains $\\alpha\\in C^p$, $\\beta\\in C^q$, define $(\\alpha\\cup\\beta)[v_0,\\dots,v_{p+q}]=\\alpha[v_0,\\dots,v_p]\\,\\beta[v_p,\\dots,v_{p+q}]$ (front face times back face). It satisfies $\\delta(\\alpha\\cup\\beta)=\\delta\\alpha\\cup\\beta+(-1)^p\\alpha\\cup\\delta\\beta$, so it descends to $H^p\\times H^q\\to H^{p+q}$, associative with unit $1\\in H^0$.",
        "**Graded commutativity.** $\\alpha\\cup\\beta=(-1)^{pq}\\beta\\cup\\alpha$. In particular for odd-degree $\\alpha$, $2\\alpha^2=0$, so $\\alpha^2=0$ over $\\mathbb Z$ torsion-free (and over $\\mathbb Q$). Naturality: $f^*(\\alpha\\cup\\beta)=f^*\\alpha\\cup f^*\\beta$, so $f^*$ is a ring homomorphism.",
        "**The torus.** $H^*(T^2;\\mathbb Z)=\\mathbb Z[a,b]/(a^2,b^2,ab+ba)$ with $|a|=|b|=1$: classes $1;\\ a,b;\\ ab$ with $a^2=b^2=0$ and $a\\cup b=-b\\cup a$ generating $H^2=\\mathbb Z$. The ring is the exterior algebra $\\Lambda(a,b)$.",
        "**The cup product beats homology.** The torus $T^2$ and the space $S^2\\vee S^1\\vee S^1$ have the **same homology** $(\\mathbb Z,\\mathbb Z^2,\\mathbb Z)$. In $T^2$ there are $a,b\\in H^1$ with $a\\cup b$ a generator of $H^2$; in the wedge all products of degree-$1$ classes vanish. So the spaces are not homotopy equivalent.",
        "**Projective spaces.** $H^*(\\mathbb{CP}^n;\\mathbb Z)=\\mathbb Z[x]/(x^{n+1})$ with $|x|=2$: cells in dimensions $0,2,\\dots,2n$ and $x^k$ generates $H^{2k}$. $H^*(\\mathbb{RP}^n;\\mathbb Z/2)=\\mathbb Z/2[x]/(x^{n+1})$ with $|x|=1$. Similarly $H^*(\\mathbb{HP}^n)=\\mathbb Z[y]/(y^{n+1})$, $|y|=4$. These rings encode intersection of linear subspaces: two lines in $\\mathbb{CP}^2$ meet in one point since $x^2$ is the generator.",
        "**Applications of the ring.** The Borsuk-Ulam theorem follows from $x^{n+1}=0$ in $\\mathbb{RP}^n$ (no odd map $S^n\\to S^{n-1}$); the nonexistence of maps $\\mathbb{CP}^2\\to S^4$ of nonzero degree preserving structure and the Hopf invariant (a map $S^3\\to S^2$ with $f^*(x)^2\\ne0$ in the mapping cone) all use cup products.",
      ],
      theory: [
        "**Proof of the universal coefficient theorem (idea).** The chain complex $C_*$ of free abelian groups gives an exact sequence $0\\to Z_n\\to C_n\\to B_{n-1}\\to0$ which splits (free groups); applying $\\operatorname{Hom}(-,G)$ and taking cohomology gives a short exact sequence $0\\to\\operatorname{Ext}(H_{n-1},G)\\to H^n(C;G)\\to\\operatorname{Hom}(H_n,G)\\to0$, which also splits (non-naturally).",
        "**Leibniz rule and well-definedness.** If $\\delta\\alpha=0$ and $\\delta\\beta=0$ then $\\delta(\\alpha\\cup\\beta)=0$, and replacing $\\alpha$ by $\\alpha+\\delta\\gamma$ changes the product by $\\delta(\\gamma\\cup\\beta)$, a coboundary (using the Leibniz formula), so the product on cohomology is well defined.",
        "**Graded commutativity.** The cochain-level product is not commutative, but there is a chain homotopy $\\cup_1$ with $\\delta(\\alpha\\cup_1\\beta)=\\pm(\\alpha\\cup\\beta-(-1)^{pq}\\beta\\cup\\alpha)+\\ldots$; this is the origin of the Steenrod squares $Sq^i$, cohomology operations refining the cup product ($Sq^n(x)=x^2$ for $|x|=n$).",
        "**Why $\\mathbb{CP}^n$ has a polynomial ring.** $\\mathbb{CP}^n$ has one cell in each even dimension, so $H^{2k}=\\mathbb Z$ generated by $x^k$ (induction: $\\mathbb{CP}^{n-1}\\subset\\mathbb{CP}^n$ and Poincare duality shows $x^n$ is a generator since the self-intersection of a hyperplane is a point). Poincare duality is what forces $x^k\\ne0$ for $k\\le n$.",
        "**Cohomology ring versus de Rham ring.** On a smooth manifold, the de Rham cohomology $H^*_{dR}(M)$ with wedge product is isomorphic as a ring to $H^*(M;\\mathbb R)$ with cup product (de Rham theorem). On $T^2$ the forms $d\\theta_1,d\\theta_2$ represent $a,b$ and $d\\theta_1\\wedge d\\theta_2=-d\\theta_2\\wedge d\\theta_1$ is the graded commutativity.",
      ],
      proofs: [
        "**$H^*(\\mathbb{RP}^2;\\mathbb Z)$ by UCT.** $H_0=\\mathbb Z$, $H_1=\\mathbb Z/2$, $H_2=0$. $H^0=\\operatorname{Hom}(\\mathbb Z,\\mathbb Z)=\\mathbb Z$. $H^1=\\operatorname{Hom}(H_1,\\mathbb Z)\\oplus\\operatorname{Ext}(H_0,\\mathbb Z)=\\operatorname{Hom}(\\mathbb Z/2,\\mathbb Z)\\oplus0=0$. $H^2=\\operatorname{Hom}(0,\\mathbb Z)\\oplus\\operatorname{Ext}(\\mathbb Z/2,\\mathbb Z)=\\mathbb Z/2$. So $H^*(\\mathbb{RP}^2;\\mathbb Z)=(\\mathbb Z,0,\\mathbb Z/2)$: the torsion moved up one degree.",
        "**Mod 2 coefficients.** $H^1(\\mathbb{RP}^2;\\mathbb Z/2)=\\operatorname{Hom}(\\mathbb Z/2,\\mathbb Z/2)\\oplus\\operatorname{Ext}(\\mathbb Z,\\mathbb Z/2)=\\mathbb Z/2$, $H^2=\\operatorname{Hom}(0,\\cdot)\\oplus\\operatorname{Ext}(\\mathbb Z/2,\\mathbb Z/2)=\\mathbb Z/2$. The ring is $\\mathbb Z/2[x]/(x^3)$: $x\\ne0$, $x^2\\ne0$ generates $H^2$, $x^3=0$.",
        "**Torus versus wedge.** In the wedge $W=S^2\\vee S^1\\vee S^1$ with $H^1=\\langle a,b\\rangle$ and $H^2=\\langle c\\rangle$: any product $a\\cup b$ is zero because the classes $a,b$ are supported on the circles and $c$ on the sphere, and the supports meet only at the wedge point (cup product of classes supported on disjoint pieces is zero). In $T^2$, $a\\cup b$ evaluates to $\\pm1$ on the fundamental class. So $H^*(T^2)\\not\\cong H^*(W)$ as rings.",
        "**$a^2=0$ on the torus.** By graded commutativity $a\\cup a=(-1)^{1\\cdot1}a\\cup a=-a\\cup a$, so $2a^2=0$; since $H^2(T^2)=\\mathbb Z$ is torsion-free, $a^2=0$. In $\\mathbb{RP}^2$ with $\\mathbb Z/2$ coefficients the same argument gives only $2x^2=0$, no information, consistent with $x^2\\ne0$.",
        "**$\\mathbb{CP}^2$.** $H^*=\\mathbb Z[x]/(x^3)$: $H^0=H^2=H^4=\\mathbb Z$ with $x^2$ generating $H^4$. Geometric meaning: two distinct lines in $\\mathbb{CP}^2$ meet in exactly one point, $x\\cup x=[\\text{pt}]$. Betti numbers $1,0,1,0,1$ and $\\chi=3$.",
        "**Borsuk-Ulam via $\\mathbb{RP}^n$.** Suppose $g:S^n\\to S^{n-1}$ is odd. It induces $\\bar g:\\mathbb{RP}^n\\to\\mathbb{RP}^{n-1}$ that is an isomorphism on $\\pi_1$ (for $n\\ge2$), so $\\bar g^*x=x$ in $H^1(\\;;\\mathbb Z/2)$. Then $0=\\bar g^*(x^n)=(\\bar g^*x)^n=x^n\\ne0$ in $H^n(\\mathbb{RP}^n;\\mathbb Z/2)$, a contradiction.",
      ],
      example: [
        "**Geometry and physics.** Characteristic classes (Euler, Stiefel-Whitney, Chern, Pontryagin) are cohomology classes of the base space measuring twisting of bundles; Chern classes $c_1\\in H^2$ classify complex line bundles, and the cup product encodes products of fields and anomalies.",
        "**Algebraic geometry and number theory.** Etale and sheaf cohomology are cohomology theories in which the cup product and the Weil conjectures live; the rings $H^*(\\mathbb{P}^n)=\\mathbb Z[x]/(x^{n+1})$ count points over finite fields.",
        "**Data and obstructions.** Cohomology classes obstruct solving problems globally from local solutions (a closed form that is not exact, a bundle with no section); persistent cohomology and circular coordinates are used in data analysis.",
      ],
      mistakes: [
        "Assuming cohomology groups are the same as homology groups. They agree in free ranks but torsion shifts up one degree.",
        "Forgetting that cohomology is contravariant ($f^*$ goes backward) and that the cup product is a ring homomorphism under $f^*$.",
        "Using plain commutativity. The cup product is graded commutative: odd-degree classes anticommute.",
        "Concluding two spaces are homotopy equivalent because their cohomology groups agree. Compare ring structures.",
        "Mixing coefficients: $x^2\\ne0$ in $H^*(\\mathbb{RP}^2;\\mathbb Z/2)$ but $H^*(\\mathbb{RP}^2;\\mathbb Z)$ has no degree-$1$ class at all.",
      ],
      formulas: [
        "$H^n(X;G)\\cong\\operatorname{Hom}(H_n,G)\\oplus\\operatorname{Ext}(H_{n-1},G)$",
        "$\\delta(\\alpha\\cup\\beta)=\\delta\\alpha\\cup\\beta+(-1)^p\\alpha\\cup\\delta\\beta$; $\\alpha\\cup\\beta=(-1)^{pq}\\beta\\cup\\alpha$",
        "$H^*(T^2)=\\Lambda_{\\mathbb Z}(a,b)$; $H^*(\\mathbb{CP}^n)=\\mathbb Z[x]/(x^{n+1})$, $|x|=2$",
        "$H^*(\\mathbb{RP}^n;\\mathbb Z/2)=\\mathbb Z/2[x]/(x^{n+1})$, $|x|=1$",
        "$f^*(\\alpha\\cup\\beta)=f^*\\alpha\\cup f^*\\beta$",
      ],
      deep: {
        intro: [
          "**Steenrod operations.** The Steenrod squares $Sq^i:H^n(X;\\mathbb Z/2)\\to H^{n+i}(X;\\mathbb Z/2)$ are natural operations refining the cup square ($Sq^n x=x^2$). They detect, for example, that $\\eta:S^3\\to S^2$ (Hopf) is essential and are the starting point for computing homotopy groups of spheres via the Adams spectral sequence.",
          "**Cohomology of groups and classifying spaces.** For a discrete group $G$, $H^n(G;M)=H^n(K(G,1);M)$; $H^1$ classifies extensions and derivations, $H^2$ extensions of groups; $H^*(\\mathbb Z/2;\\mathbb Z/2)=\\mathbb Z/2[x]$ is the cohomology of $\\mathbb{RP}^\\infty=K(\\mathbb Z/2,1)$.",
          "**Cohomology theories and representability.** Cohomology classes are homotopy classes of maps into Eilenberg-MacLane spaces: $H^n(X;G)=[X,K(G,n)]$. Line bundles correspond to $[X,\\mathbb{CP}^\\infty]=H^2(X;\\mathbb Z)$, the origin of $c_1$.",
        ],
        key: [
          "**Steenrod squares** refine the cup square and drive homotopy computations.",
          "**Group cohomology** is the cohomology of $K(G,1)$.",
          "**Representability:** $H^n(X;G)=[X,K(G,n)]$.",
        ],
        example: [
          "**Hopf invariant.** The cone of the Hopf map $S^3\\to S^2$ is $\\mathbb{CP}^2$ with $x^2\\ne0$, showing the map is essential.",
          "**Group cohomology.** $H^2(\\mathbb Z/2;\\mathbb Z)=\\mathbb Z/2$ classifies central extensions such as $\\mathbb Z/4\\to\\mathbb Z/2$.",
          "**Line bundles.** The tautological bundle over $\\mathbb{CP}^n$ has $c_1=-x$.",
        ],
        mistakes: [
          "Confusing group cohomology with the cohomology of a presentation complex.",
          "Treating Steenrod squares as ring operations beyond the cup product.",
          "Forgetting that representability needs CW complexes.",
        ],
        formulas: [
          "$Sq^n x=x^2$ for $|x|=n$",
          "$H^n(G;M)=H^n(K(G,1);M)$",
          "$H^n(X;G)=[X,K(G,n)]$; $H^2(X;\\mathbb Z)=[X,\\mathbb{CP}^\\infty]$",
        ],
      },
      quiz: [
        mc("Basics", "Cohomology is", "contravariant: $f:X\\to Y$ induces $f^*:H^*(Y)\\to H^*(X)$", ["covariant", "independent of maps", "defined only for spheres"], "Arrows reverse."),
        mc("Basics", "The cup product makes $H^*(X)$ into", "a graded ring", ["a vector space only", "a field", "a group of order $2$"], "$H^p\\times H^q\\to H^{p+q}$."),
        mc("Key ideas", "By the universal coefficient theorem, $\\mathbb Z/2$ torsion in $H_1$ appears in", "$H^2$", ["$H^1$", "$H^0$", "$H^3$"], "$\\operatorname{Ext}(\\mathbb Z/2,\\mathbb Z)=\\mathbb Z/2$."),
        mc("Key ideas", "The cup product is graded commutative: $\\alpha\\cup\\beta=$", "$(-1)^{pq}\\beta\\cup\\alpha$", ["$\\beta\\cup\\alpha$", "$-\\beta\\cup\\alpha$ always", "$0$"], "Odd classes anticommute."),
        mc("Worked examples", "$H^2(\\mathbb{RP}^2;\\mathbb Z)$ is", "$\\mathbb Z/2$", ["$\\mathbb Z$", "$0$", "$\\mathbb Z^2$"], "From $\\operatorname{Ext}(H_1,\\mathbb Z)$."),
        mc("Worked examples", "The cohomology ring of the torus is", "an exterior algebra on two degree-$1$ classes", ["a polynomial ring in one variable", "$\\mathbb Z[x]/(x^3)$", "trivial"], "$a^2=b^2=0$, $ab$ generates $H^2$."),
        mc("Worked examples", "$H^*(\\mathbb{CP}^2;\\mathbb Z)$ is", "$\\mathbb Z[x]/(x^3)$ with $|x|=2$", ["$\\mathbb Z[x]/(x^2)$", "$\\mathbb Z[x]$", "$\\Lambda(x)$"], "Betti numbers $1,0,1,0,1$."),
        mc("Theory and proofs", "The torus and $S^2\\vee S^1\\vee S^1$ are distinguished by", "the cup product on $H^1$", ["their Betti numbers", "their Euler characteristic", "their $H_0$"], "They have the same homology."),
        mc("Theory and proofs", "$a\\cup a=0$ for $a\\in H^1(T^2;\\mathbb Z)$ because", "$2a^2=0$ by graded commutativity and $H^2$ is torsion-free", ["$H^1=0$", "$a=0$", "$H^2$ is finite"], "No $2$-torsion in $\\mathbb Z$."),
        mc("Theory and proofs", "Borsuk-Ulam is proved using", "$x^{n+1}=0$ but $x^n\\ne0$ in $H^*(\\mathbb{RP}^n;\\mathbb Z/2)$", ["Tychonoff's theorem", "the Euler formula", "Fubini"], "An odd map would force $x^n=0$.", true),
        mc("Common mistakes", "Homology and cohomology agree in", "free rank, while torsion shifts up one degree", ["all aspects", "nothing", "torsion only"], "UCT."),
        mc("Common mistakes", "Two spaces with isomorphic cohomology groups", "need not be homotopy equivalent; compare cup products", ["are always homotopy equivalent", "have the same $\\pi_1$", "are homeomorphic"], "Torus versus wedge.", true),
        mc("Common mistakes", "$H^*(\\mathbb{RP}^n;\\mathbb Z/2)$ is", "$\\mathbb Z/2[x]/(x^{n+1})$ with $|x|=1$", ["$\\mathbb Z[x]/(x^{n+1})$", "$\\Lambda(x)$", "trivial"], "The integral ring has torsion instead."),
        mc("Quick reference", "$f^*(\\alpha\\cup\\beta)=$", "$f^*\\alpha\\cup f^*\\beta$", ["$f^*(\\alpha)+f^*(\\beta)$", "$f_*\\alpha\\cup f_*\\beta$", "$0$"], "A ring homomorphism."),
        mc("Quick reference", "On a smooth manifold the de Rham ring with wedge product is isomorphic to", "$H^*(M;\\mathbb R)$ with cup product", ["$H_*(M;\\mathbb Z)$", "$\\pi_*(M)$", "$H^*(M;\\mathbb Z/2)$"], "The de Rham theorem."),
      ],
    },
  );

  // ---- Covering spaces: the helix over the circle; the double cover of the figure eight. ----
  const helix = (() => {
    const cx = 130; const top = 20;
    let d = "";
    for (let t = 0; t <= 3.02; t += 0.04) { const a = 2 * Math.PI * t; d += `${t === 0 ? "M" : "L"}${FG.n(cx + 36 * Math.cos(a))},${FG.n(top + 78 - t * 24 + 12 * Math.sin(a))} `; }
    let inner = text(240, 14, "R covers the circle: the helix projects down to the loop", label("fg-ta", "middle", 12));
    inner += path(d, "fg-a") + arrow(cx, top + 82, cx, top + 100, "fg-b") + text(cx + 10, top + 94, "p", label("fg-tb", "start", 11));
    inner += `<ellipse cx="${cx}" cy="${top + 120}" rx="36" ry="12" class="fg-b" fill="none" stroke-width="2"/>`;
    inner += text(cx, top + 148, "S1 (the circle)", label("fg-tm", "middle", 10));
    inner += text(350, 56, "deck group Z: shifting up", label("fg-t", "middle", 10)) + text(350, 70, "one turn (translation by 1)", label("fg-t", "middle", 10)) + text(350, 96, "a loop lifts to a path;", label("fg-tb", "middle", 10)) + text(350, 110, "its end height n is the", label("fg-tb", "middle", 10)) + text(350, 124, "winding number: pi1 = Z", label("fg-tb", "middle", 10));
    return FG.svg(inner, "A helix of three turns standing over a circle, with an arrow down to the circle: the real line covers the circle by winding; lifting a loop gives a path whose end height is the winding number, so the fundamental group of the circle is the integers, with deck group the integers acting by shifting up one turn", { w: 480, h: 176 });
  })();
  const figureEightCover = (() => {
    let inner = text(240, 14, "figure eight and a double cover (chi doubles)", label("fg-ta", "middle", 12));
    inner += circle(70, 84, 24, "fg-fill-a") + circle(116, 84, 24, "fg-fill-b") + circle(93, 84, 3, "fg-fill-c") + text(93, 130, "one vertex, two loops a, b", label("fg-tm", "middle", 9)) + text(93, 144, "chi = -1, pi1 = F2", label("fg-t", "middle", 10));
    inner += arrow(150, 84, 190, 84, "fg-a") + text(170, 76, "2:1", label("fg-tb", "middle", 10));
    inner += circle(240, 84, 4, "fg-fill-c") + circle(330, 84, 4, "fg-fill-c");
    inner += path("M240,84 C250,50 320,50 330,84", "fg-a") + path("M240,84 C250,118 320,118 330,84", "fg-a") + path("M240,84 C210,44 210,124 240,84", "fg-b") + path("M330,84 C360,44 360,124 330,84", "fg-b");
    inner += text(285, 142, "2 vertices, 4 edges: chi = -2", label("fg-t", "middle", 10)) + text(285, 156, "pi1 free of rank 3", label("fg-tc", "middle", 10));
    inner += text(432, 56, "3 double covers", label("fg-tb", "middle", 10)) + text(432, 70, "= 3 subgroups", label("fg-tb", "middle", 10)) + text(432, 84, "of index 2", label("fg-tb", "middle", 10));
    return FG.svg(inner, "On the left the figure eight with one vertex and two loops a and b, with Euler characteristic minus 1; an arrow marked 2 to 1 leads to a double cover on the right with two vertices and four edges, Euler characteristic minus 2, whose fundamental group is free of rank 3; the figure eight has exactly three double covers, one for each index 2 subgroup of the free group on two generators", { w: 480, h: 176 });
  })();
  FIGURES["covering-spaces-path-lifting-lifting-criterion-deck-transformations-universal-cover-and-classification-by-subgroups"] = [
    { section: "Key ideas", caption: "Winding around the circle lifts to climbing the helix, which counts the winding number.", svg: helix },
    { section: "Worked examples", caption: "A double cover of the figure eight doubles the Euler characteristic and corresponds to an index-2 subgroup.", svg: figureEightCover },
  ];

  // ---- Homology: the tetrahedron boundary; the table of homology groups. ----
  const tetra = (() => {
    const P = { a: [150, 40], b: [90, 120], c: [210, 120], d: [150, 92] };
    let inner = text(240, 14, "boundary of a tetrahedron = S^2: 4 vertices, 6 edges, 4 faces", label("fg-ta", "middle", 12));
    inner += FG.poly([P.a, P.b, P.c], "fg-fill-a") + FG.poly([P.a, P.b, P.d], "fg-fill-b") + FG.poly([P.a, P.c, P.d], "fg-fill-c");
    [["a", "b"], ["b", "c"], ["a", "c"], ["a", "d"], ["b", "d"], ["c", "d"]].forEach(([u, v]) => { inner += line(P[u][0], P[u][1], P[v][0], P[v][1], "fg-a"); });
    Object.values(P).forEach(([x, y]) => { inner += circle(x, y, 3.5, "fg-fill-b"); });
    inner += text(350, 54, "rank d1 = 3, rank d2 = 3", label("fg-t", "middle", 10)) + text(350, 76, "H0 = Z", label("fg-ta", "middle", 11)) + text(350, 92, "H1 = Z^(6-3-3) = 0", label("fg-ta", "middle", 11)) + text(350, 108, "H2 = Z^(4-3) = Z", label("fg-ta", "middle", 11)) + text(350, 134, "chi = 4 - 6 + 4 = 2", label("fg-tc", "middle", 11));
    return FG.svg(inner, "A tetrahedron drawn with its four triangular faces shaded, six edges and four vertices, as the standard triangulation of the sphere; its boundary maps have ranks 3 and 3, giving homology groups Z, 0 and Z and Euler characteristic 2", { w: 480, h: 176 });
  })();
  const homologyTable = (() => {
    const rows = [["circle S1", "Z", "Z", "-", "0"], ["sphere S2", "Z", "0", "Z", "2"], ["torus T2", "Z", "Z^2", "Z", "0"], ["projective plane", "Z", "Z/2", "0", "1"], ["Klein bottle", "Z", "Z + Z/2", "0", "0"]];
    let inner = text(240, 14, "homology groups of the standard spaces", label("fg-ta", "middle", 12));
    ["space", "H0", "H1", "H2", "chi"].forEach((h, i) => { inner += text([70, 190, 270, 350, 420][i], 36, h, label("fg-tm", "middle", 11)); });
    inner += line(20, 44, 460, 44, "fg-axis");
    rows.forEach((r, j) => { r.forEach((v, i) => { inner += text([70, 190, 270, 350, 420][i], 62 + j * 23, v, label(i === 2 && v.includes("/") ? "fg-tc" : "fg-t", "middle", 11)); }); });
    inner += text(240, 170, "the Z/2 torsion for RP2 and the Klein bottle comes from non-orientability", label("fg-tc", "middle", 9));
    return FG.svg(inner, "A table with rows circle, sphere, torus, projective plane and Klein bottle and columns for H0, H1, H2 and Euler characteristic: the circle has Z and Z, the sphere Z, 0, Z, the torus Z, Z squared, Z, the projective plane Z, Z mod 2, 0 and the Klein bottle Z, Z plus Z mod 2, 0", { w: 480, h: 176 });
  })();
  FIGURES["simplicial-and-singular-homology-chain-complexes-exactness-mayer-vietoris-and-computations-for-spheres-and-surfaces"] = [
    { section: "Key ideas", caption: "The boundary of a tetrahedron triangulates the sphere, and ranks of boundary maps give its homology.", svg: tetra },
    { section: "Worked examples", caption: "Torsion in H1 distinguishes the projective plane and the Klein bottle from the torus.", svg: homologyTable },
  ];

  // ---- Cohomology: the torus ring; Betti numbers of projective spaces. ----
  const torusRing = (() => {
    const ox = 40; const oy = 60; const s = 76;
    let inner = text(240, 14, "cohomology ring of the torus vs. S^2 v S^1 v S^1", label("fg-ta", "middle", 12));
    inner += rect(ox, oy, s, s, "fg-fill-a", 2) + arrow(ox + 14, oy + s, ox + s - 14, oy + s, "fg-a") + arrow(ox + 14, oy, ox + s - 14, oy, "fg-a") + arrow(ox, oy + s - 14, ox, oy + 14, "fg-b") + arrow(ox + s, oy + s - 14, ox + s, oy + 14, "fg-b");
    inner += text(ox + s / 2, oy + s / 2 + 4, "T2", label("fg-ta", "middle", 14));
    inner += text(ox + s / 2, oy + s + 22, "a, b in H1;  a b = generator of H2", label("fg-tb", "middle", 9)) + text(ox + s / 2, oy + s + 36, "a^2 = b^2 = 0, ab = -ba", label("fg-t", "middle", 9));
    inner += circle(300, 60, 24, "fg-fill-b") + circle(260, 120, 20, "fg-fill-a") + circle(330, 120, 20, "fg-fill-a") + circle(300, 84, 3, "fg-fill-c") + text(300, 64, "S2", label("fg-tb", "middle", 11));
    inner += text(300, 156, "same homology; every product in H1 is 0", label("fg-tc", "middle", 9));
    inner += text(430, 64, "cup product", label("fg-t", "middle", 10)) + text(430, 78, "tells them apart", label("fg-t", "middle", 10));
    return FG.svg(inner, "On the left a square with glued edges for the torus whose cohomology classes a and b in degree 1 have cup product a generator of degree 2, and on the right a sphere wedged with two circles, which has the same homology but all cup products of degree 1 classes are zero, showing the cup product distinguishes the two spaces", { w: 480, h: 176 });
  })();
  const projectiveRings = (() => {
    const rows = [["CP^2", "Z[x]/(x^3), |x| = 2", "1, 0, 1, 0, 1", "chi = 3"], ["RP^2 (mod 2)", "Z/2[x]/(x^3), |x| = 1", "1, 1, 1", "chi = 1"], ["T^2", "exterior on a, b (degree 1)", "1, 2, 1", "chi = 0"], ["S^2", "1 and a degree-2 class", "1, 0, 1", "chi = 2"]];
    let inner = text(240, 14, "cohomology rings and Betti numbers", label("fg-ta", "middle", 12));
    ["space", "ring", "Betti numbers", "chi"].forEach((h, i) => { inner += text([60, 190, 340, 430][i], 36, h, label("fg-tm", "middle", 11)); });
    inner += line(20, 44, 460, 44, "fg-axis");
    rows.forEach((r, j) => { r.forEach((v, i) => { inner += text([60, 190, 340, 430][i], 66 + j * 28, v, label("fg-t", "middle", i === 1 ? 10 : 11)); }); });
    inner += text(240, 170, "x^(n+1) = 0 but x^n is not zero: this is what proves Borsuk-Ulam", label("fg-tc", "middle", 9));
    return FG.svg(inner, "A table of cohomology rings: complex projective plane with the polynomial ring truncated at degree 3 generated in degree 2 and Betti numbers 1, 0, 1, 0, 1; the real projective plane with mod 2 coefficients a truncated polynomial ring generated in degree 1; the torus an exterior algebra on two degree 1 classes; and the sphere", { w: 480, h: 176 });
  })();
  FIGURES["cohomology-and-the-cup-product-universal-coefficients-ring-structure-of-the-torus-and-projective-spaces"] = [
    { section: "Key ideas", caption: "Two spaces with the same homology can have different cup products.", svg: torusRing },
    { section: "Worked examples", caption: "Truncated polynomial rings describe the cohomology of projective spaces.", svg: projectiveRings },
  ];
})();
