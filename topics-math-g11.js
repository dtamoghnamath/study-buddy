// Built-in topics (Mathematics, graduate, Point-set and general topology, part 1): compactness;
// connectedness; separation axioms.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "compactness-open-covers-tychonoff-theorem-sequential-and-limit-point-compactness-locally-compact-spaces-and-one-point-compactification",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Compactness: Open Covers, Tychonoff's Theorem, Sequential Compactness, Locally Compact Spaces and the One-Point Compactification",
      keywords: ["compact space via finite subcovers", "open cover of 0 1 with no finite subcover", "tychonoff theorem product of compact spaces", "sequentially compact versus compact", "compact subset of a hausdorff space is closed", "continuous bijection from compact to hausdorff is a homeomorphism", "one point compactification alexandroff", "locally compact hausdorff space", "tube lemma and products of two compact spaces", "extreme value theorem for compact spaces", "limit point compactness", "lebesgue number lemma", "compact hausdorff spaces are normal", "stone cech compactification"],
      intro: [
        "**Compactness** is the topological form of \"finiteness\". A space is compact if every open cover has a finite subcover: however you cover it with open sets, finitely many of them already suffice. On the real line, compactness is exactly being closed and bounded (Heine-Borel), and it is the property behind the extreme value theorem, uniform continuity and the existence of limit points. In general spaces it is the right condition for \"minimizers exist\" and \"sequences have limits\".",
        "In a general topological space, compactness is **not** the same as every sequence having a convergent subsequence: the two ideas agree for metric spaces but separate in general. Compact **Hausdorff** spaces behave particularly well (they are normal, closed subsets are exactly the compact ones, and continuous bijections onto Hausdorff spaces are homeomorphisms), and **Tychonoff's theorem** says that an arbitrary product of compact spaces is compact.",
        "This guide defines compactness and its basic permanence properties, proves the main theorems about compact and Hausdorff spaces, discusses sequential and limit point compactness, proves Tychonoff for finite products, and builds the one-point compactification of a locally compact space.",
      ],
      key: [
        "**Definition.** $X$ is compact if every cover of $X$ by open sets has a finite subcover. A subset is compact if it is compact in the subspace topology. Examples: finite sets, $[0,1]$, the Cantor set; non-examples: $(0,1]$ (cover by $(\\frac1n,1]$ has no finite subcover), $\\mathbb R$ (cover by $(-n,n)$), $\\mathbb Q\\cap[0,1]$.",
        "**Permanence.** Closed subsets of compact spaces are compact; continuous images of compact spaces are compact (so a continuous real function on a compact space attains a maximum and a minimum: the **extreme value theorem**); a finite union of compact sets is compact; a product of two compact spaces is compact.",
        "**Hausdorff plus compact.** A compact subset of a Hausdorff space is **closed**. A continuous bijection from a compact space to a Hausdorff space is a homeomorphism (closed sets are compact, so images are compact hence closed). Example: $[0,2\\pi)\\to S^1$, $t\\mapsto(\\cos t,\\sin t)$ is a continuous bijection but not a homeomorphism: its domain is not compact.",
        "**Heine-Borel.** A subset of $\\mathbb R^n$ is compact iff it is closed and bounded. This fails in infinite-dimensional spaces: the closed unit ball of $\\ell^2$ is closed and bounded but not compact (the orthonormal vectors $e_n$ have no convergent subsequence).",
        "**Sequential compactness.** $X$ is sequentially compact if every sequence has a convergent subsequence. For **metric** spaces compactness, sequential compactness and limit point compactness are all equivalent (and equivalent to complete plus totally bounded). In general none implies the others: $[0,1]^{[0,1]}$ is compact (Tychonoff) but not sequentially compact, while the first uncountable ordinal $\\omega_1$ with the order topology is sequentially compact but not compact.",
        "**Tychonoff's theorem.** An arbitrary product of compact spaces is compact in the product topology (equivalent to the axiom of choice). Consequences: $[0,1]^I$, the Cantor space $\\{0,1\\}^{\\mathbb N}$ and the Hilbert cube $[0,1]^{\\mathbb N}$ are compact; and Banach-Alaoglu follows.",
        "**Lebesgue number lemma.** If $X$ is a compact metric space and $\\mathcal U$ an open cover, there is $\\delta>0$ such that every subset of diameter less than $\\delta$ lies in a single member of $\\mathcal U$. It gives uniform continuity of continuous maps from compact metric spaces: $f:[0,1]\\to\\mathbb R$ is uniformly continuous.",
        "**Locally compact spaces.** A Hausdorff space is locally compact if every point has a compact neighborhood. $\\mathbb R^n$, manifolds and discrete spaces are locally compact; $\\mathbb Q$ and infinite-dimensional Banach spaces are not.",
        "**One-point compactification.** For a locally compact Hausdorff non-compact $X$, adjoin one point $\\infty$ whose neighborhoods are $\\{\\infty\\}\\cup(X\\setminus K)$ with $K$ compact. The result $X^+$ is compact Hausdorff and contains $X$ as an open dense subspace. $\\mathbb R^+\\cong S^1$ and $(\\mathbb R^n)^+\\cong S^n$ (stereographic projection); $\\mathbb N^+$ is a convergent sequence with its limit.",
      ],
      theory: [
        "**Closed subset of compact is compact.** If $C\\subseteq X$ is closed and $\\mathcal U$ covers $C$ by open sets of $X$, then $\\mathcal U\\cup\\{X\\setminus C\\}$ covers $X$; take a finite subcover and drop $X\\setminus C$.",
        "**Compact in Hausdorff is closed.** Let $K\\subseteq X$ be compact and $x\\notin K$. For each $y\\in K$ choose disjoint open sets $U_y\\ni x$, $V_y\\ni y$. Finitely many $V_{y_i}$ cover $K$, and $\\bigcap U_{y_i}$ is a neighborhood of $x$ disjoint from $K$. So $X\\setminus K$ is open.",
        "**Continuous image and the extreme value theorem.** If $f:X\\to Y$ is continuous and $\\{V_\\alpha\\}$ covers $f(X)$, then $\\{f^{-1}(V_\\alpha)\\}$ covers $X$, and a finite subcover pulls back. A compact subset of $\\mathbb R$ is closed and bounded, so it contains its supremum and infimum.",
        "**Tube lemma and finite products.** If $X\\times Y$ with $Y$ compact and $x_0\\in X$, every open set containing $\\{x_0\\}\\times Y$ contains $U\\times Y$ for a neighborhood $U$ of $x_0$. From this, a cover of $X\\times Y$ by open sets reduces to finitely many sets: cover each slice $\\{x\\}\\times Y$ by finitely many basic sets, the tube lemma gives a neighborhood of $x$, then use compactness of $X$. The full Tychonoff theorem uses Zorn's lemma, via ultrafilters: a space is compact iff every ultrafilter converges; and an ultrafilter on a product converges iff every coordinate projection does.",
        "**Why metric compactness conditions agree.** Sequentially compact implies totally bounded (else there is an $\\varepsilon$-separated sequence with no convergent subsequence) and complete (Cauchy sequences with convergent subsequences converge), and complete plus totally bounded implies compact by covering with $\\varepsilon$-balls and a diagonal argument.",
        "**One-point compactification is compact Hausdorff.** An open cover must have a member containing $\\infty$, whose complement is a compact $K\\subseteq X$, covered by finitely many other members: a finite subcover. Hausdorff: $x\\in X$ has a compact neighborhood $K$, so $\\operatorname{int}K$ and $X^+\\setminus K$ separate $x$ from $\\infty$.",
      ],
      proofs: [
        "**$(0,1]$ is not compact.** $\\mathcal U=\\{(\\frac1n,1]:n\\ge1\\}$ is an open cover of $(0,1]$ in the subspace topology. A finite subfamily has union $(\\frac1N,1]$ for the largest $N$ used, which misses $\\frac1{N+1}$. So no finite subcover.",
        "**$[0,2\\pi)\\to S^1$ is not a homeomorphism.** The map $f(t)=(\\cos t,\\sin t)$ is a continuous bijection. The set $[0,\\pi)$ is open in $[0,2\\pi)$, but its image is the upper arc including $(1,0)$ and excluding $(-1,0)$, which is not open in $S^1$ at $(1,0)$ (the neighborhood of $(1,0)$ contains points from the lower arc just before $2\\pi$). Hence $f^{-1}$ is not continuous.",
        "**$[0,1]$ is compact (Heine-Borel, bisection).** Suppose an open cover has no finite subcover. Bisect: one half has no finite subcover, and so on, producing nested intervals $I_n$ of length $2^{-n}$ with no finite subcover. They converge to a point $x$ lying in some cover element $U$; for large $n$, $I_n\\subseteq U$, contradiction.",
        "**Compact but not sequentially compact.** $X=\\{0,1\\}^{[0,1]}$ (all functions $[0,1]\\to\\{0,1\\}$, product topology) is compact by Tychonoff. Let $f_n(x)=n$-th binary digit of $x$. Any subsequence $f_{n_k}$ has some $x\\in[0,1]$ whose binary digits at positions $n_k$ alternate $0,1,0,1,\\dots$, so $f_{n_k}(x)$ does not converge; hence no subsequence converges pointwise. So $X$ is not sequentially compact.",
        "**Stereographic projection.** $S^2\\setminus\\{N\\}\\to\\mathbb R^2$, $(x,y,z)\\mapsto\\left(\\frac x{1-z},\\frac y{1-z}\\right)$ is a homeomorphism; the neighborhoods of $N$ are exactly the complements of compact sets in $\\mathbb R^2$ (points with $|w|$ large). Hence $(\\mathbb R^2)^+\\cong S^2$, the Riemann sphere $\\mathbb C\\cup\\{\\infty\\}$.",
        "**Non-compactness of the unit ball of $\\ell^2$.** The orthonormal sequence satisfies $\\|e_n-e_m\\|=\\sqrt2$ for $n\\ne m$, so no subsequence is Cauchy and the sequence has no convergent subsequence. The ball is closed and bounded but not compact, so Heine-Borel fails in infinite dimensions.",
      ],
      example: [
        "**Analysis.** Compactness gives the extreme value theorem, uniform continuity, and the existence of minimizers in optimization; compact operators and weak-star compactness (Banach-Alaoglu) are used throughout functional analysis.",
        "**Geometry and topology.** Compact manifolds have finite topological invariants (finitely generated homology), and one-point compactifications turn $\\mathbb C$ into the Riemann sphere, the setting for complex analysis and projective geometry.",
        "**Logic and computer science.** The compactness theorem of first-order logic is Tychonoff's theorem for a Stone space of ultrafilters, and the Cantor space $\\{0,1\\}^{\\mathbb N}$ models infinite binary sequences, with Konig's lemma as its sequential compactness.",
      ],
      mistakes: [
        "Assuming closed and bounded means compact in every space. This holds in $\\mathbb R^n$, not in infinite-dimensional or general metric spaces.",
        "Confusing compactness with sequential compactness in non-metrizable spaces; neither implies the other in general.",
        "Forgetting Hausdorff: a compact subset of a non-Hausdorff space need not be closed, and a continuous bijection from a compact space need not be a homeomorphism.",
        "Treating $(0,1)$ as compact because it is bounded; compactness requires every cover to have a finite subcover.",
        "Using the one-point compactification for a non-locally-compact space such as $\\mathbb Q$; the result is not Hausdorff.",
      ],
      formulas: [
        "compact: every open cover has a finite subcover",
        "continuous image of compact is compact; closed in compact is compact",
        "compact Hausdorff $\\Rightarrow$ compact subsets are closed; continuous bijection onto Hausdorff is a homeomorphism",
        "metric: compact $\\iff$ sequentially compact $\\iff$ complete and totally bounded",
        "Tychonoff: $\\prod X_i$ compact iff each $X_i$ compact; $(\\mathbb R^n)^+\\cong S^n$",
      ],
      deep: {
        intro: [
          "**Stone-Cech compactification.** Every Tychonoff (completely regular Hausdorff) space $X$ has a largest compactification $\\beta X$ in which $X$ is dense and every bounded continuous function $X\\to\\mathbb R$ extends uniquely. $\\beta\\mathbb N$ is the space of ultrafilters on $\\mathbb N$, enormous (cardinality $2^{2^{\\aleph_0}}$), with $\\beta\\mathbb N\\setminus\\mathbb N$ having no convergent sequences.",
          "**Nets and filters.** Sequences are not enough in general spaces; **nets** (sequences indexed by directed sets) and **filters** characterize closure, continuity and compactness: $X$ is compact iff every net has a convergent subnet, iff every ultrafilter converges.",
          "**Compactly generated spaces and function spaces.** The compact-open topology on $C(X,Y)$ makes $C(X\\times Y,Z)\\cong C(X,C(Y,Z))$ for locally compact Hausdorff $Y$, the topological form of currying, and is why algebraic topology works in the category of compactly generated spaces.",
        ],
        key: [
          "**$\\beta X$** is the universal compactification; $\\beta\\mathbb N$ is the ultrafilter space.",
          "**Nets and filters** replace sequences to characterize topology.",
          "**Compact-open topology** gives the exponential law for function spaces.",
        ],
        example: [
          "**Extension.** The bounded function $\\sin(1/x)$ on $(0,1]$ does not extend to $[0,1]$ but extends to $\\beta(0,1]$.",
          "**Net.** On $[0,1]$ with the usual order, the net of finite subsets of $\\mathbb Q\\cap[0,1]$ indexing partial sums characterizes convergence of unordered sums.",
          "**Currying.** A continuous map $X\\times[0,1]\\to Z$ (a homotopy) is the same as a continuous path in $C(X,Z)$.",
        ],
        mistakes: [
          "Imagining $\\beta\\mathbb N$ as just $\\mathbb N\\cup\\{\\infty\\}$ (that is the one-point compactification).",
          "Using sequences where nets are needed in non-first-countable spaces.",
          "Applying the exponential law without local compactness.",
        ],
        formulas: [
          "$\\beta X$: every bounded continuous $f:X\\to\\mathbb R$ extends uniquely to $\\beta X$",
          "compact iff every net has a convergent subnet iff every ultrafilter converges",
          "$C(X\\times Y,Z)\\cong C(X,C(Y,Z))$ for $Y$ locally compact Hausdorff",
        ],
      },
      quiz: [
        mc("Basics", "A space is compact if", "every open cover has a finite subcover", ["every sequence converges", "it is closed and bounded", "it is finite"], "The topological notion of finiteness."),
        mc("Basics", "The interval $(0,1]$ is not compact because", "the cover $\\{(\\frac1n,1]\\}$ has no finite subcover", ["it is bounded", "it is not closed in $\\mathbb R$ only", "it has no maximum"], "The union of finitely many is $(\\frac1N,1]$."),
        mc("Key ideas", "A continuous bijection from a compact space onto a Hausdorff space is", "a homeomorphism", ["only injective", "never open", "always an isometry"], "Closed sets map to compact, hence closed, sets."),
        mc("Key ideas", "Heine-Borel says a subset of $\\mathbb R^n$ is compact iff it is", "closed and bounded", ["open and bounded", "closed only", "countable"], "It fails in infinite-dimensional spaces."),
        mc("Worked examples", "The map $[0,2\\pi)\\to S^1$, $t\\mapsto(\\cos t,\\sin t)$ is a continuous bijection that is not a homeomorphism because", "the domain is not compact", ["it is not continuous", "$S^1$ is not Hausdorff", "it is not injective"], "The inverse is not continuous at $(1,0)$."),
        mc("Worked examples", "$(\\mathbb R^2)^+$, the one-point compactification, is", "the sphere $S^2$", ["the torus", "the disc", "$\\mathbb R^3$"], "Stereographic projection."),
        mc("Worked examples", "The closed unit ball of $\\ell^2$ is", "closed and bounded but not compact", ["compact", "open", "finite-dimensional"], "$\\|e_n-e_m\\|=\\sqrt2$."),
        mc("Theory and proofs", "A compact subset of a Hausdorff space is closed; the proof separates a point from the set using", "finitely many pairs of disjoint neighborhoods", ["the extreme value theorem", "Zorn's lemma", "completeness"], "Intersect the neighborhoods of the point."),
        mc("Theory and proofs", "The tube lemma is used to prove that", "the product of two compact spaces is compact", ["every compact space is Hausdorff", "compact implies connected", "$[0,1]$ is compact"], "It gives a neighborhood with a whole tube inside the open set."),
        mc("Theory and proofs", "Tychonoff's theorem is equivalent to", "the axiom of choice", ["the continuum hypothesis", "completeness of $\\mathbb R$", "the Hausdorff property"], "Arbitrary products need choice.", true),
        mc("Common mistakes", "In a general topological space,", "compact and sequentially compact are independent properties", ["compact implies sequentially compact", "sequentially compact implies compact", "they are equivalent"], "$[0,1]^{[0,1]}$ and $\\omega_1$ are examples.", true),
        mc("Common mistakes", "A bounded set such as $(0,1)$ is", "not compact (not closed in $\\mathbb R$)", ["compact", "compact if open", "compact if uncountable"], "Closed and bounded is required in $\\mathbb R^n$."),
        mc("Common mistakes", "The one-point compactification of $\\mathbb Q$ is", "not Hausdorff, since $\\mathbb Q$ is not locally compact", ["the circle", "a sphere", "compact Hausdorff"], "Compact neighborhoods do not exist."),
        mc("Quick reference", "For metric spaces, compact is equivalent to", "complete and totally bounded", ["bounded", "separable", "connected"], "Also equivalent to sequentially compact."),
        mc("Quick reference", "A locally compact Hausdorff space has a one-point compactification that is", "compact Hausdorff", ["only compact", "connected", "metrizable always"], "Add $\\infty$ with complements of compact sets as neighborhoods."),
      ],
    },
    {
      id: "connectedness-path-connectedness-components-locally-connected-spaces-and-the-topologists-sine-curve",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Connectedness: Path-Connectedness, Components, Locally Connected Spaces and the Topologist's Sine Curve",
      keywords: ["connected space has no separation into two open sets", "path connected versus connected", "topologists sine curve connected not path connected", "connected components and path components", "locally connected and locally path connected", "removing a point to distinguish r from r squared", "totally disconnected spaces such as the rationals and cantor set", "intermediate value theorem as connectedness", "gl n r has two connected components", "quasi components", "connected union of connected sets with a common point", "continuous image of a connected space is connected"],
      intro: [
        "A space is **connected** if it cannot be split into two disjoint nonempty open sets: it comes in one piece. Connectedness is the topological content of the intermediate value theorem and a first example of a topological invariant: two homeomorphic spaces have the same number of pieces, which can be used to prove that two spaces are **not** homeomorphic. The stronger notion of **path-connectedness** asks that any two points can be joined by a continuous path, and it is the one used in geometry and in the fundamental group.",
        "The two notions differ, and the gap is illuminated by a famous example, the **topologist's sine curve**, which is connected but not path-connected. Every space decomposes into maximal connected pieces, the **components**, and the study of when components are open (**local connectedness**) is a basic ingredient of covering space theory.",
        "This guide defines connectedness and path-connectedness, proves the intermediate value theorem and the standard permanence results, analyzes the topologist's sine curve, studies components, and uses connectedness to distinguish spaces.",
      ],
      key: [
        "**Definition.** $X$ is **connected** if it is not the union of two disjoint nonempty open sets; equivalently the only subsets that are both open and closed (clopen) are $\\emptyset$ and $X$. $X$ is **path-connected** if for any $x,y$ there is a continuous $\\gamma:[0,1]\\to X$ with $\\gamma(0)=x$, $\\gamma(1)=y$.",
        "**Intervals.** The connected subsets of $\\mathbb R$ are exactly the intervals. $\\mathbb Q$ is not connected: $\\mathbb Q=(\\mathbb Q\\cap(-\\infty,\\sqrt2))\\cup(\\mathbb Q\\cap(\\sqrt2,\\infty))$ is a separation into two open sets.",
        "**Permanence.** A continuous image of a connected space is connected; a union of connected sets sharing a point (or a chain of overlapping connected sets) is connected; the closure of a connected set is connected; a product of connected spaces is connected. Path-connected implies connected.",
        "**Intermediate value theorem.** If $f:[a,b]\\to\\mathbb R$ is continuous then $f([a,b])$ is connected, hence an interval: $f$ takes every value between $f(a)$ and $f(b)$. Example: $x^3-x-1$ has a root in $[1,2]$ since $f(1)=-1<0<5=f(2)$.",
        "**Connected but not path-connected.** The **topologist's sine curve** $S=\\{(x,\\sin\\frac1x):0<x\\le1\\}\\cup(\\{0\\}\\times[-1,1])$ (the graph together with the vertical segment it accumulates on) is connected, because it is the closure of the connected graph, but not path-connected: no path from $(0,0)$ to a point on the graph exists.",
        "**Components.** The **component** of $x$ is the largest connected set containing $x$; components partition $X$ and are closed. The **path component** is the largest path-connected set. In $\\mathbb Q$ each component is a single point (**totally disconnected**), and the same holds for the Cantor set. The topologist's sine curve has one component but two path components.",
        "**Local connectedness.** $X$ is locally connected if every point has a neighborhood base of connected open sets; then components are open (and path components equal components when $X$ is locally path-connected). Manifolds and open subsets of $\\mathbb R^n$ are locally path-connected. The topologist's sine curve is not locally connected at points of the vertical segment.",
        "**Telling spaces apart.** $\\mathbb R$ is not homeomorphic to $\\mathbb R^2$: removing a point disconnects $\\mathbb R$ (into two rays) but not $\\mathbb R^2$. Similarly $[0,1]$ and $S^1$ differ (remove an interior point). The circle and the figure eight differ: removing a point from the figure eight's crossing gives four pieces, from a circle only one.",
        "**Connected components of matrix groups.** $GL_n(\\mathbb R)$ has two components (determinant positive or negative), because $\\det$ is a continuous surjection onto $\\mathbb R\\setminus\\{0\\}$, which has two components, and each half is path-connected. $O(n)$ has two components; $SO(n)$ and $GL_n(\\mathbb C)$ are connected.",
      ],
      theory: [
        "**Intervals are connected.** If $[a,b]=U\\cup V$ is a separation with $a\\in U$, let $s=\\sup\\{x:[a,x]\\subseteq U\\}$. Then $s\\in U$ forces points beyond $s$ in $U$ (openness), and $s\\in V$ forces points just below $s$ in $V$; both contradict the definition of $s$. So no separation exists. Conversely a subset of $\\mathbb R$ missing a point between two of its points is disconnected, so only intervals are connected.",
        "**Continuous image of connected is connected.** If $f:X\\to Y$ is onto and $Y=U\\cup V$ is a separation, then $X=f^{-1}(U)\\cup f^{-1}(V)$ is a separation of $X$. So $f(X)$ cannot be separated.",
        "**The sine curve is connected.** The graph $G=\\{(x,\\sin\\frac1x):0<x\\le1\\}$ is the continuous image of $(0,1]$, so it is connected, and the closure of a connected set is connected. The closure is $G\\cup(\\{0\\}\\times[-1,1])$.",
        "**The sine curve is not path-connected.** Suppose $\\gamma:[0,1]\\to S$ is a path from $(0,0)$ to a point of $G$. Let $t_0=\\sup\\{t:\\gamma(t)\\in\\{0\\}\\times[-1,1]\\}$, so $\\gamma(t_0)=(0,y_0)$ and $\\gamma(t)\\in G$ for $t>t_0$. Write $\\gamma=(x(t),y(t))$ with $x$ continuous, $x(t_0)=0$, $x(t)>0$ after. By continuity pick $\\delta$ with $|y(t)-y_0|<\\frac12$ for $t\\in[t_0,t_0+\\delta]$; but $x(t)$ takes every value in $(0,x(t_0+\\delta)]$ so $y=\\sin\\frac1x$ takes values near $1$ and $-1$ there, a contradiction.",
        "**Path-connected components versus components.** Every path component lies in a component, and in a locally path-connected space they coincide and are open. For the sine curve the path components are the vertical segment and the graph, but the whole space is one component.",
        "**Connectedness and covering/lifting.** Connectedness of the domain forces uniqueness: two continuous lifts of a path or two solutions agreeing at one point agree everywhere (the set where they agree is clopen). This is the abstract principle behind uniqueness of analytic continuation and of lifts in covering spaces.",
      ],
      proofs: [
        "**$\\mathbb Q$ is totally disconnected.** Given two rationals $p<q$, choose an irrational $r$ between them; then $(-\\infty,r)\\cap\\mathbb Q$ and $(r,\\infty)\\cap\\mathbb Q$ separate $p$ from $q$. So no connected subset contains two points.",
        "**The IVT example.** $f(x)=x^3-x-1$ is continuous on $[1,2]$ with $f(1)=-1$ and $f(2)=5$. The image $f([1,2])$ is connected, so an interval containing $-1$ and $5$, hence $0$. So there is a root in $(1,2)$ (the real root is $1.3247$).",
        "**$\\mathbb R\\not\\cong\\mathbb R^2$.** Suppose $h:\\mathbb R\\to\\mathbb R^2$ is a homeomorphism. Restrict to $\\mathbb R\\setminus\\{0\\}\\to\\mathbb R^2\\setminus\\{h(0)\\}$, also a homeomorphism. The left side has two components, $(-\\infty,0)$ and $(0,\\infty)$; the right side is path-connected (any two points can be joined by a path avoiding the removed one), hence connected. Contradiction.",
        "**$GL_n(\\mathbb R)$ has two components.** $\\det:GL_n\\to\\mathbb R\\setminus\\{0\\}$ is a continuous surjection, so $GL_n$ is not connected. The subset with $\\det>0$ is path-connected (every such matrix can be joined to $I$ by elementary operations and a path in the group), and likewise $\\det<0$. So there are exactly two components.",
        "**The sine curve fails local connectedness.** Take $(0,0)$ and a small ball $B$ around it. $B\\cap S$ consists of the vertical segment piece and infinitely many separate arcs of the graph (one for each oscillation), so no connected neighborhood of $(0,0)$ exists inside $B$. Components of $B\\cap S$ are not open.",
        "**Clopen argument for uniqueness.** If $f,g:X\\to Y$ are continuous, $Y$ is Hausdorff and $X$ is connected, then $\\{x:f(x)=g(x)\\}$ is closed (Hausdorff) and, if $f,g$ are lifts or analytic, also open; so it is empty or all of $X$. This is the template for the identity theorem.",
      ],
      example: [
        "**Analysis.** The intermediate value theorem and its consequences (existence of roots, fixed points of continuous maps $[0,1]\\to[0,1]$, the Borsuk-Ulam argument for temperature and pressure on the Earth) are all connectedness arguments.",
        "**Geometry and Lie groups.** Counting connected components of groups such as $O(n)$, $GL_n(\\mathbb R)$ and $SL_n$ (connected) classifies orientation behavior; connectedness of a manifold is the assumption behind uniqueness of solutions of ODEs and PDE.",
        "**Data and graphs.** The connected components of a graph are exactly the components of its topological realization; connectedness underlies clustering (single-linkage), network reliability and percolation.",
      ],
      mistakes: [
        "Assuming connected implies path-connected. The topologist's sine curve is the standard counterexample (the converse, path-connected implies connected, is true).",
        "Calling a space connected because it \"looks\" like one piece when it is $\\mathbb Q$-like (dense but with gaps), or confusing totally disconnected with discrete.",
        "Forgetting that removing a point can only distinguish spaces when the number of components of the complement differs.",
        "Believing every connected space is locally connected; the comb space and the sine curve fail local connectedness.",
        "Assuming components are open. They are always closed, but open only in locally connected spaces.",
      ],
      formulas: [
        "connected $\\iff$ only clopen sets are $\\emptyset$ and $X$; path-connected $\\Rightarrow$ connected",
        "$f$ continuous, $X$ connected $\\Rightarrow f(X)$ connected (IVT)",
        "components are closed; open if $X$ is locally connected",
        "$\\overline{A}$ connected if $A$ connected; products of connected spaces are connected",
        "$\\pi_0$: path components; $GL_n(\\mathbb R)$ has $2$, $SO(n)$ has $1$",
      ],
      deep: {
        intro: [
          "**Quasi-components and continua.** The quasi-component of a point is the intersection of all clopen sets containing it; it contains the component and the two coincide in compact Hausdorff spaces but not in general. A **continuum** is a compact connected metric space; indecomposable continua (such as the pseudo-arc and the Knaster buckethandle) cannot be written as a union of two proper subcontinua, showing how wild connected sets can be.",
          "**Higher connectedness.** $\\pi_0$ counts path components, $\\pi_1$ detects loops, and homology groups $H_n$ detect higher holes; connectedness is the beginning of the sequence of invariants of algebraic topology. A space is **simply connected** if it is path-connected with trivial $\\pi_1$.",
          "**Connectedness in other topologies.** In the Zariski topology on a variety, connectedness corresponds to irreducibility-type properties; for schemes and Stone spaces, connected components are controlled by idempotents (a ring $R$ has connected $\\operatorname{Spec}R$ iff it has no nontrivial idempotents).",
        ],
        key: [
          "**Indecomposable continua** show connected compact sets can be extremely complicated.",
          "**Higher invariants:** $\\pi_0$, $\\pi_1$, $H_n$ extend connectedness.",
          "**Spec of a ring** is connected iff the ring has no nontrivial idempotents.",
        ],
        example: [
          "**Pseudo-arc.** Every nondegenerate subcontinuum of the pseudo-arc is homeomorphic to it, and it is homogeneous.",
          "**Idempotents.** $\\mathbb Z/6\\cong\\mathbb Z/2\\times\\mathbb Z/3$ has idempotents $3,4$ and $\\operatorname{Spec}$ has two points, a disconnected space; $\\mathbb Z$ has none and $\\operatorname{Spec}\\mathbb Z$ is connected.",
          "**Simply connected.** $S^2$ is simply connected and $S^1$ is not, though both are connected.",
        ],
        mistakes: [
          "Treating quasi-components as components in non-compact spaces.",
          "Assuming simply connected is a connectedness notion alone; it requires trivial fundamental group.",
          "Reading connectedness of Spec as geometric connectedness of a manifold.",
        ],
        formulas: [
          "quasi-component of $x=\\bigcap\\{\\text{clopen }C\\ni x\\}\\supseteq$ component",
          "simply connected $=$ path-connected and $\\pi_1=0$",
          "$\\operatorname{Spec}R$ connected $\\iff$ $R$ has only idempotents $0,1$",
        ],
      },
      quiz: [
        mc("Basics", "A space is connected if", "it is not the union of two disjoint nonempty open sets", ["every two points are joined by a path", "it is bounded", "it is closed"], "Equivalently the only clopen sets are $\\emptyset$ and $X$."),
        mc("Basics", "The connected subsets of $\\mathbb R$ are", "exactly the intervals", ["exactly the closed sets", "the countable sets", "the compact sets"], "A gap gives a separation."),
        mc("Key ideas", "The intermediate value theorem holds because", "the continuous image of a connected interval is connected", ["intervals are compact", "continuous functions are monotone", "$\\mathbb R$ is Hausdorff"], "The image must be an interval."),
        mc("Key ideas", "The topologist's sine curve is", "connected but not path-connected", ["path-connected", "disconnected", "compact and discrete"], "The closure of a connected graph."),
        mc("Worked examples", "$\\mathbb R$ is not homeomorphic to $\\mathbb R^2$ because", "removing a point disconnects $\\mathbb R$ but not $\\mathbb R^2$", ["$\\mathbb R^2$ is compact", "$\\mathbb R$ is bounded", "they have different cardinalities"], "Homeomorphisms preserve components of complements."),
        mc("Worked examples", "$GL_n(\\mathbb R)$ has how many connected components?", "$2$", ["$1$", "$n$", "infinitely many"], "Sign of the determinant."),
        mc("Worked examples", "The polynomial $x^3-x-1$ has a root in $[1,2]$ since", "$f(1)<0<f(2)$ and the image of $[1,2]$ is an interval", ["it is monotone", "it is bounded", "$f$ is odd"], "$f(1)=-1$, $f(2)=5$."),
        mc("Theory and proofs", "The sine curve is not path-connected because", "a path from the vertical segment into the graph would force $\\sin(1/x)$ to settle near a single value, but it oscillates between $\\pm1$", ["it is not closed", "it is bounded", "$\\sin$ is not continuous"], "Contradiction at the last time on the segment."),
        mc("Theory and proofs", "Components of a space are always", "closed", ["open", "compact", "path-connected"], "Closures of connected sets are connected."),
        mc("Theory and proofs", "Path-connectedness implies connectedness because", "a path is a continuous image of $[0,1]$", ["paths are open maps", "$[0,1]$ is compact", "paths are injective"], "Connected sets sharing points unite.", true),
        mc("Common mistakes", "In a locally connected space the components are", "open", ["points only", "never open", "countable"], "Also closed."),
        mc("Common mistakes", "Totally disconnected spaces such as $\\mathbb Q$ and the Cantor set", "have only singleton components but need not be discrete", ["are always discrete", "are connected", "are compact"], "$\\mathbb Q$ has no isolated points."),
        mc("Common mistakes", "Connected implies path-connected", "is false in general", ["is always true", "is true for compact spaces", "is true in $\\mathbb R^n$ only for closed sets"], "True for open connected subsets of $\\mathbb R^n$.", true),
        mc("Quick reference", "The closure of a connected set is", "connected", ["open", "path-connected", "compact"], "Used for the sine curve."),
        mc("Quick reference", "A product of connected spaces is", "connected", ["disconnected", "discrete", "compact"], "Product topology."),
      ],
    },
    {
      id: "separation-axioms-t0-to-t4-hausdorff-regular-and-normal-spaces-urysohn-lemma-and-tietze-extension",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Separation Axioms: T0 to T4, Hausdorff, Regular and Normal Spaces, Urysohn's Lemma and the Tietze Extension Theorem",
      keywords: ["separation axioms t0 t1 t2 t3 t4 hierarchy", "hausdorff versus t1 and cofinite topology", "regular space and normal space definitions", "urysohn lemma continuous function separating closed sets", "tietze extension theorem for normal spaces", "metric spaces and compact hausdorff spaces are normal", "sorgenfrey plane is not normal", "sierpinski space is t0 not t1", "zariski topology is t1 not hausdorff", "tychonoff spaces completely regular", "line with two origins not hausdorff", "closed sets separated by neighborhoods"],
      intro: [
        "Topologies can be so coarse that points cannot be told apart, or so fine that every pair of points, and even every pair of closed sets, can be pulled apart by open neighborhoods. The **separation axioms** $T_0$ through $T_4$ classify how well a topology separates points and closed sets, forming a hierarchy from the weakest ($T_0$: distinct points have different neighborhood systems) to the strongest ($T_4$: disjoint closed sets have disjoint open neighborhoods). Most spaces of analysis sit comfortably at the top; spaces of algebraic geometry, such as varieties with the Zariski topology, sit lower.",
        "The two key results justify the effort: **Urysohn's lemma** says that in a **normal** space disjoint closed sets can be separated by a continuous real-valued function (so topology alone produces plenty of functions), and the **Tietze extension theorem** says that continuous functions on closed subsets extend. Both fail without normality.",
        "This guide defines the axioms and their implications, supplies a counterexample for each gap, proves that metric and compact Hausdorff spaces are normal, and proves Urysohn's lemma and Tietze's theorem.",
      ],
      key: [
        "**$T_0$, $T_1$, $T_2$.** $T_0$: for any two points some open set contains one but not the other. $T_1$: for any two points each has an open set avoiding the other, equivalently **points are closed**. $T_2$ (**Hausdorff**): distinct points have disjoint open neighborhoods.",
        "**Regular and normal.** $X$ is **regular** if a point and a closed set not containing it have disjoint neighborhoods; **normal** if two disjoint closed sets do. $T_3$ means regular and $T_1$; $T_4$ means normal and $T_1$. The chain is $T_4\\Rightarrow T_3\\Rightarrow T_2\\Rightarrow T_1\\Rightarrow T_0$ (with $T_1$ built in).",
        "**Tychonoff spaces.** $T_{3\\frac12}$ (completely regular plus $T_1$): points and closed sets are separated by continuous functions to $[0,1]$. Normal $T_1$ spaces are Tychonoff, and subspaces of Tychonoff spaces are Tychonoff, which is why this is the class that embeds in compact Hausdorff spaces.",
        "**Counterexamples for each gap.** Sierpinski space $\\{0,1\\}$ with open sets $\\emptyset,\\{1\\},\\{0,1\\}$ is $T_0$ not $T_1$. The cofinite topology on an infinite set is $T_1$ but not Hausdorff (any two nonempty open sets meet). The Zariski topology on $\\mathbb C$ (closed sets: finite sets) is exactly this. The line with two origins is locally Euclidean and $T_1$ but not Hausdorff.",
        "**Metric spaces are normal.** For disjoint closed $A,B$ the function $f(x)=\\frac{d(x,A)}{d(x,A)+d(x,B)}$ is continuous, $0$ on $A$, $1$ on $B$, and $f^{-1}[0,\\frac12)$, $f^{-1}(\\frac12,1]$ are disjoint open neighborhoods. Compact Hausdorff spaces are also normal (separate closed, hence compact, sets point by point, then set by set).",
        "**Urysohn's lemma.** If $X$ is normal and $A,B$ are disjoint closed sets, there is a continuous $f:X\\to[0,1]$ with $f|_A=0$ and $f|_B=1$. In a metric space the formula above gives it explicitly; in general it is built from open sets $U_r$ indexed by dyadic rationals $r\\in[0,1]$ with $\\overline{U_r}\\subseteq U_s$ for $r<s$, and $f(x)=\\inf\\{r:x\\in U_r\\}$.",
        "**Tietze extension.** If $X$ is normal, $C\\subseteq X$ closed and $g:C\\to[-1,1]$ continuous, then $g$ extends to a continuous $G:X\\to[-1,1]$. Example: $g(n)=(-1)^n$ on the closed discrete set $\\mathbb N\\subset\\mathbb R$ extends to the continuous function $\\cos(\\pi x)$. Boundedness can be dropped: every continuous real function on a closed subset of a normal space extends.",
        "**Products and subspaces.** $T_0,T_1,T_2,T_3,T_{3\\frac12}$ pass to subspaces and products; **normality does not**: the Sorgenfrey line $\\mathbb R_\\ell$ (basis $[a,b)$) is normal, but the Sorgenfrey plane $\\mathbb R_\\ell\\times\\mathbb R_\\ell$ is not normal (the antidiagonal $\\{x+y=0\\}$ is a closed discrete set of size continuum that can be split in $2^{\\mathfrak c}$ ways, more than the continuum functions can). Open subspaces of normal spaces need not be normal.",
        "**Hierarchy summary.** Metric $\\Rightarrow$ normal; compact Hausdorff $\\Rightarrow$ normal; second-countable regular $\\Rightarrow$ normal (so metrizable by Urysohn's metrization theorem); Lindelof regular $\\Rightarrow$ normal. Locally compact Hausdorff spaces are Tychonoff, which gives plenty of continuous functions even without normality.",
      ],
      theory: [
        "**Equivalent forms of regularity and normality.** $X$ is regular iff for every point $x$ and neighborhood $U$ there is an open $V$ with $x\\in V\\subseteq\\overline V\\subseteq U$; $X$ is normal iff for every closed $A$ and open $U\\supseteq A$ there is open $V$ with $A\\subseteq V\\subseteq\\overline V\\subseteq U$. These \"shrinking\" statements drive the Urysohn construction.",
        "**Proof of Urysohn's lemma.** Enumerate the dyadic rationals $r_1=1,r_2=0,r_3,\\dots$ of $[0,1]$. Put $U_1=X\\setminus B$ (an open set containing $A$); by normality choose open $U_0$ with $A\\subseteq U_0\\subseteq\\overline{U_0}\\subseteq U_1$. Inductively, given $U_{r_1},\\dots,U_{r_n}$ and a new $r_{n+1}$ lying between neighbors $p<r_{n+1}<q$ already defined, normality applied to $\\overline{U_p}\\subseteq U_q$ gives $U_{r_{n+1}}$ with $\\overline{U_p}\\subseteq U_{r_{n+1}}\\subseteq\\overline{U_{r_{n+1}}}\\subseteq U_q$. Define $f(x)=\\inf\\{r:x\\in U_r\\}$ (and $1$ if no such $r$). Then $f=0$ on $A$, $f=1$ on $B$, and $f^{-1}[0,a)=\\bigcup_{r<a}U_r$, $f^{-1}(a,1]=\\bigcup_{r>a}(X\\setminus\\overline{U_r})$ are open, so $f$ is continuous.",
        "**Proof idea of Tietze.** Extend in steps: $g:C\\to[-1,1]$; apply Urysohn to the closed sets $\\{g\\le-\\frac13\\}$ and $\\{g\\ge\\frac13\\}$ to get $f_1:X\\to[-\\frac13,\\frac13]$ with $|g-f_1|\\le\\frac23$ on $C$; repeat with $g-f_1$ scaled by $\\frac32$ to get $f_2$, and sum $\\sum f_n$, which converges uniformly (geometric series with ratio $\\frac23$) to a continuous extension.",
        "**Compact Hausdorff implies normal.** Disjoint closed sets $A,B$ are compact. For $a\\in A$ and each $b\\in B$ choose disjoint neighborhoods; compactness of $B$ gives disjoint neighborhoods $U_a\\supseteq$ of $a$ and $V_a\\supseteq B$. Now cover $A$ by finitely many $U_{a_i}$; the union of them and the intersection of the corresponding $V_{a_i}$ are disjoint neighborhoods of $A$ and $B$.",
        "**Why regularity is not enough.** There are regular (even Tychonoff) spaces that are not normal, such as the Tychonoff plank $[0,\\omega_1]\\times[0,\\omega]$ minus the corner, so Urysohn's lemma is not available in them and extension of functions can fail: the continuous function that is $0$ on one closed set and $1$ on another has no continuous extension.",
      ],
      proofs: [
        "**Metric Urysohn function.** For disjoint closed $A,B$ in $(X,d)$: $d(x,A)=0$ iff $x\\in A$ (closedness), so $d(x,A)+d(x,B)>0$ for all $x$ and $f(x)=\\frac{d(x,A)}{d(x,A)+d(x,B)}$ is well defined, continuous, equal to $0$ on $A$ and $1$ on $B$. For $A=\\{0\\}$, $B=[1,2]$ in $\\mathbb R$: $f(x)=\\frac{|x|}{|x|+d(x,[1,2])}$, so $f(0.5)=\\frac{0.5}{0.5+0.5}=0.5$, $f(1)=1$.",
        "**Cofinite topology is $T_1$ but not Hausdorff.** On an infinite set $X$ the open sets are $\\emptyset$ and complements of finite sets. A point $\\{x\\}$ is finite hence closed, so $T_1$. Any two nonempty open sets $U,V$ have complements finite, so $U\\cap V=X\\setminus(\\text{finite union of finite sets})\\ne\\emptyset$: no two points can be separated.",
        "**Sierpinski space.** $X=\\{0,1\\}$ with open sets $\\emptyset,\\{1\\},X$. The open set $\\{1\\}$ distinguishes the points, so $T_0$. But there is no open set containing $0$ and missing $1$, so $\\{1\\}$ is not closed and $T_1$ fails.",
        "**Line with two origins.** Glue two copies of $\\mathbb R$ along $\\mathbb R\\setminus\\{0\\}$. Every point has a neighborhood homeomorphic to an interval, but the two origins $0_1,0_2$ have no disjoint neighborhoods (any neighborhood of $0_1$ and of $0_2$ both contain points $(-\\varepsilon,\\varepsilon)\\setminus\\{0\\}$). So the space is locally Euclidean and $T_1$ but not Hausdorff, which is why manifolds are required to be Hausdorff.",
        "**Compact Hausdorff normal.** In $[0,1]$ take $A=\\{0\\}$, $B=\\{1\\}$: neighborhoods $[0,\\frac13)$ and $(\\frac23,1]$ are disjoint open sets. For general compact $A,B$ the finite-subcover argument above produces disjoint neighborhoods.",
        "**Tietze in action.** Let $C=\\{0\\}\\cup\\{\\frac1n\\}\\subset\\mathbb R$ and $g(\\frac1n)=(-1)^n$, $g(0)=0$ is not continuous on $C$; but $g(\\frac1n)=\\frac{(-1)^n}n$, $g(0)=0$ is continuous and extends to a continuous function on $\\mathbb R$ by joining the points with line segments (piecewise linear interpolation), as Tietze guarantees for the closed set $C$.",
      ],
      example: [
        "**Analysis and approximation.** Urysohn functions are bump functions: partitions of unity, regularization, and the proof that a locally compact Hausdorff space has many continuous functions (Urysohn for LCH), all underlie the Riesz-Markov representation theorem.",
        "**Algebraic geometry.** Zariski-topology varieties are $T_1$ but never Hausdorff (unless finite), which is why one replaces point-set arguments by the structure sheaf and why proper schemes replace compactness.",
        "**Manifold theory and topology.** Hausdorff and second-countable are the standing assumptions that make manifolds normal and metrizable and allow embedding in $\\mathbb R^N$ (Whitney); omitting Hausdorff gives the line with two origins.",
      ],
      mistakes: [
        "Believing $T_1$ implies Hausdorff. The cofinite topology and Zariski topology are $T_1$ and not Hausdorff.",
        "Assuming a regular space is normal. Regular spaces can fail normality (Tychonoff plank), and so can products of normal spaces (Sorgenfrey plane).",
        "Forgetting that Urysohn's lemma needs **closed** sets; points and closed sets in a regular space are separated by neighborhoods but not necessarily by functions (that requires complete regularity).",
        "Mixing conventions: some authors include $T_1$ in the definition of regular and normal, others do not. Check the definition when applying a theorem.",
        "Applying the Tietze theorem to a non-closed subset. Extensions from non-closed subsets (such as $\\sin\\frac1x$ on $(0,1]$) can fail.",
      ],
      formulas: [
        "$T_4\\Rightarrow T_3\\Rightarrow T_{3\\frac12}\\Rightarrow T_2\\Rightarrow T_1\\Rightarrow T_0$",
        "metric space: $f(x)=\\dfrac{d(x,A)}{d(x,A)+d(x,B)}$ separates disjoint closed $A,B$",
        "Urysohn: $X$ normal, $A\\cap B=\\emptyset$ closed $\\Rightarrow\\exists f:X\\to[0,1]$, $f|_A=0$, $f|_B=1$",
        "Tietze: $X$ normal, $C$ closed $\\Rightarrow$ bounded continuous $g:C\\to\\mathbb R$ extends to $X$",
        "metric, compact Hausdorff, second-countable regular, Lindelof regular $\\Rightarrow$ normal",
      ],
      deep: {
        intro: [
          "**Complete regularity and compactifications.** $X$ embeds in a compact Hausdorff space (equivalently in a cube $[0,1]^I$) iff $X$ is Tychonoff. The Stone-Cech compactification $\\beta X$ exists exactly for Tychonoff spaces, and $\\beta X$ is the largest compactification.",
          "**Normality and cardinality.** Jones's lemma: a separable normal space cannot contain a closed discrete subset of cardinality $\\mathfrak c$; this is the tool for showing that the Sorgenfrey plane is not normal. Normality of products of metric spaces is subtle: under the continuum hypothesis there are normal spaces whose product with a metric space is not normal (Michael line).",
          "**Higher separation: perfectly normal and collectionwise normal.** A space is perfectly normal if closed sets are zero sets of continuous functions; such spaces include metric spaces. Paracompact Hausdorff spaces are collectionwise normal, and these stronger axioms control extension and metrization.",
        ],
        key: [
          "**Tychonoff spaces** are exactly subspaces of compact Hausdorff spaces.",
          "**Jones's lemma** is the standard way to prove non-normality of products.",
          "**Perfect and collectionwise normality** strengthen normality in the direction of metrizability.",
        ],
        example: [
          "**Embedding.** $\\mathbb Q$ embeds in $[0,1]^{\\mathbb N}$ (Hilbert cube) by coordinates of a countable family of Urysohn functions.",
          "**Sorgenfrey plane.** The antidiagonal $\\{(x,-x)\\}$ is closed discrete of size $\\mathfrak c$ while $\\mathbb Q\\times\\mathbb Q$ is dense; Jones's lemma shows the plane is not normal.",
          "**Perfectly normal.** In a metric space the closed set $A$ is the zero set of $x\\mapsto d(x,A)$.",
        ],
        mistakes: [
          "Expecting products of normal spaces to be normal.",
          "Using Jones's lemma without separability.",
          "Assuming perfectly normal implies metrizable.",
        ],
        formulas: [
          "Tychonoff $\\iff$ embeds in $[0,1]^I$ $\\iff$ has a compactification",
          "Jones: separable normal $\\Rightarrow$ closed discrete subsets have size $<2^{\\aleph_0}$",
          "perfectly normal: every closed set is a zero set",
        ],
      },
      quiz: [
        mc("Basics", "A space is Hausdorff ($T_2$) if", "distinct points have disjoint open neighborhoods", ["points are closed", "disjoint closed sets have disjoint neighborhoods", "every sequence converges"], "$T_1$ says points are closed."),
        mc("Basics", "A normal space is one in which", "disjoint closed sets have disjoint open neighborhoods", ["distinct points can be separated", "every set is open", "every function is continuous"], "$T_4$ adds $T_1$."),
        mc("Key ideas", "The implication chain of the axioms is", "$T_4\\Rightarrow T_3\\Rightarrow T_2\\Rightarrow T_1\\Rightarrow T_0$", ["$T_0\\Rightarrow T_1\\Rightarrow T_2$", "$T_2\\Rightarrow T_4$", "all are equivalent"], "With $T_1$ included in the definitions of $T_3,T_4$."),
        mc("Key ideas", "Urysohn's lemma gives, for disjoint closed $A,B$ in a normal space,", "a continuous $f:X\\to[0,1]$ with $f=0$ on $A$ and $f=1$ on $B$", ["a homeomorphism", "a metric", "an open cover"], "Topology produces functions."),
        mc("Worked examples", "The cofinite topology on an infinite set is", "$T_1$ but not Hausdorff", ["Hausdorff", "not $T_1$", "discrete"], "Any two nonempty open sets intersect."),
        mc("Worked examples", "The line with two origins is", "locally Euclidean but not Hausdorff", ["Hausdorff", "compact", "a manifold"], "The two origins cannot be separated."),
        mc("Worked examples", "In a metric space the function $\\frac{d(x,A)}{d(x,A)+d(x,B)}$ is", "$0$ on $A$ and $1$ on $B$", ["$1$ on $A$ and $0$ on $B$", "constant", "discontinuous"], "A concrete Urysohn function."),
        mc("Theory and proofs", "The proof of Urysohn's lemma uses open sets indexed by", "the dyadic rationals in $[0,1]$", ["the integers", "the complex numbers", "the closed sets of $X$"], "$\\overline{U_r}\\subseteq U_s$ for $r<s$."),
        mc("Theory and proofs", "Compact Hausdorff spaces are normal because", "disjoint closed sets are compact and can be separated by finite-subcover arguments", ["they are metric", "they are connected", "they are countable"], "First point versus set, then set versus set."),
        mc("Theory and proofs", "The Tietze extension theorem needs the subset to be", "closed in a normal space", ["open", "dense", "compact in a non-normal space"], "Otherwise $\\sin\\frac1x$ is a counterexample."),
        mc("Common mistakes", "Regular spaces are", "not always normal", ["always normal", "always metrizable", "always compact"], "The Tychonoff plank is regular, not normal.", true),
        mc("Common mistakes", "The product of two normal spaces", "need not be normal (the Sorgenfrey plane)", ["is always normal", "is always Hausdorff only", "is always metrizable"], "Subspaces and products preserve $T_2$, $T_3$, not $T_4$.", true),
        mc("Common mistakes", "Zariski-topology varieties are", "$T_1$ but not Hausdorff", ["Hausdorff", "not $T_0$", "metrizable"], "Closed sets are algebraic subsets."),
        mc("Quick reference", "Sierpinski space $\\{0,1\\}$ with open sets $\\emptyset,\\{1\\},X$ is", "$T_0$ but not $T_1$", ["Hausdorff", "discrete", "$T_1$"], "$\\{1\\}$ is not closed."),
        mc("Quick reference", "Tychonoff spaces are exactly the spaces that", "embed in a compact Hausdorff space", ["are compact", "are metrizable", "are connected"], "Completely regular plus $T_1$."),
      ],
    },
  );

  // ---- Compactness: a cover of (0,1] by (1/n, 1] that has no finite subcover; the one-point compactification. ----
  const coverFigure = (() => {
    const ox = 50; const sx = 330;
    let inner = text(240, 14, "(0, 1] is not compact: the cover (1/n, 1] has no finite subcover", label("fg-ta", "middle", 12));
    inner += line(ox, 120, ox + sx + 6, 120, "fg-axis") + text(ox, 134, "0", label("fg-tm", "middle", 10)) + text(ox + sx, 134, "1", label("fg-tm", "middle", 10));
    [1, 2, 3, 4, 6, 10].forEach((n, i) => { inner += rect(ox + sx / n, 34 + i * 13, sx - sx / n, 9, ["fg-fill-a", "fg-fill-b", "fg-fill-c", "fg-fill-d"][i % 4], 2) + text(ox + sx / n - 4, 42 + i * 13, `1/${n}`, label("fg-tm", "end", 8)); });
    inner += circle(ox + sx / 12, 120, 3.5, "fg-fill-c") + text(ox + 20, 150, "1/12 is missed by (1/10, 1]", label("fg-tc", "start", 10));
    inner += text(240, 170, "[0, 1] is compact: adding a set around 0 finishes the job", label("fg-tb", "middle", 11));
    return FG.svg(inner, "A stack of intervals one over n to 1 for n equal 1, 2, 3, 4, 6 and 10, an open cover of the half-open interval 0 to 1 with no finite subcover, since any finite subfamily misses the points near 0 such as one twelfth; adding a neighborhood of 0 gives a finite subcover of the closed interval", { w: 480, h: 176 });
  })();
  const onePoint = (() => {
    const lx = 30; const ly = 112; const cx = 330; const cy = 82; const r = 46;
    let inner = text(240, 14, "one-point compactification: the line closes up to a circle", label("fg-ta", "middle", 12));
    inner += line(lx, ly, lx + 180, ly, "fg-a") + text(lx + 90, ly + 16, "the real line R", label("fg-tm", "middle", 10));
    inner += arrow(lx + 100, ly - 6, lx + 100, ly - 36, "fg-b");
    inner += circle(cx, cy, r, "fg-fill-a") + circle(cx, cy - r, 4, "fg-fill-c") + text(cx + 8, cy - r - 4, "infinity", label("fg-tc", "start", 10)) + circle(cx, cy + r, 3, "fg-fill-b") + text(cx, cy + r + 14, "0", label("fg-tb", "middle", 10));
    inner += text(cx, cy + 4, "S1", label("fg-ta", "middle", 14));
    inner += text(160, 160, "R union {infinity} = S1;  (R^2) union {infinity} = S2", label("fg-t", "middle", 10));
    inner += text(400, 150, "neighbourhoods of infinity:", label("fg-tm", "middle", 9)) + text(400, 162, "complements of compact sets", label("fg-tm", "middle", 9));
    return FG.svg(inner, "The real line on the left and an arrow to a circle on the right where the line has been closed up by adding one point at infinity at the top and the origin at the bottom; the one-point compactification of the line is the circle, and of the plane the sphere", { w: 480, h: 176 });
  })();
  FIGURES["compactness-open-covers-tychonoff-theorem-sequential-and-limit-point-compactness-locally-compact-spaces-and-one-point-compactification"] = [
    { section: "Key ideas", caption: "No finite part of this cover of (0, 1] reaches the points close to 0.", svg: coverFigure },
    { section: "Worked examples", caption: "Adding a single point at infinity turns the line into a circle and the plane into a sphere.", svg: onePoint },
  ];

  // ---- Connectedness: the topologist's sine curve; removing a point. ----
  const sineCurve = (() => {
    const ox = 60; const oy = 92; const sx = 170; const sy = 56;
    let d = "";
    for (let i = 0; i <= 900; i += 1) { const x = 0.02 + (i / 900) * 0.98; const px = ox + x * sx; const py = oy - Math.sin(1 / x) * sy * 0.9; d += `${i === 0 ? "M" : "L"}${FG.n(px)},${FG.n(py)} `; }
    let inner = text(240, 14, "the topologist's sine curve", label("fg-ta", "middle", 12));
    inner += line(ox, oy, ox + sx + 6, oy, "fg-axis") + line(ox, oy - sy - 8, ox, oy + sy + 8, "fg-b") + path(d, "fg-a");
    inner += text(ox + 4, oy + sy + 20, "vertical segment x = 0", label("fg-tb", "start", 10));
    inner += text(350, 50, "connected: it is the", label("fg-t", "middle", 10)) + text(350, 64, "closure of a connected", label("fg-t", "middle", 10)) + text(350, 78, "graph", label("fg-t", "middle", 10)) + text(350, 106, "not path-connected:", label("fg-tc", "middle", 10)) + text(350, 120, "no path reaches the", label("fg-tc", "middle", 10)) + text(350, 134, "graph from the segment", label("fg-tc", "middle", 10));
    return FG.svg(inner, "The graph of sine of one over x for x from near 0 to 1 oscillating faster and faster toward a vertical segment at x equals 0 between minus 1 and 1, which is the topologist's sine curve: connected, being the closure of a connected graph, but not path-connected", { w: 480, h: 176 });
  })();
  const removePoint = (() => {
    let inner = text(240, 14, "removing a point: the line falls apart, the plane does not", label("fg-ta", "middle", 12));
    inner += line(40, 80, 190, 80, "fg-a") + circle(115, 80, 5, "fg-fill-c") + text(115, 66, "removed", label("fg-tc", "middle", 10)) + text(60, 100, "piece 1", label("fg-tb", "middle", 10)) + text(170, 100, "piece 2", label("fg-tb", "middle", 10));
    inner += text(115, 128, "R minus a point: 2 components", label("fg-tb", "middle", 10));
    inner += circle(340, 80, 52, "fg-fill-a") + circle(340, 80, 5, "fg-fill-c") + text(340, 66, "removed", label("fg-tc", "middle", 10));
    inner += path("M300,106 C320,130 360,132 380,100", "fg-b") + text(340, 150, "still joined by a path", label("fg-tb", "middle", 10));
    inner += text(340, 168, "R minus a point: 1 component, so R and R^2 differ", label("fg-t", "middle", 9));
    return FG.svg(inner, "Two pictures: the real line with a point removed splitting into two pieces, and the plane with a point removed still connected by a path going around the missing point, so removing a point shows that R and R squared are not homeomorphic", { w: 480, h: 176 });
  })();
  FIGURES["connectedness-path-connectedness-components-locally-connected-spaces-and-the-topologists-sine-curve"] = [
    { section: "Key ideas", caption: "The oscillating graph accumulates on a whole vertical segment.", svg: sineCurve },
    { section: "Worked examples", caption: "Removing one point separates a line but not a plane, so the two cannot be homeomorphic.", svg: removePoint },
  ];

  // ---- Separation axioms: the hierarchy chain; an Urysohn function. ----
  const hierarchy = (() => {
    const names = [["T0", "Sierpinski space", 40], ["T1", "cofinite topology", 70], ["T2 (Hausdorff)", "line with two origins fails", 100], ["T3 regular", "Tychonoff plank is regular, not normal", 130], ["T4 normal", "metric, compact Hausdorff", 160]];
    let inner = text(240, 14, "each separation axiom implies the one above it", label("fg-ta", "middle", 12));
    names.forEach(([n, e, y], i) => { inner += rect(30 + i * 8, y - 16, 150 - i * 8, 22, ["fg-fill-d", "fg-fill-c", "fg-fill-b", "fg-fill-a", "fg-fill-b"][i], 4) + text(105 + i * 4, y, n, label("fg-t", "middle", 11)) + text(205, y, e, label("fg-tm", "start", 10)); if (i < 4) inner += arrow(105, y + 14, 105, y + 6, "fg-a"); });
    return FG.svg(inner, "A stack of five boxes for the separation axioms T0, T1, T2 or Hausdorff, T3 or regular and T4 or normal, with arrows from the strongest upward showing that each implies the weaker one, labelled with a standard example in each gap: the Sierpinski space is T0 not T1, the cofinite topology is T1 not Hausdorff, and metric or compact Hausdorff spaces are normal", { w: 480, h: 176 });
  })();
  const urysohn = (() => {
    const ox = 50; const oy = 120; const sx = 280; const sy = 80;
    let inner = text(240, 14, "an Urysohn function separates closed sets A and B", label("fg-ta", "middle", 12));
    inner += line(ox, oy, ox + sx, oy, "fg-axis") + line(ox, oy - sy, ox + sx, oy - sy, "fg-c", true);
    inner += rect(ox, oy - 4, 50, 8, "fg-fill-a", 2) + text(ox + 25, oy + 18, "A: f = 0", label("fg-ta", "middle", 10)) + rect(ox + sx - 50, oy - 4, 50, 8, "fg-fill-b", 2) + text(ox + sx - 25, oy + 18, "B: f = 1", label("fg-tb", "middle", 10));
    inner += path(`M${ox},${oy} L${ox + 50},${oy} C${ox + 110},${oy} ${ox + 120},${oy - sy} ${ox + sx - 50},${oy - sy} L${ox + sx},${oy - sy}`, "fg-a");
    [0.25, 0.5, 0.75].forEach((v, i) => { inner += line(ox + 50 + i * 60, oy, ox + 50 + i * 60, oy - 6, "fg-b"); });
    inner += text(ox + 140, oy - 40, "level sets give the open sets U_r", label("fg-t", "middle", 9));
    inner += text(400, 60, "f(x) = inf { r : x in U_r }", label("fg-tc", "middle", 10)) + text(400, 76, "r dyadic, closure of U_r", label("fg-t", "middle", 10)) + text(400, 90, "inside U_s for r < s", label("fg-t", "middle", 10));
    return FG.svg(inner, "A continuous curve rising smoothly from 0 over a closed set A to 1 over a closed set B on a line, with dyadic level sets marked: the Urysohn function built from nested open sets indexed by dyadic rationals that separates two disjoint closed sets in a normal space", { w: 480, h: 176 });
  })();
  FIGURES["separation-axioms-t0-to-t4-hausdorff-regular-and-normal-spaces-urysohn-lemma-and-tietze-extension"] = [
    { section: "Key ideas", caption: "The axioms form a hierarchy, and each gap has a standard counterexample.", svg: hierarchy },
    { section: "Worked examples", caption: "Urysohn's lemma produces a continuous function that is 0 on one closed set and 1 on the other.", svg: urysohn },
  ];
})();
