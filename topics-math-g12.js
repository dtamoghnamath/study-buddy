// Built-in topics (Mathematics, graduate, Point-set and general topology, part 2): product and quotient topologies;
// metrization theorems.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "product-and-quotient-topologies-universal-properties-box-topology-gluing-mobius-band-torus-and-klein-bottle",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Product and Quotient Topologies: Universal Properties, the Box Topology, Gluing, the Mobius Band, Torus and Klein Bottle",
      keywords: ["product topology versus box topology on r to the omega", "universal property of the product topology", "quotient topology and quotient maps", "universal property of the quotient topology", "gluing a square to make a torus klein bottle projective plane", "mobius band as a quotient of a rectangle", "collapsing a subspace d n mod boundary is s n", "euler characteristic of surfaces from polygon words", "quotient of a hausdorff space need not be hausdorff", "open maps and closed maps and quotient maps", "projection maps are open but not closed", "r squared mod z squared is the torus"],
      intro: [
        "Two basic ways to build new spaces from old are **products** (take pairs, or tuples, of points) and **quotients** (glue points together). Almost every interesting space is made this way: the torus is a product of two circles, and also a square with opposite sides glued; the sphere is a disc with its boundary circle collapsed to a point; the Mobius band and the Klein bottle are rectangles glued with a twist.",
        "Each construction is characterized by a **universal property**, which says exactly which maps into or out of the new space are continuous. For the **product**, a map into $\\prod X_i$ is continuous iff every coordinate is, and this property singles out the product topology (not the seemingly more natural **box topology**). For the **quotient**, a map out of $X/\\!\\sim$ is continuous iff its composite with the quotient map is.",
        "This guide defines product, box and quotient topologies, proves their universal properties, constructs the standard surfaces by gluing, computes Euler characteristics from polygon words, and discusses when quotients are well behaved.",
      ],
      key: [
        "**Product topology.** For spaces $X_i$, $i\\in I$, the product topology on $\\prod X_i$ has basis $\\prod U_i$ with $U_i$ open and $U_i=X_i$ for all but **finitely many** $i$. For finite products, boxes and products agree. The projections $\\pi_i$ are continuous and **open** (but not closed in general: the closed hyperbola $\\{xy=1\\}\\subset\\mathbb R^2$ projects onto $\\mathbb R\\setminus\\{0\\}$, not closed).",
        "**Universal property.** $f:Z\\to\\prod X_i$ is continuous iff each $\\pi_i\\circ f$ is continuous. Hence $\\prod X_i$ is the topology making it the \"product in the category of spaces\". Subspaces, products of Hausdorff spaces, and products of connected spaces behave well; Tychonoff says products of compact spaces are compact.",
        "**Box topology.** Allowing infinitely many open restrictions gives a finer topology with basis $\\prod U_i$ for arbitrary open $U_i$. The universal property **fails**: $f:\\mathbb R\\to\\mathbb R^{\\mathbb N}$, $f(t)=(t,t,t,\\dots)$ has continuous coordinates, but in the box topology $f^{-1}\\left(\\prod(-\\frac1n,\\frac1n)\\right)=\\{0\\}$ is not open. So $f$ is discontinuous.",
        "**Connectedness and metrizability.** $\\mathbb R^{\\mathbb N}$ with the product topology is connected and metrizable ($d(x,y)=\\sup_n\\frac{\\min(|x_n-y_n|,1)}n$); with the box topology it is not connected (bounded and unbounded sequences form a separation) and not metrizable. An uncountable product such as $\\mathbb R^{\\mathbb R}$ is not first countable.",
        "**Quotient topology.** For a surjection $q:X\\to Y$ the quotient topology on $Y$ declares $U\\subseteq Y$ open iff $q^{-1}(U)$ is open in $X$; $q$ is then a **quotient map**. Universal property: $g:Y\\to Z$ is continuous iff $g\\circ q$ is continuous. A continuous surjection that is **open** or **closed** is a quotient map; a continuous surjection from a compact space to a Hausdorff space is closed, hence a quotient map.",
        "**Gluing examples.** $[0,1]/(0\\sim1)\\cong S^1$. $D^n/S^{n-1}\\cong S^n$ (collapse the boundary). $\\mathbb R/\\mathbb Z\\cong S^1$ (identify $x\\sim x+1$). $\\mathbb R^2/\\mathbb Z^2\\cong S^1\\times S^1=T^2$, the torus, since $(x,y)\\mapsto(e^{2\\pi ix},e^{2\\pi iy})$ induces a continuous bijection from the compact square quotient onto a Hausdorff space.",
        "**Surfaces from a square.** Label the edges of a square and glue: **torus** $aba^{-1}b^{-1}$ (both pairs glued in the same direction), **Klein bottle** $abab^{-1}$ (one pair glued with a flip; it cannot be embedded in $\\mathbb R^3$ without self-intersection), **projective plane** $abab$ (opposite boundary points of a disc identified). The **Mobius band** is $[0,1]\\times[0,1]/(0,y)\\sim(1,1-y)$, a strip with a half twist and a single edge.",
        "**Euler characteristic.** For a cell structure, $\\chi=V-E+F$. Torus: $1-2+1=0$; Klein bottle: $1-2+1=0$; projective plane (word $abab$, which has $2$ vertices): $2-2+1=1$; sphere (word $aa^{-1}$, $2$ vertices): $2-1+1=2$. The Euler characteristic distinguishes the sphere ($2$), plane-like pieces ($1$) and the torus and Klein bottle ($0$); orientability separates the last two.",
        "**Warnings.** A quotient of a Hausdorff space may fail to be Hausdorff (e.g. $\\mathbb R$ with $x\\sim y$ if $x-y\\in\\mathbb Q$ gives an indiscrete space; collapsing a non-closed set glues points to non-closed points). A product of quotient maps need not be a quotient map (unless one factor is locally compact). A restriction of a quotient map to a subspace need not be a quotient map.",
      ],
      theory: [
        "**Proof of the product universal property.** If $f$ is continuous, so is $\\pi_i\\circ f$. Conversely, a subbasis for $\\prod X_i$ consists of the sets $\\pi_i^{-1}(U)$ ($U$ open in $X_i$); if every $\\pi_i\\circ f$ is continuous then $f^{-1}(\\pi_i^{-1}U)=(\\pi_i\\circ f)^{-1}(U)$ is open, so preimages of subbasic sets, hence of all open sets, are open. In the box topology the sets $\\prod U_i$ with all $U_i$ restricted are open but are not finite intersections of subbasic sets, so this argument fails.",
        "**Proof of the quotient universal property.** $g\\circ q$ continuous means $q^{-1}(g^{-1}(W))=(g\\circ q)^{-1}(W)$ is open in $X$ for open $W\\subseteq Z$; by the definition of the quotient topology that says exactly $g^{-1}(W)$ is open in $Y$. So $g$ is continuous. Corollary: a map from a quotient space is defined by a continuous map on $X$ constant on equivalence classes.",
        "**Homeomorphism $\\mathbb R^2/\\mathbb Z^2\\cong T^2$.** The map $F:\\mathbb R^2\\to S^1\\times S^1$ is continuous, surjective and constant on $\\mathbb Z^2$-orbits, so it factors as a continuous bijection $\\bar F:\\mathbb R^2/\\mathbb Z^2\\to T^2$. The quotient is the image of the compact square $[0,1]^2$, so it is compact, and $T^2$ is Hausdorff; a continuous bijection from compact to Hausdorff is a homeomorphism.",
        "**Euler characteristic as an invariant.** Subdividing a cell structure does not change $V-E+F$ (adding a vertex on an edge adds one vertex and one edge; adding an edge across a face adds one edge and one face). Homotopy equivalent spaces have the same $\\chi$ (it equals the alternating sum of Betti numbers). For a closed surface $\\chi=2-2g$ (orientable, genus $g$) or $2-k$ ($k$ crosscaps).",
        "**Classification of surfaces.** Every compact connected surface is homeomorphic to the sphere, a connected sum of $g\\ge1$ tori, or a connected sum of $k\\ge1$ projective planes; these are distinguished by $\\chi$ and orientability. The Klein bottle is $\\mathbb{RP}^2\\#\\mathbb{RP}^2$ ($\\chi=0$).",
      ],
      proofs: [
        "**Box topology breaks continuity.** $f(t)=(t,t,\\dots)$. Each coordinate is the identity map, hence continuous. $B=\\prod(-\\frac1n,\\frac1n)$ is open in the box topology. $f(t)\\in B$ iff $|t|<\\frac1n$ for all $n$ iff $t=0$. So $f^{-1}(B)=\\{0\\}$, not open in $\\mathbb R$. In the product topology $B$ is not open, since it restricts infinitely many coordinates.",
        "**The hyperbola projection.** $C=\\{(x,y):xy=1\\}$ is closed in $\\mathbb R^2$ (zero set of the continuous $xy-1$). $\\pi_1(C)=\\mathbb R\\setminus\\{0\\}$, whose closure includes $0\\notin\\pi_1(C)$. So $\\pi_1$ is not a closed map, though it is open.",
        "**Euler characteristics by counting.** Torus word $aba^{-1}b^{-1}$: all four corners are identified to one vertex ($V=1$), two edges $a,b$ ($E=2$), one face ($F=1$): $\\chi=1-2+1=0$. Projective plane word $abab$: corners fall into two classes ($V=2$), $E=2$, $F=1$: $\\chi=1$. Sphere word $aa^{-1}$ on a disc: $V=2$, $E=1$, $F=1$: $\\chi=2$.",
        "**The Mobius band has one edge and one side.** Take $M=[0,1]^2/(0,y)\\sim(1,1-y)$. The boundary of the rectangle consists of the top and bottom edges $y=1$ and $y=0$; the gluing sends the point $(0,1)$ to $(1,0)$ and $(0,0)$ to $(1,1)$, so the top edge connects to the bottom edge through the gluing and the boundary is a single circle. A path along the center line $y=\\frac12$ returns to the start with sides exchanged: one-sided.",
        "**Collapsing the boundary of a disc.** $q:D^2\\to D^2/S^1$. The map $D^2\\to S^2$ that sends $re^{i\\theta}$ to the point at height $\\cos(\\pi r)$ with longitude $\\theta$ sends all of $S^1$ ($r=1$) to the south pole, is continuous and surjective, constant on the collapsed set and injective elsewhere. It induces a continuous bijection from the compact quotient onto the Hausdorff $S^2$, so $D^2/S^1\\cong S^2$.",
        "**A non-Hausdorff quotient.** $X=\\mathbb R$ with $x\\sim y$ iff $x-y\\in\\mathbb Q$. Each equivalence class is dense, so every nonempty open set of $X/\\!\\sim$ (whose preimage is a union of dense classes, hence is saturated and open) must be everything: the quotient has only $\\emptyset$ and the whole space as open sets (indiscrete), very far from Hausdorff.",
      ],
      example: [
        "**Geometry and topology.** Surfaces, orbifolds and lens spaces are quotients of simpler spaces by group actions ($T^2=\\mathbb R^2/\\mathbb Z^2$, $\\mathbb{RP}^n=S^n/\\pm$, $S^3/\\Gamma$); CW complexes are built by gluing discs to lower-dimensional pieces.",
        "**Computer graphics and games.** Wrap-around worlds (the screen as a torus in Pac-Man and Asteroids; texture coordinates modulo $1$) are quotients of the plane by $\\mathbb Z^2$; spherical maps are discs with the boundary collapsed.",
        "**Analysis.** Function spaces such as $C(X\\times Y)$ use product topologies; the Fourier series on the circle is analysis on $\\mathbb R/2\\pi\\mathbb Z$, and periodic boundary conditions are functions on a quotient.",
      ],
      mistakes: [
        "Using the box topology as the default product topology on infinite products. It is finer and loses the universal property, compactness (Tychonoff) and connectedness.",
        "Assuming projections are closed maps. They are open, not closed.",
        "Thinking a quotient of a Hausdorff space is Hausdorff. Closedness and openness conditions on the relation are needed.",
        "Forgetting that the quotient topology is defined by preimages: a set is open iff its preimage is open, not iff its image is.",
        "Believing the Klein bottle embeds in $\\mathbb R^3$; it embeds in $\\mathbb R^4$ but in $\\mathbb R^3$ only with self-intersection.",
      ],
      formulas: [
        "basis of the product topology: $\\prod U_i$, $U_i=X_i$ for all but finitely many $i$",
        "$f:Z\\to\\prod X_i$ continuous iff all $\\pi_i\\circ f$ continuous",
        "$U\\subseteq Y$ open iff $q^{-1}(U)$ open; $g:Y\\to Z$ continuous iff $g\\circ q$ continuous",
        "$\\mathbb R^2/\\mathbb Z^2\\cong T^2$; $D^n/S^{n-1}\\cong S^n$; $\\mathbb{RP}^n=S^n/(x\\sim-x)$",
        "$\\chi=V-E+F$: sphere $2$, torus $0$, Klein bottle $0$, $\\mathbb{RP}^2$ $1$",
      ],
      deep: {
        intro: [
          "**Pushouts, adjunction spaces and CW complexes.** Gluing $X$ to $Y$ along $A\\to Y$ gives the adjunction space $Y\\cup_fX$, a pushout in the category of spaces. A **CW complex** is built by attaching $n$-cells (discs $D^n$) along maps $S^{n-1}\\to X^{n-1}$, the standard class of spaces for homotopy and homology.",
          "**Compactly generated spaces.** The category of compactly generated weak Hausdorff spaces repairs defects of products and quotients: products of quotient maps are quotient maps, and the exponential law $\\operatorname{Map}(X\\times Y,Z)=\\operatorname{Map}(X,\\operatorname{Map}(Y,Z))$ holds, which is why it is the convenient setting for homotopy theory.",
          "**Group actions and orbit spaces.** For a group $G$ acting on $X$, the orbit space $X/G$ has the quotient topology. Free properly discontinuous actions give covering spaces $X\\to X/G$ and $\\pi_1(X/G)\\cong G$ when $X$ is simply connected: $\\pi_1(\\mathbb R^2/\\mathbb Z^2)=\\mathbb Z^2$.",
        ],
        key: [
          "**CW complexes** are built by attaching cells; adjunction spaces are pushouts.",
          "**Compactly generated spaces** give good products and exponential laws.",
          "**Orbit spaces** of properly discontinuous actions are covered by the original space.",
        ],
        example: [
          "**Cells.** $S^2=e^0\\cup e^2$ (a point with a disc attached along its boundary), consistent with $\\chi=1+1=2$.",
          "**Lens space.** $S^3/(\\mathbb Z/p)$ with an action by rotation is a closed $3$-manifold with $\\pi_1=\\mathbb Z/p$.",
          "**Torus.** $\\pi_1(T^2)=\\mathbb Z^2$ since $\\mathbb R^2\\to T^2$ is a covering with deck group $\\mathbb Z^2$.",
        ],
        mistakes: [
          "Applying the exponential law without local compactness or compact generation.",
          "Forgetting freeness and proper discontinuity when concluding $X\\to X/G$ is a covering.",
          "Counting cells with the wrong dimension signs in $\\chi$.",
        ],
        formulas: [
          "$Y\\cup_fX=(Y\\sqcup X)/(a\\sim f(a))$",
          "$\\pi_1(X/G)\\cong G$ for free properly discontinuous $G$ on simply connected $X$",
          "$\\chi=\\sum(-1)^nc_n$ ($c_n$ = number of $n$-cells)",
        ],
      },
      quiz: [
        mc("Basics", "A basic open set in the product topology on $\\prod X_i$ restricts", "only finitely many coordinates", ["all coordinates", "exactly one coordinate", "no coordinates"], "That is the difference from the box topology."),
        mc("Basics", "In the quotient topology a set $U\\subseteq Y$ is open iff", "$q^{-1}(U)$ is open in $X$", ["$q(U)$ is open", "$U$ is closed", "$U$ is finite"], "Defined by preimages."),
        mc("Key ideas", "A map $f:Z\\to\\prod X_i$ is continuous iff", "each coordinate $\\pi_i\\circ f$ is continuous", ["$f$ is open", "$f$ is injective", "$Z$ is compact"], "The universal property of the product topology."),
        mc("Key ideas", "A map $g$ out of $X/\\!\\sim$ is continuous iff", "$g\\circ q$ is continuous", ["$g$ is injective", "$g$ is open", "$g^{-1}$ is continuous"], "The universal property of the quotient."),
        mc("Worked examples", "In the box topology, $f(t)=(t,t,t,\\dots)$ from $\\mathbb R$ to $\\mathbb R^{\\mathbb N}$ is", "not continuous", ["continuous", "open", "constant"], "$f^{-1}(\\prod(-\\frac1n,\\frac1n))=\\{0\\}$."),
        mc("Worked examples", "The torus has Euler characteristic", "$0$", ["$1$", "$2$", "$-1$"], "$V-E+F=1-2+1$."),
        mc("Worked examples", "$D^2/S^1$ (collapse the boundary circle) is homeomorphic to", "the sphere $S^2$", ["the torus", "the Mobius band", "the disc"], "Compact to Hausdorff bijection."),
        mc("Theory and proofs", "$\\mathbb R^2/\\mathbb Z^2\\cong T^2$ is proved by", "a continuous bijection from a compact space to a Hausdorff space", ["Tychonoff's theorem", "the Urysohn lemma", "a metric"], "The quotient is the image of the compact square."),
        mc("Theory and proofs", "The Euler characteristic $V-E+F$ is unchanged by", "subdividing the cell structure", ["changing the surface", "removing a face", "reversing orientation only"], "It is a topological invariant."),
        mc("Theory and proofs", "The classification of surfaces separates the torus and the Klein bottle by", "orientability (both have $\\chi=0$)", ["Euler characteristic", "compactness", "connectedness"], "The Klein bottle is non-orientable."),
        mc("Common mistakes", "The projection $\\pi_1:\\mathbb R^2\\to\\mathbb R$ is", "open but not closed", ["closed but not open", "both open and closed", "neither"], "The hyperbola $xy=1$ projects to $\\mathbb R\\setminus\\{0\\}$."),
        mc("Common mistakes", "A quotient of a Hausdorff space", "may fail to be Hausdorff", ["is always Hausdorff", "is always compact", "is always connected"], "E.g. $\\mathbb R/\\mathbb Q$ is indiscrete.", true),
        mc("Common mistakes", "The Klein bottle", "embeds in $\\mathbb R^4$ but not in $\\mathbb R^3$ without self-intersection", ["embeds in $\\mathbb R^2$", "is orientable", "is a product of circles"], "Its square word is $abab^{-1}$.", true),
        mc("Quick reference", "The Mobius band is obtained from a rectangle by", "gluing two opposite edges with a half twist", ["gluing both pairs of opposite edges straight", "collapsing the boundary", "taking a product of circles"], "One side, one edge."),
        mc("Quick reference", "The product topology on $\\mathbb R^{\\mathbb N}$ is metrizable by", "$d(x,y)=\\sup_n\\frac{\\min(|x_n-y_n|,1)}n$", ["the sup metric $\\sup|x_n-y_n|$", "no metric exists", "the box metric"], "The box topology on $\\mathbb R^{\\mathbb N}$ is not metrizable."),
      ],
    },
    {
      id: "metrization-theorems-urysohn-metrization-nagata-smirnov-paracompactness-hilbert-cube-and-partitions-of-unity",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Metrization Theorems: Urysohn's Metrization, Nagata-Smirnov, Paracompactness, the Hilbert Cube and Partitions of Unity",
      keywords: ["partition of unity", "partitions of unity", "urysohn metrization theorem second countable regular", "nagata smirnov metrization theorem", "which topological spaces come from a metric", "hilbert cube embedding of second countable regular spaces", "paracompact hausdorff spaces and partitions of unity", "long line and sorgenfrey line are not metrizable", "cantor space ultrametric two to the minus n", "first countable and second countable necessary conditions", "metrizable spaces are paracompact stone theorem", "manifolds are metrizable when second countable", "compact hausdorff space is metrizable iff second countable", "locally finite open cover and refinement"],
      intro: [
        "A topology is **metrizable** if some metric induces it. Metric spaces have excellent properties (sequences suffice, compactness equals sequential compactness, Urysohn functions are explicit), so it is valuable to know **when a given topological space is secretly a metric space**. This question, the **metrization problem**, has several classical answers, each giving a list of topological conditions equivalent, or sufficient, for a metric to exist.",
        "The best-known answer is **Urysohn's metrization theorem**: every second-countable regular Hausdorff space is metrizable, indeed embeds in the **Hilbert cube** $[0,1]^{\\mathbb N}$. The sharper **Nagata-Smirnov theorem** replaces second-countability by a $\\sigma$-locally finite basis and gives an iff. Related is **paracompactness**, the condition that guarantees **partitions of unity**, the main tool for gluing local constructions into global ones on manifolds.",
        "This guide states the theorems, builds the metric from Urysohn functions, works through the key examples (the product $\\mathbb R^{\\mathbb N}$, the Cantor space, the Hilbert cube) and non-examples (box topology, Sorgenfrey line, long line), and develops partitions of unity.",
      ],
      key: [
        "**Necessary conditions.** A metrizable space is Hausdorff, first countable, **normal** (indeed perfectly normal) and **paracompact** (A. H. Stone's theorem). These give obstructions: a space failing any one is not metrizable.",
        "**Urysohn metrization theorem.** Every **second-countable regular** (hence $T_3$) space is metrizable. In particular every second-countable compact Hausdorff space and every second-countable manifold is metrizable. For compact Hausdorff $X$: metrizable $\\iff$ second countable.",
        "**Nagata-Smirnov theorem.** A space is metrizable iff it is regular, $T_1$ and has a **$\\sigma$-locally finite basis** (a countable union of locally finite families). This is a true characterization, unlike Urysohn's sufficient condition.",
        "**Smirnov's theorem.** A paracompact Hausdorff space that is locally metrizable is metrizable. Hence a paracompact manifold (locally Euclidean, Hausdorff) is metrizable; second countability or paracompactness is needed to exclude the long line.",
        "**The Hilbert cube.** $Q=[0,1]^{\\mathbb N}$ with the product topology is compact and metrizable via $d(x,y)=\\sum_{n\\ge1}2^{-n}|x_n-y_n|$, with diameter $\\sum2^{-n}=1$. Every second-countable regular space embeds in $Q$: choose countably many Urysohn functions $f_n$ separating points from closed sets and map $x\\mapsto(f_n(x))$.",
        "**Cantor space.** $\\{0,1\\}^{\\mathbb N}$ is metrizable by the **ultrametric** $d(x,y)=2^{-n}$ where $n$ is the first index where $x,y$ differ (so $d\\le\\max(d(x,z),d(z,y))$); sequences agreeing in the first three coordinates are within $\\frac18$. It is compact, totally disconnected and homeomorphic to the middle-thirds Cantor set.",
        "**Non-metrizable examples.** (1) $\\mathbb R^{\\mathbb N}$ with the box topology and $\\mathbb R^{\\mathbb R}$ with the product topology are not first countable. (2) The **Sorgenfrey line** (basis $[a,b)$) is first countable, separable and normal but not second countable and its square is not normal, so it is not metrizable. (3) The **long line** is locally homeomorphic to $\\mathbb R$, Hausdorff and first countable but not paracompact (not second countable), so not metrizable.",
        "**Paracompactness.** $X$ is paracompact if every open cover has a **locally finite** open refinement (each point has a neighborhood meeting only finitely many members). Metrizable spaces, compact Hausdorff spaces and closed subsets of paracompact spaces are paracompact. Paracompact Hausdorff spaces are normal.",
        "**Partitions of unity.** If $X$ is paracompact Hausdorff and $\\{U_\\alpha\\}$ is an open cover, there are continuous $\\varphi_\\alpha:X\\to[0,1]$ with $\\operatorname{supp}\\varphi_\\alpha\\subseteq U_\\alpha$, locally finitely many nonzero at each point, and $\\sum\\varphi_\\alpha=1$. Example: on $\\mathbb R$ with the cover $U_n=(n-\\frac32,n+\\frac32)$, the tent functions $\\varphi_n(x)=\\max(0,1-|x-n|)$ sum to $1$, and at each point at most two are nonzero.",
      ],
      theory: [
        "**Proof of Urysohn's metrization.** A second-countable regular space is **Lindelof** and regular, hence normal. Choose a countable basis $\\{B_n\\}$; for each pair $(n,m)$ with $\\overline{B_n}\\subseteq B_m$ use Urysohn's lemma to get $g_{n,m}:X\\to[0,1]$ with $g=1$ on $\\overline{B_n}$ and $0$ off $B_m$. This countable family $\\{f_k\\}$ separates points from closed sets. Then $F:X\\to[0,1]^{\\mathbb N}$, $F(x)=(f_k(x))$, is an embedding (continuous, injective, and open onto its image by the separation property), and the Hilbert cube is metrizable, so $X$ is metrizable by the pulled-back metric $d(x,y)=\\sum2^{-k}|f_k(x)-f_k(y)|$.",
        "**Why the product metric works.** The metric $d(x,y)=\\sum2^{-n}|x_n-y_n|$ induces the product topology on $[0,1]^{\\mathbb N}$: given $\\varepsilon$ choose $N$ with $2^{-N}<\\frac\\varepsilon2$; a ball $B_d(x,\\varepsilon)$ contains the basic open set restricting the first $N$ coordinates to within $\\frac\\varepsilon2$, and conversely each basic open set contains a $d$-ball. Compactness comes from Tychonoff.",
        "**Cantor space as an ultrametric space.** The sets $\\{y:y_i=x_i,\\ i\\le n\\}$ are the $d$-balls of radius $2^{-n}$ and form a clopen basis for the product topology, so $d$ induces it. Every ball is also closed and any point of a ball is its center (ultrametric).",
        "**Non-first-countable spaces cannot be metrized.** In a metric space the balls $B(x,\\frac1n)$ form a countable neighborhood base. In $\\mathbb R^{\\mathbb R}$ a countable family of basic neighborhoods restricts only countably many coordinates, so cannot lie inside the neighborhood restricting one more coordinate: no countable base at any point.",
        "**Partition of unity construction.** Take a locally finite open refinement $\\{V_i\\}$ of the cover (paracompactness), shrink it to a closed cover $\\{C_i\\}$ with $C_i\\subseteq V_i$ (normality), choose Urysohn functions $\\psi_i$ with $\\psi_i=1$ on $C_i$ and support in $V_i$, and normalize $\\varphi_i=\\psi_i/\\sum_j\\psi_j$; the sum is locally finite and positive, so the quotients are continuous.",
        "**Why the long line fails.** Build the long line from $\\omega_1\\times[0,1)$ with the lexicographic order topology: every point has an interval neighborhood homeomorphic to $\\mathbb R$, but a closed ray cannot be covered by countably many such intervals, so it is not Lindelof (not second countable), and the open cover by small intervals has no locally finite refinement.",
      ],
      proofs: [
        "**Hilbert cube diameter.** For $x=(0,0,\\dots)$ and $y=(1,1,\\dots)$: $d(x,y)=\\sum_{n\\ge1}2^{-n}=1$, the largest possible distance. For points differing only in the first coordinate by $1$: $d=\\frac12$; only in coordinate $n$: $2^{-n}$.",
        "**Cantor space ultrametric.** For $x=(0,1,1,0,\\dots)$ and $y=(0,1,1,1,\\dots)$ the first difference is at index $4$, so $d(x,y)=2^{-4}=\\frac1{16}$; for $x=(0,0,\\dots)$ and $y=(0,0,1,\\dots)$, $d=2^{-3}=\\frac18$. The strong triangle inequality $d(x,z)\\le\\max(d(x,y),d(y,z))$ holds because $x,z$ agree at least as long as the shorter agreement of $(x,y)$ and $(y,z)$.",
        "**Tent function partition of unity.** On $\\mathbb R$ cover by $U_n=(n-\\frac32,n+\\frac32)$ and let $\\varphi_n(x)=\\max(0,1-|x-n|)$ for $n\\in\\mathbb Z$, with support $[n-1,n+1]\\subseteq U_n$. For $x\\in[k,k+1]$ only $\\varphi_k=1-(x-k)$ and $\\varphi_{k+1}=x-k$ are nonzero, with sum $1$. Locally finite and continuous, so a partition of unity subordinate to the cover.",
        "**Box topology on $\\mathbb R^{\\mathbb N}$ is not metrizable.** In a metrizable space every point is the limit of a sequence in any set whose closure contains it. Let $A=\\{x:x_n>0\\ \\forall n\\}$. Every box neighborhood $\\prod(-a_n,a_n)$ of $0$ meets $A$, so $0\\in\\overline A$. But for any sequence $x^{(k)}\\in A$, define $U=\\prod(-\\frac{x^{(k)}_k}2,\\frac{x^{(k)}_k}2)$ (diagonal): $x^{(k)}\\notin U$ for each $k$, so no sequence in $A$ converges to $0$. Hence the box topology is not first countable and not metrizable.",
        "**Sorgenfrey line is not metrizable.** It is separable ($\\mathbb Q$ is dense) and first countable; a separable metrizable space is second countable, but the Sorgenfrey line is not (each basic set $[a,b)$ needs its own left endpoint $a$, uncountably many needed). Also its square is not normal while products of metric spaces are metric, hence normal.",
        "**The Hilbert cube contains every second-countable regular space.** Example: $\\mathbb R$ embeds in $[0,1]^{\\mathbb N}$ via $x\\mapsto\\left(\\frac{\\arctan x}\\pi+\\frac12,\\ f_2(x),\\dots\\right)$ with $f_n$ Urysohn functions; the first coordinate alone already embeds $\\mathbb R$ as an open interval $(0,1)$, a subspace of $Q$.",
      ],
      example: [
        "**Differential geometry.** A second-countable (or paracompact) Hausdorff manifold is metrizable and admits partitions of unity, which are used to build Riemannian metrics, integrate differential forms, and glue local vector fields and connections into global ones.",
        "**Analysis and probability.** Polish spaces (separable completely metrizable) are the standard setting for probability measures; Urysohn's theorem and the Hilbert cube give universal models, and Cantor space codes infinite binary sequences with an ultrametric.",
        "**Logic and computer science.** Ultrametrics such as the Cantor metric measure how long two infinite streams agree, a model for convergence of programs and games; Baire space $\\mathbb N^{\\mathbb N}$ is the standard ultrametric space of descriptive set theory.",
      ],
      mistakes: [
        "Believing every Hausdorff or even every regular first-countable space is metrizable. The Sorgenfrey line is regular, first countable and not metrizable.",
        "Dropping second countability in Urysohn's theorem. Without it (long line, Sorgenfrey line) metrizability can fail.",
        "Confusing locally metrizable with metrizable. The long line is locally Euclidean and not metrizable; paracompactness is the missing global condition.",
        "Assuming the box topology is metrizable because the product topology is.",
        "Forgetting that Urysohn's theorem is only sufficient; spaces like metrizable but non-second-countable discrete uncountable sets show it is not necessary (Nagata-Smirnov gives the iff).",
      ],
      formulas: [
        "second countable $+$ regular $\\Rightarrow$ metrizable (Urysohn)",
        "metrizable $\\iff$ regular, $T_1$, $\\sigma$-locally finite base (Nagata-Smirnov)",
        "Hilbert cube: $d(x,y)=\\sum_{n\\ge1}2^{-n}|x_n-y_n|\\le1$",
        "Cantor space: $d(x,y)=2^{-n}$, $n$ the first index with $x_n\\ne y_n$",
        "partition of unity: $\\varphi_\\alpha\\ge0$, $\\operatorname{supp}\\varphi_\\alpha\\subseteq U_\\alpha$, locally finite, $\\sum\\varphi_\\alpha=1$",
      ],
      deep: {
        intro: [
          "**Polish spaces and descriptive set theory.** A Polish space is separable and completely metrizable ($\\mathbb R^n$, separable Banach spaces, Cantor space, Baire space, the Hilbert cube). Every Polish space is a continuous image of Baire space $\\mathbb N^{\\mathbb N}$, and Borel sets in Polish spaces have strong regularity properties (all are measurable, have the Baire property, and are determined by the perfect set theorem for analytic sets).",
          "**Uniform spaces and completeness.** Metrizability is a statement about the topology; completeness is a statement about the uniform structure. A topological space is **completely metrizable** iff it is a $G_\\delta$ in its completion; $\\mathbb Q$ is metrizable but not completely metrizable (Baire category).",
          "**Bing-Nagata-Smirnov and generalizations.** Bing's theorem characterizes metrizable spaces via $\\sigma$-discrete bases; Moore spaces and the normal Moore space conjecture (resolved independently of ZFC) show how delicate metrization becomes without strong hypotheses.",
        ],
        key: [
          "**Polish spaces** are the standard setting for measure theory and descriptive set theory.",
          "**Completely metrizable** is stronger than metrizable ($\\mathbb Q$ is not).",
          "**Normal Moore space conjecture** is independent of set theory.",
        ],
        example: [
          "**Baire space.** $\\mathbb N^{\\mathbb N}$ with $d(x,y)=2^{-n}$ is the universal Polish zero-dimensional space.",
          "**$\\mathbb Q$.** It is metrizable but not completely metrizable: it is a countable union of points (meager in itself would contradict Baire for complete spaces).",
          "**$G_\\delta$.** $\\mathbb R\\setminus\\mathbb Q$ is a $G_\\delta$ in $\\mathbb R$, hence completely metrizable (homeomorphic to Baire space).",
        ],
        mistakes: [
          "Identifying metrizable with completely metrizable.",
          "Assuming Polish means compact.",
          "Applying the normal Moore space conjecture as a theorem.",
        ],
        formulas: [
          "Polish $=$ separable, completely metrizable",
          "completely metrizable $\\iff$ $G_\\delta$ in a complete metric space",
          "$\\mathbb R\\setminus\\mathbb Q\\cong\\mathbb N^{\\mathbb N}$",
        ],
      },
      quiz: [
        mc("Basics", "A space is metrizable if", "its topology comes from some metric", ["it has a metric on a subset", "it is compact", "it is Hausdorff"], "Many different metrics may induce the same topology."),
        mc("Basics", "Urysohn's metrization theorem says every", "second-countable regular space is metrizable", ["Hausdorff space is metrizable", "compact space is metrizable", "connected space is metrizable"], "It embeds in the Hilbert cube."),
        mc("Key ideas", "The Hilbert cube $[0,1]^{\\mathbb N}$ has the metric", "$\\sum_n2^{-n}|x_n-y_n|$", ["$\\max_n|x_n-y_n|$", "$\\sum|x_n-y_n|$", "$|x_1-y_1|$"], "It induces the product topology."),
        mc("Key ideas", "The Cantor space $\\{0,1\\}^{\\mathbb N}$ is metrized by", "$d(x,y)=2^{-n}$ with $n$ the first index where they differ", ["the Euclidean distance", "$\\sum|x_n-y_n|$", "no metric"], "An ultrametric."),
        mc("Worked examples", "In the Cantor metric, sequences first differing at index $3$ are at distance", "$\\frac18$", ["$\\frac13$", "$\\frac12$", "$\\frac18$ times $3$"], "$2^{-3}$."),
        mc("Worked examples", "The long line is not metrizable because", "it is not paracompact (not second countable)", ["it is not Hausdorff", "it is not locally Euclidean", "it is compact"], "Locally metrizable but not globally."),
        mc("Worked examples", "On $\\mathbb R$ with cover $(n-\\frac32,n+\\frac32)$, the tent functions $\\max(0,1-|x-n|)$", "form a partition of unity", ["are not continuous", "have sum $2$", "are not locally finite"], "At most two are nonzero at each point."),
        mc("Theory and proofs", "The proof of Urysohn's metrization theorem embeds $X$ in the Hilbert cube using", "countably many Urysohn functions", ["a finite open cover", "a Lebesgue number", "the Baire category theorem"], "They separate points from closed sets."),
        mc("Theory and proofs", "Metrizable spaces are first countable because", "balls $B(x,\\frac1n)$ form a countable neighborhood base", ["they are compact", "they are second countable", "they are Hausdorff"], "Used to show $\\mathbb R^{\\mathbb R}$ is not metrizable."),
        mc("Theory and proofs", "A partition of unity subordinate to a cover exists on", "paracompact Hausdorff spaces", ["any topological space", "only compact spaces", "only metric spaces"], "Using local finiteness and normality.", true),
        mc("Common mistakes", "The box topology on $\\mathbb R^{\\mathbb N}$ is", "not first countable, hence not metrizable", ["metrizable by the sup metric", "equal to the product topology", "compact"], "The product topology is metrizable."),
        mc("Common mistakes", "The Sorgenfrey line is first countable and separable but", "not second countable, hence not metrizable", ["metrizable", "not Hausdorff", "compact"], "Separable metrizable implies second countable.", true),
        mc("Common mistakes", "Urysohn's theorem is", "only a sufficient condition (Nagata-Smirnov gives an iff)", ["necessary and sufficient", "false for compact spaces", "about connected spaces"], "An uncountable discrete space is metrizable but not second countable."),
        mc("Quick reference", "A compact Hausdorff space is metrizable iff it is", "second countable", ["connected", "totally disconnected", "finite"], "A special case of Urysohn."),
        mc("Quick reference", "Every metrizable space is", "paracompact (Stone's theorem)", ["compact", "connected", "separable"], "So it admits partitions of unity."),
      ],
    },
  );

  // ---- Product and quotient topologies: three squares with glued edges; the Euler characteristic table. ----
  const gluedSquares = (() => {
    const sq = (x, y, s) => rect(x, y, s, s, "fg-fill-a", 2);
    const arr = (x1, y1, x2, y2, k) => arrow(x1, y1, x2, y2, k);
    let inner = text(240, 14, "glue the edges of a square", label("fg-ta", "middle", 12));
    const s = 64; const ys = 40;
    const panels = [[40, "torus", "a b a^-1 b^-1", "RR UU"], [190, "Klein bottle", "a b a b^-1", "RR UD"], [340, "projective plane", "a b a b", "RL UD"]];
    panels.forEach(([x, name, word, dirs]) => {
      inner += sq(x, ys, s);
      const horizArrow = (y, d) => (d === "R" ? arr(x + 14, y, x + s - 14, y, "fg-a") : arr(x + s - 14, y, x + 14, y, "fg-a"));
      const vertArrow = (xx, d) => (d === "U" ? arr(xx, ys + s - 14, xx, ys + 14, "fg-b") : arr(xx, ys + 14, xx, ys + s - 14, "fg-b"));
      inner += horizArrow(ys + s, dirs[0]) + horizArrow(ys, dirs[1]) + vertArrow(x, dirs[3]) + vertArrow(x + s, dirs[4]);
      inner += text(x + s / 2, ys + s + 22, name, label("fg-t", "middle", 11)) + text(x + s / 2, ys + s + 36, word, label("fg-tm", "middle", 10));
    });
    inner += text(240, 168, "blue arrows pair up, orange arrows pair up: same direction = untwisted", label("fg-tc", "middle", 9));
    return FG.svg(inner, "Three squares with arrows on their edges showing how to glue them: the torus with both pairs of opposite edges glued in the same direction, the Klein bottle with one pair glued in opposite directions, and the projective plane with both pairs glued in opposite directions", { w: 480, h: 176 });
  })();
  const eulerTable = (() => {
    const rows = [["sphere", "a a^-1", "2", "1", "1", "2"], ["projective plane", "a b a b", "2", "2", "1", "1"], ["torus", "a b a^-1 b^-1", "1", "2", "1", "0"], ["Klein bottle", "a b a b^-1", "1", "2", "1", "0"]];
    let inner = text(240, 14, "Euler characteristic chi = V - E + F from the gluing word", label("fg-ta", "middle", 12));
    ["surface", "word", "V", "E", "F", "chi"].forEach((h, i) => { inner += text([70, 190, 280, 320, 360, 410][i], 38, h, label("fg-tm", i < 2 ? "middle" : "middle", 11)); });
    rows.forEach((r, j) => { r.forEach((v, i) => { inner += text([70, 190, 280, 320, 360, 410][i], 66 + j * 28, v, label(i === 5 ? (v === "0" ? "fg-tc" : "fg-tb") : "fg-t", "middle", i === 5 ? 13 : 11)); }); });
    inner += line(20, 46, 450, 46, "fg-axis") + text(240, 176 - 8, "orientable: sphere, torus; non-orientable: projective plane, Klein bottle", label("fg-tm", "middle", 9));
    return FG.svg(inner, "A table of four surfaces with their gluing words and counts of vertices, edges and faces: the sphere with word a a inverse has 2, 1, 1 and Euler characteristic 2; the projective plane with word abab has 2, 2, 1 and characteristic 1; the torus with word a b a inverse b inverse has 1, 2, 1 and characteristic 0; the Klein bottle with word a b a b inverse has 1, 2, 1 and characteristic 0", { w: 480, h: 176 });
  })();
  FIGURES["product-and-quotient-topologies-universal-properties-box-topology-gluing-mobius-band-torus-and-klein-bottle"] = [
    { section: "Key ideas", caption: "Gluing opposite edges of a square, with or without a flip, builds the standard surfaces.", svg: gluedSquares },
    { section: "Worked examples", caption: "The Euler characteristic computed from the gluing word separates the sphere, projective plane and torus.", svg: eulerTable },
  ];

  // ---- Metrization: the implications between properties; the Cantor tree with its ultrametric. ----
  const implications = (() => {
    let inner = text(240, 14, "from metric spaces to the properties that characterize them", label("fg-ta", "middle", 12));
    inner += rect(30, 40, 150, 26, "fg-fill-b", 4) + text(105, 57, "metrizable", label("fg-t", "middle", 12));
    inner += rect(30, 90, 150, 26, "fg-fill-a", 4) + text(105, 107, "second countable + regular", label("fg-t", "middle", 10));
    inner += rect(30, 140, 150, 26, "fg-fill-c", 4) + text(105, 157, "Hausdorff, first countable", label("fg-t", "middle", 10));
    inner += arrow(105, 90, 105, 68, "fg-a") + text(120, 82, "Urysohn", label("fg-ta", "start", 9));
    inner += arrow(196, 54, 196, 150, "fg-b") + text(204, 104, "always", label("fg-tb", "start", 9));
    inner += text(330, 54, "also needed: normal,", label("fg-t", "middle", 10)) + text(330, 68, "paracompact (Stone)", label("fg-t", "middle", 10)) + text(330, 98, "not metrizable:", label("fg-tc", "middle", 10)) + text(330, 114, "box topology, R^R,", label("fg-tc", "middle", 10)) + text(330, 128, "Sorgenfrey, long line", label("fg-tc", "middle", 10));
    return FG.svg(inner, "A diagram relating metrizable spaces to second countable regular spaces by Urysohn's theorem, and to the properties that every metrizable space has: Hausdorff, first countable, normal and paracompact; examples that are not metrizable include the box topology, the product of uncountably many lines, the Sorgenfrey line and the long line", { w: 480, h: 176 });
  })();
  const cantorTree = (() => {
    let inner = text(240, 14, "Cantor space: ultrametric d = 2^-n at the first difference", label("fg-ta", "middle", 12));
    const levels = 4; const top = 34; const dy = 30; const w = 380; const x0 = 50;
    const xAt = (lvl, i) => x0 + ((i + 0.5) * w) / 2 ** lvl;
    for (let l = 0; l < levels; l += 1) { for (let i = 0; i < 2 ** l; i += 1) { const x = xAt(l, i); const y = top + l * dy; if (l < levels - 1) { [0, 1].forEach((b) => { const cx = xAt(l + 1, 2 * i + b); inner += line(x, y, cx, y + dy, b ? "fg-b" : "fg-a"); }); } inner += circle(x, y, l === levels - 1 ? 3 : 4, l === 0 ? "fg-fill-c" : "fg-fill-a"); } }
    inner += text(xAt(1, 0), top + dy + 14, "0", label("fg-ta", "middle", 10)) + text(xAt(1, 1), top + dy + 14, "1", label("fg-tb", "middle", 10));
    inner += text(60, 168, "points below a common node at depth n are within 2^-n; e.g. depth 3: 1/8", label("fg-t", "start", 10));
    return FG.svg(inner, "A binary tree of depth four whose branches left and right stand for the digits 0 and 1; infinite paths through the tree are the points of the Cantor space, and two paths that share their first n digits are within distance 2 to the minus n of each other, for example one eighth after three common digits", { w: 480, h: 176 });
  })();
  FIGURES["metrization-theorems-urysohn-metrization-nagata-smirnov-paracompactness-hilbert-cube-and-partitions-of-unity"] = [
    { section: "Key ideas", caption: "Metrizable spaces have a list of necessary properties, and Urysohn gives a clean sufficient condition.", svg: implications },
    { section: "Worked examples", caption: "Cantor space is the set of infinite paths in a binary tree, with distance halving at each shared step.", svg: cantorTree },
  ];
})();
