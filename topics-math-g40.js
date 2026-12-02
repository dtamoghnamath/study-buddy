// Built-in topics (Mathematics, graduate, Combinatorics (graduate), part 1): extremal graph theory.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "extremal-graph-theory-mantel-turan-erdos-stone-kovari-sos-turan-and-the-szemeredi-regularity-lemma",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Extremal Graph Theory: Mantel, Turan, Erdos-Stone, Kovari-Sos-Turan and the Szemeredi Regularity Lemma",
      keywords: ["extremal graph theory", "extremal number ex(n,h) of a forbidden subgraph", "mantel theorem triangle free graphs have at most n squared over 4 edges", "turan theorem and the turan graph", "erdos stone simonovits theorem chromatic number", "kovari sos turan theorem and the zarankiewicz problem", "c4 free graphs and polarity graphs", "szemeredi regularity lemma epsilon regular pairs", "graph removal lemma and roth theorem", "turan density and stability theorem", "complete multipartite extremal graph", "girth and the moore bound", "ruzsa szemeredi problem"],
      intro: [
        "**Extremal graph theory** asks: how many edges can a graph on $n$ vertices have if it avoids a given subgraph $H$? The answer $\\operatorname{ex}(n,H)$ is the **extremal number** of $H$. The first theorem of the subject is **Mantel's theorem** (1907): a triangle-free graph on $n$ vertices has at most $\\lfloor n^2/4\\rfloor$ edges, with equality only for the complete bipartite graph $K_{\\lfloor n/2\\rfloor,\\lceil n/2\\rceil}$. **Turan's theorem** (1941) extends this to cliques and founded the field.",
        "The modern picture has three tiers. For **non-bipartite** $H$ the answer is asymptotically $\\big(1-\\frac1{\\chi(H)-1}\\big)\\frac{n^2}2$ (**Erdos-Stone-Simonovits**), governed by the chromatic number. For **bipartite** $H$ the extremal number is $o(n^2)$ and its order of magnitude is subtle (**Kovari-Sos-Turan**, Zarankiewicz), connected to finite geometry. And the engine behind many asymptotic results is **Szemeredi's regularity lemma**, which says every large graph is approximately a bounded number of random-like bipartite pieces.",
        "This guide proves Mantel and Turan, states Erdos-Stone and Kovari-Sos-Turan with the $C_4$ example, introduces the regularity lemma and its main corollary, the **triangle removal lemma**, and shows how removal gives Roth's theorem on three-term arithmetic progressions.",
      ],
      key: [
        "**Extremal number.** $\\operatorname{ex}(n,H)=\\max\\{e(G):|G|=n,\\ H\\not\\subseteq G\\}$. Basic values: $\\operatorname{ex}(n,K_2)=0$; $\\operatorname{ex}(n,K_3)=\\lfloor n^2/4\\rfloor$ ($n=4,5,6,7,10$: $4,6,9,12,25$); $\\operatorname{ex}(n,\\text{forest of }k\\text{ edges})\\le(k-1)n$.",
        "**Mantel's theorem.** A triangle-free graph on $n$ vertices has at most $\\lfloor n^2/4\\rfloor$ edges. Proof by degrees: for an edge $uv$, $N(u)\\cap N(v)=\\emptyset$, so $d(u)+d(v)\\le n$; summing over all edges gives $\\sum_vd(v)^2\\le ne$, and Cauchy-Schwarz $\\sum d(v)^2\\ge\\frac{(2e)^2}n$ gives $e\\le\\frac{n^2}4$.",
        "**Turan graph and Turan's theorem.** The Turan graph $T(n,r)$ is the complete $r$-partite graph with parts of sizes $\\lfloor n/r\\rfloor$ or $\\lceil n/r\\rceil$. **Theorem:** $\\operatorname{ex}(n,K_{r+1})=e(T(n,r))\\le\\big(1-\\frac1r\\big)\\frac{n^2}2$, with $T(n,r)$ the unique extremal graph. Examples: $T(6,3)=K_{2,2,2}$ (the octahedron, $12$ edges); $T(10,3)$ has parts $4,3,3$ and $12+12+9=33$ edges.",
        "**Why complete multipartite graphs.** $T(n,r)$ contains no $K_{r+1}$ (pigeonhole on parts) and is as balanced as possible. Zykov symmetrization: replace a vertex by a clone of a nonadjacent vertex of larger degree; this never decreases edges or creates $K_{r+1}$ and turns an extremal graph into a complete multipartite one, where the edge count is maximized by equal parts.",
        "**Erdos-Stone-Simonovits.** For every graph $H$: $\\operatorname{ex}(n,H)=\\big(1-\\frac1{\\chi(H)-1}+o(1)\\big)\\frac{n^2}2$. So only the chromatic number matters asymptotically: $\\chi(H)=3$ gives density $\\frac12$ (like Mantel), $\\chi=4$ gives $\\frac23$. For bipartite $H$ ($\\chi=2$) the leading term is $0$: $\\operatorname{ex}(n,H)=o(n^2)$.",
        "**Kovari-Sos-Turan.** $\\operatorname{ex}(n,K_{s,t})\\le\\frac12(t-1)^{1/s}n^{2-1/s}+O(n)$ for $s\\le t$. For $C_4=K_{2,2}$: $\\operatorname{ex}(n,C_4)\\le\\frac n4(1+\\sqrt{4n-3})\\approx\\frac12n^{3/2}$, attained asymptotically by **polarity graphs** of finite projective planes: for $n=q^2+q+1$ vertices, $\\operatorname{ex}=\\frac12q(q+1)^2$ ($q=2$: $n=7$, $9$ edges; $q=3$: $n=13$, $24$ edges).",
        "**Stability and structure.** If $G$ is $K_{r+1}$-free with $e(G)\\ge(1-\\frac1r)\\frac{n^2}2-\\varepsilon n^2$ then $G$ is close to $T(n,r)$ (Erdos-Simonovits stability): near-extremal graphs look like the extremal one, up to $\\delta n^2$ edge changes.",
        "**Regularity lemma.** A pair $(A,B)$ of vertex sets is **$\\varepsilon$-regular** if every $A'\\subseteq A$, $B'\\subseteq B$ with $|A'|\\ge\\varepsilon|A|$, $|B'|\\ge\\varepsilon|B|$ has density $d(A',B')=d(A,B)\\pm\\varepsilon$. **Szemeredi:** for each $\\varepsilon>0$ and $m$ there is $M$ such that every graph's vertex set can be partitioned into $k$ parts, $m\\le k\\le M$, of nearly equal size such that all but $\\varepsilon k^2$ pairs are $\\varepsilon$-regular. $M$ is a tower of twos of height polynomial in $1/\\varepsilon$ (Gowers' lower bound shows this is necessary).",
        "**Removal lemma and Roth.** **Triangle removal:** for every $\\varepsilon>0$ there is $\\delta>0$ such that a graph with at most $\\delta n^3$ triangles can be made triangle-free by deleting $\\varepsilon n^2$ edges. Corollary (Ruzsa-Szemeredi): a graph whose edges split into $\\ge\\varepsilon n^2$ edge-disjoint triangles has at least $\\delta n^3$ triangles; applied to the tripartite graph of a 3-AP-free set $A\\subset[N]$ this gives **Roth's theorem**: $|A|=o(N)$.",
      ],
      theory: [
        "**Proof of Turan's theorem (induction).** Let $G$ be $K_{r+1}$-free with maximal edges, $K_r\\subseteq G$ (else add an edge). Remove the $r$ vertices of a $K_r$: the rest is $K_{r+1}$-free on $n-r$ vertices, so has $\\le e(T(n-r,r))$ edges. Each of the other vertices is adjacent to at most $r-1$ of the clique, so $e(G)\\le\\binom r2+(r-1)(n-r)+e(T(n-r,r))=e(T(n,r))$ (adding a vertex to each part of $T(n-r,r)$ gives $T(n,r)$).",
        "**Why Erdos-Stone holds.** Lower bound: $T(n,\\chi(H)-1)$ contains no copy of $H$ (a copy would give a proper $(\\chi-1)$-coloring). Upper bound: a graph with more than $(1-\\frac1{\\chi-1}+\\varepsilon)\\frac{n^2}2$ edges contains the complete $\\chi$-partite graph $K_\\chi(t)$ with parts of size $t$ (by induction on the number of parts and a Kovari-Sos-Turan-type counting), and $H\\subseteq K_\\chi(t)$ for $t\\ge|H|$.",
        "**Kovari-Sos-Turan by double counting.** Count pairs (vertex $v$, $s$-subset of $N(v)$): if $G$ has no $K_{s,t}$ then each $s$-subset of vertices lies in $<t$ neighbourhoods, so $\\sum_v\\binom{d(v)}s\\le(t-1)\\binom ns$. Convexity (Jensen) with average degree $d=2e/n$ gives $n\\binom ds\\lesssim(t-1)\\binom ns$, i.e. $e\\lesssim\\frac12(t-1)^{1/s}n^{2-1/s}$.",
        "**Regularity lemma (idea).** Start with an arbitrary partition and define an energy (mean square density) $q(\\mathcal P)=\\sum\\frac{|A_i||B_j|}{n^2}d(A_i,B_j)^2\\le1$. If many pairs are irregular, refine to increase energy by at least $\\varepsilon^5$. Since the energy is bounded by $1$, the process stops after $\\le\\varepsilon^{-5}$ steps, each step increasing the number of parts exponentially, giving a tower-type bound.",
        "**Counting lemma and removal.** If $V_1,V_2,V_3$ are pairwise $\\varepsilon$-regular with densities $d_{ij}$, then the number of triangles is $(1\\pm O(\\varepsilon))d_{12}d_{13}d_{23}|V_1||V_2||V_3|$. So after regularizing, deleting the irregular, sparse and inside-part edges (at most $\\varepsilon n^2$) leaves a graph with a triangle only if there is a dense regular triple, which would give many triangles; thus few triangles means few edges to delete.",
        "**Roth from removal.** Given $A\\subseteq[N]$ with no nontrivial 3-AP, build the tripartite graph on $X=Y=Z=\\mathbb Z_{3N}$ with $x\\sim y$ if $y-x\\in A$, $y\\sim z$ if $z-y\\in A$, $x\\sim z$ if $z-x\\in 2A$: the triangles $(x,x+a,x+2a)$ are $|A|\\cdot3N$ edge-disjoint trivial triangles and all other triangles would be nontrivial APs. If $|A|\\ge\\varepsilon N$ removal would force $\\ge\\delta n^3$ triangles, contradicting there being only $O(N^2)$; so $|A|=o(N)$.",
      ],
      proofs: [
        "**Mantel by induction check ($n=5$).** $\\lfloor25/4\\rfloor=6$: $K_{2,3}$ has $6$ edges and no triangle; adding any edge inside a part creates a triangle. Alternatively remove two adjacent vertices $u,v$ (degrees sum $\\le5$): $e(G)\\le e(G-u-v)+5-1\\le\\lfloor9/4\\rfloor+4=2+4=6$ ✓.",
        "**Turan numbers.** $t(n,2)=\\lfloor n^2/4\\rfloor$: $n=7$: parts $3,4$: $12$ ✓. $t(6,3)=12$ ($K_{2,2,2}$: $\\binom62-3=12$); $t(10,3)=33$ ($\\binom{10}2-\\binom42-2\\binom32=45-6-6=33$) while the bound $(1-\\frac13)\\frac{100}2=33.3$ ✓. $t(n,r)$ for $n=r\\cdot m$: $\\binom r2m^2$.",
        "**Why $C_4$-free graphs have $O(n^{3/2})$ edges.** Count paths $u-v-w$ (cherries): a $C_4$-free graph has at most one cherry for each pair $\\{u,w\\}$, so $\\sum_v\\binom{d(v)}2\\le\\binom n2$. By convexity, with $d=2e/n$: $n\\binom d2\\le\\binom n2$, i.e. $d^2-d-(n-1)\\le0$, so $d\\le\\frac{1+\\sqrt{4n-3}}2$ and $e\\le\\frac n4(1+\\sqrt{4n-3})$. For $n=13$: $\\frac{13}4(1+7)=26\\ge24$ ✓.",
        "**Polarity graph for $q=3$.** Points of $PG(2,3)$ ($13$ of them), $p\\sim p'$ if $p'$ lies on the polar line of $p$ (a conic polarity); each point has degree $q+1=4$ except the $q+1=4$ absolute points, which lose a loop: total degree $13\\cdot4-4=48$, so $24$ edges, no $C_4$ (two points share exactly one polar line) ✓ matches $\\frac12q(q+1)^2=24$.",
        "**Octahedron.** $K_{2,2,2}$: $6$ vertices, each of degree $4$, $12$ edges, no $K_4$ (a $K_4$ would need $4$ vertices in distinct parts, but there are only $3$ parts); adding any edge inside a part ($6$ missing edges form a perfect matching) creates a $K_4$ ✓.",
      ],
      example: [
        "**Combinatorial geometry and coding.** $\\operatorname{ex}(n,C_4)$ bounds the number of incidences between points and lines (Szemeredi-Trotter through Zarankiewicz-type bounds), and extremal designs and polarity graphs give constructions for codes and expander-like networks.",
        "**Computer science.** Turan-type bounds give lower bounds in communication complexity and property testing: the triangle removal lemma is the basis of testers for triangle-freeness; regularity underlies approximation algorithms for dense graph problems (Frieze-Kannan).",
        "**Additive combinatorics.** Roth, Szemeredi's theorem (via hypergraph regularity and removal), and Green-Tao (primes contain arbitrarily long arithmetic progressions) trace their combinatorial skeleton to the regularity method.",
      ],
      mistakes: [
        "Believing Turan's graph is the only $K_{r+1}$-free graph with many edges: it is unique as the maximizer, but near-extremal graphs are only close to it (stability).",
        "Applying Erdos-Stone to bipartite $H$ to get a precise count: it only gives $o(n^2)$ there; the true order needs Kovari-Sos-Turan and constructions.",
        "Forgetting that regularity gives tower-type constants: the regularity lemma is only useful for dense graphs (positive density $\\varepsilon n^2$) and with huge $n$.",
        "Expecting exact formulas for $\\operatorname{ex}(n,H)$ in general: Turan graphs settle cliques for every $n$, but for most $H$ (for instance $C_4$) exact values are known only for special $n$ or asymptotically.",
        "Confusing vertex-count and edge-count thresholds in the removal lemma: it gives $\\varepsilon n^2$ **edges** to remove from $\\delta n^3$ triangles.",
      ],
      formulas: [
        "Mantel: $\\operatorname{ex}(n,K_3)=\\lfloor n^2/4\\rfloor$; Turan: $\\operatorname{ex}(n,K_{r+1})=e(T(n,r))\\le(1-\\frac1r)\\frac{n^2}2$",
        "Erdos-Stone-Simonovits: $\\operatorname{ex}(n,H)=(1-\\frac1{\\chi(H)-1}+o(1))\\frac{n^2}2$",
        "KST: $\\operatorname{ex}(n,K_{s,t})\\le\\frac12(t-1)^{1/s}n^{2-1/s}+O(n)$; $\\operatorname{ex}(n,C_4)\\le\\frac n4(1+\\sqrt{4n-3})$",
        "regularity: $\\varepsilon$-regular pairs; triangle removal: $\\le\\delta n^3$ triangles $\\Rightarrow$ delete $\\varepsilon n^2$ edges; Roth: $|A|=o(N)$",
      ],
      deep: {
        intro: [
          "**Hypergraph and sparse versions.** The Turan problem for hypergraphs is wide open: even $\\operatorname{ex}(n,K_4^{(3)})$ is unknown (Turan's conjecture $\\frac59\\binom n3$). Hypergraph regularity (Gowers, Rodl-Skokan) gives the removal lemma for hypergraphs and a combinatorial proof of Szemeredi's theorem. The sparse regularity method (Kohayakawa, Conlon-Fox-Zhao) transfers the dense theory to subsets of pseudorandom graphs and underlies Green-Tao.",
          "**Flag algebras.** Razborov's flag algebra method turns extremal problems into semidefinite programs and has settled many Turan densities (e.g. $K_4$-free graphs with many triangles, the minimum number of triangles in graphs of given density) with computer-assisted proofs.",
        ],
        key: [
          "**Hypergraph Turan:** $\\frac59\\binom n3$ conjectured for $K_4^{(3)}$, still open.",
          "**Sparse regularity** transfers the method to pseudorandom subsets (Green-Tao).",
          "**Flag algebras** prove Turan-type bounds by semidefinite programming.",
        ],
        example: [
          "**Turan's tetrahedron conjecture.** The 3-graph on 3 parts with edges across parts and in a cyclic pattern has density $\\frac59$ of triples avoiding $K_4^{(3)}$; the best known upper bound is about $0.561$ (flag algebras).",
          "**Triangle density.** Razborov determined the minimum density of triangles in a graph of edge density $\\rho$ (a piecewise algebraic curve, extremal graphs are complete multipartite with one smaller part); at $\\rho=\\frac23$ the minimum triangle density is $\\frac29$, attained by $T(n,3)$.",
          "**Szemeredi via regularity.** Every positive-density subset of $\\mathbb Z$ has arbitrarily long arithmetic progressions.",
        ],
        mistakes: [
          "Assuming the hypergraph Turan problem is a straightforward extension: even the density of $K_4^{(3)}$-free $3$-graphs is open.",
          "Treating flag algebra bounds as sharp: they give upper bounds that match known constructions only in specific cases.",
          "Applying dense regularity to sparse graphs without a pseudorandomness hypothesis.",
        ],
        formulas: [
          "conjecture: $\\operatorname{ex}(n,K_4^{(3)})=(\\frac59+o(1))\\binom n3$",
          "flag algebras: extremal density $=\\min$ of a semidefinite program",
          "Szemeredi: $A\\subseteq\\mathbb Z$ of positive upper density contains $k$-APs for every $k$",
        ],
      },
      quiz: [
        mc("Basics", "Mantel's theorem says a triangle-free graph on $n$ vertices has at most", "$\\lfloor n^2/4\\rfloor$ edges", ["$n$ edges", "$n^2/2$ edges", "$\\binom n3$ edges"], "Attained by $K_{\\lfloor n/2\\rfloor,\\lceil n/2\\rceil}$."),
        mc("Basics", "The Turan graph $T(n,r)$ is", "the balanced complete $r$-partite graph", ["a complete graph", "an $r$-regular graph", "a cycle"], "It has no $K_{r+1}$."),
        mc("Key ideas", "$\\operatorname{ex}(10,K_4)$ equals", "$33$", ["$25$", "$45$", "$30$"], "Parts $4,3,3$."),
        mc("Key ideas", "By Erdos-Stone, $\\operatorname{ex}(n,H)\\sim(1-\\frac1{\\chi(H)-1})\\frac{n^2}2$ depends on", "the chromatic number of $H$", ["the number of vertices of $H$", "the girth of $H$", "the diameter of $H$"], "Only $\\chi(H)$ matters asymptotically."),
        mc("Worked examples", "A maximal $C_4$-free graph on $13$ vertices (from $PG(2,3)$) has", "$24$ edges", ["$13$ edges", "$39$ edges", "$78$ edges"], "$\\frac12q(q+1)^2$ with $q=3$."),
        mc("Worked examples", "The octahedron $K_{2,2,2}$ has how many edges?", "$12$", ["$8$", "$15$", "$6$"], "$\\binom62-3$."),
        mc("Worked examples", "$\\operatorname{ex}(n,C_4)$ grows like", "$n^{3/2}$", ["$n^2$", "$n$", "$n\\log n$"], "Kovari-Sos-Turan."),
        mc("Theory and proofs", "The proof of Mantel uses the fact that for an edge $uv$ in a triangle-free graph", "$N(u)$ and $N(v)$ are disjoint, so $d(u)+d(v)\\le n$", ["$d(u)=d(v)$", "$u$ and $v$ have the same neighbours", "the graph is bipartite"], "Sum over edges, then Cauchy-Schwarz."),
        mc("Theory and proofs", "Szemeredi's regularity lemma partitions a graph into", "a bounded number of parts with almost all pairs $\\varepsilon$-regular", ["a bounded number of cliques", "connected components", "edges only"], "With tower-type bounds."),
        mc("Theory and proofs", "The triangle removal lemma implies", "Roth's theorem on $3$-term arithmetic progressions", ["Turan's theorem", "Ramsey's theorem", "Hall's theorem"], "Via the tripartite graph of a 3-AP-free set."),
        mc("Common mistakes", "The regularity lemma is useful for", "dense graphs only", ["sparse graphs only", "all graphs equally", "bipartite graphs only"], "Needs $\\varepsilon n^2$ edges."),
        mc("Common mistakes", "For bipartite $H$ the extremal number $\\operatorname{ex}(n,H)$ is", "$o(n^2)$", ["$\\frac{n^2}4$", "$\\Theta(n^2)$", "constant"], "Erdos-Stone gives density $0$."),
        mc("Common mistakes", "Turan's theorem says the extremal $K_{r+1}$-free graph is", "unique: $T(n,r)$", ["any $r$-colorable graph", "any bipartite graph", "not unique"], "Complete balanced $r$-partite.", true),
        mc("Quick reference", "Turan density of $K_{r+1}$ is", "$1-\\frac1r$", ["$\\frac1r$", "$\\frac12$", "$\\frac1{r+1}$"], "Edges $\\approx(1-\\frac1r)\\frac{n^2}2$."),
        mc("Quick reference", "Removal lemma: few triangles means", "few edges need deleting to kill all triangles", ["the graph is bipartite", "the graph is empty", "many cliques"], "$\\delta n^3$ triangles to $\\varepsilon n^2$ edges."),
      ],
    },
  );

  // ---- Figures: the octahedron T(6,3); Turan numbers vs total edges. ----
  const octa = (() => {
    let inner = text(240, 14, "Turan graph T(6,3) = K_{2,2,2}: 12 edges, no K4", label("fg-ta", "middle", 12));
    const cx = 130; const cy = 98; const pts = [[cx, cy - 62], [cx + 56, cy - 31], [cx + 56, cy + 31], [cx, cy + 62], [cx - 56, cy + 31], [cx - 56, cy - 31]];
    const part = [0, 1, 2, 0, 1, 2];
    for (let i = 0; i < 6; i += 1) for (let j = i + 1; j < 6; j += 1) if (part[i] !== part[j]) inner += line(pts[i][0], pts[i][1], pts[j][0], pts[j][1], "fg-b");
    pts.forEach((p, i) => { inner += circle(p[0], p[1], 5, ["fg-fill-a", "fg-fill-b", "fg-fill-c"][part[i]]); });
    inner += text(260, 54, "three parts of size 2 (colours)", label("fg-t", "start", 10)) + text(260, 74, "no edges inside a part", label("fg-tm", "start", 10)) + text(260, 100, "the 6 missing edges form a matching", label("fg-tb", "start", 10)) + text(260, 120, "adding any one makes a K4", label("fg-tc", "start", 10)) + text(260, 146, "edges ~ (1 - 1/r) n^2/2", label("fg-tm", "start", 9));
    return FG.svg(inner, "The octahedron drawn as six points on a hexagon coloured in three colours with each point joined to the four points of the other two colours, so that antipodal points of the hexagon in the same colour are not joined, giving twelve edges and no complete graph on four vertices", { w: 480, h: 176 });
  })();
  const turanBars = (() => {
    let inner = text(240, 14, "Triangle-free: ex(n, K3) = floor(n^2/4) against all n(n-1)/2 edges", label("fg-ta", "middle", 11));
    const ox = 50; const oy = 150; const sx = 52; const sy = 2.9;
    inner += line(ox - 6, oy, ox + 8 * sx, oy, "fg-axis");
    for (let n = 3; n <= 10; n += 1) { const x = ox + (n - 3) * sx + 6; const all = (n * (n - 1)) / 2; const ex = Math.floor((n * n) / 4);
      inner += rect(x, oy - all * sy, 18, all * sy, "fg-fill-a", 1) + rect(x + 20, oy - ex * sy, 18, ex * sy, "fg-fill-c", 1) + text(x + 19, oy + 13, String(n), label("fg-tm", "middle", 9)) + text(x + 9, oy - all * sy - 3, String(all), label("fg-ta", "middle", 8)) + text(x + 29, oy - ex * sy - 3, String(ex), label("fg-tc", "middle", 8)); }
    inner += text(60, 40, "blue: all edges of K_n", label("fg-ta", "start", 10)) + text(60, 54, "green: Mantel bound", label("fg-tc", "start", 10)) + text(240, 170, "the bipartite graph keeps about half of the edges as n grows", label("fg-tm", "middle", 9));
    return FG.svg(inner, "Paired bars for n from 3 to 10: blue bars for the total number of edges in the complete graph, 3, 6, 10, 15, 21, 28, 36 and 45, and green bars for the Mantel bound floor of n squared over 4, 2, 4, 6, 9, 12, 16, 20 and 25, showing the triangle-free maximum is about half of all edges", { w: 480, h: 176 });
  })();
  FIGURES["extremal-graph-theory-mantel-turan-erdos-stone-kovari-sos-turan-and-the-szemeredi-regularity-lemma"] = [
    { section: "Key ideas", caption: "The octahedron is the Turan graph T(6,3): complete 3-partite, no K4.", svg: octa },
    { section: "Worked examples", caption: "A triangle-free graph keeps only about half of all possible edges.", svg: turanBars },
  ];
})();
