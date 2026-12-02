// Free-response questions for guides added after the first library (batch 115: mathematics, research, modern algebraic geometry).

(() => {
  Object.assign(FREE_RESPONSE, {
    "moduli-spaces-fine-and-coarse-moduli-moduli-of-curves-grassmannians-hilbert-schemes-and-geometric-invariant-theory": [
      fr(
        "(a) Compute the $j$-invariant and automorphism group of $y^2=x^3+x$ and $y^2=x^3+1$. (b) Why is there no fine moduli space of elliptic curves? (c) Find $\\dim\\mathcal M_g$.",
        "**(a)** $j=1728\\frac{4a^3}{4a^3+27b^2}$ gives $j=1728$ (automorphism group of order $4$) and $j=0$ (order $6$); generic curves have only $\\pm1$.",
        "**(b)** Every elliptic curve has the automorphism $-1$, so quadratic twists give locally trivial but nontrivial families and no universal family exists; only a coarse space (the $j$-line) or a stack.",
        "**(c)** $h^1(C,T_C)=h^0(K^2)=3g-3$ by Riemann-Roch.",
      ),
      fr(
        "(a) Describe $\\mathcal M_{0,4}$ and its compactification. (b) Compute $\\chi(\\mathrm{Hilb}^4(\\mathbb C^2))$. (c) State the Hilbert-Mumford criterion for binary forms.",
        "**(a)** $\\mathcal M_{0,4}=\\mathbb P^1\\setminus\\{0,1,\\infty\\}$ via the cross-ratio; $\\overline{\\mathcal M}_{0,4}=\\mathbb P^1$ with three nodal boundary points.",
        "**(b)** The torus fixed points are monomial ideals, i.e. partitions of $4$: $\\chi=p(4)=5$.",
        "**(c)** A binary form of degree $n$ is stable iff every root has multiplicity less than $\\frac n2$ (semistable: at most $\\frac n2$).",
      ),
    ],
    "algebraic-stacks-groupoids-quotient-stacks-classifying-stacks-deligne-mumford-stacks-and-stacky-point-counts": [
      fr(
        "(a) Prove the weighted count of elliptic curves over $\\mathbb F_q$ is $q$. (b) Check it for $q=5$. (c) Compute $\\chi(\\mathcal M_{1,1})$.",
        "**(a)** Weierstrass pairs $(a,b)$ with $4a^3+27b^2\\ne0$ number $q^2-q$; $\\mathbb F_q^\\times$ acts with isomorphism classes as orbits and automorphism groups as stabilizers, so $\\sum\\frac1{|\\mathrm{Aut}|}=\\frac{q^2-q}{q-1}=q$.",
        "**(b)** There are $12$ classes: $8$ with $|\\mathrm{Aut}|=2$ and $4$ with $|\\mathrm{Aut}|=4$, and $\\frac82+\\frac44=5$.",
        "**(c)** $\\chi(\\mathcal P(4,6))=\\frac14+\\frac16=\\frac5{12}$; removing the point $\\Delta=0$ of weight $\\frac12$ gives $-\\frac1{12}$.",
      ),
      fr(
        "(a) Compute $|B\\mathrm{GL}_2(\\mathbb F_3)(\\mathbb F_3)|$ and explain Lang's theorem. (b) Find $\\dim\\mathrm{Bun}_{GL_r}$. (c) Distinguish Deligne-Mumford and Artin stacks.",
        "**(a)** $|\\mathrm{GL}_2(\\mathbb F_3)|=(9-1)(9-3)=48$, so the weighted count is $\\frac1{48}$; by Lang's theorem torsors under a connected group over a finite field are trivial.",
        "**(b)** The tangent complex $R\\Gamma(\\mathrm{End}E)[1]$ gives $\\dim=-\\chi(\\mathrm{End}E)=r^2(g-1)$.",
        "**(c)** DM stacks have finite stabilizers and an étale atlas (algebraic orbifolds); Artin stacks allow positive-dimensional stabilizers (e.g. $BG_m$, $\\mathrm{Bun}_G$) and only a smooth atlas.",
      ),
    ],
    "derived-algebraic-geometry-derived-intersections-cotangent-complex-virtual-fundamental-classes-and-shifted-symplectic-structures": [
      fr(
        "(a) Compute $k\\otimes^L_{k[x]}k$. (b) Compute the intersection multiplicity of $y=0$ and $y=x^2$ by a derived tensor product. (c) What is the self-intersection of a plane cubic?",
        "**(a)** Resolving $k$ by $R\\xrightarrow{x}R$ gives $\\mathrm{Tor}_0=k$ and $\\mathrm{Tor}_1=k$.",
        "**(b)** $y,\\ y-x^2$ is a regular sequence, so the derived tensor product is $k[x]/(x^2)$ of length $2$.",
        "**(c)** The normal bundle $\\mathcal O(3)|_C$ has degree $9$, so $C\\cdot C=9$.",
      ),
      fr(
        "(a) Compute the cotangent complex of $k[x]/(x^2)$. (b) Explain virtual dimension for stable maps to a Calabi-Yau threefold. (c) Find $\\dim\\mathrm{Loc}_{SL_2}(\\Sigma_g)$.",
        "**(a)** $[R\\xrightarrow{2x}R\\,dx]$ with $H^0=k$ and $H^{-1}=k$.",
        "**(b)** $\\mathrm{vd}=(1-g)(\\dim X-3)+\\int c_1=0$, so the virtual class is a $0$-cycle whose degree is the invariant (e.g. $2875$ lines on the quintic).",
        "**(c)** $(2g-2)\\dim G=6g-6$.",
      ),
    ],
    "hodge-theory-hodge-decomposition-hodge-numbers-period-maps-the-hodge-conjecture-and-mixed-hodge-structures": [
      fr(
        "(a) Write the Hodge numbers of a K3 surface and a $2$-dimensional complex torus. (b) Compute $h^{1,1}$ of a quintic surface in $\\mathbb P^3$. (c) State the Lefschetz $(1,1)$ theorem.",
        "**(a)** K3: $h^{2,0}=h^{0,2}=1$, $h^{1,1}=20$, $b_2=22$. Torus: $1,2,1;2,4,2;1,2,1$, so $b_2=6$.",
        "**(b)** $p_g=\\binom43=4$, $b_2=53$, so $h^{1,1}=53-8=45$.",
        "**(c)** An integral class in $H^2(X,\\mathbb Z)$ is the first Chern class of a line bundle iff it has type $(1,1)$.",
      ),
      fr(
        "(a) Compute $h^{2,1}$ of the quintic threefold by the Jacobian ring and by a parameter count. (b) Find its Euler characteristic. (c) What does mixed Hodge theory add?",
        "**(a)** Degree-$5$ monomials with exponents at most $3$ in $5$ variables number $\\binom94-5\\binom54=101$; also $125-24=101$ moduli.",
        "**(b)** $\\chi=2(h^{1,1}-h^{2,1})=2(1-101)=-200$.",
        "**(c)** Deligne's weight filtration extends Hodge structures to singular or noncompact varieties, with graded pieces that are pure Hodge structures.",
      ),
    ],
    "the-minimal-model-program-birational-geometry-kodaira-dimension-mori-cone-flips-and-classification-of-surfaces": [
      fr(
        "(a) Show $K\\cdot E=-1$ for the exceptional curve of a blow-up. (b) Verify Noether's formula for $\\mathbb P^2$ and the quintic surface. (c) How many lines are on a cubic surface?",
        "**(a)** Blow-up gives $E^2=-1$ and $E\\cong\\mathbb P^1$; adjunction $-2=E^2+K\\cdot E$ gives $K\\cdot E=-1$.",
        "**(b)** $\\mathbb P^2$: $\\frac{9+3}{12}=1$; quintic: $K^2=5$, $e=55$, $\\frac{60}{12}=5$.",
        "**(c)** $27$ lines ($6+15+6$ on $\\mathbb P^2$ blown up in $6$ points).",
      ),
      fr(
        "(a) Compute the plurigenera $P_2$ and $P_3$ of the quintic surface. (b) Explain the three contractions of a surface from the cone theorem. (c) What is the Atiyah flop?",
        "**(a)** $K=\\mathcal O(1)$ so $P_2=h^0(\\mathcal O(2))=10$ and $P_3=20$, matching $\\chi+\\frac{m(m-1)}2K^2$.",
        "**(b)** An extremal rational curve with $0<-K\\cdot C\\le3$ has $(K\\cdot C,C^2)=(-1,-1),(-2,0),(-3,1)$: a $(-1)$-curve blow-down, a conic bundle, or $\\mathbb P^2$ contracted to a point.",
        "**(c)** The two small resolutions of the threefold node $xy=zw$ differ by a flop of a $\\mathbb P^1$ with normal bundle $\\mathcal O(-1)^2$ and $K\\cdot C=0$.",
      ),
    ],
    "mirror-symmetry-calabi-yau-manifolds-the-quintic-and-its-mirror-gromov-witten-invariants-and-homological-mirror-symmetry": [
      fr(
        "(a) State the Hodge numbers and Euler characteristics of the quintic and its mirror. (b) Compute the first coefficients of $\\sum\\frac{(5n)!}{(n!)^5}z^n$. (c) Where is its radius of convergence?",
        "**(a)** Quintic $(h^{1,1},h^{2,1})=(1,101)$, $\\chi=-200$; mirror $(101,1)$, $\\chi=+200$.",
        "**(b)** $1,120,113400,168168000,\\dots$",
        "**(c)** $|z|<5^{-5}=\\frac1{3125}$, the conifold point.",
      ),
      fr(
        "(a) Derive $n_2=609250$ from the Yukawa series $5+2875q+4876875q^2$. (b) State the Aspinwall-Morrison formula. (c) State homological mirror symmetry.",
        "**(a)** $5+\\sum n_dd^3\\frac{q^d}{1-q^d}$ has $q^2$ coefficient $8n_2+n_1$, so $n_2=\\frac{4876875-2875}8=609250$.",
        "**(b)** $N_{0,d}=\\sum_{k|d}\\frac{n_{d/k}}{k^3}$, e.g. $N_{0,2}=609250+\\frac{2875}8$.",
        "**(c)** $D^b\\mathrm{Coh}(X)\\simeq D^\\pi\\mathrm{Fuk}(X^\\vee)$ for a mirror pair.",
      ),
    ],
    "intersection-theory-chow-rings-bezout-chern-classes-schubert-calculus-and-enumerative-geometry": [
      fr(
        "(a) Prove $\\chi(\\mathbb P^2)=3$ and compute $\\chi(\\mathcal O(d))$ by Hirzebruch-Riemann-Roch. (b) How many lines meet four general lines in $\\mathbb P^3$? (c) State Bezout's theorem.",
        "**(a)** $c(T)=(1+H)^3$ gives $c_2=3H^2$ so $\\chi=3$; $\\mathrm{td}=1+\\frac32H+H^2$ gives $\\chi(\\mathcal O(d))=\\frac{(d+1)(d+2)}2$.",
        "**(b)** $\\sigma_1^4=2$ in $\\mathrm{Gr}(2,4)$, so $2$ lines.",
        "**(c)** Hypersurfaces of degrees $d_1,\\dots,d_n$ in $\\mathbb P^n$ meet in $d_1\\cdots d_n$ points counted with multiplicity.",
      ),
      fr(
        "(a) Compute $N_3$ from Kontsevich's recursion. (b) Give the degrees of $\\mathrm{Gr}(2,n)$ for $n=4,5,6$. (c) Explain the count $3264$.",
        "**(a)** $N_3=N_1N_2(1\\cdot4\\binom51-1\\cdot2\\binom52)+N_2N_1(4\\binom54-8\\binom55)=0+12=12$.",
        "**(b)** $2,5,14$, the Catalan numbers $C_{n-2}$.",
        "**(c)** On the space of complete conics the tangency condition has class $6H-2E$ and $(6H-2E)^5=3264$, not the naive $6^5=7776$ which includes degenerate double lines.",
      ),
    ],
    "tropical-geometry-tropical-curves-newton-polygons-kapranov-theorem-and-counting-curves-with-mikhalkin-correspondence": [
      fr(
        "(a) Draw and verify the balancing of the tropical line $\\min(x,y,0)$. (b) Compute the tropical determinant of $\\begin{pmatrix}3&1&4\\\\1&5&9\\\\2&6&5\\end{pmatrix}$. (c) Find the minimum cycle mean of $\\begin{pmatrix}3&1\\\\1&5\\end{pmatrix}$.",
        "**(a)** Rays $(1,0)$, $(0,1)$ and $(-1,-1)$ from the origin sum to zero.",
        "**(b)** Minimum over permutations: $1+1+5=7$.",
        "**(c)** The cycles have means $3,5,\\frac{1+1}2=1$, so $\\lambda=1$.",
      ),
      fr(
        "(a) State tropical Bezout for two conics and check with the mixed volume. (b) Count the trivalent trees with $6$ leaves. (c) State Mikhalkin's correspondence theorem.",
        "**(a)** They meet in $4$ points: $MV=8-2-2=4$.",
        "**(b)** $(2n-5)!!=7\\cdot5\\cdot3=105$.",
        "**(c)** The number of plane curves of degree $d$ and genus $g$ through $3d-1+g$ points equals the weighted count of tropical curves through tropical points (e.g. $N_3=12$).",
      ),
    ],
  });
})();
