// Free-response questions for guides added after the first library (batch 102: mathematics, graduate, Algebraic geometry).

(() => {
  Object.assign(FREE_RESPONSE, {
    "projective-varieties-homogeneous-ideals-veronese-and-segre-embeddings-plucker-relation-and-hilbert-polynomial": [
      fr(
        "(a) Why must a projective variety be defined by homogeneous polynomials? (b) Show the image of $[s:t]\\mapsto[s^2:st:t^2]$ lies on a conic. (c) State Bezout's theorem and apply it to a line and a conic.",
        "**(a)** If $F(\\lambda x)=\\lambda^dF(x)$ then $F(x)=0$ is a condition on the line through $x$, so vanishing is well defined on $\\mathbb P^n$.",
        "**(b)** With $x=s^2$, $y=st$, $z=t^2$ we get $xz=s^2t^2=y^2$, so the image lies on the conic $xz=y^2$ (and equals it).",
        "**(c)** Two plane curves of degrees $d,e$ with no common component meet in $de$ points of $\\mathbb P^2(\\bar k)$ counted with multiplicity. A line and a conic meet in $2$ points; a tangent line meets in one point of multiplicity $2$.",
      ),
      fr(
        "(a) Write the Plucker relation for $G(2,4)$ and give its dimension count. (b) Compute the Hilbert polynomial of a plane conic. (c) What is the irrelevant ideal and why must it be excluded in the Nullstellensatz?",
        "**(a)** $p_{01}p_{23}-p_{02}p_{13}+p_{03}p_{12}=0$ in $\\mathbb P^5$; a single quadric, so $\\dim G(2,4)=5-1=4=2(4-2)$.",
        "**(b)** $d=2$: $P(m)=2m+1-\\frac{1\\cdot0}2=2m+1$, giving $5,7,9,11$ for $m=2,3,4,5$.",
        "**(c)** $S_+=(x_0,\\dots,x_n)$ has empty zero set in $\\mathbb P^n$, so both $S_+$ and $S$ give the empty set; the correspondence between closed sets and radical homogeneous ideals holds only for ideals other than $S_+$.",
      ),
    ],
    "schemes-prime-spectrum-structure-sheaf-generic-points-nilpotents-and-fibre-products": [
      fr(
        "(a) Describe the points and closed points of $\\operatorname{Spec}\\mathbb Z$. (b) What is the stalk of $\\mathcal O_{\\operatorname{Spec}A}$ at a prime $\\mathfrak p$? (c) How does $\\operatorname{Spec}k[x]/(x^2)$ differ from $\\operatorname{Spec}k$?",
        "**(a)** Points: $(0)$ and $(p)$ for each prime $p$; closed points are the $(p)$ with residue field $\\mathbb F_p$, while $(0)$ is generic with residue field $\\mathbb Q$.",
        "**(b)** The local ring $A_{\\mathfrak p}$, the direct limit of $A_f$ over $f\\notin\\mathfrak p$.",
        "**(c)** Both have one point, but $k[x]/(x^2)$ has the nilpotent $x$, a tangent vector; its structure sheaf is nonreduced.",
      ),
      fr(
        "(a) Determine how $2$, $3$ and $5$ behave in $\\mathbb Z[i]$ by looking at fibres of $\\operatorname{Spec}\\mathbb Z[i]\\to\\operatorname{Spec}\\mathbb Z$. (b) Why is the Zariski topology on $\\mathbb A^1\\times\\mathbb A^1$ not the product topology?",
        "**(a)** The fibre over $(p)$ is $\\operatorname{Spec}\\mathbb F_p[x]/(x^2+1)$: $p=2$: $(x+1)^2$, one nonreduced point (ramified); $p=3$: irreducible, one point with residue field $\\mathbb F_9$ (inert); $p=5$: $(x-2)(x-3)$, two points (split).",
        "**(b)** The diagonal $V(x-y)\\subset\\mathbb A^2$ is closed but is not a finite union of products of closed subsets of $\\mathbb A^1$ (which are finite sets or all of $\\mathbb A^1$).",
      ),
    ],
    "sheaves-and-sheaf-cohomology-stalks-exact-sequences-cech-cohomology-of-line-bundles-on-projective-space-and-serre-duality": [
      fr(
        "(a) State the sheaf axioms. (b) Why is $\\Gamma(X,-)$ only left exact? (c) Compute $h^0$ and $h^1$ of $\\mathcal O(n)$ on $\\mathbb P^1$ for $n=3$ and $n=-5$.",
        "**(a)** Locality: a section that restricts to $0$ on every piece of a cover is $0$. Gluing: sections that agree on overlaps glue to a unique global section.",
        "**(b)** A surjection of sheaves need not be surjective on sections; the obstruction maps to $H^1$ of the kernel in the long exact sequence.",
        "**(c)** $n=3$: $h^0=4$, $h^1=0$. $n=-5$: $h^0=0$, $h^1=-n-1=4$. In both cases $\\chi=n+1$.",
      ),
      fr(
        "(a) Describe the Cech complex of $\\mathcal O(n)$ on $\\mathbb P^1$ for the cover $U_0,U_1$. (b) State Serre duality and use it to check $h^1(\\mathcal O(-5))$. (c) What does Serre vanishing say?",
        "**(a)** $k[z]\\oplus z^nk[z^{-1}]\\to k[z,z^{-1}]$, $(f,g)\\mapsto f-g$; $H^0$ is the kernel (the monomials $z^0,\\dots,z^n$) and $H^1$ the cokernel (monomials $z^j$ with $n<j<0$).",
        "**(b)** $H^i(\\mathcal F)\\cong H^{1-i}(\\mathcal F^\\vee\\otimes\\omega)^\\vee$ on a curve; with $\\omega=\\mathcal O(-2)$, $h^1(\\mathcal O(-5))=h^0(\\mathcal O(3))=4$ ✓.",
        "**(c)** On a projective variety with very ample $\\mathcal O(1)$ and coherent $\\mathcal F$, $H^i(\\mathcal F(m))=0$ for $i>0$ and $m\\gg0$, and $\\mathcal F(m)$ is globally generated.",
      ),
    ],
    "algebraic-curves-genus-canonical-divisor-the-riemann-roch-theorem-hyperelliptic-curves-and-point-counts-over-finite-fields": [
      fr(
        "(a) State the Riemann-Roch theorem. (b) Compute the genus of a smooth plane quintic and its canonical degree. (c) What does Riemann-Roch say about $\\ell(D)$ when $\\deg D>2g-2$?",
        "**(a)** $\\ell(D)-\\ell(K-D)=\\deg D+1-g$ with $\\deg K=2g-2$.",
        "**(b)** $g=\\frac{4\\cdot3}2=6$, $\\deg K=2g-2=10=d(d-3)$.",
        "**(c)** Then $\\deg(K-D)<0$ so $\\ell(K-D)=0$ and $\\ell(D)=\\deg D+1-g$.",
      ),
      fr(
        "(a) For $y^2=x^3+x+1$ over $\\mathbb F_5$ list the points and verify the Hasse bound. (b) Use Riemann-Hurwitz to find the genus of $y^2=f(x)$ with $\\deg f=8$.",
        "**(a)** Affine points $(0,\\pm1),(2,\\pm1),(3,\\pm1),(4,\\pm2)$ plus $O$: $9$ points, $a_5=5+1-9=-3$ and $3\\le2\\sqrt5\\approx4.47$ ✓.",
        "**(b)** The double cover of $\\mathbb P^1$ is branched at $8$ points: $2g-2=2(-2)+8=4$, so $g=3$.",
      ),
    ],
    "divisors-and-line-bundles-weil-and-cartier-divisors-the-picard-group-linear-systems-and-the-class-group-of-a-dedekind-domain": [
      fr(
        "(a) Define $\\operatorname{div}(f)$ and the class group. (b) Why does a rational function on a projective curve have as many zeros as poles? (c) What is $\\operatorname{Pic}\\mathbb P^n$?",
        "**(a)** $\\operatorname{div}(f)=\\sum\\operatorname{ord}_Z(f)Z$; $\\operatorname{Cl}X=\\operatorname{Div}X/\\{\\operatorname{div}f\\}$.",
        "**(b)** $f:C\\to\\mathbb P^1$ has some degree $n$, so $f^{-1}(0)$ and $f^{-1}(\\infty)$ both have degree $n$ and $\\deg\\operatorname{div}f=0$.",
        "**(c)** $\\mathbb Z$, generated by $\\mathcal O(1)$ (hyperplane class); a degree-$d$ hypersurface has class $d$.",
      ),
      fr(
        "(a) Show $\\mathbb Z[\\sqrt{-5}]$ does not have unique factorization and identify its class group. (b) When is a divisor on a curve of genus $g$ very ample, and what does it give for an elliptic curve?",
        "**(a)** $6=2\\cdot3=(1+\\sqrt{-5})(1-\\sqrt{-5})$, with no element of norm $2$ or $3$ ($a^2+5b^2$ never equals those), so these are irreducible. The ideal $(2,1+\\sqrt{-5})$ is not principal with square $(2)$, so $\\operatorname{Cl}=\\mathbb Z/2$.",
        "**(b)** $\\deg D\\ge2g+1$ suffices. For $g=1$, degree $3$ gives an embedding as a plane cubic via $|3O|$.",
      ),
    ],
  });
})();
