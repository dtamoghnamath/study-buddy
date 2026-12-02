// Built-in topics (Mathematics, graduate, Combinatorics (graduate), part 4): spectral graph theory.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "spectral-graph-theory-adjacency-and-laplacian-eigenvalues-matrix-tree-theorem-cheeger-inequality-and-expanders",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Spectral Graph Theory: Adjacency and Laplacian Eigenvalues, the Matrix-Tree Theorem, the Cheeger Inequality and Expanders",
      keywords: ["spectral graph theory eigenvalues of the adjacency matrix", "graph laplacian l equals d minus a and its eigenvalues", "multiplicity of zero laplacian eigenvalue counts connected components", "matrix tree theorem counting spanning trees by a determinant", "cheeger inequality and the second smallest laplacian eigenvalue", "fiedler vector and algebraic connectivity", "hoffman bound for independent sets and chromatic number", "spectrum of the petersen graph 3 1 -2", "expander mixing lemma and ramanujan graphs", "alon boppana bound for regular graphs", "closed walks and traces of powers of the adjacency matrix", "strongly regular graphs and interlacing"],
      intro: [
        "A graph can be studied through the eigenvalues and eigenvectors of matrices attached to it: the **adjacency matrix** $A$ ($A_{uv}=1$ if $u\\sim v$) and the **Laplacian** $L=D-A$ ($D$ the degree matrix). Because these matrices are symmetric the eigenvalues are real, and the **spectrum** encodes combinatorial information: connectivity, the number of spanning trees, bipartiteness, bounds on independent sets and chromatic number, expansion, and the mixing time of random walks.",
        "Three themes recur. **Algebraic-to-combinatorial dictionary:** $\\operatorname{tr}A^k$ counts closed walks, the multiplicity of the eigenvalue $0$ of $L$ is the number of components, the **matrix-tree theorem** gives the number of spanning trees as a determinant. **Extremal bounds:** Hoffman's bounds use the smallest adjacency eigenvalue. **Expansion:** the second Laplacian eigenvalue $\\lambda_2$ controls how well connected the graph is (**Cheeger's inequality**) and how fast random walks mix, and **expander graphs** are sparse graphs with a large spectral gap.",
        "This guide computes spectra of standard graphs (complete graph, cycle, Petersen graph), proves the matrix-tree theorem and Hoffman's bound, states Cheeger's inequality and the expander mixing lemma, and explains Ramanujan graphs.",
      ],
      key: [
        "**Adjacency spectrum.** $A$ symmetric with eigenvalues $\\mu_1\\ge\\mu_2\\ge\\cdots\\ge\\mu_n$; for a $d$-regular graph $\\mu_1=d$ and $|\\mu_i|\\le d$, with $\\mu_n=-d$ iff a component is bipartite. $\\operatorname{tr}A^k$ is the number of closed walks of length $k$: $\\sum\\mu_i^2=2m$, $\\sum\\mu_i^3=6\\cdot\\#\\text{triangles}$.",
        "**Standard spectra.** $K_n$: $n-1$ and $-1$ ($\\times(n-1)$). $C_n$: $2\\cos\\frac{2\\pi j}n$, $j=0,\\dots,n-1$ ($C_6$: $2,1,1,-1,-1,-2$). Hypercube $Q_d$: $d-2k$ with multiplicity $\\binom dk$. Petersen graph: $3$ ($\\times1$), $1$ ($\\times5$), $-2$ ($\\times4$); check $\\operatorname{tr}A^2=9+5+16=30=2\\cdot15$ ✓ and $\\operatorname{tr}A^3=27+5-32=0$ (no triangles) ✓.",
        "**Laplacian.** $L=D-A$ is positive semidefinite: $x^TLx=\\sum_{u\\sim v}(x_u-x_v)^2$. Eigenvalues $0=\\lambda_1\\le\\lambda_2\\le\\cdots\\le\\lambda_n\\le 2\\Delta$. The multiplicity of $0$ equals the number of connected components; $\\lambda_2>0$ iff $G$ is connected ($\\lambda_2$ is the **algebraic connectivity**). $K_n$: $0,n,\\dots,n$; $C_n$: $2-2\\cos\\frac{2\\pi j}n$ ($C_6$: $0,1,1,3,3,4$).",
        "**Matrix-tree theorem (Kirchhoff).** The number of spanning trees $\\tau(G)$ equals any cofactor of $L$, and equals $\\frac1n\\lambda_2\\cdots\\lambda_n$. $K_4$: $\\frac14\\cdot4^3=16=4^{4-2}$ ✓ (Cayley: $\\tau(K_n)=n^{n-2}$); Petersen graph: its Laplacian eigenvalues are $0$, $2$ ($\\times5$), $5$ ($\\times4$), so $\\tau=\\frac1{10}\\cdot2^5\\cdot5^4=2000$ ✓ (checked by determinant).",
        "**Hoffman's bounds.** For a $d$-regular graph with least adjacency eigenvalue $\\mu_n$: $\\alpha(G)\\le\\frac{n(-\\mu_n)}{d-\\mu_n}$ and $\\chi(G)\\ge1-\\frac d{\\mu_n}$. Petersen: $\\alpha\\le\\frac{10\\cdot2}{3+2}=4$ (tight) and $\\chi\\ge1+\\frac32=2.5$, so $\\chi\\ge3$ (tight). These need no combinatorial case analysis, only the spectrum.",
        "**Cheeger's inequality.** The edge expansion $h(G)=\\min_{|S|\\le n/2}\\frac{e(S,\\bar S)}{|S|}$ satisfies $\\frac{\\lambda_2}2\\le h(G)\\le\\sqrt{2\\Delta\\lambda_2}$. So a small second eigenvalue means a bottleneck (a sparse cut), a large one means expansion. The sign pattern of the **Fiedler vector** (eigenvector of $\\lambda_2$) gives a good cut (spectral partitioning).",
        "**Expander mixing lemma.** For a $d$-regular graph with $\\lambda=\\max(|\\mu_2|,|\\mu_n|)$ and vertex sets $S,T$: $\\Big|e(S,T)-\\frac{d|S||T|}n\\Big|\\le\\lambda\\sqrt{|S||T|}$. A small $\\lambda$ makes the graph look random. **Alon-Boppana:** $\\lambda\\ge2\\sqrt{d-1}-o(1)$; graphs with $\\lambda\\le2\\sqrt{d-1}$ are **Ramanujan** (Lubotzky-Phillips-Sarnak and Margulis for $d=p+1$; Marcus-Spielman-Srivastava for all $d$, bipartite).",
        "**Random walks.** The walk matrix $P=D^{-1}A$ has eigenvalues $1=\\omega_1\\ge\\cdots$ with $\\omega_i=1-\\lambda_i/d$ for $d$-regular graphs; the mixing time to $\\varepsilon$ in total variation is about $\\frac{\\log(n/\\varepsilon)}{1-\\max(|\\omega_2|,|\\omega_n|)}$. On $K_n$ it is $O(1)$ steps; on the cycle $C_n$ about $n^2$ steps; on an expander $O(\\log n)$.",
        "**Interlacing and strongly regular graphs.** Deleting a vertex interlaces eigenvalues ($\\mu_i(G)\\ge\\mu_i(G-v)\\ge\\mu_{i+1}(G)$). A strongly regular graph $(n,d,\\lambda_0,\\mu_0)$ has exactly three adjacency eigenvalues: $d$ and the roots of $x^2-(\\lambda_0-\\mu_0)x-(d-\\mu_0)=0$; the Petersen graph $(10,3,0,1)$ gives $x^2+x-2=0$, roots $1,-2$ ✓.",
      ],
      theory: [
        "**Rayleigh quotients and Courant-Fischer.** $\\lambda_2=\\min_{x\\perp\\mathbf 1}\\frac{x^TLx}{x^Tx}=\\min\\frac{\\sum_{u\\sim v}(x_u-x_v)^2}{\\sum x_u^2}$ and $\\mu_1=\\max\\frac{x^TAx}{x^Tx}\\ge\\frac{2m}n$. These variational characterizations let one prove bounds by choosing a test vector: e.g. $\\lambda_2\\le\\frac{n}{n-1}\\delta$ (minimum degree $\\delta$) and $\\lambda_2\\le\\kappa(G)$ (vertex connectivity).",
        "**Proof of the matrix-tree theorem.** Delete a row and column of $L$ to get $L_0$. Write $L=NN^T$ with $N$ the signed incidence matrix; by Cauchy-Binet $\\det L_0=\\sum_S\\det(N_S)^2$ over $(n-1)$-subsets $S$ of edges, where $\\det N_S=\\pm1$ iff $S$ forms a spanning tree and $0$ otherwise. So $\\det L_0=\\tau(G)$. The eigenvalue form follows from the coefficient of $x$ in $\\det(xI-L)$.",
        "**Proof of Hoffman's independence bound.** For an independent set $S$ of size $s$ let $x=\\mathbf 1_S-\\frac sn\\mathbf 1$. Then $x\\perp\\mathbf 1$, so $x^TAx\\ge\\mu_n|x|^2$. Here $x^TAx=-\\frac{s^2d}n$ (no edges inside $S$, and each vertex has $d$ neighbours) and $|x|^2=s(1-\\frac sn)$, the inequality $-\\frac{s^2d}n\\ge\\mu_ns(1-\\frac sn)$ rearranges to $s\\le\\frac{n(-\\mu_n)}{d-\\mu_n}$.",
        "**Proof of the easy Cheeger direction.** For $S$ with $|S|\\le\\frac n2$ take $x=\\mathbf 1_S-\\frac{|S|}n\\mathbf 1$. Then $x^TLx=e(S,\\bar S)$ and $|x|^2=|S|(1-\\frac{|S|}n)\\ge\\frac{|S|}2$. By the Rayleigh quotient $\\lambda_2\\le\\frac{e(S,\\bar S)}{|S|/2}=2\\frac{e(S,\\bar S)}{|S|}$, so $\\frac{\\lambda_2}2\\le h$. The hard direction sweeps the level sets of the Fiedler vector.",
        "**Proof of the expander mixing lemma.** Write $\\mathbf 1_S=\\frac{|S|}n\\mathbf 1+u$, $\\mathbf 1_T=\\frac{|T|}n\\mathbf 1+v$ with $u,v\\perp\\mathbf 1$. Then $e(S,T)=\\mathbf 1_S^TA\\mathbf 1_T=\\frac{d|S||T|}n+u^TAv$, and $|u^TAv|\\le\\lambda|u||v|\\le\\lambda\\sqrt{|S||T|}$ since $A$ acts on $\\mathbf 1^\\perp$ with norm $\\lambda$.",
        "**Why the spectrum does not determine the graph.** Cospectral nonisomorphic graphs exist (the star $K_{1,4}$ and $C_4\\cup K_1$, both with spectrum $\\pm2,0,0,0$; and Schwenk: almost all trees are cospectral with another tree). Spectral characterizations hold only for special families (e.g. $K_n$, complete bipartite graphs, strongly regular graphs sometimes).",
      ],
      proofs: [
        "**Petersen spectrum.** Vertices are the $2$-subsets of $\\{1,\\dots,5\\}$, adjacent iff disjoint. $A^2=3I+0\\cdot A+1\\cdot(J-I-A)$ (strongly regular $(10,3,0,1)$), so $A^2+A-2I=J$. For $x\\perp\\mathbf 1$ this gives $\\mu^2+\\mu-2=0$: $\\mu=1$ or $-2$; multiplicities $a,b$ with $a+b=9$ and $\\operatorname{tr}A=3+a-2b=0$ give $a=5$, $b=4$ ✓.",
        "**Matrix-tree for $K_4$ and the Petersen graph.** $L(K_4)=4I-J$ has eigenvalues $0,4,4,4$: $\\tau=\\frac{4\\cdot4\\cdot4}4=16$ ✓ (Cayley). Petersen: $L=3I-A$ has eigenvalues $0$, $3-1=2$ ($\\times5$), $3+2=5$ ($\\times4$): $\\tau=\\frac{2^5\\cdot5^4}{10}=2000$ ✓ (confirmed by the reduced determinant).",
        "**Hoffman for the Petersen graph.** $n=10$, $d=3$, $\\mu_n=-2$: $\\alpha\\le\\frac{10\\cdot2}5=4$; the set $\\{12,13,14,15\\}$ (all $2$-sets containing $1$) is independent (they pairwise intersect) with $4$ elements, so $\\alpha=4$ ✓. Chromatic: $\\chi\\ge1-\\frac3{-2}=2.5\\Rightarrow\\chi\\ge3$, and Petersen is $3$-colourable ✓.",
        "**Cycle $C_6$.** Eigenvectors $v_j=(\\omega^{jk})_k$ with $\\omega=e^{2\\pi i/6}$ give $Av_j=(\\omega^j+\\omega^{-j})v_j=2\\cos\\frac{2\\pi j}6v_j$: $2,1,-1,-2,-1,1$ ✓; Laplacian $2-2\\cos$: $0,1,3,4,3,1$. $\\tau(C_6)=\\frac{1\\cdot1\\cdot3\\cdot3\\cdot4}6=6$ ✓ (remove any one of the $6$ edges). $\\lambda_2=1$ is small: the cycle has a bottleneck ($h\\le\\frac23$ for a half arc: $2$ edges leave $3$ vertices).",
        "**Expander mixing example.** Petersen: $\\lambda=2$, $d=3$, $S=T=$ a set of $5$ vertices (the outer cycle): $e(S,S)=2\\cdot5=10$ (counting ordered pairs with edge, $5$ edges) versus $\\frac{d|S|^2}n=7.5$; the bound $\\lambda\\sqrt{25}=10\\ge|10-7.5|=2.5$ ✓.",
      ],
      example: [
        "**Machine learning and data analysis.** Spectral clustering partitions data using Laplacian eigenvectors (Fiedler vector, normalized cuts); PageRank is a Perron eigenvector of a random walk matrix; graph neural networks use polynomial filters of the Laplacian; Laplacian eigenmaps and diffusion maps embed manifold data.",
        "**Theoretical computer science.** Expander graphs derandomize algorithms and build error-correcting codes and robust networks (Pinsker, Margulis, Lubotzky-Phillips-Sarnak), underlie the PCP theorem and Reingold's $SL=L$; spectral methods give approximation algorithms for sparsest cut and graph partitioning; the Kirchhoff effective resistance connects to random spanning trees and electrical networks.",
        "**Chemistry and physics.** Huckel theory: the energy levels of $\\pi$-electrons in a conjugated hydrocarbon are the eigenvalues of the adjacency matrix of its carbon skeleton (benzene $C_6$: $2,1,1,-1,-1,-2$); quantum walks, vibrations of networks and Anderson localization use the same matrices.",
      ],
      mistakes: [
        "Mixing adjacency and Laplacian conventions: for a $d$-regular graph $\\lambda_i=d-\\mu_i$, but for irregular graphs the two spectra are unrelated; normalized Laplacians use $D^{-1/2}AD^{-1/2}$.",
        "Believing cospectral graphs are isomorphic: the spectrum does not determine the graph (star $K_{1,4}$ and $C_4\\cup K_1$).",
        "Using Hoffman's independence bound $\\frac{n(-\\mu_n)}{d-\\mu_n}$ for irregular graphs: it needs $d$-regularity, while the chromatic bound $\\chi\\ge1-\\mu_1/\\mu_n$ holds for every graph.",
        "Counting components by $\\lambda_2=0$ but forgetting $\\lambda_2$ is the second smallest: $k$ components give $\\lambda_1=\\dots=\\lambda_k=0$.",
        "Applying the Cheeger inequality with the wrong constants: edge expansion $h$ is bounded by $\\lambda_2/2\\le h\\le\\sqrt{2\\Delta\\lambda_2}$, while the normalized version uses the conductance.",
      ],
      formulas: [
        "$\\operatorname{tr}A^k=\\#\\text{closed walks}$; $K_n$: $n-1,(-1)^{n-1}$; $C_n$: $2\\cos\\frac{2\\pi j}n$; Petersen: $3,1^5,(-2)^4$; $L=D-A$, $x^TLx=\\sum_{u\\sim v}(x_u-x_v)^2$",
        "$\\tau(G)=\\det L_0=\\frac1n\\lambda_2\\cdots\\lambda_n$; $\\tau(K_n)=n^{n-2}$; Petersen: $2000$",
        "Hoffman: $\\alpha\\le\\frac{n(-\\mu_n)}{d-\\mu_n}$, $\\chi\\ge1-\\frac d{\\mu_n}$; Cheeger: $\\frac{\\lambda_2}2\\le h\\le\\sqrt{2\\Delta\\lambda_2}$",
        "mixing lemma: $|e(S,T)-\\frac{d|S||T|}n|\\le\\lambda\\sqrt{|S||T|}$; Ramanujan: $\\lambda\\le2\\sqrt{d-1}$",
      ],
      deep: {
        intro: [
          "**Higher-order Cheeger and spectral partitioning.** Lee-Oveis Gharan-Trevisan proved that $k$ small Laplacian eigenvalues imply $k$ well-separated low-conductance sets ($\\lambda_k/2\\le\\rho_G(k)\\le O(k^2)\\sqrt{\\lambda_k}$); spectral algorithms give the best known approximations for sparsest cut and graph clustering, and the Unique Games Conjecture is tightly connected to the optimality of Cheeger-type bounds.",
          "**Ramanujan graphs and the Riemann hypothesis for graphs.** A $(q+1)$-regular graph is Ramanujan iff its Ihara zeta function satisfies an analogue of the Riemann hypothesis; LPS constructed Ramanujan Cayley graphs of $PSL_2(\\mathbb F_q)$ using the Ramanujan-Petersson bound for modular forms. Friedman proved random regular graphs are nearly Ramanujan ($\\lambda\\le2\\sqrt{d-1}+\\varepsilon$).",
        ],
        key: [
          "**Higher-order Cheeger:** $k$ small eigenvalues $\\Rightarrow$ $k$ low-conductance clusters.",
          "**Ihara zeta function:** the Ramanujan condition is a graph Riemann hypothesis.",
          "**Friedman:** random $d$-regular graphs have $\\lambda\\le2\\sqrt{d-1}+\\varepsilon$.",
        ],
        example: [
          "**LPS graphs.** For primes $p,q\\equiv1\\pmod4$ the Cayley graph of $PSL_2(\\mathbb F_q)$ with $p+1$ generators is $(p+1)$-regular Ramanujan; $p=5$ gives $6$-regular graphs with $\\lambda\\le2\\sqrt5\\approx4.47$.",
          "**Ihara.** $\\zeta_G(u)^{-1}=(1-u^2)^{m-n}\\det(I-Au+(d-1)u^2I)$ for a $d$-regular graph.",
          "**Marcus-Spielman-Srivastava.** Bipartite Ramanujan graphs of every degree and size exist (interlacing families of polynomials).",
        ],
        mistakes: [
          "Treating Ramanujan graphs as only those from number theory: MSS give existence for all degrees (bipartite).",
          "Confusing the trivial eigenvalue $d$ (and $-d$ for bipartite graphs) with the nontrivial spectrum bounded by $2\\sqrt{d-1}$.",
          "Applying the Alon-Boppana bound to graphs with small diameter or few vertices without the large-$n$ hypothesis.",
        ],
        formulas: [
          "$\\zeta_G(u)^{-1}=(1-u^2)^{m-n}\\det(I-Au+(d-1)u^2I)$; Ramanujan: all nontrivial $|\\mu_i|\\le2\\sqrt{d-1}$",
          "higher-order Cheeger: $\\frac{\\lambda_k}2\\le\\rho_G(k)\\le O(k^2)\\sqrt{\\lambda_k}$",
          "Friedman: $\\lambda\\le2\\sqrt{d-1}+\\varepsilon$ for random regular graphs",
        ],
      },
      quiz: [
        mc("Basics", "The Laplacian of a graph is", "$L=D-A$", ["$L=A-D$", "$L=A^2$", "$L=D+A$"], "Degrees minus adjacency."),
        mc("Basics", "The multiplicity of the eigenvalue $0$ of $L$ equals", "the number of connected components", ["the number of edges", "the diameter", "the number of cycles"], "$\\lambda_2>0$ iff connected."),
        mc("Key ideas", "The matrix-tree theorem says $\\tau(G)$ equals", "any cofactor of the Laplacian", ["the trace of $A$", "$\\det A$", "$2^n$"], "Equivalently $\\frac1n\\prod_{i\\ge2}\\lambda_i$."),
        mc("Key ideas", "The adjacency spectrum of the Petersen graph is", "$3^{(1)},1^{(5)},(-2)^{(4)}$", ["$3,2,1$", "$3^{(1)},0^{(9)}$", "$1^{(10)}$"], "Strongly regular $(10,3,0,1)$."),
        mc("Worked examples", "The number of spanning trees of the Petersen graph is", "$2000$", ["$10$", "$100$", "$10^3\\cdot3$"], "$\\frac{2^5\\cdot5^4}{10}$."),
        mc("Worked examples", "Hoffman's bound gives $\\alpha(\\text{Petersen})\\le$", "$4$", ["$5$", "$3$", "$6$"], "$\\frac{10\\cdot2}{3+2}$."),
        mc("Worked examples", "The Laplacian spectrum of $C_6$ is", "$0,1,1,3,3,4$", ["$0,2,2,2,2,2$", "$0,1,2,3,4,5$", "$6,0,0,0,0,0$"], "$2-2\\cos\\frac{2\\pi j}6$."),
        mc("Theory and proofs", "$x^TLx$ equals", "$\\sum_{u\\sim v}(x_u-x_v)^2$", ["$\\sum x_u$", "$\\sum_{u\\sim v}x_ux_v$", "$0$"], "Hence $L$ is positive semidefinite."),
        mc("Theory and proofs", "Cheeger's inequality relates the edge expansion $h$ to", "$\\lambda_2$", ["$\\lambda_n$", "the diameter", "the girth"], "$\\frac{\\lambda_2}2\\le h\\le\\sqrt{2\\Delta\\lambda_2}$."),
        mc("Theory and proofs", "The expander mixing lemma bounds the deviation of $e(S,T)$ from $d|S||T|/n$ by", "$\\lambda\\sqrt{|S||T|}$", ["$\\lambda|S||T|$", "$d$", "$|S|+|T|$"], "$\\lambda$ the second largest absolute eigenvalue."),
        mc("Common mistakes", "Two graphs with the same adjacency spectrum", "need not be isomorphic", ["are isomorphic", "have the same degree sequence always", "are both regular"], "$K_{1,4}$ and $C_4\\cup K_1$."),
        mc("Common mistakes", "For an irregular graph the adjacency and Laplacian spectra", "are not related by $\\lambda=d-\\mu$", ["are always related by $\\lambda=d-\\mu$", "coincide", "are both zero"], "That relation needs $d$-regularity."),
        mc("Common mistakes", "A small $\\lambda_2$ indicates", "a bottleneck (sparse cut)", ["good expansion", "a complete graph", "a tree only"], "Cheeger: $h\\le\\sqrt{2\\Delta\\lambda_2}$.", true),
        mc("Quick reference", "A $d$-regular graph is Ramanujan if all nontrivial eigenvalues satisfy", "$|\\mu|\\le2\\sqrt{d-1}$", ["$|\\mu|\\le d$", "$|\\mu|\\le1$", "$\\mu=0$"], "Optimal by Alon-Boppana."),
        mc("Quick reference", "$\\operatorname{tr}A^3$ equals", "six times the number of triangles", ["the number of edges", "twice the number of vertices", "the number of paths"], "Closed walks of length $3$."),
      ],
    },
  );

  // ---- Figures: the Petersen graph; spectra on a line for K6, C6, Petersen. ----
  const petersen = (() => {
    let inner = text(240, 14, "The Petersen graph: 10 vertices, 3-regular, no triangles", label("fg-ta", "middle", 12));
    const cx = 130; const cy = 98; const out = Array.from({ length: 5 }, (_, i) => [cx + 66 * Math.sin((2 * Math.PI * i) / 5), cy - 66 * Math.cos((2 * Math.PI * i) / 5)]); const inn = Array.from({ length: 5 }, (_, i) => [cx + 30 * Math.sin((2 * Math.PI * i) / 5), cy - 30 * Math.cos((2 * Math.PI * i) / 5)]);
    for (let i = 0; i < 5; i += 1) { const j = (i + 1) % 5; inner += line(out[i][0], out[i][1], out[j][0], out[j][1], "fg-b") + line(out[i][0], out[i][1], inn[i][0], inn[i][1], "fg-b") + line(inn[i][0], inn[i][1], inn[(i + 2) % 5][0], inn[(i + 2) % 5][1], "fg-c"); }
    out.forEach((p) => { inner += circle(p[0], p[1], 4.5, "fg-fill-a"); }); inn.forEach((p) => { inner += circle(p[0], p[1], 4.5, "fg-fill-c"); });
    inner += text(300, 56, "adjacency eigenvalues:", label("fg-tb", "start", 11)) + text(300, 76, "3  (once)", label("fg-t", "start", 11)) + text(300, 92, "1  (5 times)", label("fg-t", "start", 11)) + text(300, 108, "-2  (4 times)", label("fg-t", "start", 11)) + text(300, 130, "spanning trees: 2000", label("fg-tc", "start", 10)) + text(300, 146, "alpha = 4 (Hoffman bound tight)", label("fg-ta", "start", 9));
    return FG.svg(inner, "The Petersen graph drawn as an outer pentagon joined by spokes to an inner pentagram, with the adjacency eigenvalues 3 once, 1 five times and minus 2 four times, its number of spanning trees 2000 and the independence number 4 given by the Hoffman bound", { w: 480, h: 176 });
  })();
  const spectra = (() => {
    let inner = text(240, 14, "Adjacency spectra on the real line (multiplicities in brackets)", label("fg-ta", "middle", 12));
    const ox = 240; const sc = 32;
    const rows = [["K6", [[5, 1], [-1, 5]], 50, "fg-fill-a", "fg-ta"], ["C6", [[2, 1], [1, 2], [-1, 2], [-2, 1]], 96, "fg-fill-b", "fg-tb"], ["Petersen", [[3, 1], [1, 5], [-2, 4]], 142, "fg-fill-c", "fg-tc"]];
    rows.forEach(([nm, ev, y, fill, cls]) => { inner += line(ox - 6 * sc, y, ox + 6 * sc, y, "fg-axis") + text(30, y + 4, nm, label(cls, "start", 11)); ev.forEach(([v, m]) => { inner += circle(ox + v * sc, y, 4 + m * 0.6, fill) + text(ox + v * sc, y - 12, `${v} (${m})`, label(cls, "middle", 9)); }); });
    inner += text(ox, 168, "-6 ... 0 ... 6", label("fg-tm", "middle", 9));
    return FG.svg(inner, "Three number lines with dots at the adjacency eigenvalues: K6 at 5 once and minus 1 five times, the six-cycle at 2, 1, minus 1 and minus 2 with multiplicities 1, 2, 2 and 1, and the Petersen graph at 3 once, 1 five times and minus 2 four times", { w: 480, h: 176 });
  })();
  FIGURES["spectral-graph-theory-adjacency-and-laplacian-eigenvalues-matrix-tree-theorem-cheeger-inequality-and-expanders"] = [
    { section: "Key ideas", caption: "The Petersen graph and its spectrum, which gives the spanning tree count and Hoffman's bounds.", svg: petersen },
    { section: "Worked examples", caption: "Spectra of three small graphs placed on one axis.", svg: spectra },
  ];
})();
