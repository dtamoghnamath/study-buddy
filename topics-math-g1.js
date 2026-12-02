// Built-in topics: topological spaces, the fundamental group, affine varieties, elliptic curves.
(() => {
  const { chart, text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const GRAD_NOTE = "Graduate-level guide. Definitions and theorems are standard; for full proofs and more examples, use a textbook alongside it.";
  const RESEARCH_NOTE = "Research-level guide. It covers the standard definitions and the best-known results only, and the field is much larger than one guide. Check anything you rely on against a textbook or survey.";

  TOPICS.push(
    {
      id: "topological-spaces",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Topological Spaces, Continuity and Compactness",
      keywords: ["topology", "topological space", "open set", "closed set", "continuity", "compactness", "compact", "connectedness", "hausdorff", "homeomorphism", "basis", "subspace topology", "product topology", "heine-borel", "point-set topology", "general topology", "open cover"],
      review: GRAD_NOTE,
      intro: [
        "A **topology** on a set $X$ is a collection $\\tau$ of subsets of $X$, called the **open sets**, such that $\\varnothing,X\\in\\tau$, any union of open sets is open, and any **finite** intersection of open sets is open.",
        "A set is **closed** if its complement is open. The pair $(X,\\tau)$ is a **topological space**. Metric spaces give the main example: the open sets are unions of open balls.",
        "A function $f:X\\to Y$ is **continuous** if the preimage of every open set is open. This is the definition that replaces $\\varepsilon$-$\\delta$ and works with no notion of distance.",
      ],
      key: [
        "**Examples:** the usual topology on $\\mathbb R$; the **discrete** topology (every set open); the **indiscrete** topology (only $\\varnothing$ and $X$ open); the **cofinite** topology (open sets are the empty set and sets with finite complement).",
        "A **homeomorphism** is a continuous bijection with continuous inverse. Topology studies the properties that homeomorphisms preserve.",
        "**Closure** $\\overline A$ is the smallest closed set containing $A$, and the **interior** is the largest open set inside $A$.",
        "**Compact:** every open cover has a finite subcover. **Connected:** $X$ is not a union of two disjoint nonempty open sets.",
        "**Heine-Borel:** a subset of $\\mathbb R^n$ is compact exactly when it is closed and bounded.",
      ],
      theory: [
        "**Hausdorff spaces.** A space is Hausdorff if any two distinct points have disjoint open neighbourhoods. Most familiar spaces are Hausdorff, and limits of sequences are then unique.",
        "**Subspace, product and quotient topologies** build new spaces from old. A basis for the product topology is the set of products of open sets, where all but finitely many factors equal the whole space.",
        "**Tychonoff's theorem.** An arbitrary product of compact spaces is compact (this is equivalent to the axiom of choice).",
        "**Sequences are not enough.** In a general topological space, continuity and closedness cannot always be tested with sequences. That works in first-countable spaces, such as metric spaces.",
      ],
      proofs: [
        "**A continuous image of a compact set is compact.** Let $K$ be compact and $f$ continuous, and cover $f(K)$ by open sets $V_i$. The sets $f^{-1}(V_i)$ are open and cover $K$, so finitely many cover $K$, and the corresponding $V_i$ cover $f(K)$.",
        "**A compact subset of a Hausdorff space is closed.** Take $x\\notin K$. For each $k\\in K$ choose disjoint open sets around $x$ and $k$. Finitely many of those around points of $K$ cover $K$, and the intersection of the matching neighbourhoods of $x$ is an open set around $x$ missing $K$.",
        "**A collection that is not a topology.** On $X=\\{a,b,c\\}$, the collection $\\{\\varnothing,\\{a\\},\\{b\\},X\\}$ fails because $\\{a\\}\\cup\\{b\\}=\\{a,b\\}$ is missing, while $\\{\\varnothing,\\{a\\},\\{a,b\\},X\\}$ is a topology.",
        "**A continuous bijection that is not a homeomorphism.** The map $[0,1)\\to S^1$, $\\theta\\mapsto(\\cos2\\pi\\theta,\\sin2\\pi\\theta)$ is a continuous bijection. The open set $[0,\\varepsilon)$ of $[0,1)$ is sent to a half-arc that contains $(1,0)$ but no points just clockwise of it, so its image is not open in $S^1$, and the inverse is not continuous.",
        "**The cofinite topology on an infinite set is not Hausdorff.** Two nonempty open sets each omit only finitely many points, so they must intersect.",
        "**Connectedness and the intermediate value theorem.** A continuous image of a connected space is connected. Connected subsets of $\\mathbb R$ are intervals, so $f([a,b])$ is an interval, which contains every value between $f(a)$ and $f(b)$.",
      ],
      example: [
        "In $\\mathbb R$, the closure of $(0,1)$ is $[0,1]$, and its interior is $(0,1)$.",
        "The interval $(0,1)$ is not compact: the open cover $\\{(\\frac1n,1)\\}_{n\\ge2}$ has no finite subcover.",
        "Under the usual topology on $\\mathbb R$, $(0,1)$ is homeomorphic to $\\mathbb R$ (for instance via $x\\mapsto\\tan(\\pi(x-\\frac12))$), so being bounded is not a topological property.",
      ],
      mistakes: [
        "Thinking \"closed\" means \"not open\". Sets can be both (the empty set and $X$ always are), or neither, like $[0,1)$ in $\\mathbb R$.",
        "Using \"closed and bounded implies compact\" in spaces that are not $\\mathbb R^n$. It is false in general, for instance in infinite-dimensional spaces.",
        "Allowing infinite intersections of open sets to stay open. Only finite intersections do.",
      ],
      formulas: [
        "topology: $\\varnothing,X$ open; arbitrary unions; finite intersections",
        "$f$ continuous $\\iff f^{-1}(\\text{open})$ is open",
        "compact: every open cover has a finite subcover",
        "Heine-Borel: compact in $\\mathbb R^n\\iff$ closed and bounded",
        "continuous image of compact is compact; of connected is connected",
      ],
      deep: {
        intro: [
          "**Why bother.** Many arguments in analysis only use the idea of \"nearby\". Topology isolates exactly what is needed, so the results apply to function spaces and geometric objects too.",
          "**Bases.** A basis $\\mathcal B$ is a family of open sets such that every open set is a union of members of $\\mathcal B$. The open intervals form a basis of $\\mathbb R$.",
          "**Neighbourhoods.** An open set containing a point $x$ is a neighbourhood of $x$, and continuity at $x$ says each neighbourhood of $f(x)$ pulls back to one of $x$.",
        ],
        key: [
          "**Subspace topology:** the open sets of $A\\subseteq X$ are the sets $U\\cap A$ with $U$ open in $X$.",
          "**Continuity tests:** it is enough to check that preimages of basis sets (or of a subbasis) are open.",
          "**Closed maps and quotients:** gluing, such as turning $[0,1]$ into a circle by identifying the endpoints, is done with the quotient topology.",
        ],
        example: [
          "**Subspace.** The subspace topology on $\\mathbb Z\\subset\\mathbb R$ is discrete, since $\\{n\\}=(n-\\frac12,n+\\frac12)\\cap\\mathbb Z$.",
          "**Quotient.** Identifying $0\\sim1$ in $[0,1]$ gives a space homeomorphic to the circle $S^1$.",
          "**Compact pieces.** The closed disk $\\{x^2+y^2\\le1\\}$ is compact by Heine-Borel, and so is its boundary circle.",
        ],
        mistakes: [
          "Assuming a bijective continuous map is a homeomorphism. It is when the domain is compact and the target is Hausdorff, but not in general.",
          "Testing continuity with sequences in spaces that are not first-countable.",
          "Forgetting that a subset can be open in a subspace without being open in the whole space.",
        ],
        formulas: [
          "subspace: open sets are $U\\cap A$",
          "compact domain + Hausdorff target: continuous bijection $\\Rightarrow$ homeomorphism",
          "Tychonoff: products of compact spaces are compact",
        ],
      },
      quiz: [
        mc("Basics", "In a topological space, the family of open sets must be closed under", "arbitrary unions and finite intersections", ["finite unions and arbitrary intersections", "arbitrary unions and arbitrary intersections", "finite unions only"], "That is the axiom set; infinite intersections of open sets need not be open."),
        mc("Basics", "A function is continuous when", "the preimage of every open set is open", ["the image of every open set is open", "it maps closed sets to open sets", "it is bijective"], "This definition needs no distance."),
        mc("Key ideas", "The closed and bounded subsets of $\\mathbb R^n$ are exactly the", "compact subsets", ["connected subsets", "open subsets", "countable subsets"], "Heine-Borel."),
        mc("Key ideas", "Under the cofinite topology on $\\mathbb N$, the open sets are", "the empty set and sets with finite complement", ["all finite sets", "all subsets", "only the empty set and $\\mathbb N$"], "Complements of finite sets."),
        mc("Worked examples", "The closure of $(0,1)$ in $\\mathbb R$ is", "$[0,1]$", ["$(0,1)$", "$\\mathbb R$", "$\\{0,1\\}$"], "Add the limit points $0$ and $1$."),
        mc("Worked examples", "$(0,1)$ is not compact because", "the cover $\\{(\\tfrac1n,1)\\}$ has no finite subcover", ["it is open and bounded", "it is connected", "it is countable"], "Any finite subfamily stays away from points near $0$."),
        mc("Worked examples", "Which collection is a topology on $\\{a,b,c\\}$?", "$\\{\\varnothing,\\{a\\},\\{a,b\\},X\\}$", ["$\\{\\varnothing,\\{a\\},\\{b\\},X\\}$", "$\\{\\{a\\},\\{b\\},X\\}$", "$\\{\\varnothing,\\{a\\},\\{b,c\\}\\}$"], "It is closed under unions and intersections and contains $\\varnothing$ and $X$.", true),
        mc("Theory and proofs", "A continuous image of a compact space is", "compact", ["open", "closed", "Hausdorff"], "Pull the cover back, take a finite subcover, push it forward."),
        mc("Theory and proofs", "A compact subset of a Hausdorff space is", "closed", ["open", "finite", "connected"], "Separate each outside point from the set."),
        mc("Theory and proofs", "The map $[0,1)\\to S^1$ wrapping the interval around the circle is a continuous bijection that fails to be a homeomorphism because", "its inverse is not continuous", ["it is not onto", "it is not continuous", "the circle is not connected"], "The domain is not compact.", true),
        mc("Common mistakes", "A subset of a topological space can be", "neither open nor closed", ["only open or closed", "open only if closed", "closed only if finite"], "$[0,1)$ in $\\mathbb R$ is neither."),
        mc("Common mistakes", "\"Closed and bounded implies compact\" holds in", "$\\mathbb R^n$ but not every space", ["every metric space", "every topological space", "no space"], "Infinite-dimensional spaces are counterexamples."),
        mc("Common mistakes", "In general topological spaces, continuity", "cannot always be tested with sequences", ["is the same as sequential continuity", "needs a metric", "is only about closed sets"], "That works for first-countable spaces.", true),
        mc("Quick reference", "Compactness means every open cover has", "a finite subcover", ["a countable subcover only", "a closed subcover", "no subcover"], "The standard definition."),
        mc("Quick reference", "Continuous images of connected spaces are", "connected", ["compact", "open", "discrete"], "Used to prove the intermediate value theorem."),
      ],
    },
    {
      id: "fundamental-group",
      subject: "Mathematics",
      stage: "Graduate",
      title: "The Fundamental Group",
      keywords: ["fundamental group", "algebraic topology", "homotopy", "loops", "simply connected", "covering space", "van kampen", "seifert-van kampen", "winding number", "pi_1", "homotopy equivalence", "brouwer fixed point", "contractible"],
      review: GRAD_NOTE,
      intro: [
        "Algebraic topology attaches algebraic objects to spaces. The **fundamental group** $\\pi_1(X,x_0)$ records the loops in $X$ based at a point $x_0$.",
        "Two loops are **homotopic** if one can be continuously deformed into the other while keeping the base point fixed. The group is the set of homotopy classes of loops, with multiplication given by doing one loop and then the other.",
        "The identity is the constant loop and the inverse of a loop is the same loop traversed backwards. A space with a trivial fundamental group (and path-connected) is **simply connected**.",
      ],
      key: [
        "**Basic values:** $\\pi_1(\\mathbb R^n)=0$, $\\pi_1(S^1)\\cong\\mathbb Z$ (counted by winding number), $\\pi_1(S^n)=0$ for $n\\ge2$.",
        "**Product rule:** $\\pi_1(X\\times Y)\\cong\\pi_1(X)\\times\\pi_1(Y)$, so the torus has $\\pi_1\\cong\\mathbb Z\\times\\mathbb Z$.",
        "**Homotopy invariance:** homotopy equivalent spaces have isomorphic fundamental groups, so contractible spaces have trivial $\\pi_1$.",
        "**Functoriality:** a continuous map $f:X\\to Y$ induces a homomorphism $f_*:\\pi_1(X,x_0)\\to\\pi_1(Y,f(x_0))$.",
        "**Base point:** if $X$ is path-connected, the group does not depend on the base point up to isomorphism.",
      ],
      theory: [
        "**Seifert-van Kampen theorem.** If $X=U\\cup V$ with $U,V$ open and path-connected and $U\\cap V$ path-connected, then $\\pi_1(X)$ is the amalgamated product of $\\pi_1(U)$ and $\\pi_1(V)$ over $\\pi_1(U\\cap V)$.",
        "**Covering spaces.** A covering map $p:\\tilde X\\to X$ is a local homeomorphism with evenly covered neighbourhoods. Paths lift uniquely once a starting point is chosen, and a simply connected cover (universal cover) has deck group $\\cong\\pi_1(X)$.",
        "**Free groups.** A wedge of $n$ circles has fundamental group the free group on $n$ generators, which is non-abelian for $n\\ge2$.",
        "**Applications.** The fundamental group proves the 2-dimensional Brouwer fixed-point theorem and the fundamental theorem of algebra.",
      ],
      proofs: [
        "**$\\pi_1(\\mathbb R^n)$ is trivial.** For a loop $f$ at $x_0$, the straight-line homotopy $H(s,t)=(1-t)f(s)+tx_0$ shrinks it to the constant loop, and it keeps the base point fixed.",
        "**$\\pi_1(S^1)\\cong\\mathbb Z$ (idea).** The map $\\mathbb R\\to S^1$, $t\\mapsto e^{2\\pi it}$ is a covering. A loop lifts to a path in $\\mathbb R$ from $0$ to an integer $n$, the winding number, and homotopic loops have the same $n$. The loop $z\\mapsto z^n$ has winding number $n$, so the map to $\\mathbb Z$ is onto, and a loop with $n=0$ lifts to a closed path that can be shrunk.",
        "**No retraction of the disk onto its boundary.** Suppose $r:D^2\\to S^1$ is a retraction, so $r\\circ i=\\mathrm{id}_{S^1}$ with $i:S^1\\hookrightarrow D^2$. Applying $\\pi_1$ gives $r_*\\circ i_*=\\mathrm{id}_{\\mathbb Z}$ factoring through $\\pi_1(D^2)=0$. The identity of $\\mathbb Z$ cannot factor through the zero group, a contradiction.",
        "**Brouwer fixed-point theorem in dimension 2.** If $f:D^2\\to D^2$ had no fixed point, the ray from $f(x)$ through $x$ would meet the boundary at a point $r(x)$, defining a retraction onto $S^1$, which cannot exist.",
        "**The torus.** Since $T^2=S^1\\times S^1$, $\\pi_1(T^2)\\cong\\mathbb Z\\times\\mathbb Z$, with the two generators the loops around each circle, and they commute.",
        "**The figure-eight.** Applying van Kampen to two overlapping circles gives the free group $F_2=\\langle a,b\\rangle$, which is not abelian because $ab\\neq ba$. Also, $\\pi_1(\\mathbb{RP}^2)\\cong\\mathbb Z/2$, because the double cover by $S^2$ forces the generator to square to the identity.",
      ],
      example: [
        "A loop around the hole of an annulus cannot be shrunk to a point, so $\\pi_1(\\text{annulus})\\cong\\mathbb Z$, just like the circle.",
        "A sphere has no holes that loops can wrap around, so every loop contracts and $\\pi_1(S^2)=0$.",
        "A coffee mug and a doughnut (torus) are homeomorphic surfaces, so they have the same fundamental group, $\\mathbb Z\\times\\mathbb Z$.",
      ],
      mistakes: [
        "Treating homotopy equivalence as the same as homeomorphism. A point and a disk are homotopy equivalent but not homeomorphic.",
        "Forgetting that $\\pi_1$ can be non-abelian (for instance for the figure-eight).",
        "Dropping the path-connected condition when talking about \"the\" fundamental group of a space.",
      ],
      formulas: [
        "$\\pi_1(S^1)\\cong\\mathbb Z$; $\\pi_1(S^n)=0$ for $n\\ge2$",
        "$\\pi_1(X\\times Y)\\cong\\pi_1(X)\\times\\pi_1(Y)$",
        "$\\pi_1(\\text{wedge of }n\\text{ circles})=F_n$",
        "$f_*:\\pi_1(X)\\to\\pi_1(Y)$ is a homomorphism",
        "van Kampen: $\\pi_1(U)*_{\\pi_1(U\\cap V)}\\pi_1(V)$",
      ],
      deep: {
        intro: [
          "**Idea.** If two spaces have different fundamental groups, they cannot be homeomorphic, even though they might look alike.",
          "**Homotopy.** A homotopy between maps $f,g:X\\to Y$ is a continuous map $H:X\\times[0,1]\\to Y$ with $H(\\cdot,0)=f$ and $H(\\cdot,1)=g$.",
          "**Loops as maps.** A loop is a map $S^1\\to X$, or equivalently a path $[0,1]\\to X$ with equal endpoints.",
        ],
        key: [
          "**Classification of surfaces.** The sphere, torus and projective plane are told apart by $\\pi_1$ together with orientability.",
          "**Universal cover.** The universal cover of $S^1$ is $\\mathbb R$, of the torus is $\\mathbb R^2$, and of $\\mathbb{RP}^2$ is $S^2$.",
          "**Higher homotopy groups.** $\\pi_n$ studies maps from spheres $S^n$, and unlike $\\pi_1$ these are always abelian for $n\\ge2$.",
        ],
        example: [
          "**Counting.** The group $\\pi_1(S^1\\vee S^1)=F_2$ is infinite and non-abelian, so the figure-eight is very different from the circle.",
          "**Deck group.** The covering $\\mathbb R\\to S^1$ has deck group $\\mathbb Z$, matching $\\pi_1(S^1)$.",
          "**Homotopy equivalence.** The annulus deformation-retracts onto a circle, so both have fundamental group $\\mathbb Z$.",
        ],
        mistakes: [
          "Assuming $\\pi_1$ distinguishes every pair of spaces. It does not: $\\pi_1(S^2)=\\pi_1(\\text{point})$ yet $S^2$ is not contractible.",
          "Confusing free homotopy of loops with homotopy fixing the base point.",
          "Thinking van Kampen applies when the overlap is not path-connected.",
        ],
        formulas: [
          "universal cover: $\\mathbb R\\to S^1$, $\\mathbb R^2\\to T^2$, $S^2\\to\\mathbb{RP}^2$",
          "$\\pi_n$ abelian for $n\\ge2$",
          "deformation retract $\\Rightarrow$ same $\\pi_1$",
        ],
      },
      quiz: [
        mc("Basics", "The fundamental group of a space records", "homotopy classes of loops at a base point", ["its connected components", "its open sets", "its dimension"], "Loops up to deformation."),
        mc("Basics", "The identity element of $\\pi_1(X,x_0)$ is", "the constant loop at $x_0$", ["the loop of length one", "a loop around a hole", "there is none"], "Doing nothing is the identity."),
        mc("Key ideas", "$\\pi_1(S^1)$ is isomorphic to", "$\\mathbb Z$", ["$0$", "$\\mathbb Z/2$", "$\\mathbb Z\\times\\mathbb Z$"], "Counted by winding number."),
        mc("Key ideas", "The fundamental group of the torus is", "$\\mathbb Z\\times\\mathbb Z$", ["$\\mathbb Z$", "the free group on two generators", "trivial"], "The torus is $S^1\\times S^1$."),
        mc("Worked examples", "A loop around the hole of an annulus", "cannot be shrunk to a point", ["can always be shrunk", "has winding number zero", "is not a loop"], "That is why $\\pi_1\\cong\\mathbb Z$."),
        mc("Worked examples", "The sphere $S^2$ has fundamental group", "trivial", ["$\\mathbb Z$", "$\\mathbb Z/2$", "$\\mathbb Z\\times\\mathbb Z$"], "Every loop contracts."),
        mc("Worked examples", "The figure-eight (two circles joined at a point) has $\\pi_1$ equal to", "the free group on two generators", ["$\\mathbb Z\\times\\mathbb Z$", "$\\mathbb Z$", "trivial"], "It is non-abelian.", true),
        mc("Theory and proofs", "There is no retraction $D^2\\to S^1$ because", "$\\mathrm{id}_{\\mathbb Z}$ cannot factor through the trivial group", ["the disk has a hole", "the circle is not compact", "the disk is not connected"], "Apply $\\pi_1$ to $r\\circ i=\\mathrm{id}$."),
        mc("Theory and proofs", "The 2-dimensional Brouwer fixed-point theorem follows from the", "non-existence of a retraction onto the boundary circle", ["van Kampen theorem", "classification of surfaces", "Heine-Borel theorem"], "A fixed-point-free map would define one."),
        mc("Theory and proofs", "The straight-line homotopy $H(s,t)=(1-t)f(s)+tx_0$ shows", "$\\pi_1(\\mathbb R^n)$ is trivial", ["$\\pi_1(S^1)=\\mathbb Z$", "$\\pi_1$ is abelian", "the torus is simply connected"], "Every loop shrinks to the base point.", true),
        mc("Common mistakes", "A point and a disk are", "homotopy equivalent but not homeomorphic", ["homeomorphic", "neither", "different in $\\pi_1$"], "Both are contractible."),
        mc("Common mistakes", "$\\pi_1$ of a space is always", "a group, but not necessarily abelian", ["abelian", "finite", "cyclic"], "The figure-eight gives a free group on two generators."),
        mc("Common mistakes", "Speaking of \"the\" fundamental group of $X$ without a base point is fine when $X$ is", "path-connected", ["compact", "open", "Hausdorff"], "Different base points give isomorphic groups then.", true),
        mc("Quick reference", "The universal cover of the circle is", "$\\mathbb R$", ["$S^2$", "$\\mathbb R^2$", "the torus"], "The map $t\\mapsto e^{2\\pi it}$."),
        mc("Quick reference", "A continuous map $f:X\\to Y$ induces", "a homomorphism $\\pi_1(X)\\to\\pi_1(Y)$", ["an isomorphism always", "a map backwards", "a bijection of loops"], "Functoriality."),
      ],
    },
    {
      id: "affine-varieties",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Affine Varieties and Hilbert's Nullstellensatz",
      keywords: ["algebraic geometry", "affine variety", "affine varieties", "nullstellensatz", "hilbert's nullstellensatz", "zariski topology", "radical ideal", "coordinate ring", "prime ideal", "algebraic set", "hilbert basis theorem", "irreducible variety", "polynomial ideals", "variety"],
      review: GRAD_NOTE,
      intro: [
        "**Algebraic geometry** studies shapes cut out by polynomial equations. Fix an algebraically closed field $k$ (for example $\\mathbb C$). **Affine $n$-space** is $\\mathbb A^n=k^n$.",
        "For a set $S$ of polynomials in $k[x_1,\\dots,x_n]$, the **zero set** $V(S)$ is the set of points where all of them vanish. Such sets are called **algebraic sets** (or affine varieties when irreducible).",
        "For a set $V\\subseteq\\mathbb A^n$, the **ideal** $I(V)$ is the set of polynomials vanishing on all of $V$. These two operations connect geometry and algebra.",
      ],
      key: [
        "**Hilbert's basis theorem:** $k[x_1,\\dots,x_n]$ is Noetherian, so every ideal is finitely generated and every algebraic set is cut out by finitely many equations.",
        "**Nullstellensatz (strong form):** over an algebraically closed field, $I(V(J))=\\sqrt J$, the **radical** of $J$ (polynomials some power of which lies in $J$).",
        "**Weak form:** $V(J)=\\varnothing$ if and only if $1\\in J$.",
        "**Dictionary:** algebraic sets $\\leftrightarrow$ radical ideals; irreducible sets $\\leftrightarrow$ prime ideals; points $\\leftrightarrow$ maximal ideals. Inclusions reverse.",
        "The **coordinate ring** of $V$ is $k[V]=k[x_1,\\dots,x_n]/I(V)$: the polynomial functions on $V$.",
      ],
      theory: [
        "**Zariski topology.** The closed sets are the algebraic sets. It is much coarser than the usual topology: on $\\mathbb A^1$ the closed sets are the finite sets and the whole line.",
        "**Irreducible components.** Every algebraic set is a finite union of irreducible algebraic sets, uniquely if none is redundant.",
        "**Dimension.** The dimension of $V$ equals the Krull dimension of $k[V]$, the longest chain of prime ideals.",
        "**Algebraic closure is needed.** Over $\\mathbb R$ the polynomial $x^2+y^2+1$ has no real zeros, yet its ideal is not the whole ring, so the Nullstellensatz fails.",
      ],
      proofs: [
        "**A prime ideal.** The circle $V(x^2+y^2-1)$ has ideal $(x^2+y^2-1)$, which is prime because the polynomial is irreducible, so the circle is an irreducible variety.",
        "**A reducible set.** $V(xy)=V(x)\\cup V(y)$ is the union of the two coordinate axes. The ideal $(xy)$ is not prime because $xy\\in(xy)$ while neither $x$ nor $y$ is, so the set is reducible.",
        "**Why radicals appear.** For $J=(x^2)\\subset k[x]$, $V(J)=\\{0\\}$, but $I(V(J))=(x)=\\sqrt J\\ne J$. Different ideals can have the same zero set, and the radical is the largest one.",
        "**A weak Nullstellensatz example.** The system $xy-1=0$, $x=0$ has no solution, and indeed $1=y\\cdot x-(xy-1)$ lies in the ideal $(xy-1,x)$.",
        "**In one variable everything is principal.** $k[x]$ is a principal ideal domain, so $(x^2-1,\\,x^3-x)=(x^2-1)$ because $x^3-x=x(x^2-1)$, and $V=\\{1,-1\\}$.",
        "**Maximal ideals are points.** The ideal $(x_1-a_1,\\dots,x_n-a_n)$ is maximal because the quotient is $k$. The Nullstellensatz shows that over an algebraically closed field every maximal ideal has this form.",
        "**The Zariski topology is not Hausdorff.** In $\\mathbb A^1$ any two nonempty open sets are complements of finite sets, so they intersect (for infinite $k$).",
      ],
      example: [
        "The line $y=x$ meets the circle $x^2+y^2=1$ where $2x^2=1$, at the two points $(\\pm\\tfrac1{\\sqrt2},\\pm\\tfrac1{\\sqrt2})$.",
        "The parabola $V(y-x^2)$ has coordinate ring $k[x,y]/(y-x^2)\\cong k[x]$, so it is isomorphic to a line.",
        "$V(x^2-y^3)$, the cuspidal cubic, is irreducible but has a singular point at the origin.",
      ],
      mistakes: [
        "Assuming $I(V(J))=J$. It equals the radical $\\sqrt J$ only, not $J$ itself.",
        "Using the Nullstellensatz over $\\mathbb R$ or $\\mathbb Q$. It requires an algebraically closed field.",
        "Treating the Zariski topology as if it behaved like the usual topology. Its open sets are huge and it is not Hausdorff.",
      ],
      formulas: [
        "$I(V(J))=\\sqrt J$ over algebraically closed $k$",
        "$V(J)=\\varnothing\\iff1\\in J$",
        "points $\\leftrightarrow$ maximal ideals; irreducible sets $\\leftrightarrow$ prime ideals",
        "$k[V]=k[x_1,\\dots,x_n]/I(V)$",
        "$\\dim V=$ Krull dimension of $k[V]$",
      ],
      deep: {
        intro: [
          "**Origin.** David Hilbert proved the basis theorem and the Nullstellensatz (German for \"theorem of zeros\") in the late 1800s.",
          "**Solving equations.** Ideas from linear algebra extend: a system of polynomial equations is solvable exactly when its ideal is proper (over an algebraically closed field).",
          "**Geometry from algebra.** Instead of studying a shape by its points, study the ring of functions on it. Schemes push this idea much further.",
        ],
        key: [
          "**Morphisms:** a map between varieties given by polynomials corresponds to a ring homomorphism between their coordinate rings, in the opposite direction.",
          "**Singular points:** a point where the Jacobian matrix of the defining equations drops rank; smooth points look like linear spaces locally.",
          "**Projective closure:** adding points at infinity gives projective varieties, where Bezout's theorem counts intersections properly.",
        ],
        example: [
          "**Intersection.** The ideal of the circle and line is $(x^2+y^2-1,\\,y-x)$, with radical equal to itself, and the quotient has dimension $2$ as a vector space (two points).",
          "**Morphism.** The map $t\\mapsto(t,t^2)$ from $\\mathbb A^1$ to the parabola is an isomorphism with inverse $(x,y)\\mapsto x$.",
          "**Node.** $V(y^2-x^2(x+1))$ is irreducible and has a node at the origin.",
        ],
        mistakes: [
          "Thinking all curves in $\\mathbb A^2$ are smooth.",
          "Mixing up inclusion order: bigger varieties correspond to smaller ideals.",
          "Forgetting irreducibility when counting components.",
        ],
        formulas: [
          "bigger variety $\\leftrightarrow$ smaller ideal",
          "morphisms of varieties $\\leftrightarrow$ ring maps (reversed)",
          "singular point: Jacobian loses rank",
        ],
      },
      quiz: [
        mc("Basics", "$V(S)$ denotes", "the common zeros of the polynomials in $S$", ["the ideal generated by $S$", "the degree of $S$", "the complement of $S$"], "The zero set."),
        mc("Basics", "Hilbert's basis theorem says every ideal of $k[x_1,\\dots,x_n]$ is", "finitely generated", ["principal", "prime", "maximal"], "The ring is Noetherian."),
        mc("Key ideas", "The strong Nullstellensatz states $I(V(J))=$", "$\\sqrt J$", ["$J$", "$J^2$", "$V(J)$"], "The radical of $J$."),
        mc("Key ideas", "Points of $\\mathbb A^n$ correspond to", "maximal ideals", ["prime ideals", "radical ideals", "principal ideals"], "Over an algebraically closed field."),
        mc("Worked examples", "$V(xy)$ is", "the union of the two coordinate axes", ["a single point", "a circle", "empty"], "$xy=0$ means $x=0$ or $y=0$."),
        mc("Worked examples", "$V(x^2)\\subset\\mathbb A^1$ is", "the single point $0$", ["empty", "the whole line", "two points"], "But the ideal $(x^2)$ is not radical."),
        mc("Worked examples", "Intersecting the circle $x^2+y^2=1$ with the line $y=x$ gives", "two points", ["one point", "no points", "infinitely many points"], "Solve $2x^2=1$.", true),
        mc("Theory and proofs", "The ideal $(xy)$ is not prime because", "$xy\\in(xy)$ but neither $x$ nor $y$ is", ["it is not radical", "it is not proper", "it is maximal"], "A prime ideal containing a product contains a factor."),
        mc("Theory and proofs", "The system $xy-1=0,\\ x=0$ has no solution since", "$1$ lies in the ideal $(xy-1,x)$", ["the field is finite", "the ideal is maximal", "$y$ is free"], "$1=yx-(xy-1)$."),
        mc("Theory and proofs", "On $\\mathbb A^1$ over an infinite field, the Zariski topology is not Hausdorff because", "any two nonempty open sets intersect", ["it has no closed sets", "points are not closed", "it is discrete"], "Their complements are finite.", true),
        mc("Common mistakes", "Over $\\mathbb R$ the Nullstellensatz", "can fail, since $\\mathbb R$ is not algebraically closed", ["always holds", "holds only in one variable", "is about finite fields"], "$x^2+y^2+1$ has no real zeros but is not a unit."),
        mc("Common mistakes", "Is $I(V(J))=J$ always true?", "No, only up to the radical", ["Yes always", "Only for maximal $J$", "Only in one variable"], "$J=(x^2)$ is a counterexample."),
        mc("Common mistakes", "Larger varieties correspond to", "smaller ideals", ["larger ideals", "equal ideals", "prime ideals only"], "Inclusion reverses.", true),
        mc("Quick reference", "Irreducible algebraic sets correspond to", "prime ideals", ["maximal ideals", "radical ideals only", "principal ideals"], "Part of the dictionary."),
        mc("Quick reference", "The coordinate ring of $V$ is", "$k[x_1,\\dots,x_n]/I(V)$", ["$k[x_1,\\dots,x_n]/V$", "$I(V)$", "$k[V]=V(I)$"], "Polynomial functions on $V$."),
      ],
    },
    {
      id: "elliptic-curves",
      subject: "Mathematics",
      stage: "Research",
      title: "Elliptic Curves and the Group Law",
      keywords: ["elliptic curve", "elliptic curves", "mordell-weil", "mordell weil theorem", "group law", "weierstrass equation", "mazur's theorem", "birch and swinnerton-dyer", "hasse bound", "modularity theorem", "elliptic curve cryptography", "rational points", "arithmetic geometry"],
      review: RESEARCH_NOTE,
      intro: [
        "An **elliptic curve** over a field $K$ is a smooth curve given by a Weierstrass equation $y^2=x^3+ax+b$ (for fields of characteristic not $2$ or $3$), together with a point at infinity $O$.",
        "**Smooth** means the discriminant $\\Delta=-16(4a^3+27b^2)$ is nonzero. If $\\Delta=0$ the cubic has a repeated root and the curve has a node or cusp.",
        "The points of an elliptic curve form an **abelian group**, and number theory asks which points have coordinates in $\\mathbb Q$, or in a finite field.",
      ],
      key: [
        "**Group law:** three points on a line add to $O$: $P+Q+R=O$ when $P,Q,R$ are collinear. So $P+Q$ is the reflection of the third intersection point in the $x$-axis.",
        "**Identity:** the point at infinity $O$. The inverse of $(x,y)$ is $(x,-y)$.",
        "**Mordell-Weil theorem:** $E(\\mathbb Q)\\cong\\mathbb Z^r\\oplus T$ with $T$ finite. The number $r$ is the **rank**.",
        "**Mazur's theorem:** the torsion subgroup of $E(\\mathbb Q)$ is one of exactly $15$ groups, and the order of a torsion point is at most $12$.",
        "**Hasse bound:** over $\\mathbb F_p$, $\\bigl|\\#E(\\mathbb F_p)-(p+1)\\bigr|\\le2\\sqrt p$.",
      ],
      theory: [
        "**Modularity.** Every elliptic curve over $\\mathbb Q$ is modular (Wiles, Taylor-Wiles, and Breuil-Conrad-Diamond-Taylor). The semistable case implies Fermat's Last Theorem.",
        "**Birch and Swinnerton-Dyer conjecture.** The rank $r$ equals the order of vanishing of the $L$-function $L(E,s)$ at $s=1$. It is a Clay Millennium problem and is open in general.",
        "**Complex picture.** Over $\\mathbb C$, $E(\\mathbb C)$ is a torus $\\mathbb C/\\Lambda$ for a lattice $\\Lambda$, which explains the group structure.",
        "**Cryptography.** Elliptic curve cryptography uses the difficulty of finding $n$ from $P$ and $nP$ in $E(\\mathbb F_p)$, with much shorter keys than RSA for similar security.",
      ],
      proofs: [
        "**Smooth or singular.** For $y^2=x^3-x$, $a=-1,b=0$ gives $\\Delta=-16(4\\cdot(-1)^3)=64\\ne0$, so it is smooth. For $y^2=x^3-3x+2=(x-1)^2(x+2)$, $4a^3+27b^2=-108+108=0$, so it is singular (a node at $x=1$).",
        "**Doubling formula.** For $P=(x_1,y_1)$ with $y_1\\ne0$, let $\\lambda=\\frac{3x_1^2+a}{2y_1}$. Then $2P=(x_3,y_3)$ with $x_3=\\lambda^2-2x_1$ and $y_3=\\lambda(x_1-x_3)-y_1$.",
        "**A point of order three.** On $y^2=x^3+1$, take $P=(2,3)$. Then $\\lambda=\\frac{3\\cdot4}{6}=2$, so $2P=(0,1)$. Doubling $(0,1)$ gives $\\lambda=0$ and $(0,-1)=-(0,1)$. So $3\\cdot(0,1)=O$: the point $(0,1)$ has order $3$.",
        "**Adding two points.** On $y^2=x^3-x+1$, the points $P=(-1,1)$ and $Q=(0,1)$ lie on the line $y=1$, which meets the curve again where $x^3-x=0$, at $R=(1,1)$. Hence $P+Q=-R=(1,-1)$.",
        "**Points of order two.** On $y^2=x^3-x$, the points $(0,0),(1,0),(-1,0)$ have $y=0$, so each equals its own inverse and has order $2$. With $O$ they form a subgroup isomorphic to $\\mathbb Z/2\\times\\mathbb Z/2$.",
        "**Checking the Hasse bound.** Count the points of $y^2=x^3+x+1$ over $\\mathbb F_5$. Squares mod $5$ are $0,1,4$. For $x=0,\\dots,4$ the right side is $1,3,1,1,4$, giving $2,0,2,2,2$ points. With $O$ that makes $\\#E=9$, and $|9-6|=3\\le2\\sqrt5\\approx4.47$.",
      ],
      example: [
        "The curve $y^2=x^3-x+1$ has the rational points $(-1,\\pm1)$, $(0,\\pm1)$ and $(1,\\pm1)$, which can be added using the chord-and-tangent rule.",
        "Elliptic curve Diffie-Hellman: two parties choose secret integers $m$ and $n$ and exchange $mP$ and $nP$, then both compute $mnP$.",
        "Lenstra's elliptic curve method factors large integers using the group structure of curves mod $n$.",
      ],
      mistakes: [
        "Confusing an elliptic curve with an ellipse. They are different objects, and the name comes from elliptic integrals that arise when computing arc length of ellipses.",
        "Forgetting the point at infinity, which is the identity of the group.",
        "Assuming the rank is easy to compute. Determining the rank is a hard problem related to the Birch and Swinnerton-Dyer conjecture.",
      ],
      formulas: [
        "$y^2=x^3+ax+b$, $\\Delta=-16(4a^3+27b^2)\\neq0$",
        "$\\lambda=\\frac{3x_1^2+a}{2y_1}$, $x_3=\\lambda^2-2x_1$, $y_3=\\lambda(x_1-x_3)-y_1$",
        "$E(\\mathbb Q)\\cong\\mathbb Z^r\\oplus T$",
        "Hasse: $|\\#E(\\mathbb F_p)-(p+1)|\\le2\\sqrt p$",
        "$P+Q+R=O$ for collinear $P,Q,R$",
      ],
      deep: {
        intro: [
          "**Where they come from.** Elliptic curves arise in number theory, complex analysis (doubly periodic functions), cryptography and string theory.",
          "**Rational points.** Finding all integer or rational solutions of $y^2=x^3+ax+b$ is a Diophantine problem, and the group law lets us generate new solutions from old ones.",
          "**Reduction mod $p$.** Counting points over $\\mathbb F_p$ for every prime $p$ packages arithmetic information about $E$ into its $L$-function.",
        ],
        key: [
          "**Counting points:** write $\\#E(\\mathbb F_p)=p+1-a_p$, with $|a_p|\\le2\\sqrt p$.",
          "**Isogenies:** nonconstant maps between elliptic curves preserving $O$ are homomorphisms of the group law.",
          "**Complex multiplication:** curves with extra endomorphisms, such as $y^2=x^3-x$ (multiplication by $i$), have especially nice arithmetic.",
        ],
        example: [
          "**$a_p$.** On $y^2=x^3+x+1$, $\\#E(\\mathbb F_5)=9$, so $a_5=5+1-9=-3$.",
          "**Scalar multiplication.** Computing $nP$ takes about $\\log n$ doublings and additions, which keeps the cryptographic operation fast.",
          "**Reduction.** A curve may be smooth over $\\mathbb Q$ but singular modulo a particular prime, called a prime of bad reduction.",
        ],
        mistakes: [
          "Treating the real picture as the whole curve. Over $\\mathbb R$ it looks like one or two loops, but over $\\mathbb C$ it is a torus.",
          "Believing that more points over $\\mathbb Q$ always means a larger torsion subgroup. Torsion is bounded (Mazur), while rank may be larger.",
          "Mixing up $a_p$ with the point count: $\\#E=p+1-a_p$.",
        ],
        formulas: [
          "$\\#E(\\mathbb F_p)=p+1-a_p$, $|a_p|\\le2\\sqrt p$",
          "$E(\\mathbb C)\\cong\\mathbb C/\\Lambda$",
          "nonconstant isogeny preserves the group law",
        ],
      },
      quiz: [
        mc("Basics", "An elliptic curve is smooth when its discriminant", "is nonzero", ["is zero", "is positive", "is a square"], "A zero discriminant means a repeated root, so a node or cusp."),
        mc("Basics", "The identity element of the group law is", "the point at infinity", ["the origin $(0,0)$", "the point $(1,0)$", "the point with largest $y$"], "Written $O$."),
        mc("Key ideas", "If $P,Q,R$ on an elliptic curve are collinear, then", "$P+Q+R=O$", ["$P+Q=R$", "$P=Q=R$", "$P+Q+R=1$"], "So $P+Q=-R$."),
        mc("Key ideas", "The Mordell-Weil theorem says $E(\\mathbb Q)$ is", "a finitely generated abelian group", ["always finite", "always infinite", "cyclic"], "Isomorphic to $\\mathbb Z^r\\oplus T$."),
        mc("Worked examples", "On $y^2=x^3+1$, the point $(0,1)$ has order", "$3$", ["$2$", "$6$", "infinite"], "Doubling it gives its inverse $(0,-1)$."),
        mc("Worked examples", "$\\#E(\\mathbb F_5)$ for $y^2=x^3+x+1$ is", "$9$", ["$6$", "$8$", "$5$"], "Eight affine points plus $O$."),
        mc("Worked examples", "On $y^2=x^3-x+1$, the sum of $(-1,1)$ and $(0,1)$ is", "$(1,-1)$", ["$(1,1)$", "$(0,-1)$", "$O$"], "The third intersection is $(1,1)$, whose reflection is $(1,-1).$", true),
        mc("Theory and proofs", "Mazur's theorem restricts", "the torsion subgroup of $E(\\mathbb Q)$ to $15$ possibilities", ["the rank to $0$", "the number of curves", "$a_p$ to $0$"], "The torsion is one of a short, explicit list."),
        mc("Theory and proofs", "The Birch and Swinnerton-Dyer conjecture relates the rank to", "the order of vanishing of $L(E,s)$ at $s=1$", ["the discriminant", "the torsion order", "the number of primes of bad reduction"], "It is open in general."),
        mc("Theory and proofs", "The Hasse bound says $|\\#E(\\mathbb F_p)-(p+1)|\\le$", "$2\\sqrt p$", ["$p$", "$\\sqrt p$", "$2p$"], "Point counts stay close to $p+1$.", true),
        mc("Common mistakes", "An elliptic curve is", "not an ellipse", ["an ellipse", "a hyperbola", "a circle"], "The name comes from elliptic integrals."),
        mc("Common mistakes", "Forgetting the point at infinity leaves out", "the group identity", ["the largest point", "the torsion", "the rank"], "Without $O$ there is no identity element."),
        mc("Common mistakes", "Is the rank of $E(\\mathbb Q)$ easy to compute?", "No, it is a hard problem", ["Yes, by a formula", "Yes, it equals the torsion", "It is always $0$"], "It is tied to BSD.", true),
        mc("Quick reference", "The inverse of $(x,y)$ is", "$(x,-y)$", ["$(-x,y)$", "$(-x,-y)$", "$(y,x)$"], "Reflection in the $x$-axis."),
        mc("Quick reference", "$E(\\mathbb Q)\\cong$", "$\\mathbb Z^r\\oplus T$ with $T$ finite", ["$\\mathbb Z^r$ only", "$\\mathbb Q^r$", "$T$ only"], "Free part of rank $r$ plus torsion."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const cover = (() => {
    const X = (t) => 60 + t * 340;
    const bars = [[-0.08, 0.38, 0, "fg-fill-a"], [0.25, 0.62, 1, "fg-fill-b"], [0.5, 0.92, 0, "fg-fill-c"], [0.8, 1.08, 1, "fg-fill-d"]];
    let inner = text(240, 22, "A finite subcover of the closed interval [0, 1]", label("fg-ta", "middle", 14));
    bars.forEach(([a, b, row, cls], i) => { inner += rect(X(a), 44 + row * 40 + (i >= 2 ? 0 : 0), X(b) - X(a), 28, cls, 14) + text((X(a) + X(b)) / 2, 63 + row * 40, `U${i + 1}`, label("fg-t", "middle", 13)); });
    inner += line(X(0), 150, X(1), 150, "fg-ink") + circle(X(0), 150, 4, "fg-dot") + circle(X(1), 150, 4, "fg-dot") + text(X(0), 172, "0", label("fg-t", "middle", 13)) + text(X(1), 172, "1", label("fg-t", "middle", 13)) +
      text(240, 200, "Four open sets cover [0, 1]; compactness says this always works", label("fg-t", "middle", 12)) + text(240, 218, "(0, 1) is not compact: the cover (1/n, 1) has no finite subcover", label("fg-tm", "middle", 11));
    return FG.svg(inner, "Four overlapping open intervals covering the closed interval from 0 to 1, illustrating a finite subcover", { w: 480, h: 232 });
  })();
  const wrap = (() => {
    const arcPts = [];
    for (let a = -0.5; a <= 0.5; a += 0.05) arcPts.push([360 + 56 * Math.cos(a), 110 + 56 * Math.sin(a)]);
    const arc = path(`M ${arcPts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L ")}`, "fg-b");
    return FG.svg(
      text(240, 22, "A continuous bijection that is not a homeomorphism", label("fg-ta", "middle", 14)) +
      line(30, 110, 200, 110, "fg-ink") + line(30, 110, 56, 110, "fg-b") + line(174, 110, 200, 110, "fg-b") + circle(30, 110, 4, "fg-dot") + circle(200, 110, 5, "fg-box") + text(30, 134, "0", label("fg-t", "middle", 12)) + text(200, 134, "1 (excluded)", label("fg-t", "middle", 11)) + text(115, 90, "[0, 1)", label("fg-ta", "middle", 13)) +
      arrow(210, 105, 288, 105, "fg-ink") + text(250, 92, "wrap", label("fg-tm", "middle", 11)) +
      circle(360, 110, 56, "fg-a") + arc + circle(416, 110, 4, "fg-dot") + text(360, 186, "circle S¹", label("fg-ta", "middle", 13)) +
      text(240, 214, "The small arc near the point (1, 0) comes from both ends of the interval,", label("fg-t", "middle", 11)) + text(240, 230, "so the inverse map is not continuous", label("fg-tb", "middle", 12)),
      "The half-open interval from 0 to 1 wrapped onto a circle, where a small arc around the base point pulls back to both ends of the interval", { w: 480, h: 244 });
  })();
  FIGURES["topological-spaces"] = [
    { section: "Key ideas", caption: "Compactness: any cover of [0, 1] by open sets already has a finite subcover.", svg: cover },
    { section: "Worked examples", caption: "Wrapping [0, 1) around a circle is continuous and one-to-one, but its inverse tears the circle open.", svg: wrap },
  ];

  const loops = (() => {
    const ring = (cx, label1, cls, radii, note) => circle(cx, 110, 52, "fg-ink") + radii.map((r, i) => circle(cx, 110, r, cls)).join("") + text(cx, 196, label1, label("fg-t", "middle", 12)) + text(cx, 212, note, label("fg-tm", "middle", 10));
    return FG.svg(
      text(240, 22, "Loops on a circle are counted by winding number", label("fg-ta", "middle", 14)) +
      ring(80, "winding number 1", "fg-b", [34], "generator of Z") + arrow(114, 108, 114, 112, "fg-b") +
      ring(240, "winding number 2", "fg-b", [28, 40], "twice around") + ring(400, "winding number 0", "fg-a", [10], "shrinks to a point") +
      text(240, 238, "π₁(S¹) ≅ ℤ: the integer is how many times a loop goes around", label("fg-ta", "middle", 12)),
      "Three loops on a circle with winding numbers one, two and zero, illustrating that the fundamental group of the circle is the integers", { w: 480, h: 250 });
  })();
  const holes = (() => {
    return FG.svg(
      text(240, 22, "Why the disk and the annulus have different π₁", label("fg-ta", "middle", 14)) +
      circle(120, 110, 62, "fg-fill-a") + circle(120, 110, 40, "fg-b") + circle(120, 110, 22, "fg-b") + circle(120, 110, 6, "fg-b") + text(120, 196, "Disk: every loop shrinks", label("fg-t", "middle", 12)) + text(120, 213, "π₁ = 0", label("fg-ta", "middle", 13)) +
      circle(360, 110, 62, "fg-fill-c") + circle(360, 110, 20, "fg-box") + circle(360, 110, 42, "fg-b") + text(360, 114, "hole", label("fg-tm", "middle", 10)) + text(360, 196, "Annulus: loops around the hole", label("fg-t", "middle", 12)) + text(360, 213, "cannot shrink: π₁ ≅ ℤ", label("fg-tc", "middle", 13)),
      "A disk where loops can shrink to a point, and an annulus where a loop around the hole cannot", { w: 480, h: 228 });
  })();
  FIGURES["fundamental-group"] = [
    { section: "Key ideas", caption: "Loops on the circle (drawn just inside it so you can see them) fall into classes labelled by how many times they wind around.", svg: loops },
    { section: "Worked examples", caption: "A hole is what stops loops from shrinking, and the fundamental group detects it.", svg: holes },
  ];

  const circleLine = (() => {
    const c = chart({ x: [-2.5, 2.5], y: [-1.3, 1.3], pad: { l: 36, r: 16, t: 24, b: 36 } });
    const r = Math.SQRT1_2;
    return c.wrap(c.axes({ xticks: [[-1], [1]], yticks: [[-1], [1]] }) + c.curve((x) => Math.sqrt(Math.max(0, 1 - x * x)), "fg-a", { from: -1, to: 1 }) + c.curve((x) => -Math.sqrt(Math.max(0, 1 - x * x)), "fg-a", { from: -1, to: 1 }) + c.line(-1.3, -1.3, 1.3, 1.3, "fg-b") + c.point(r, r) + c.point(-r, -r) +
      c.text(-2.4, 1.15, "circle: x² + y² = 1", label("fg-ta", "start", 11)) + c.text(0.5, -1.1, "line y = x: the two points", label("fg-tb", "start", 11)) + c.text(0.85, 0.95, "(1/√2, 1/√2)", label("fg-tm", "start", 10)),
      "The circle x squared plus y squared equals one meeting the line y equals x at two points");
  })();
  const dictionary = (() => {
    const rows = [["points", "maximal ideals"], ["irreducible varieties", "prime ideals"], ["algebraic sets", "radical ideals"], ["union of sets", "intersection of ideals"], ["V ⊆ W", "I(V) ⊇ I(W)"]];
    let inner = text(240, 20, "The geometry–algebra dictionary", label("fg-ta", "middle", 14)) + text(120, 46, "Geometry", label("fg-tb", "middle", 13)) + text(360, 46, "Algebra", label("fg-tc", "middle", 13));
    rows.forEach(([g, a], i) => { const y = 58 + i * 38; inner += rect(30, y, 180, 28, "fg-fill-b", 6) + text(120, y + 19, g, label("fg-t", "middle", 12)) + rect(270, y, 180, 28, "fg-fill-c", 6) + text(360, y + 19, a, label("fg-t", "middle", 12)) + arrow(214, y + 14, 266, y + 14, "fg-ink") + arrow(266, y + 14, 214, y + 14, "fg-ink"); });
    inner += text(240, 262, "I(V(J)) = √J  (over an algebraically closed field)", label("fg-ta", "middle", 12));
    return FG.svg(inner, "A table linking geometric objects such as points and irreducible varieties to algebraic objects such as maximal and prime ideals", { w: 480, h: 276 });
  })();
  FIGURES["affine-varieties"] = [
    { section: "Key ideas", caption: "Geometry and algebra match up: each geometric notion has an ideal-theoretic twin.", svg: dictionary },
    { section: "Worked examples", caption: "Intersecting the circle with a line is solving two polynomial equations: here, two points.", svg: circleLine },
  ];

  const ellip = (() => {
    const c = chart({ x: [-1.6, 1.7], y: [-2.6, 2.6], pad: { l: 36, r: 16, t: 24, b: 36 } });
    const f = (x) => Math.sqrt(Math.max(0, x * x * x - x + 1));
    return c.wrap(c.axes({ xticks: [[-1], [0], [1]], yticks: [[-2], [-1], [1], [2]] }) + c.curve(f, "fg-a", { from: -1.3247, to: 1.7 }) + c.curve((x) => -f(x), "fg-a", { from: -1.3247, to: 1.7 }) +
      c.line(-1.5, 1, 1.6, 1, "fg-b") + c.line(1, 1, 1, -1, "fg-c", true) + c.point(-1, 1) + c.point(0, 1) + c.point(1, 1) + c.point(1, -1) +
      c.text(-1.45, 1.3, "P", label("fg-tb", "start", 13)) + c.text(0.05, 1.3, "Q", label("fg-tb", "start", 13)) + c.text(1.08, 1.3, "R", label("fg-tb", "start", 13)) + c.text(0.9, -1.4, "P + Q", label("fg-tc", "end", 13)) +
      c.text(-1.5, 2.3, "y² = x³ − x + 1", label("fg-ta", "start", 12)) + c.text(1.05, 0.1, "reflect", label("fg-tc", "start", 10)),
      "The elliptic curve y squared equals x cubed minus x plus one, with the line through P and Q meeting it again at R, and P plus Q the reflection of R");
  })();
  const hasse = (() => {
    const X = (v) => 40 + ((v - 0) / 12) * 400;
    const lo = 6 - 2 * Math.sqrt(5), hi = 6 + 2 * Math.sqrt(5);
    return FG.svg(
      text(240, 22, "The Hasse bound for y² = x³ + x + 1 over F₅", label("fg-ta", "middle", 14)) +
      line(X(0), 110, X(12), 110, "fg-ink") + [0, 2, 4, 6, 8, 10, 12].map((v) => line(X(v), 106, X(v), 114, "fg-ink") + text(X(v), 132, String(v), label("fg-tm", "middle", 11))).join("") +
      rect(X(lo), 80, X(hi) - X(lo), 30, "fg-fill-a", 4) + text(X(6), 98, "allowed range: p + 1 ± 2√p", label("fg-t", "middle", 11)) +
      circle(X(6), 110, 5, "fg-dot") + text(X(6), 66, "p + 1 = 6", label("fg-tm", "middle", 11)) + circle(X(9), 110, 6, "fg-dot") + text(X(9), 156, "#E = 9", label("fg-tb", "middle", 13)) +
      text(240, 196, "|9 − 6| = 3 ≤ 2√5 ≈ 4.47, so the count is inside the bound", label("fg-t", "middle", 12)),
      "A number line showing the Hasse interval around p plus one for p equals five, with the actual point count nine inside it", { w: 480, h: 214 });
  })();
  FIGURES["elliptic-curves"] = [
    { section: "Key ideas", caption: "The group law: the line through P and Q meets the curve at R, and P + Q is R reflected in the x-axis.", svg: ellip },
    { section: "Worked examples", caption: "Counting points modulo a prime: the total always lies within 2√p of p + 1.", svg: hasse },
  ];
})();
