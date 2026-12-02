// Free-response questions for guides added after the first library (batch 105: mathematics, graduate, Combinatorics).

(() => {
  Object.assign(FREE_RESPONSE, {
    "extremal-graph-theory-mantel-turan-erdos-stone-kovari-sos-turan-and-the-szemeredi-regularity-lemma": [
      fr(
        "(a) State and prove Mantel's theorem. (b) Compute $\\operatorname{ex}(10,K_4)$ and describe the extremal graph. (c) What does Erdos-Stone say about $\\operatorname{ex}(n,H)$?",
        "**(a)** A triangle-free graph on $n$ vertices has at most $\\lfloor n^2/4\\rfloor$ edges. For an edge $uv$, $N(u)\\cap N(v)=\\emptyset$ so $d(u)+d(v)\\le n$; summing over edges gives $\\sum d(v)^2\\le ne$, and Cauchy-Schwarz gives $\\sum d(v)^2\\ge\\frac{4e^2}n$, so $e\\le\\frac{n^2}4$.",
        "**(b)** The Turan graph $T(10,3)$ with parts $4,3,3$: $12+12+9=33$ edges.",
        "**(c)** $\\operatorname{ex}(n,H)=\\big(1-\\frac1{\\chi(H)-1}+o(1)\\big)\\frac{n^2}2$: only the chromatic number of $H$ matters asymptotically; for bipartite $H$ it is $o(n^2)$.",
      ),
      fr(
        "(a) Show $C_4$-free graphs have $O(n^{3/2})$ edges. (b) State the regularity lemma and the triangle removal lemma, and say how removal implies Roth's theorem.",
        "**(a)** Count cherries $u-v-w$: a $C_4$-free graph has at most one cherry per pair $\\{u,w\\}$, so $\\sum_v\\binom{d(v)}2\\le\\binom n2$; convexity gives $n\\binom{2e/n}2\\le\\binom n2$ and hence $e\\le\\frac n4(1+\\sqrt{4n-3})$.",
        "**(b)** Regularity: every graph's vertices split into boundedly many near-equal parts with all but $\\varepsilon k^2$ pairs $\\varepsilon$-regular. Removal: few triangles ($\\le\\delta n^3$) means $\\varepsilon n^2$ edges suffice to destroy all of them. For a 3-AP-free $A\\subset[N]$ the tripartite graph with edges from $A$ has $3N|A|$ edge-disjoint triangles and no others, so removal forces $|A|=o(N)$.",
      ),
    ],
    "ramsey-theory-ramsey-numbers-erdos-szekeres-schur-van-der-waerden-and-hales-jewett-theorems": [
      fr(
        "(a) Prove $R(3,3)=6$. (b) Prove $R(s,t)\\le R(s-1,t)+R(s,t-1)$ and deduce $R(4,4)\\le20$. (c) Why is $R(3,4)=9$ and not $10$?",
        "**(a)** In $K_6$ a vertex has $5$ edges, so $3$ of one colour (say red to $a,b,c$); if $ab$, $bc$ or $ca$ is red there is a red triangle with the vertex, otherwise $abc$ is blue. The pentagon/pentagram colouring of $K_5$ has no monochromatic triangle.",
        "**(b)** Fix a vertex; its red neighbours number $\\ge R(s-1,t)$ or its blue neighbours $\\ge R(s,t-1)$; in the first case find a red $K_{s-1}$ (add the vertex) or a blue $K_t$, and symmetrically. Hence $R(4,4)\\le\\binom63=20$.",
        "**(c)** When both $R(2,4)=4$ and $R(3,3)=6$ are even the bound drops by one: $4+6-1=9$, and the Wagner graph colouring of $K_8$ shows $R(3,4)>8$.",
      ),
      fr(
        "(a) State Erdos's lower bound for $R(k,k)$ and its proof. (b) What are $S(2)$, $S(3)$ and $W(3,2)$? (c) State the Erdos-Szekeres monotone subsequence theorem.",
        "**(a)** $R(k,k)>2^{k/2}$: in a uniform random colouring of $K_n$ the expected number of monochromatic $K_k$ is $\\binom nk2^{1-\\binom k2}<1$ for $n=\\lfloor2^{k/2}\\rfloor$, so some colouring has none.",
        "**(b)** $S(2)=4$, $S(3)=13$ (largest $n$ with a sum-free partition into $2$ or $3$ classes); $W(3,2)=9$.",
        "**(c)** Any sequence of $(r-1)(s-1)+1$ distinct reals has an increasing subsequence of length $r$ or a decreasing one of length $s$.",
      ),
    ],
    "probabilistic-method-linearity-of-expectation-alterations-lovasz-local-lemma-second-moment-and-thresholds": [
      fr(
        "(a) Show every graph with $m$ edges has a cut of at least $m/2$ edges. (b) Show some tournament on $n$ players has at least $n!/2^{n-1}$ Hamiltonian paths. (c) State the Caro-Wei bound and apply it to $C_5$.",
        "**(a)** Assign each vertex to a side by a fair coin; each edge is cut with probability $\\frac12$, so the expected cut is $\\frac m2$ and some cut is at least that large.",
        "**(b)** A uniform random tournament contains each of the $n!$ orderings as a path with probability $2^{-(n-1)}$; by linearity the expected count is $\\frac{n!}{2^{n-1}}$.",
        "**(c)** $\\alpha(G)\\ge\\sum_v\\frac1{d(v)+1}$ (choose a random vertex order; keep $v$ if it precedes all neighbours). For $C_5$: $\\frac53$, so $\\alpha\\ge2$.",
      ),
      fr(
        "(a) State the symmetric local lemma and apply it to $5$-SAT. (b) Find the threshold for $K_4$ in $G(n,p)$ and the number of isolated vertices at $p=(\\ln n+c)/n$.",
        "**(a)** If each $A_i$ has probability $\\le p$, depends on $\\le d$ others and $ep(d+1)\\le1$, then with positive probability no $A_i$ occurs. For $5$-SAT, $p=\\frac1{32}$ and each clause meeting $\\le10$ others gives $e\\cdot\\frac{11}{32}=0.93\\le1$: satisfiable.",
        "**(b)** $p=n^{-2/3}$ ($\\binom n4p^6\\to\\frac{c^6}{24}$ at $p=cn^{-2/3}$). At $p=(\\ln n+c)/n$ the number of isolated vertices is asymptotically Poisson with mean $e^{-c}$, so $\\Pr[\\text{connected}]\\to e^{-e^{-c}}$.",
      ),
    ],
    "spectral-graph-theory-adjacency-and-laplacian-eigenvalues-matrix-tree-theorem-cheeger-inequality-and-expanders": [
      fr(
        "(a) State the matrix-tree theorem and use it to count spanning trees of $K_4$. (b) Compute the adjacency spectrum of the Petersen graph from $A^2+A-2I=J$. (c) Apply Hoffman's bound to it.",
        "**(a)** $\\tau(G)$ equals any cofactor of $L=D-A$, equivalently $\\frac1n\\lambda_2\\cdots\\lambda_n$. For $K_4$, $L=4I-J$ has eigenvalues $0,4,4,4$: $\\tau=\\frac{4^3}4=16$.",
        "**(b)** On $\\mathbf 1^\\perp$: $\\mu^2+\\mu-2=0$, so $\\mu=1$ or $-2$; with $\\mu_1=3$ and $\\operatorname{tr}A=0$ the multiplicities are $5$ and $4$: $3^{(1)},1^{(5)},(-2)^{(4)}$.",
        "**(c)** $\\alpha\\le\\frac{n(-\\mu_n)}{d-\\mu_n}=\\frac{10\\cdot2}5=4$, attained by the $2$-sets containing a fixed point; also $\\chi\\ge1+\\frac32=2.5$, so $\\chi\\ge3$.",
      ),
      fr(
        "(a) State Cheeger's inequality and prove the easy direction. (b) State the expander mixing lemma and the Alon-Boppana bound.",
        "**(a)** $\\frac{\\lambda_2}2\\le h(G)\\le\\sqrt{2\\Delta\\lambda_2}$. For $S$ with $|S|\\le\\frac n2$ take $x=\\mathbf 1_S-\\frac{|S|}n\\mathbf 1\\perp\\mathbf 1$: $x^TLx=e(S,\\bar S)$ and $|x|^2\\ge\\frac{|S|}2$, so $\\lambda_2\\le\\frac{2e(S,\\bar S)}{|S|}$.",
        "**(b)** For a $d$-regular graph, $|e(S,T)-\\frac{d|S||T|}n|\\le\\lambda\\sqrt{|S||T|}$ with $\\lambda$ the largest nontrivial $|\\mu_i|$. Alon-Boppana: $\\lambda\\ge2\\sqrt{d-1}-o(1)$; graphs attaining $2\\sqrt{d-1}$ are Ramanujan.",
      ),
    ],
    "matroid-theory-independent-sets-rank-greedy-algorithm-duality-matroid-intersection-and-the-tutte-polynomial": [
      fr(
        "(a) State the matroid axioms and verify exchange for graphic matroids. (b) State the Rado-Edmonds theorem. (c) Compute the Tutte polynomial of the triangle.",
        "**(a)** $\\emptyset\\in\\mathcal I$; hereditary; if $|I|<|J|$ there is $x\\in J\\setminus I$ with $I+x\\in\\mathcal I$. For forests $I,J$ with $|I|<|J|$, $(V,I)$ has more components, so some edge of $J$ joins two components of $I$ and can be added without a cycle.",
        "**(b)** The greedy algorithm returns a maximum-weight basis for every weight function iff the independence system is a matroid (Kruskal on graphic matroids).",
        "**(c)** $T_{K_3}=x^2+x+y$ (subsets: $(x-1)^2+3(x-1)+3+(y-1)$); $T(1,1)=3$ spanning trees.",
      ),
      fr(
        "(a) What is the dual of $U_{2,4}$ and how many bases does it have? (b) State Edmonds' matroid intersection theorem. (c) Why is the Fano matroid not representable over $\\mathbb R$?",
        "**(a)** $U_{2,4}^\\ast=U_{2,4}$ (self-dual) with $\\binom42=6$ bases.",
        "**(b)** $\\max\\{|I|:I\\in\\mathcal I_1\\cap\\mathcal I_2\\}=\\min_{A\\subseteq E}\\big(r_1(A)+r_2(E\\setminus A)\\big)$.",
        "**(c)** A real realization would give $7$ points in the plane, not all collinear, where every line through two of them contains a third, contradicting the Sylvester-Gallai theorem; over $\\mathbb F_2$ the seven nonzero vectors realize it.",
      ),
    ],
    "algebraic-combinatorics-partitions-young-tableaux-hook-length-formula-rsk-correspondence-and-schur-functions": [
      fr(
        "(a) Compute the number of standard Young tableaux of shape $(3,2)$ and $(4,3,1)$. (b) Verify $\\sum(f^\\lambda)^2=n!$ for $n=4$. (c) Apply RSK to $3142$.",
        "**(a)** Hooks $4,3,1;2,1$ give $\\frac{120}{24}=5$; for $(4,3,1)$ hooks $6,4,3,1;4,2,1;1$ give $\\frac{8!}{576}=70$.",
        "**(b)** Shapes $(4),(3,1),(2,2),(2,1,1),(1^4)$ have $f=1,3,2,3,1$: $1+9+4+9+1=24$.",
        "**(c)** $P=\\begin{smallmatrix}1&2\\\\3&4\\end{smallmatrix}$, $Q=\\begin{smallmatrix}1&3\\\\2&4\\end{smallmatrix}$, shape $(2,2)$: longest increasing and longest decreasing subsequences both have length $2$.",
      ),
      fr(
        "(a) Define the Schur function $s_\\lambda$ and compute $s_{(2,1)}(x_1,x_2)$ and $s_{(2,1)}(1,1,1)$. (b) Expand $s_{21}s_1$ by Pieri's rule and check dimensions.",
        "**(a)** $s_\\lambda=\\sum_Tx^T$ over semistandard tableaux. $s_{(2,1)}(x_1,x_2)=x_1^2x_2+x_1x_2^2$; $s_{(2,1)}(1,1,1)=8$ (hook content $\\frac{3\\cdot4\\cdot2}{3\\cdot1\\cdot1}$).",
        "**(b)** $s_{21}s_1=s_{31}+s_{22}+s_{211}$; at three variables $8\\cdot3=24=15+6+3$.",
      ),
    ],
  });
})();
