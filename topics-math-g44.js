// Built-in topics (Mathematics, graduate, Combinatorics (graduate), part 5): matroid theory.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "matroid-theory-independent-sets-rank-greedy-algorithm-duality-matroid-intersection-and-the-tutte-polynomial",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Matroid Theory: Independent Sets, Rank, the Greedy Algorithm, Duality, Matroid Intersection and the Tutte Polynomial",
      keywords: ["matroid axioms independent sets exchange property", "graphic matroid and linear matroid and uniform matroid", "rank function and closure of a matroid", "bases and circuits of a matroid", "greedy algorithm is optimal exactly for matroids rado edmonds", "dual matroid and planar graph duality", "matroid intersection theorem edmonds", "tutte polynomial deletion contraction", "fano matroid is not representable over the reals", "binary matroids and excluded minor u 2 4", "number of bases of a uniform matroid", "kruskal algorithm as the matroid greedy algorithm"],
      intro: [
        "A **matroid** abstracts the notion of **independence** shared by linear algebra (linearly independent vectors) and graph theory (forests: edge sets without cycles). It is a finite set $E$ with a family $\\mathcal I$ of **independent** subsets satisfying three axioms: $\\emptyset\\in\\mathcal I$; subsets of independent sets are independent; and the **exchange axiom**: if $I,J\\in\\mathcal I$ and $|I|<|J|$ then some $x\\in J\\setminus I$ has $I\\cup\\{x\\}\\in\\mathcal I$.",
        "Matroids are exactly the structures on which the **greedy algorithm** (Kruskal for spanning trees, Gaussian elimination for bases of a vector space) finds an optimal independent set for every choice of weights. They have a rich structure: a **rank function**, **bases** (maximal independent sets, all of the same size), **circuits** (minimal dependent sets), a **dual matroid**, **minors** by deletion and contraction, and a universal deletion-contraction invariant, the **Tutte polynomial**.",
        "This guide states the axioms, studies the three basic families (uniform, graphic, linear), proves the Rado-Edmonds greedy theorem, introduces duality and the Edmonds intersection theorem (which unifies bipartite matching and arborescence packing), and computes Tutte polynomials of small graphs.",
      ],
      key: [
        "**Axioms and examples.** $(E,\\mathcal I)$ with $\\emptyset\\in\\mathcal I$, hereditary, and exchange. **Uniform matroid** $U_{k,n}$: all subsets of size $\\le k$ of an $n$-set (bases $\\binom nk$: $U_{2,4}$ has $6$). **Graphic matroid** $M(G)$: forests of $G$ (bases are spanning trees: $K_4$ has $16$, rank $3$). **Linear matroid**: sets of linearly independent columns of a matrix over a field.",
        "**Bases and rank.** All maximal independent sets (bases) have the same size $r$, the rank of the matroid. Rank function $r(A)=\\max\\{|I|:I\\subseteq A,\\ I\\in\\mathcal I\\}$ satisfies $0\\le r(A)\\le|A|$, monotonicity and submodularity $r(A\\cup B)+r(A\\cap B)\\le r(A)+r(B)$. For $M(G)$: $r(A)=n-c(A)$ with $c$ the number of components of $(V,A)$.",
        "**Circuits and closure.** A circuit is a minimal dependent set (in a graph: a cycle; in $U_{k,n}$: any $(k+1)$-subset). Every dependent set contains a circuit, and two circuits sharing an element $e$ have a circuit in $(C_1\\cup C_2)\\setminus e$ (circuit elimination). The closure $\\operatorname{cl}(A)=\\{e:r(A\\cup e)=r(A)\\}$ gives the flats (in $M(G)$: sets of edges closed under adding edges within components).",
        "**Greedy algorithm (Rado-Edmonds).** Given weights $w:E\\to\\mathbb R$, scan elements in decreasing weight and keep an element if the set remains independent. This returns a maximum-weight basis for every weight function **iff** $(E,\\mathcal I)$ is a matroid. For graphic matroids this is **Kruskal's algorithm** (run on decreasing weights for a maximum spanning tree, increasing for minimum).",
        "**Duality.** The dual $M^\\ast$ has as bases the complements of bases of $M$; $r^\\ast(A)=|A|-r(E)+r(E\\setminus A)$. $U_{k,n}^\\ast=U_{n-k,n}$; for a planar graph $G$ with planar dual $G^\\ast$: $M(G)^\\ast=M(G^\\ast)$. Cycles of $G$ correspond to bonds (minimal cuts) of $G$: circuits of $M^\\ast$ are the bonds.",
        "**Minors.** Deletion $M\\setminus e$ and contraction $M/e$; a minor is obtained by a sequence of both. For graphs these are edge deletion and contraction. Classes closed under minors are characterized by excluded minors: **binary** matroids (representable over $\\mathbb F_2$) are exactly those with no $U_{2,4}$ minor (Tutte); **regular** matroids (representable over every field) exclude $U_{2,4}$, the Fano matroid $F_7$ and its dual.",
        "**The Fano matroid.** $F_7$ is the rank-$3$ matroid on the $7$ points of the Fano plane, with the $7$ lines as its $3$-element circuits. It is representable over $\\mathbb F_2$ (columns the nonzero vectors of $\\mathbb F_2^3$) but over no field of characteristic $\\ne2$: the determinant conditions of the seven lines force $2=0$. Matroids need not come from vectors; **non-representable** matroids (Vamos matroid) exist.",
        "**Matroid intersection (Edmonds).** For two matroids $M_1,M_2$ on $E$: $\\max\\{|I|:I\\in\\mathcal I_1\\cap\\mathcal I_2\\}=\\min_{A\\subseteq E}\\big(r_1(A)+r_2(E\\setminus A)\\big)$, and a maximum common independent set is found in polynomial time. Special cases: **bipartite matching** (two partition matroids; König's theorem) and **arborescences/spanning-tree packing**; matroid **union** gives Nash-Williams' tree packing theorem.",
        "**Tutte polynomial.** $T_M(x,y)=\\sum_{A\\subseteq E}(x-1)^{r(E)-r(A)}(y-1)^{|A|-r(A)}$ satisfies $T_M=T_{M\\setminus e}+T_{M/e}$ for $e$ neither a loop nor a bridge, $T=xT_{M/e}$ for a bridge, $T=yT_{M\\setminus e}$ for a loop. Triangle $K_3$: $x^2+x+y$; $K_4$: $x^3+3x^2+2x+4xy+2y+3y^2+y^3$. Evaluations: $T(1,1)$ = number of bases (spanning trees: $K_3$: $3$, $K_4$: $16$), $T(2,1)$ = number of independent sets (forests), $T(1,2)$ = spanning subgraphs, $T(2,0)$ counts acyclic orientations, $T(2,2)=2^{|E|}$.",
      ],
      theory: [
        "**Equivalent axiom systems.** Matroids can be defined by independent sets, bases (nonempty family with the basis exchange axiom: for $B_1,B_2$ and $x\\in B_1\\setminus B_2$ there is $y\\in B_2\\setminus B_1$ with $B_1-x+y$ a basis), circuits, rank, or closure. The equivalence shows how a single abstraction captures linear algebra and graph theory.",
        "**Graphic matroids satisfy exchange.** If $I,J$ are forests with $|I|<|J|$ then $(V,I)$ has more components than $(V,J)$ (a forest has $n-|\\text{edges}|$ components), so some edge of $J$ joins two different components of $(V,I)$; otherwise every edge of $J$ would lie inside a component of $I$ and $J$ could have at most $|I|$ edges. Adding that edge to $I$ creates no cycle. For linear matroids exchange is the Steinitz exchange lemma.",
        "**Proof of Rado-Edmonds (greedy optimal).** Let $B=\\{b_1,\\dots,b_r\\}$ be the greedy basis (decreasing weights) and $B'=\\{b_1',\\dots,b_r'\\}$ any basis, both sorted by decreasing weight. If $w(b_i)<w(b_i')$ for a first $i$, apply exchange to $\\{b_1,\\dots,b_{i-1}\\}$ and $\\{b_1',\\dots,b_i'\\}$: some $b_j'$ with weight $\\ge w(b_i')>w(b_i)$ could be added to the greedy prefix, contradicting greedy's choice. Conversely, a non-matroid has a weight function (weights $1+\\epsilon$ on a small set, $1$ elsewhere) defeating greedy.",
        "**Submodularity and rank.** $r$ is submodular because the independent sets maximal in $A\\cap B$ extend to maximal ones in $A\\cup B$ by exchange. Conversely any integer-valued submodular, monotone function with $r(A)\\le|A|$ and $r(\\emptyset)=0$ is the rank function of a matroid, the basis of the polymatroid and submodular-optimization view.",
        "**Proof sketch of matroid intersection.** The inequality $\\le$ is easy: for $I$ common independent and any $A$, $|I|=|I\\cap A|+|I\\setminus A|\\le r_1(A)+r_2(E\\setminus A)$. For equality, augment along shortest paths in an exchange digraph on $E$ with edges $(y,x)$ when $I-y+x\\in\\mathcal I_1$ and $(x,y)$ when $I-y+x\\in\\mathcal I_2$ (exactly the augmenting path method of bipartite matching, generalized); no augmenting path gives a certificate set $A$ attaining the minimum.",
        "**Tutte polynomial as universal invariant.** Any function of matroids satisfying deletion-contraction (with prescribed values on loops and bridges) is a specialization of $T_M$: the chromatic polynomial $\\chi_G(\\lambda)=(-1)^{r}\\lambda^{c}T(1-\\lambda,0)$, the flow polynomial, the Jones polynomial of alternating links, and the partition function of the Potts model. The proof is by induction on $|E|$ using the recursion.",
      ],
      proofs: [
        "**Spanning trees of $K_4$ from the Tutte polynomial.** $T_{K_4}(1,1)=1+3+2+4+2+3+1=16$ ✓ $=4^{4-2}$ (Cayley). $T(2,1)$: $8+12+4+8+2+3+1=38$, the number of forests of $K_4$ (including the empty one): $1+6+15+16=38$ ✓ (forests with $0,1,2,3$ edges: $1,6,\\binom62=15,16$; no $2$-edge subset is a cycle).",
        "**Triangle $K_3$.** Subsets $A$ of the three edges: $\\emptyset$ ($r=0$) contributes $(x-1)^2$; the $3$ singletons ($r=1$) contribute $3(x-1)$; the $3$ pairs ($r=2$) contribute $3$; the whole set ($r=2$, one cycle) contributes $(y-1)$. Sum: $x^2-2x+1+3x-3+3+y-1=x^2+x+y$ ✓. $T(1,1)=3$ spanning trees ✓.",
        "**Greedy on a small graph.** Square $1234$ with edge weights $12{:}5$, $23{:}4$, $34{:}3$, $41{:}2$ and diagonal $13{:}4$. Kruskal for a maximum spanning tree: take $12$ (5), take $23$ (4), skip $13$ (4, it closes the triangle $123$), take $34$ (3), skip $41$. Result $\\{12,23,34\\}$ of weight $12$; the tie $\\{12,13,34\\}$ also has weight $12$ ✓.",
        "**Bases of uniform matroids and duality.** $U_{2,4}$: $\\binom42=6$ bases, rank $2$; dual $U_{2,4}^\\ast=U_{2,4}$ (self-dual). $U_{1,3}$ (three parallel elements) has $3$ bases and dual $U_{2,3}$ (the triangle $M(K_3)$) with $3$ bases ✓: the dual of parallel elements is a series (cycle) class.",
        "**Fano matroid is not real.** Place the $7$ points in $\\mathbb R^2$ (affine plane) so that $7$ lines each contain $3$ points: impossible by the Sylvester-Gallai theorem (any finite non-collinear point set has an ordinary line containing exactly $2$ points). Over $\\mathbb F_2$ the vectors $(1,0,0),(0,1,0),(0,0,1),(1,1,0),(1,0,1),(0,1,1),(1,1,1)$ realize it, each line being a dependent triple.",
      ],
      example: [
        "**Optimization and algorithms.** Kruskal's and Prim's algorithms; scheduling and assignment as matroid intersection; minimum-cost spanning arborescences (Edmonds); rank-based computation of rigidity matroids for structural rigidity of frameworks (Laman's theorem); basis enumeration in network reliability.",
        "**Coding theory and linear algebra.** Linear codes correspond to representable matroids (the matroid of the generator matrix), with weight enumerators and the MacWilliams identity coming from the Tutte polynomial; matroid duality is code duality; matroid minors give puncturing and shortening.",
        "**Statistical physics and topology.** The Tutte polynomial gives the Potts and Ising partition functions, the chromatic polynomial, reliability polynomials, and Jones polynomials of links; the Bergman fan and tropical geometry use matroids, and Huh-Katz-Adiprasito proved log-concavity of the coefficients of the characteristic polynomial (Rota's conjecture).",
      ],
      mistakes: [
        "Thinking every matroid comes from a matrix: the Fano matroid is not real, the Vamos matroid is representable over no field, and almost all matroids are non-representable.",
        "Assuming the greedy algorithm works on any independence system: it requires the exchange axiom (a hereditary family such as matchings in a path of length $3$ fails).",
        "Confusing independent sets with bases: the greedy algorithm builds a basis (maximal independent set), and weights may need to be non-negative or shifted for the maximum-weight independent set.",
        "Mixing deletion and contraction in recursion: $T_M=T_{M\\setminus e}+T_{M/e}$ only when $e$ is neither a loop nor a bridge.",
        "Treating the dual of a graphic matroid as graphic for every graph: $M(G)^\\ast$ is graphic iff $G$ is planar.",
      ],
      formulas: [
        "axioms: $\\emptyset\\in\\mathcal I$; hereditary; $|I|<|J|\\Rightarrow\\exists x\\in J\\setminus I$, $I+x\\in\\mathcal I$; $r(A\\cup B)+r(A\\cap B)\\le r(A)+r(B)$",
        "bases: $|U_{k,n}|=\\binom nk$; $\\tau(K_4)=16$; dual: $B^\\ast=E\\setminus B$, $U_{k,n}^\\ast=U_{n-k,n}$, $r^\\ast(A)=|A|-r(E)+r(E\\setminus A)$",
        "Edmonds: $\\max|I|=\\min_A(r_1(A)+r_2(E\\setminus A))$ over common independent sets",
        "Tutte: $T_M=\\sum_A(x-1)^{r(E)-r(A)}(y-1)^{|A|-r(A)}$; $T(1,1)$ bases; $T(2,1)$ forests; $T_M=T_{M\\setminus e}+T_{M/e}$",
      ],
      deep: {
        intro: [
          "**Rota's conjecture and the Hodge theory of matroids.** The coefficients of the characteristic polynomial of a matroid (for a graph: the chromatic polynomial) form a log-concave sequence; Adiprasito-Huh-Katz proved this by constructing a Chow ring of a matroid satisfying Poincare duality, hard Lefschetz and the Hodge-Riemann relations. The strong Mason conjecture on independent set counts was proved with Lorentzian polynomials (Branden-Huh, Anari et al.), giving fast sampling of bases.",
          "**Matroid minors theory.** The Robertson-Seymour graph minors theorem has a conjectural matroid analogue (Rota: only finitely many excluded minors for each finite field, proved for $\\mathbb F_q$ by Geelen-Gerards-Whittle); regular matroids are characterized by Seymour's decomposition into graphic, cographic and one exceptional matroid $R_{10}$.",
        ],
        key: [
          "**Adiprasito-Huh-Katz:** the characteristic polynomial's coefficients are log-concave (Rota-Heron-Welsh).",
          "**Lorentzian polynomials** prove the strong Mason conjecture and give fast basis sampling.",
          "**Seymour decomposition:** regular matroids are built from graphic, cographic and $R_{10}$.",
        ],
        example: [
          "**Characteristic polynomial.** For $M(K_3)$: $\\chi(\\lambda)=\\lambda^3-3\\lambda^2+2\\lambda=\\lambda(\\lambda-1)(\\lambda-2)$, the chromatic polynomial up to a factor; coefficients $1,3,2$ are log-concave ($3^2\\ge1\\cdot2$) ✓.",
          "**Mason's conjecture.** The number $I_k$ of independent sets of size $k$ satisfies $I_k^2\\ge I_{k-1}I_{k+1}$; for $M(K_4)$: $I=(1,6,15,16)$: $36\\ge15$, $225\\ge96$ ✓.",
          "**Seymour.** Every regular matroid is a $1$-, $2$- or $3$-sum of graphic and cographic matroids and $R_{10}$ (a $10$-element matroid that is neither).",
        ],
        mistakes: [
          "Confusing log-concavity (a statement about ratios) with unimodality: log-concave sequences are unimodal but not conversely.",
          "Applying the Seymour decomposition to non-regular matroids.",
          "Assuming excluded-minor lists are finite for every minor-closed class: finiteness is known for finite fields (Geelen-Gerards-Whittle) but not in general.",
        ],
        formulas: [
          "$I_k^2\\ge I_{k-1}I_{k+1}$ for independent set counts (strong Mason)",
          "the coefficients of the characteristic polynomial of a matroid are log-concave (Adiprasito-Huh-Katz)",
          "regular $=$ $1,2,3$-sums of graphic, cographic and $R_{10}$",
        ],
      },
      quiz: [
        mc("Basics", "The exchange axiom says that if $|I|<|J|$ are independent then", "some $x\\in J\\setminus I$ has $I\\cup\\{x\\}$ independent", ["$I\\subseteq J$", "$I=J$", "$I\\cap J=\\emptyset$"], "It lets small independent sets grow."),
        mc("Basics", "The bases of the graphic matroid $M(G)$ of a connected graph are", "the spanning trees", ["the cycles", "the matchings", "the vertex covers"], "All have $n-1$ edges."),
        mc("Key ideas", "The number of bases of $U_{2,4}$ is", "$6$", ["$4$", "$2$", "$8$"], "$\\binom42$."),
        mc("Key ideas", "The greedy algorithm is optimal for all weights exactly when the independence system is", "a matroid", ["a graph", "a lattice", "a tree"], "Rado-Edmonds."),
        mc("Worked examples", "The Tutte polynomial of the triangle $K_3$ is", "$x^2+x+y$", ["$x^3+y$", "$x+y$", "$x^2y$"], "$T(1,1)=3$ spanning trees."),
        mc("Worked examples", "$T_{K_4}(1,1)$ equals", "$16$", ["$4$", "$12$", "$24$"], "Cayley: $4^{4-2}$."),
        mc("Worked examples", "The dual of $U_{1,3}$ is", "$U_{2,3}$", ["$U_{1,3}$", "$U_{3,3}$", "$U_{0,3}$"], "$U_{k,n}^\\ast=U_{n-k,n}$."),
        mc("Theory and proofs", "The rank function of a matroid is", "monotone and submodular", ["supermodular", "decreasing", "constant"], "$r(A\\cup B)+r(A\\cap B)\\le r(A)+r(B)$."),
        mc("Theory and proofs", "Matroid intersection says the maximum common independent set size equals", "$\\min_A(r_1(A)+r_2(E\\setminus A))$", ["$\\max_A r_1(A)$", "$r_1(E)+r_2(E)$", "$|E|$"], "A min-max theorem generalizing König."),
        mc("Theory and proofs", "The dual of a planar graph's cycle matroid is", "the cycle matroid of the planar dual graph", ["not a matroid", "the uniform matroid", "the matching matroid"], "Cycles correspond to bonds."),
        mc("Common mistakes", "The Fano matroid is representable over", "$\\mathbb F_2$ but not over $\\mathbb R$", ["every field", "$\\mathbb R$ only", "no field"], "Characteristic $2$ only."),
        mc("Common mistakes", "The deletion-contraction recursion $T_M=T_{M\\setminus e}+T_{M/e}$ requires $e$ to be", "neither a loop nor a bridge", ["a loop", "a bridge", "any element"], "Otherwise the recursion is a product."),
        mc("Common mistakes", "Binary matroids are exactly those with no", "$U_{2,4}$ minor", ["triangle", "$F_7$ minor", "cycle"], "Tutte's excluded-minor theorem.", true),
        mc("Quick reference", "Kruskal's algorithm is the greedy algorithm on", "the graphic matroid", ["the uniform matroid", "the Fano matroid", "no matroid"], "Add edges by weight avoiding cycles."),
        mc("Quick reference", "$T(2,1)$ counts", "independent sets (forests for a graph)", ["bases", "circuits", "spanning subgraphs"], "$38$ forests in $K_4$."),
      ],
    },
  );

  // ---- Figures: K4 as a graphic matroid with a basis; the dual of uniform matroids and the Fano plane. ----
  const k4Matroid = (() => {
    let inner = text(240, 14, "Graphic matroid of K4: a basis is a spanning tree (rank 3)", label("fg-ta", "middle", 12));
    const pts = [[90, 40], [190, 40], [190, 140], [90, 140]];
    const edges = [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2], [1, 3]];
    edges.forEach(([a, b], i) => { inner += line(pts[a][0], pts[a][1], pts[b][0], pts[b][1], i < 3 ? "fg-c" : "fg-axis"); });
    pts.forEach((p, i) => { inner += circle(p[0], p[1], 5, "fg-fill-a") + text(p[0] + (i % 3 === 0 ? -12 : 12), p[1] + (i < 2 ? -6 : 14), String(i + 1), label("fg-tm", "middle", 10)); });
    inner += text(290, 56, "6 elements = 6 edges", label("fg-t", "start", 11)) + text(290, 76, "rank 3 = n - 1", label("fg-ta", "start", 11)) + text(290, 96, "green path 1-2-3-4: a basis", label("fg-tc", "start", 10)) + text(290, 116, "16 bases = 16 spanning trees", label("fg-tb", "start", 10)) + text(290, 140, "7 circuits: 4 triangles, 3 squares", label("fg-tm", "start", 9));
    return FG.svg(inner, "The complete graph on four vertices drawn as a square with both diagonals, with three edges forming a path highlighted as a basis, and text noting six elements, rank three, sixteen bases and seven circuits", { w: 480, h: 176 });
  })();
  const fano = (() => {
    let inner = text(240, 14, "The Fano matroid F7: 7 points, 7 lines (3-element circuits); rank 3", label("fg-ta", "middle", 12));
    const A = [130, 30]; const B = [60, 140]; const C = [200, 140]; const D = [95, 85]; const E2 = [165, 85]; const F = [130, 140]; const G = [130, 100];
    inner += line(A[0], A[1], B[0], B[1], "fg-b") + line(A[0], A[1], C[0], C[1], "fg-b") + line(B[0], B[1], C[0], C[1], "fg-b") + line(A[0], A[1], F[0], F[1], "fg-b") + line(B[0], B[1], E2[0], E2[1], "fg-b") + line(C[0], C[1], D[0], D[1], "fg-b");
    inner += circle(130, 100, 38, "fg-fill-c");
    [A, B, C, D, E2, F, G].forEach((p) => { inner += circle(p[0], p[1], 4.5, "fg-fill-a"); });
    inner += text(310, 54, "over F2: 7 nonzero vectors", label("fg-t", "start", 10)) + text(310, 74, "lines: triples summing to 0", label("fg-ta", "start", 10)) + text(310, 100, "not representable over R:", label("fg-tc", "start", 10)) + text(310, 116, "Sylvester-Gallai forbids 7 lines", label("fg-tc", "start", 10)) + text(310, 130, "of 3 points each", label("fg-tc", "start", 10)) + text(310, 152, "excluded minor for regular matroids", label("fg-tm", "start", 9));
    return FG.svg(inner, "The Fano plane drawn as a triangle with its three vertices, three edge midpoints and a centre, six straight lines and a circle through the midpoints forming the seven lines, with text saying the matroid is representable over the field with two elements by the seven nonzero vectors but not over the real numbers because of the Sylvester-Gallai theorem", { w: 480, h: 176 });
  })();
  FIGURES["matroid-theory-independent-sets-rank-greedy-algorithm-duality-matroid-intersection-and-the-tutte-polynomial"] = [
    { section: "Key ideas", caption: "Spanning trees of K4 are the bases of its graphic matroid.", svg: k4Matroid },
    { section: "Worked examples", caption: "The Fano plane gives a matroid representable only in characteristic 2.", svg: fano },
  ];
})();
