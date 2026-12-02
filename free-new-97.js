// Free-response questions for guides added after the first library (batch 97: mathematics, graduate, Algebraic topology).

(() => {
  Object.assign(FREE_RESPONSE, {
    "covering-spaces-path-lifting-lifting-criterion-deck-transformations-universal-cover-and-classification-by-subgroups": [
      fr(
        "(a) Prove $\\pi_1(S^1)=\\mathbb Z$ using the covering $\\mathbb R\\to S^1$. (b) What is the covering of $S^1$ corresponding to the subgroup $n\\mathbb Z$? (c) Why is every map $S^2\\to S^1$ null-homotopic?",
        "**(a)** Lift a loop at $1$ to a path in $\\mathbb R$ from $0$; its endpoint is an integer (the winding number). Homotopic loops have lifts with the same endpoint, so $[\\gamma]\\mapsto n$ is well defined; it is a homomorphism, surjective ($e^{2\\pi ins}$) and injective (a lift with endpoint $0$ is a loop in the contractible $\\mathbb R$, hence null-homotopic).",
        "**(b)** $z\\mapsto z^n$, an $n$-sheeted cover with $p_*\\pi_1=n\\mathbb Z$ of index $n$.",
        "**(c)** $S^2$ is simply connected, so by the lifting criterion every $f:S^2\\to S^1$ lifts to $\\mathbb R$, which is contractible, so $f$ is null-homotopic.",
      ),
      fr(
        "(a) State the classification of connected coverings. (b) Count the index-$2$ subgroups of $F_2$ and describe the double covers of the figure eight. (c) What is the genus of a $2$-sheeted cover of a genus-$2$ surface?",
        "**(a)** For a path-connected, locally path-connected, semilocally simply connected $X$, connected coverings correspond to conjugacy classes of subgroups of $\\pi_1(X)$; the number of sheets is the index and the cover is regular iff the subgroup is normal.",
        "**(b)** Index-$2$ subgroups are kernels of the nonzero homomorphisms $F_2\\to\\mathbb Z/2$, of which there are $2^2-1=3$. Each double cover is a graph with $2$ vertices and $4$ edges, $\\chi=-2$, with free fundamental group of rank $3$.",
        "**(c)** $\\chi$ multiplies by $2$: $-4=2-2g$, so $g=3$.",
      ),
    ],
    "simplicial-and-singular-homology-chain-complexes-exactness-mayer-vietoris-and-computations-for-spheres-and-surfaces": [
      fr(
        "(a) Compute the homology of the boundary of a triangle and of a tetrahedron. (b) What is $H_1$ of $\\mathbb{RP}^2$ and why does torsion appear? (c) What is the relation between $H_1$ and $\\pi_1$?",
        "**(a)** Triangle ($S^1$): $\\operatorname{rank}\\partial_1=2$ so $H_0=\\mathbb Z$ and $H_1=\\mathbb Z$. Tetrahedron ($S^2$): ranks $3,3$ give $H_0=\\mathbb Z$, $H_1=6-3-3=0$, $H_2=4-3=\\mathbb Z$.",
        "**(b)** $H_1(\\mathbb{RP}^2)=\\mathbb Z/2$: the boundary of the $2$-cell is twice the edge class ($abab$-type word), so $2a=0$ but $a\\ne0$. Torsion reflects non-orientability.",
        "**(c)** For path-connected $X$, $H_1(X)\\cong\\pi_1(X)^{ab}$, the abelianization.",
      ),
      fr(
        "(a) State the Mayer-Vietoris sequence. (b) Use it to compute $H_*(S^n)$. (c) Compute $H_*$ of the Klein bottle from its cell structure.",
        "**(a)** For $X=A\\cup B$ with $A,B$ open: $\\cdots\\to H_n(A\\cap B)\\to H_n(A)\\oplus H_n(B)\\to H_n(X)\\to H_{n-1}(A\\cap B)\\to\\cdots$.",
        "**(b)** Cover $S^n$ by two contractible caps with intersection $\\simeq S^{n-1}$. Then $\\tilde H_k(S^n)\\cong\\tilde H_{k-1}(S^{n-1})$, so by induction $\\tilde H_n(S^n)=\\mathbb Z$ and all other reduced groups vanish.",
        "**(c)** One vertex, edges $a,b$, one $2$-cell with $\\partial=abab^{-1}\\mapsto2a$. Then $H_0=\\mathbb Z$, $H_1=\\mathbb Z^2/\\langle2a\\rangle=\\mathbb Z\\oplus\\mathbb Z/2$ and $H_2=\\ker d_2=0$.",
      ),
    ],
    "cohomology-and-the-cup-product-universal-coefficients-ring-structure-of-the-torus-and-projective-spaces": [
      fr(
        "(a) Compute $H^*(\\mathbb{RP}^2;\\mathbb Z)$ with the universal coefficient theorem. (b) Show that the torus and $S^2\\vee S^1\\vee S^1$ are not homotopy equivalent although they have the same homology. (c) State graded commutativity.",
        "**(a)** $H_*=(\\mathbb Z,\\mathbb Z/2,0)$. $H^0=\\mathbb Z$, $H^1=\\operatorname{Hom}(\\mathbb Z/2,\\mathbb Z)=0$, $H^2=\\operatorname{Ext}(\\mathbb Z/2,\\mathbb Z)=\\mathbb Z/2$: torsion shifts up one degree.",
        "**(b)** In $T^2$ there are $a,b\\in H^1$ with $a\\cup b$ a generator of $H^2$; in $S^2\\vee S^1\\vee S^1$ every product of degree-$1$ classes is $0$. A homotopy equivalence would induce a ring isomorphism on cohomology.",
        "**(c)** $\\alpha\\cup\\beta=(-1)^{pq}\\beta\\cup\\alpha$ for $\\alpha\\in H^p$, $\\beta\\in H^q$; so odd classes anticommute.",
      ),
      fr(
        "(a) Give the cohomology ring of $\\mathbb{CP}^n$ and of $\\mathbb{RP}^n$ with $\\mathbb Z/2$ coefficients. (b) Prove Borsuk-Ulam from the ring of $\\mathbb{RP}^n$. (c) What does $\\mathbb{CP}^2$'s ring say about lines?",
        "**(a)** $H^*(\\mathbb{CP}^n)=\\mathbb Z[x]/(x^{n+1})$ with $|x|=2$; $H^*(\\mathbb{RP}^n;\\mathbb Z/2)=\\mathbb Z/2[x]/(x^{n+1})$ with $|x|=1$.",
        "**(b)** An odd map $S^n\\to S^{n-1}$ induces $\\bar g:\\mathbb{RP}^n\\to\\mathbb{RP}^{n-1}$ with $\\bar g^*x=x$. Then $x^n=(\\bar g^*x)^n=\\bar g^*(x^n)=0$ since $H^n(\\mathbb{RP}^{n-1};\\mathbb Z/2)=0$, contradicting $x^n\\ne0$ in $\\mathbb{RP}^n$.",
        "**(c)** $x^2$ generates $H^4$, so two distinct lines meet in exactly one point (the cup square of a line class is a point class).",
      ),
    ],
    "homotopy-groups-pi-n-long-exact-sequence-of-a-fibration-hopf-fibration-hurewicz-theorem-and-homotopy-groups-of-spheres": [
      fr(
        "(a) Why is $\\pi_n(S^1)=0$ for $n\\ge2$? (b) Use the Hopf fibration to show $\\pi_3(S^2)=\\mathbb Z$. (c) What is $\\pi_1(SO(3))$ and why?",
        "**(a)** The covering $\\mathbb R\\to S^1$ gives $\\pi_n(S^1)\\cong\\pi_n(\\mathbb R)=0$ for $n\\ge2$.",
        "**(b)** The long exact sequence of $S^1\\to S^3\\to S^2$ gives $0=\\pi_3(S^1)\\to\\pi_3(S^3)\\to\\pi_3(S^2)\\to\\pi_2(S^1)=0$, so $\\pi_3(S^2)\\cong\\pi_3(S^3)=\\mathbb Z$ (Hurewicz).",
        "**(c)** $\\mathbb Z/2$, because $S^3\\to SO(3)$ is a double cover and $S^3$ is simply connected; the nontrivial loop is a full $2\\pi$ rotation.",
      ),
      fr(
        "(a) State the Hurewicz theorem and apply it to $\\mathbb{CP}^2$. (b) Why is $\\pi_k(S^n)=0$ for $k<n$? (c) What goes wrong with Whitehead's theorem without a map?",
        "**(a)** If $X$ is $(n-1)$-connected, $n\\ge2$, then $\\pi_n(X)\\cong H_n(X)$. $\\mathbb{CP}^2$ is $1$-connected with $H_2=\\mathbb Z$, so $\\pi_2(\\mathbb{CP}^2)=\\mathbb Z$.",
        "**(b)** By cellular approximation any map $S^k\\to S^n=e^0\\cup e^n$ is homotopic to one into the $k$-skeleton, which is a point.",
        "**(c)** Abstract isomorphisms of homotopy groups do not give a homotopy equivalence: $\\mathbb{RP}^2\\times S^3$ and $S^2\\times\\mathbb{RP}^3$ have isomorphic homotopy groups but different $H_2$.",
      ),
    ],
    "poincare-duality-orientation-fundamental-class-cap-product-intersection-forms-and-linking-on-manifolds": [
      fr(
        "(a) State Poincare duality. (b) Why is $\\chi(M)=0$ for a closed odd-dimensional manifold? (c) What are the Betti numbers of $T^3$ and $\\mathbb{CP}^2$?",
        "**(a)** For a closed oriented $n$-manifold, $\\cap[M]:H^k(M;\\mathbb Z)\\to H_{n-k}(M;\\mathbb Z)$ is an isomorphism.",
        "**(b)** $b_k=b_{n-k}$ and for odd $n$ the signs $(-1)^k$ and $(-1)^{n-k}$ are opposite, so the terms cancel in pairs.",
        "**(c)** $T^3$: $(1,3,3,1)$; $\\mathbb{CP}^2$: $(1,0,1,0,1)$; both palindromes.",
      ),
      fr(
        "(a) Compute the intersection form of the torus. (b) Give the intersection forms of $\\mathbb{CP}^2$ and $S^2\\times S^2$. (c) What happens to duality for non-orientable manifolds?",
        "**(a)** Meridian $a$ and longitude $b$ meet once, so $a\\cdot b=1$: the form is $\\begin{pmatrix}0&1\\\\-1&0\\end{pmatrix}$, determinant $1$.",
        "**(b)** $\\mathbb{CP}^2$: $(1)$ (two lines meet once), signature $1$. $S^2\\times S^2$: $\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$, signature $0$.",
        "**(c)** Integral duality fails ($H_n=0$), but duality with $\\mathbb Z/2$ coefficients holds for every closed manifold, e.g. $\\mathbb{RP}^2$ has mod $2$ Betti numbers $(1,1,1)$.",
      ),
    ],
    "cw-complexes-attaching-cells-cellular-homology-cellular-approximation-whitehead-theorem-and-homotopy-type": [
      fr(
        "(a) Describe the cell structures of $S^n$, the torus and $\\mathbb{RP}^n$. (b) Compute $H_*(\\mathbb{RP}^3)$ with cellular homology. (c) What is $\\chi(\\mathbb{RP}^n)$?",
        "**(a)** $S^n=e^0\\cup e^n$; the torus has one $0$-cell, two $1$-cells and one $2$-cell attached along $aba^{-1}b^{-1}$; $\\mathbb{RP}^n$ has one cell in each dimension $0,\\dots,n$.",
        "**(b)** $d_k=1+(-1)^k$ gives $d_1=0$, $d_2=2$, $d_3=0$, so $H_0=\\mathbb Z$, $H_1=\\mathbb Z/2$, $H_2=0$, $H_3=\\mathbb Z$.",
        "**(c)** $\\chi=\\sum_{k=0}^n(-1)^k$, which is $1$ for even $n$ and $0$ for odd $n$.",
      ),
      fr(
        "(a) State the cellular approximation theorem and a consequence. (b) State Whitehead's theorem and a counterexample without CW structure. (c) Why is $S^\\infty$ contractible?",
        "**(a)** Every map between CW complexes is homotopic to a cellular map. Consequently $\\pi_k(S^n)=0$ for $k<n$, and $\\pi_k(X)=\\pi_k(X^{k+1})$.",
        "**(b)** A map of connected CW complexes inducing isomorphisms on all $\\pi_n$ is a homotopy equivalence. The Warsaw circle has trivial homotopy groups but is not contractible (it is not a CW complex).",
        "**(c)** Any map $S^k\\to S^\\infty$ lies in a finite skeleton $S^{k+1}$ where it is null-homotopic, so all $\\pi_k(S^\\infty)=0$; $S^\\infty\\to\\mathrm{pt}$ is a weak equivalence of CW complexes, hence a homotopy equivalence by Whitehead.",
      ),
    ],
  });
})();
