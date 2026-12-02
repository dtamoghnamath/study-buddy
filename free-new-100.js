// Free-response questions for guides added after the first library (batch 100: mathematics, graduate, Representation theory).

(() => {
  Object.assign(FREE_RESPONSE, {
    "representations-of-finite-groups-maschke-theorem-schur-lemma-irreducibles-and-the-regular-representation": [
      fr(
        "(a) State Maschke's theorem and prove it by averaging. (b) Find the dimensions of the irreducibles of $S_3$ and $S_4$. (c) Give a counterexample to Maschke in characteristic $p$.",
        "**(a)** If $\\operatorname{char}k\\nmid|G|$, every invariant subspace has an invariant complement. Take any projection $P:V\\to W$ and set $\\tilde P=\\frac1{|G|}\\sum\\rho(g)P\\rho(g)^{-1}$: it is equivariant, equals $1$ on $W$, and its kernel is the invariant complement.",
        "**(b)** $S_3$ has $3$ classes and $1+1+4=6$: dimensions $1,1,2$. $S_4$ has $5$ classes and $1+1+4+9+9=24$: dimensions $1,1,2,3,3$.",
        "**(c)** $\\mathbb Z/2$ acting on $\\mathbb F_2^2$ by $\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$ has the unique invariant line $\\langle e_1\\rangle$ with no complement; averaging needs division by $|G|=2=0$.",
      ),
      fr(
        "(a) State Schur's lemma and deduce that irreducibles of abelian groups over $\\mathbb C$ are one-dimensional. (b) Decompose the permutation representation of $S_3$ on $\\mathbb C^3$. (c) How many times does each irreducible occur in the regular representation?",
        "**(a)** An intertwiner between irreducibles is $0$ or an isomorphism, and over $\\mathbb C$ every endomorphism of an irreducible is a scalar. In an abelian group each $\\rho(g)$ commutes with all $\\rho(h)$, so is a scalar and every line is invariant.",
        "**(b)** $\\mathbb C^3=\\operatorname{span}(1,1,1)\\oplus\\{x_1+x_2+x_3=0\\}$: trivial plus the $2$-dimensional standard representation.",
        "**(c)** $\\dim V_i$ times: $\\mathbb C[G]\\cong\\bigoplus V_i^{\\dim V_i}$, which gives $|G|=\\sum(\\dim V_i)^2$.",
      ),
    ],
    "character-theory-orthogonality-relations-character-tables-decomposing-representations-and-frobenius-schur-indicator": [
      fr(
        "(a) Write the character table of $S_3$ and check orthogonality of std with itself and with triv. (b) Decompose the permutation character $(3,1,0)$ and $\\mathrm{std}\\otimes\\mathrm{std}$. (c) What does $\\langle\\chi,\\chi\\rangle=1$ mean?",
        "**(a)** Classes $e,(12),(123)$ of sizes $1,3,2$: triv $(1,1,1)$, sign $(1,-1,1)$, std $(2,0,-1)$. $\\langle\\mathrm{std},\\mathrm{std}\\rangle=\\frac{4+0+2}6=1$ and $\\langle\\mathrm{std},\\mathrm{triv}\\rangle=\\frac{2+0-2}6=0$.",
        "**(b)** $(3,1,0)=\\mathrm{triv}+\\mathrm{std}$ (inner products $1,0,1$). $\\mathrm{std}\\otimes\\mathrm{std}$ has character $(4,0,1)$ and equals $\\mathrm{triv}+\\mathrm{sign}+\\mathrm{std}$.",
        "**(c)** $\\langle\\chi,\\chi\\rangle=\\sum m_i^2=1$ means the representation is irreducible.",
      ),
      fr(
        "(a) Define the Frobenius-Schur indicator and compute it for $Q_8$'s $2$-dimensional representation. (b) State Burnside's lemma via characters and count necklaces of $4$ beads in $2$ colors up to rotation. (c) Do $Q_8$ and $D_4$ have the same character table?",
        "**(a)** $\\nu=\\frac1{|G|}\\sum\\chi(g^2)$. For $Q_8$: $g=\\pm1$ gives $\\chi(1)=2$ each, the six elements $\\pm i,\\pm j,\\pm k$ square to $-1$ with $\\chi(-1)=-2$: $\\nu=\\frac{4-12}8=-1$ (quaternionic).",
        "**(b)** The number of orbits is $\\dim(\\mathbb C^X)^G=\\frac1{|G|}\\sum|X^g|$. For $\\mathbb Z/4$ on colorings of $4$ beads: $\\frac{16+2+4+2}4=6$.",
        "**(c)** Yes, identical tables, but their indicators differ ($Q_8$: $-1$, $D_4$: $+1$), so the tables do not determine the group.",
      ),
    ],
    "lie-algebras-brackets-sl2-and-its-representations-killing-form-semisimplicity-and-classification": [
      fr(
        "(a) State the relations of $\\mathfrak{sl}_2$ and verify one with matrices. (b) Describe $V_n$ and its weights. (c) Decompose $V_2\\otimes V_3$.",
        "**(a)** $[h,e]=2e$, $[h,f]=-2f$, $[e,f]=h$. E.g. $he=e$ and $eh=-e$ for the standard matrices, so $[h,e]=2e$.",
        "**(b)** $V_n$ has dimension $n+1$ with $h$-weights $n,n-2,\\dots,-n$; $e$ raises and $f$ lowers by $2$; a highest weight vector has $ev_0=0$, $hv_0=nv_0$.",
        "**(c)** $V_2\\otimes V_3=V_5\\oplus V_3\\oplus V_1$ ($12=6+4+2$), by peeling off weight multiplicities $1,2,3,3,2,1$.",
      ),
      fr(
        "(a) Compute the Killing form of $\\mathfrak{sl}_2$ and conclude semisimplicity. (b) What is the Lie algebra of $SO(3)$? (c) Name the families of simple Lie algebras.",
        "**(a)** $\\operatorname{ad}h=\\operatorname{diag}(2,0,-2)$ so $K(h,h)=8$; $K(e,f)=4$; the Gram matrix has determinant $-128\\ne0$, so $K$ is nondegenerate and $\\mathfrak{sl}_2$ is semisimple.",
        "**(b)** $\\mathfrak{so}(3)=\\mathbb R^3$ with the cross product ($[L_i,L_j]=\\varepsilon_{ijk}L_k$), isomorphic to $\\mathfrak{su}(2)$.",
        "**(c)** $A_n,B_n,C_n,D_n$ and the exceptional $E_6,E_7,E_8,F_4,G_2$.",
      ),
    ],
    "representations-of-lie-groups-su2-so3-spin-peter-weyl-theorem-characters-and-weights": [
      fr(
        "(a) Give the character of $V_n$ of $SU(2)$. (b) Which $V_n$ are representations of $SO(3)$ and why? (c) Decompose $V_1\\otimes V_1$ and $V_1\\otimes V_2$.",
        "**(a)** $\\chi_n(\\theta)=e^{in\\theta}+e^{i(n-2)\\theta}+\\cdots+e^{-in\\theta}=\\dfrac{\\sin((n+1)\\theta)}{\\sin\\theta}$.",
        "**(b)** Those with $n$ even: $-I$ (the kernel of $SU(2)\\to SO(3)$) acts by $(-1)^n$, so $V_n$ factors through $SO(3)$ iff $n$ is even. The odd ones are spinors.",
        "**(c)** $V_1\\otimes V_1=V_2\\oplus V_0$ ($\\chi_1^2=\\chi_2+\\chi_0$) and $V_1\\otimes V_2=V_3\\oplus V_1$ ($6=4+2$).",
      ),
      fr(
        "(a) State the Peter-Weyl theorem and identify it for $U(1)$. (b) Why is the degeneracy of hydrogen level $n$ equal to $n^2$ (orbital)? (c) What changes for non-compact groups?",
        "**(a)** $L^2(G)=\\widehat\\bigoplus V\\otimes V^*$ over the irreducible unitary representations: matrix coefficients are an orthogonal basis. For $U(1)$ this is Fourier series in $e^{in\\theta}$.",
        "**(b)** Level $n$ carries $\\bigoplus_{\\ell=0}^{n-1}V_{2\\ell}$ under $SO(3)$, of dimension $\\sum(2\\ell+1)=n^2$ (a hidden $SO(4)$ symmetry); with spin the degeneracy is $2n^2=2,8,18$.",
        "**(c)** Nontrivial unitary irreducibles are infinite-dimensional (e.g. principal series of $SL_2(\\mathbb R)$), finite-dimensional ones are not unitary, and complete reducibility via Haar averaging fails.",
      ),
    ],
    "quiver-representations-path-algebras-gabriel-theorem-dynkin-diagrams-tits-form-and-indecomposables": [
      fr(
        "(a) List the indecomposables of $A_2$ and $A_3$. (b) State Gabriel's theorem. (c) Compute the Tits form for $A_2$ and for the Kronecker quiver.",
        "**(a)** $A_2$: $(1,0),(0,1),(1,1)$ (three). $A_3$: the six interval modules $[i,j]$ with dimension vectors $(1,0,0),(0,1,0),(0,0,1),(1,1,0),(0,1,1),(1,1,1)$.",
        "**(b)** A connected quiver has finitely many indecomposables iff its underlying graph is a Dynkin diagram $A_n,D_n,E_6,E_7,E_8$; the indecomposables correspond to the positive roots through dimension vectors.",
        "**(c)** $A_2$: $q=d_1^2+d_2^2-d_1d_2$ (positive definite, $q=1$ at the three roots). Kronecker: $q=(d_1-d_2)^2$, zero at $(1,1)$, infinite type.",
      ),
      fr(
        "(a) Show $\\operatorname{Ext}^1(S_1,S_2)\\ne0$ in $A_2$ using the Euler form. (b) Count the indecomposables of $D_4$. (c) Why do representations of the Kronecker quiver of dimension $(1,1)$ form a $\\mathbb P^1$?",
        "**(a)** $\\langle e_1,e_2\\rangle=0-1=-1$ and $\\operatorname{Hom}(S_1,S_2)=0$, so $\\dim\\operatorname{Ext}^1=1$: the non-split extension is $(1,1)$.",
        "**(b)** $12$, the number of positive roots of $D_4$ ($4+3+3+1+1$: simples, $e_0+e_i$, $e_0+e_i+e_j$, $e_0+e_1+e_2+e_3$, $2e_0+e_1+e_2+e_3$).",
        "**(c)** A representation is a pair of scalars $(a,b)\\ne(0,0)$; rescaling the two vertex spaces identifies $(a,b)$ with $(ca,cb)$, so isomorphism classes are the points $[a:b]$ of $\\mathbb P^1$.",
      ),
    ],
  });
})();
