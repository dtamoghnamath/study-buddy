// Free-response questions (write a proof or derivation, then reveal the reference answer):
// undergraduate, graduate and research mathematics.

Object.assign(FREE_RESPONSE, {
  "complex-numbers": [
    fr(
      "Prove de Moivre's theorem, $(\\cos\\theta+i\\sin\\theta)^n=\\cos n\\theta+i\\sin n\\theta$ for every positive integer $n$, by induction.",
      "Base case $n=1$ is trivial.",
      "Inductive step: assume the formula for $n$. Then $(\\cos\\theta+i\\sin\\theta)^{n+1}=(\\cos n\\theta+i\\sin n\\theta)(\\cos\\theta+i\\sin\\theta)$.",
      "Multiplying out, the real part is $\\cos n\\theta\\cos\\theta-\\sin n\\theta\\sin\\theta=\\cos(n+1)\\theta$ and the imaginary part is $\\sin n\\theta\\cos\\theta+\\cos n\\theta\\sin\\theta=\\sin(n+1)\\theta$, by the angle-addition formulas. So the formula holds for $n+1$.",
    ),
    fr(
      "Use Euler's formula or de Moivre's theorem to prove the triple-angle identity $\\cos3\\theta=4\\cos^3\\theta-3\\cos\\theta$.",
      "By de Moivre with $n=3$, $\\cos3\\theta+i\\sin3\\theta=(\\cos\\theta+i\\sin\\theta)^3$.",
      "Expand with the binomial theorem: $\\cos^3\\theta+3i\\cos^2\\theta\\sin\\theta-3\\cos\\theta\\sin^2\\theta-i\\sin^3\\theta$. The real part is $\\cos^3\\theta-3\\cos\\theta\\sin^2\\theta$.",
      "Substitute $\\sin^2\\theta=1-\\cos^2\\theta$: $\\cos3\\theta=\\cos^3\\theta-3\\cos\\theta(1-\\cos^2\\theta)=4\\cos^3\\theta-3\\cos\\theta$.",
    ),
  ],
  vectors: [
    fr(
      "Prove the Cauchy-Schwarz inequality $|\\mathbf a\\cdot\\mathbf b|\\le|\\mathbf a||\\mathbf b|$ by considering $|\\mathbf a-t\\mathbf b|^2\\ge0$ for all real $t$.",
      "Assume $\\mathbf b\\ne\\mathbf0$ (otherwise both sides are $0$). Expand $0\\le|\\mathbf a-t\\mathbf b|^2=|\\mathbf a|^2-2t\\,\\mathbf a\\cdot\\mathbf b+t^2|\\mathbf b|^2$.",
      "This is a quadratic in $t$ that is never negative, so its discriminant is at most $0$: $4(\\mathbf a\\cdot\\mathbf b)^2-4|\\mathbf a|^2|\\mathbf b|^2\\le0$.",
      "Hence $(\\mathbf a\\cdot\\mathbf b)^2\\le|\\mathbf a|^2|\\mathbf b|^2$, and taking square roots gives the inequality. (Equality holds exactly when $\\mathbf a$ is a multiple of $\\mathbf b$.)",
    ),
    fr(
      "Prove, using components, that $\\mathbf a\\times\\mathbf b$ is perpendicular to both $\\mathbf a$ and $\\mathbf b$.",
      "With $\\mathbf a\\times\\mathbf b=(a_2b_3-a_3b_2,\\ a_3b_1-a_1b_3,\\ a_1b_2-a_2b_1)$, compute the dot product with $\\mathbf a$:",
      "$a_1(a_2b_3-a_3b_2)+a_2(a_3b_1-a_1b_3)+a_3(a_1b_2-a_2b_1)=a_1a_2b_3-a_1a_3b_2+a_2a_3b_1-a_1a_2b_3+a_1a_3b_2-a_2a_3b_1$.",
      "Every term cancels with another, so the dot product is $0$. The same cancellation happens with $\\mathbf b$, so $\\mathbf a\\times\\mathbf b$ is perpendicular to both.",
    ),
  ],
  "taylor-series": [
    fr(
      "Derive the Maclaurin series of $e^x$ and use Taylor's remainder formula to prove that it converges to $e^x$ for every real $x$.",
      "All derivatives of $e^x$ equal $e^x$, and at $0$ they equal $1$. So the Maclaurin series is $\\sum_{n\\ge0}\\frac{x^n}{n!}$.",
      "The Lagrange remainder after $n$ terms is $R_n(x)=\\frac{e^c}{(n+1)!}x^{n+1}$ for some $c$ between $0$ and $x$, so $|R_n(x)|\\le\\frac{e^{|x|}|x|^{n+1}}{(n+1)!}$.",
      "For fixed $x$, $\\frac{|x|^{n+1}}{(n+1)!}\\to0$ as $n\\to\\infty$ because factorials grow faster than any exponential. So $R_n(x)\\to0$ and the series converges to $e^x$ for all $x$.",
    ),
    fr(
      "Starting from the geometric series for $\\frac1{1+x}$, derive the Maclaurin series of $\\ln(1+x)$ and determine for which $x$ it converges.",
      "For $|x|<1$, $\\frac1{1+x}=\\sum_{n\\ge0}(-1)^nx^n$.",
      "Integrate term by term from $0$ to $x$: $\\ln(1+x)=\\sum_{n\\ge0}\\frac{(-1)^nx^{n+1}}{n+1}=x-\\frac{x^2}2+\\frac{x^3}3-\\cdots$.",
      "The radius of convergence is $1$. At $x=1$ the series is the alternating harmonic series, which converges (to $\\ln2$). At $x=-1$ it is the negative harmonic series, which diverges. So it converges for $-1<x\\le1$.",
    ),
  ],
  "differential-equations": [
    fr(
      "Solve $y'=ky$ with $y(0)=y_0$, and prove the solution is unique.",
      "Try $y=y_0e^{kt}$: then $y'=ky_0e^{kt}=ky$ and $y(0)=y_0$, so it is a solution.",
      "Uniqueness: let $z$ be any solution with $z(0)=y_0$ and consider $w(t)=z(t)e^{-kt}$. Then $w'=z'e^{-kt}-kze^{-kt}=(kz)e^{-kt}-kze^{-kt}=0$.",
      "So $w$ is constant, equal to $w(0)=y_0$, and $z=y_0e^{kt}$. Every solution is the one we found.",
    ),
    fr(
      "Solve $y'+2y=e^{-x}$ with an integrating factor, and verify your answer by substitution.",
      "Multiply by $\\mu=e^{2x}$: $e^{2x}y'+2e^{2x}y=e^{x}$, and the left side is $(e^{2x}y)'$.",
      "Integrate: $e^{2x}y=e^x+C$, so $y=e^{-x}+Ce^{-2x}$.",
      "Check: $y'=-e^{-x}-2Ce^{-2x}$, so $y'+2y=-e^{-x}-2Ce^{-2x}+2e^{-x}+2Ce^{-2x}=e^{-x}$.",
    ),
  ],
  "multivariable-calculus": [
    fr(
      "Prove that the gradient of $f$ is perpendicular to the level curves of $f$: if a curve $\\mathbf r(t)$ lies in the level set $f=c$, show $\\nabla f\\cdot\\mathbf r'(t)=0$.",
      "Since the curve lies in the level set, $f(\\mathbf r(t))=c$ for all $t$, a constant.",
      "Differentiate both sides with respect to $t$ using the chain rule: $\\nabla f(\\mathbf r(t))\\cdot\\mathbf r'(t)=0$.",
      "Since $\\mathbf r'(t)$ is tangent to the curve, the gradient is perpendicular to the tangent of every level curve through that point.",
    ),
    fr(
      "Compute $\\iint_Dxy\\,dA$ over the triangle $D$ with vertices $(0,0)$, $(1,0)$, $(1,1)$ in both orders of integration, and check that they agree.",
      "Describe $D$ as $0\\le y\\le x\\le1$. Integrating $y$ first: $\\int_0^1\\int_0^xxy\\,dy\\,dx=\\int_0^1x\\cdot\\frac{x^2}2\\,dx=\\int_0^1\\frac{x^3}2\\,dx=\\frac18$.",
      "Integrating $x$ first, $y\\le x\\le1$: $\\int_0^1\\int_y^1xy\\,dx\\,dy=\\int_0^1y\\cdot\\frac{1-y^2}2\\,dy=\\frac12\\left(\\frac12-\\frac14\\right)=\\frac18$.",
      "Both orders give $\\frac18$, as Fubini's theorem guarantees for a continuous integrand on a bounded region.",
    ),
  ],
  "vector-spaces": [
    fr(
      "Prove that if $\\{v_1,\\dots,v_n\\}$ spans a vector space $V$, then any set of more than $n$ vectors in $V$ is linearly dependent. Explain why this implies that every basis has the same size.",
      "Let $w_1,\\dots,w_m$ be vectors in $V$ with $m>n$ and write each as $w_j=\\sum_{i=1}^na_{ij}v_i$.",
      "Look for scalars $c_1,\\dots,c_m$ with $\\sum_jc_jw_j=0$. Substituting gives $\\sum_i\\left(\\sum_ja_{ij}c_j\\right)v_i=0$, which holds if $\\sum_ja_{ij}c_j=0$ for each $i$.",
      "That is a homogeneous system with $n$ equations and $m>n$ unknowns, so it has a nontrivial solution $(c_j)$. Hence the $w_j$ are dependent.",
      "If two bases had sizes $n$ and $m$, then $m\\le n$ (since the second set is independent and the first spans) and $n\\le m$ by symmetry, so $m=n$.",
    ),
    fr(
      "Prove that the intersection of two subspaces of a vector space is a subspace, and give an example showing that the union of two subspaces need not be one.",
      "Let $U,W$ be subspaces. The zero vector is in both, so it is in $U\\cap W$. If $u,v\\in U\\cap W$ and $c$ is a scalar, then $u+v$ and $cu$ lie in $U$ (since $U$ is a subspace) and in $W$, so they lie in $U\\cap W$.",
      "So $U\\cap W$ contains $0$ and is closed under addition and scalar multiplication: a subspace.",
      "For the union, take the $x$-axis $U$ and the $y$-axis $W$ in $\\mathbb R^2$. The vectors $(1,0)\\in U$ and $(0,1)\\in W$ lie in $U\\cup W$, but their sum $(1,1)$ does not. So the union is not closed under addition.",
    ),
  ],
  matrices: [
    fr(
      "Prove that $(AB)^T=B^TA^T$ for matrices $A$ ($m\\times n$) and $B$ ($n\\times p$) by comparing entries.",
      "The $(i,j)$ entry of $(AB)^T$ is the $(j,i)$ entry of $AB$, which is $\\sum_{k=1}^nA_{jk}B_{ki}$.",
      "The $(i,j)$ entry of $B^TA^T$ is $\\sum_{k=1}^n(B^T)_{ik}(A^T)_{kj}=\\sum_{k=1}^nB_{ki}A_{jk}$.",
      "These sums are equal term by term, since multiplication of numbers commutes. So the matrices are equal, and the order of the factors reverses.",
    ),
    fr(
      "Prove that the inverse of a matrix is unique, and that if $A$ and $B$ are invertible then $(AB)^{-1}=B^{-1}A^{-1}$.",
      "Uniqueness: if $B$ and $C$ are both inverses of $A$, then $B=BI=B(AC)=(BA)C=IC=C$.",
      "For the product: $(AB)(B^{-1}A^{-1})=A(BB^{-1})A^{-1}=AIA^{-1}=AA^{-1}=I$, and similarly $(B^{-1}A^{-1})(AB)=I$.",
      "So $B^{-1}A^{-1}$ is an inverse of $AB$, and by uniqueness it is the inverse. The order reverses, just as when taking off socks and shoes.",
    ),
  ],
  "number-theory": [
    fr(
      "Prove Euclid's lemma: if a prime $p$ divides $ab$, then $p$ divides $a$ or $p$ divides $b$. Use Bezout's identity.",
      "Suppose $p\\mid ab$ and $p\\nmid a$. Since $p$ is prime, $\\gcd(p,a)=1$.",
      "By Bezout's identity there are integers $x,y$ with $px+ay=1$. Multiply by $b$: $pbx+aby=b$.",
      "Now $p$ divides $pbx$ and $p$ divides $aby=y(ab)$, so $p$ divides their sum $b$. So whenever $p\\nmid a$, we get $p\\mid b$.",
    ),
    fr(
      "Prove Fermat's little theorem, $a^p\\equiv a\\pmod p$ for a prime $p$ and every integer $a\\ge0$, by induction on $a$.",
      "Base case: $0^p=0$.",
      "For $0<k<p$, $\\binom pk=\\frac{p!}{k!(p-k)!}$ is divisible by $p$, because $p$ divides the numerator and not the denominator. So by the binomial theorem $(a+1)^p\\equiv a^p+1\\pmod p$.",
      "If $a^p\\equiv a$, then $(a+1)^p\\equiv a^p+1\\equiv a+1\\pmod p$. By induction the statement holds for all $a\\ge0$. If $p\\nmid a$, dividing by $a$ gives $a^{p-1}\\equiv1\\pmod p$.",
    ),
  ],
  "graph-theory": [
    fr(
      "Prove the handshake lemma, $\\sum_v\\deg(v)=2|E|$, and deduce that every graph has an even number of vertices of odd degree.",
      "Each edge has two endpoints, so it contributes exactly $1$ to the degree of each of two vertices (a loop would contribute $2$ to one vertex). Summing degrees counts every edge twice, so $\\sum_v\\deg(v)=2|E|$.",
      "Split the vertices into those of even and odd degree. The sum over even-degree vertices is even, and the total is even, so the sum over odd-degree vertices is even.",
      "A sum of odd numbers is even only if there is an even number of terms. So the number of odd-degree vertices is even.",
    ),
    fr(
      "Prove that a tree with $n$ vertices has exactly $n-1$ edges. First show that every tree with at least two vertices has a leaf.",
      "Leaf: take a longest path $v_0v_1\\cdots v_k$ in the tree. If $v_0$ had another neighbor, it would be on the path (creating a cycle) or off it (giving a longer path), both impossible. So $v_0$ has degree $1$.",
      "Induction: for $n=1$ there are $0$ edges. For $n\\ge2$, remove a leaf and its edge. The result is still connected and has no cycles, so it is a tree with $n-1$ vertices and, by hypothesis, $n-2$ edges.",
      "Adding the leaf back gives $n-1$ edges.",
    ),
  ],
  "group-theory": [
    fr(
      "Prove that every group of prime order $p$ is cyclic.",
      "Let $|G|=p$ and pick $g\\ne e$. The subgroup $\\langle g\\rangle$ has more than one element, since it contains $e$ and $g$.",
      "By Lagrange's theorem, $|\\langle g\\rangle|$ divides $p$, so it is $1$ or $p$. It is not $1$, so it is $p$.",
      "Hence $\\langle g\\rangle=G$, so $G$ is cyclic, generated by any non-identity element.",
    ),
    fr(
      "Prove that if $(ab)^2=a^2b^2$ for all elements $a,b$ of a group $G$, then $G$ is abelian.",
      "Expand both sides: $(ab)^2=abab$ and $a^2b^2=aabb$, so $abab=aabb$.",
      "Cancel $a$ on the left (multiply by $a^{-1}$) to get $bab=abb$, and then cancel $b$ on the right to get $ba=ab$.",
      "This holds for every pair $a,b$, so $G$ is abelian.",
    ),
  ],
  "real-analysis": [
    fr(
      "Prove that every convergent sequence of real numbers is bounded.",
      "Suppose $a_n\\to L$. Taking $\\varepsilon=1$, there is $N$ such that $|a_n-L|<1$ for all $n>N$, so $|a_n|<|L|+1$ for $n>N$.",
      "Only finitely many terms $a_1,\\dots,a_N$ remain, so $M=\\max\\{|a_1|,\\dots,|a_N|,|L|+1\\}$ is a finite number.",
      "Then $|a_n|\\le M$ for every $n$, so the sequence is bounded.",
    ),
    fr(
      "Prove that a monotone increasing sequence that is bounded above converges, using the least upper bound property of the reals.",
      "Let $(a_n)$ be increasing and bounded above. The set $\\{a_n\\}$ is nonempty and bounded above, so by completeness it has a least upper bound $L$.",
      "Let $\\varepsilon>0$. Since $L-\\varepsilon$ is not an upper bound, some $a_N>L-\\varepsilon$.",
      "Because the sequence is increasing, for all $n\\ge N$ we have $L-\\varepsilon<a_N\\le a_n\\le L$, so $|a_n-L|<\\varepsilon$. Therefore $a_n\\to L$.",
    ),
  ],
  "topological-spaces": [
    fr(
      "Prove that a closed subset of a compact topological space is compact.",
      "Let $X$ be compact and $C\\subseteq X$ closed. Take any cover of $C$ by sets $U_i$ that are open in $X$.",
      "Since $C$ is closed, $X\\setminus C$ is open. The sets $U_i$ together with $X\\setminus C$ form an open cover of $X$.",
      "By compactness of $X$, finitely many of them cover $X$. Dropping $X\\setminus C$ (if it is among them) leaves finitely many $U_i$ that still cover $C$. So $C$ is compact.",
    ),
    fr(
      "Prove that a continuous function $f:[a,b]\\to\\mathbb R$ attains a maximum value, using compactness.",
      "The interval $[a,b]$ is compact (Heine-Borel), and a continuous image of a compact set is compact, so $f([a,b])$ is compact in $\\mathbb R$.",
      "A compact subset of $\\mathbb R$ is closed and bounded. Being bounded and nonempty, $f([a,b])$ has a supremum $s$.",
      "Being closed, it contains its supremum, so $s=f(c)$ for some $c\\in[a,b]$. Then $f(c)\\ge f(x)$ for every $x$, so $f$ attains a maximum.",
    ),
  ],
  "fundamental-group": [
    fr(
      "Prove that in a path-connected space $X$, the groups $\\pi_1(X,x_0)$ and $\\pi_1(X,x_1)$ are isomorphic for any two base points.",
      "Choose a path $\\gamma$ from $x_0$ to $x_1$ and let $\\bar\\gamma$ be the reverse path. Define $\\Phi:\\pi_1(X,x_0)\\to\\pi_1(X,x_1)$ by $\\Phi[f]=[\\bar\\gamma\\cdot f\\cdot\\gamma]$, going back along $\\gamma$, around $f$, then along $\\gamma$.",
      "It is well defined on homotopy classes, and it is a homomorphism: $\\Phi[f]\\Phi[g]=[\\bar\\gamma f\\gamma\\bar\\gamma g\\gamma]=[\\bar\\gamma fg\\gamma]=\\Phi[fg]$, because $\\gamma\\bar\\gamma$ is homotopic to the constant loop.",
      "The map $[h]\\mapsto[\\gamma h\\bar\\gamma]$ is an inverse, so $\\Phi$ is an isomorphism.",
    ),
    fr(
      "Compute $\\pi_1(\\mathbb R^2\\setminus\\{0\\})$ by showing that the punctured plane deformation retracts onto the unit circle.",
      "Define $H(x,t)=(1-t)x+t\\frac x{|x|}$ for $x\\ne0$. For every $t$ the point $H(x,t)$ is a positive multiple of $x$, so it is never $0$ and stays in the punctured plane.",
      "At $t=0$ this is the identity, at $t=1$ it maps $x$ to $\\frac x{|x|}$ on the unit circle, and points already on the circle stay fixed throughout.",
      "So the punctured plane deformation retracts onto $S^1$, hence they are homotopy equivalent and have the same fundamental group: $\\pi_1(\\mathbb R^2\\setminus\\{0\\})\\cong\\mathbb Z$.",
    ),
  ],
  "affine-varieties": [
    fr(
      "Prove that $V(I)\\cup V(J)=V(IJ)=V(I\\cap J)$ for ideals $I,J$ of a polynomial ring.",
      "Since $IJ\\subseteq I\\cap J\\subseteq I$ and $\\subseteq J$, taking zero sets reverses inclusions: $V(I)\\cup V(J)\\subseteq V(I\\cap J)\\subseteq V(IJ)$.",
      "Conversely, suppose $p\\in V(IJ)$ but $p\\notin V(I)$. Then some $f\\in I$ has $f(p)\\ne0$. For any $g\\in J$, $fg\\in IJ$, so $f(p)g(p)=0$, which forces $g(p)=0$.",
      "So $p\\in V(J)$. Hence $V(IJ)\\subseteq V(I)\\cup V(J)$, and all three sets are equal.",
    ),
    fr(
      "Show that the twisted cubic $C=\\{(t,t^2,t^3)\\}\\subset\\mathbb A^3$ is an irreducible variety by finding generators of its ideal and proving that they cut out exactly $C$.",
      "Let $J=(y-x^2,\\ z-x^3)$. A point $(x,y,z)$ lies in $V(J)$ exactly when $y=x^2$ and $z=x^3$, that is, when it equals $(t,t^2,t^3)$ with $t=x$. So $V(J)=C$.",
      "The quotient $k[x,y,z]/J$ is isomorphic to $k[t]$ via $x\\mapsto t$, $y\\mapsto t^2$, $z\\mapsto t^3$: using the relations, every polynomial reduces to one in $x$ alone.",
      "Since $k[t]$ is an integral domain, $J$ is a prime ideal, so $C$ is irreducible. (By the Nullstellensatz, $I(C)=J$.)",
    ),
  ],
  "elliptic-curves": [
    fr(
      "For distinct points $P_1=(x_1,y_1)$ and $P_2=(x_2,y_2)$ on $y^2=x^3+ax+b$ with $x_1\\ne x_2$, derive the formula $x_3=\\lambda^2-x_1-x_2$ for the $x$-coordinate of $P_1+P_2$, where $\\lambda=\\frac{y_2-y_1}{x_2-x_1}$.",
      "The line through the points is $y=\\lambda x+\\nu$. Substituting into the curve gives $(\\lambda x+\\nu)^2=x^3+ax+b$, that is $x^3-\\lambda^2x^2+(a-2\\lambda\\nu)x+(b-\\nu^2)=0$.",
      "This cubic has three roots, $x_1$, $x_2$ and the $x$-coordinate $x_3$ of the third intersection point. The sum of the roots equals the negative of the $x^2$ coefficient, so $x_1+x_2+x_3=\\lambda^2$, giving $x_3=\\lambda^2-x_1-x_2$.",
      "The third intersection point is $(x_3,\\lambda x_3+\\nu)$ and $P_1+P_2$ is its reflection $(x_3,-\\lambda x_3-\\nu)$.",
    ),
    fr(
      "Prove that on a curve $y^2=(x-e_1)(x-e_2)(x-e_3)$ with distinct $e_i$, the points of order dividing $2$ are exactly $O$ and the three points $(e_i,0)$, and that they form a group isomorphic to $\\mathbb Z/2\\times\\mathbb Z/2$.",
      "A point $P\\ne O$ has order $2$ exactly when $P=-P$. Since $-(x,y)=(x,-y)$, this means $y=-y$, so $y=0$.",
      "The points with $y=0$ are those where $(x-e_1)(x-e_2)(x-e_3)=0$, namely $(e_1,0),(e_2,0),(e_3,0)$. So the elements with $2P=O$ are $O$ and these three points.",
      "Each non-identity element has order $2$, so the four-element group has no element of order $4$, hence it is $\\mathbb Z/2\\times\\mathbb Z/2$. The sum of any two is the third, since the three points are collinear on the $x$-axis ($y=0$) with $P+Q+R=O$.",
    ),
  ],
  eigenvalues: [
    fr(
      "Prove that every real symmetric $2\\times2$ matrix has real eigenvalues.",
      "Let $A=\\begin{pmatrix}a&b\\\\b&d\\end{pmatrix}$. The characteristic equation is $\\lambda^2-(a+d)\\lambda+(ad-b^2)=0$.",
      "Its discriminant is $(a+d)^2-4(ad-b^2)=a^2+2ad+d^2-4ad+4b^2=(a-d)^2+4b^2$.",
      "This is a sum of squares, hence nonnegative, so the quadratic has real roots.",
    ),
    fr(
      "Prove that if $\\lambda$ is an eigenvalue of $A$ then $\\lambda^k$ is an eigenvalue of $A^k$, and that $A$ is invertible if and only if $0$ is not an eigenvalue.",
      "If $Av=\\lambda v$ with $v\\ne0$, then $A^2v=A(\\lambda v)=\\lambda Av=\\lambda^2v$, and by induction $A^kv=\\lambda^kv$.",
      "$0$ is an eigenvalue exactly when $Av=0$ for some $v\\ne0$, that is, when $A$ has a nontrivial null space.",
      "A square matrix has a nontrivial null space exactly when it is not invertible. So $A$ is invertible if and only if $0$ is not an eigenvalue.",
    ),
  ],
  determinants: [
    fr(
      "Prove $\\det(AB)=\\det A\\det B$ for $2\\times2$ matrices by direct computation.",
      "Let $A=\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}$ and $B=\\begin{pmatrix}e&f\\\\g&h\\end{pmatrix}$, so $AB=\\begin{pmatrix}ae+bg&af+bh\\\\ce+dg&cf+dh\\end{pmatrix}$.",
      "Then $\\det(AB)=(ae+bg)(cf+dh)-(af+bh)(ce+dg)$. Expanding, the terms $acef$ and $bdgh$ cancel with matching terms, leaving $aedh+bgcf-afdg-bhce$.",
      "And $(ad-bc)(eh-fg)=adeh-adfg-bceh+bcfg$, which has the same four terms. So $\\det(AB)=\\det A\\det B$.",
    ),
    fr(
      "Use the alternating property to prove that a square matrix with two equal rows has determinant $0$.",
      "Swapping two rows multiplies the determinant by $-1$.",
      "If two rows are equal, swapping them leaves the matrix unchanged, so $\\det A=-\\det A$.",
      "Therefore $2\\det A=0$, so $\\det A=0$ (over the real numbers).",
    ),
  ],
  "maximum-likelihood": [
    fr(
      "Find the maximum likelihood estimator of $\\theta$ for a sample from the uniform distribution on $(0,\\theta)$, show that it is biased, and give an unbiased correction. Why does setting a derivative to zero fail here?",
      "The likelihood is $\\theta^{-n}$ if $\\theta\\ge\\max x_i$ and $0$ otherwise. It decreases in $\\theta$ on $[\\max x_i,\\infty)$, so it is maximized at the boundary: $\\hat\\theta=X_{(n)}=\\max X_i$. The derivative never vanishes, which is why calculus fails.",
      "The maximum has density $\\frac{nt^{n-1}}{\\theta^n}$ on $(0,\\theta)$, so $E[X_{(n)}]=\\int_0^\\theta t\\frac{nt^{n-1}}{\\theta^n}dt=\\frac n{n+1}\\theta$, which is less than $\\theta$: the MLE is biased downward.",
      "The corrected estimator $\\frac{n+1}nX_{(n)}$ is unbiased.",
    ),
    fr(
      "Find the maximum likelihood estimator of $p$ for $n$ independent observations $k_1,\\dots,k_n$ from the geometric distribution $P(X=k)=(1-p)^{k-1}p$, $k=1,2,\\dots$.",
      "The log-likelihood is $\\ell(p)=\\sum_i\\big[(k_i-1)\\ln(1-p)+\\ln p\\big]=n\\ln p+\\left(\\sum k_i-n\\right)\\ln(1-p)$.",
      "Setting $\\ell'(p)=\\frac np-\\frac{\\sum k_i-n}{1-p}=0$ gives $n(1-p)=p\\left(\\sum k_i-n\\right)$, so $n=p\\sum k_i$ and $\\hat p=\\frac n{\\sum k_i}=\\frac1{\\bar k}$.",
      "Since $\\ell''(p)<0$, this is a maximum. The estimate is the reciprocal of the average number of trials until success.",
    ),
  ],
  "central-limit-theorem": [
    fr(
      "Use the Central Limit Theorem (with continuity correction) to approximate the probability that the sum of $100$ rolls of a fair die exceeds $380$.",
      "One roll has mean $3.5$ and variance $\\frac{35}{12}$. For $100$ rolls the sum has mean $350$ and variance $\\frac{3500}{12}\\approx291.7$, so the standard deviation is about $17.08$.",
      "The sum is an integer, so $P(S>380)=P(S\\ge381)\\approx P(S>380.5)$. The standardized value is $\\frac{380.5-350}{17.08}\\approx1.79$.",
      "From the normal table, $P(Z>1.79)\\approx0.037$. So the probability is about $3.7\\%$.",
    ),
    fr(
      "Prove Chebyshev's inequality $P(|X-\\mu|\\ge k)\\le\\frac{\\sigma^2}{k^2}$, and use it to prove the weak law of large numbers for the mean of $n$ independent variables with variance $\\sigma^2$.",
      "$\\sigma^2=E[(X-\\mu)^2]\\ge E\\big[(X-\\mu)^2\\mathbf 1_{\\{|X-\\mu|\\ge k\\}}\\big]\\ge k^2P(|X-\\mu|\\ge k)$. Dividing by $k^2$ gives the inequality.",
      "For $\\bar X$, $E[\\bar X]=\\mu$ and $\\mathrm{Var}(\\bar X)=\\frac{\\sigma^2}n$. Chebyshev gives $P(|\\bar X-\\mu|\\ge\\varepsilon)\\le\\frac{\\sigma^2}{n\\varepsilon^2}$.",
      "For any fixed $\\varepsilon>0$ the right side tends to $0$ as $n\\to\\infty$, so $\\bar X$ converges to $\\mu$ in probability.",
    ),
  ],
  "cramer-rao": [
    fr(
      "Compute the Fisher information of one observation from the exponential distribution $f(x;\\lambda)=\\lambda e^{-\\lambda x}$ and find the Cramer-Rao bound for unbiased estimators of $\\frac1\\lambda$ from $n$ observations. Is $\\bar X$ efficient?",
      "$\\ln f=\\ln\\lambda-\\lambda x$, so $\\frac{\\partial^2}{\\partial\\lambda^2}\\ln f=-\\frac1{\\lambda^2}$ and the information is $I(\\lambda)=\\frac1{\\lambda^2}$.",
      "For the parameter $g(\\lambda)=\\frac1\\lambda$, the bound is $\\frac{g'(\\lambda)^2}{nI(\\lambda)}=\\frac{\\lambda^{-4}}{n\\lambda^{-2}}=\\frac1{n\\lambda^2}$.",
      "$\\bar X$ is unbiased for $\\frac1\\lambda$ with variance $\\frac{\\mathrm{Var}(X)}n=\\frac1{n\\lambda^2}$, which equals the bound. So $\\bar X$ is efficient.",
    ),
    fr(
      "Prove that among all linear unbiased estimators $\\sum c_iX_i$ of the mean $\\mu$ of independent identically distributed observations with variance $\\sigma^2$, the sample mean has the smallest variance.",
      "Unbiasedness requires $E\\left[\\sum c_iX_i\\right]=\\mu\\sum c_i=\\mu$, so $\\sum c_i=1$. The variance is $\\sigma^2\\sum c_i^2$.",
      "Write $c_i=\\frac1n+d_i$, with $\\sum d_i=0$. Then $\\sum c_i^2=\\sum\\left(\\frac1{n^2}+\\frac{2d_i}n+d_i^2\\right)=\\frac1n+\\frac2n\\sum d_i+\\sum d_i^2=\\frac1n+\\sum d_i^2$.",
      "So $\\sum c_i^2\\ge\\frac1n$, with equality exactly when all $d_i=0$, that is $c_i=\\frac1n$. The sample mean has the minimum variance $\\frac{\\sigma^2}n$.",
    ),
  ],
  "galois-theory": [
    fr(
      "Prove that $\\mathbb Q(\\sqrt2,\\sqrt3)=\\mathbb Q(\\sqrt2+\\sqrt3)$.",
      "Let $\\alpha=\\sqrt2+\\sqrt3$. Clearly $\\mathbb Q(\\alpha)\\subseteq\\mathbb Q(\\sqrt2,\\sqrt3)$.",
      "Compute $\\alpha^3=(\\sqrt2+\\sqrt3)^3=2\\sqrt2+3\\cdot2\\sqrt3+3\\sqrt2\\cdot3+3\\sqrt3=11\\sqrt2+9\\sqrt3$. Then $\\alpha^3-9\\alpha=11\\sqrt2+9\\sqrt3-9\\sqrt2-9\\sqrt3=2\\sqrt2$.",
      "So $\\sqrt2=\\frac{\\alpha^3-9\\alpha}2\\in\\mathbb Q(\\alpha)$, and then $\\sqrt3=\\alpha-\\sqrt2\\in\\mathbb Q(\\alpha)$. Hence $\\mathbb Q(\\sqrt2,\\sqrt3)\\subseteq\\mathbb Q(\\alpha)$, and the fields are equal.",
    ),
    fr(
      "Prove that $x^4+1$ is irreducible over $\\mathbb Q$ by a substitution and Eisenstein's criterion, and deduce the degree of its splitting field.",
      "Substitute $x\\mapsto x+1$: $(x+1)^4+1=x^4+4x^3+6x^2+4x+2$.",
      "All non-leading coefficients are divisible by $2$, and the constant term $2$ is not divisible by $4$, so Eisenstein's criterion applies with $p=2$. This polynomial is irreducible, so $x^4+1$ is irreducible (a factorization of one gives a factorization of the other).",
      "The roots are the primitive $8$th roots of unity, all powers of one of them, $\\zeta_8$. So the splitting field is $\\mathbb Q(\\zeta_8)$, of degree $4$ over $\\mathbb Q$.",
    ),
  ],
  "lebesgue-measure": [
    fr(
      "Prove that a countable union of sets of Lebesgue measure zero has measure zero.",
      "Let $N_1,N_2,\\dots$ each have measure $0$ and fix $\\varepsilon>0$. Cover $N_j$ by countably many intervals of total length less than $\\frac\\varepsilon{2^j}$.",
      "All these intervals together form a countable cover of $\\bigcup N_j$, with total length less than $\\sum_j\\frac\\varepsilon{2^j}=\\varepsilon$.",
      "Since $\\varepsilon$ was arbitrary, the outer measure of the union is $0$.",
    ),
    fr(
      "Use the Monotone Convergence Theorem to prove that for nonnegative measurable functions $f_n$, $\\int\\sum_{n=1}^\\infty f_n\\,d\\lambda=\\sum_{n=1}^\\infty\\int f_n\\,d\\lambda$.",
      "Let $S_N=\\sum_{n=1}^Nf_n$. Since $f_n\\ge0$, the partial sums $S_N$ are nonnegative and increase to $S=\\sum_nf_n$.",
      "By the Monotone Convergence Theorem, $\\int S_N\\to\\int S$. By linearity of the integral for finite sums, $\\int S_N=\\sum_{n=1}^N\\int f_n$.",
      "Taking $N\\to\\infty$ gives $\\int S=\\sum_{n=1}^\\infty\\int f_n$. (Both sides may be $+\\infty$.)",
    ),
  ],
  "zeta-prime-number-theorem": [
    fr(
      "Use the Euler product to show that $\\frac1{\\zeta(s)}=\\sum_{n=1}^\\infty\\frac{\\mu(n)}{n^s}$ for $\\mathrm{Re}(s)>1$, where $\\mu(n)=(-1)^k$ if $n$ is a product of $k$ distinct primes and $\\mu(n)=0$ if $n$ has a repeated prime factor.",
      "The Euler product gives $\\frac1{\\zeta(s)}=\\prod_p(1-p^{-s})$, which converges absolutely for $\\mathrm{Re}(s)>1$.",
      "Expand the product: choosing either $1$ or $-p^{-s}$ from each factor, the term from a finite set of distinct primes $p_1,\\dots,p_k$ is $(-1)^kp_1^{-s}\\cdots p_k^{-s}=\\frac{(-1)^k}{n^s}$ with $n=p_1\\cdots p_k$.",
      "By unique factorization, each squarefree $n$ arises exactly once, and no term arises for $n$ with repeated primes. So the product equals $\\sum\\frac{\\mu(n)}{n^s}$.",
    ),
    fr(
      "Explain, using the Euler product for $\\zeta(2)$, why the density of squarefree integers is $\\frac6{\\pi^2}$.",
      "An integer is squarefree when no $p^2$ divides it. For a given prime $p$, the density of integers not divisible by $p^2$ is $1-\\frac1{p^2}$.",
      "Heuristically the divisibility conditions for different primes are independent (by the Chinese Remainder Theorem), so the density is $\\prod_p\\left(1-\\frac1{p^2}\\right)$, which is $\\frac1{\\zeta(2)}$ by the Euler product.",
      "Since $\\zeta(2)=\\frac{\\pi^2}6$, the density is $\\frac6{\\pi^2}\\approx0.608$. A rigorous proof counts squarefree numbers up to $x$ with a Mobius sum and obtains $\\frac6{\\pi^2}x+O(\\sqrt x)$.",
    ),
  ],
  "sylow-theorems": [
    fr(
      "Prove that every group of order $45$ has a normal Sylow $3$-subgroup, and also a normal Sylow $5$-subgroup.",
      "Write $45=3^2\\cdot5$. By Sylow III, $n_3$ divides $5$ and $n_3\\equiv1\\pmod3$. The divisors of $5$ are $1$ and $5$, and $5\\equiv2\\pmod3$, so $n_3=1$.",
      "Similarly $n_5$ divides $9$ and $n_5\\equiv1\\pmod5$. The divisors of $9$ are $1,3,9$, and only $1$ is congruent to $1$ mod $5$, so $n_5=1$.",
      "A Sylow subgroup that is the only one of its order is normal (conjugates of it are also Sylow subgroups). So both Sylow subgroups are normal.",
    ),
    fr(
      "Prove that no group of order $200$ is simple.",
      "Write $200=2^3\\cdot5^2$. By Sylow III, $n_5$ divides $8$ and $n_5\\equiv1\\pmod5$.",
      "The divisors of $8$ are $1,2,4,8$, and the only one that is $1$ modulo $5$ is $1$. So there is exactly one Sylow $5$-subgroup.",
      "It is therefore normal, and it is a proper nontrivial subgroup (of order $25$). So the group is not simple.",
    ),
  ],
});
