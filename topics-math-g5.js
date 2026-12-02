// Built-in topics (Mathematics, graduate, Abstract algebra, part 3): tensor products; Noetherian rings.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "tensor-products-universal-property-extension-of-scalars-right-exactness-hom-tensor-adjunction-kronecker-product",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Tensor Products: The Universal Property, Extension of Scalars, Right Exactness, Hom-Tensor Adjunction and the Kronecker Product",
      keywords: ["universal property of the tensor product bilinear maps", "z mod m tensor z mod n equals z mod gcd", "tensor product of vector spaces dimension mn", "kronecker product of matrices determinant and trace", "extension of scalars and complexification", "c tensor over r of c is c times c", "tensor product is right exact not left exact", "hom tensor adjunction", "pure tensors and entangled states", "q tensor z mod n is zero", "tensor product of modules over a ring", "symmetric and exterior powers"],
      intro: [
        "Linear maps from a vector space are easy to describe: pick a basis and write a matrix. **Bilinear** maps, which are linear in each of two arguments separately, are harder. The **tensor product** $M\\otimes_RN$ is the module built so that bilinear maps out of $M\\times N$ become ordinary linear maps out of $M\\otimes N$. It is the algebraic tool for multilinearity: it appears in differential forms, representation theory, quantum mechanics and changing the ring of scalars.",
        "For vector spaces the tensor product is easy ($\\dim(V\\otimes W)=\\dim V\\cdot\\dim W$), but for modules it holds surprises: $\\mathbb Z/2\\otimes\\mathbb Z/3=0$ and $\\mathbb Q\\otimes\\mathbb Z/n=0$. The right way to compute with it is not by elements but by its **universal property**.",
        "This guide gives the construction and universal property, computes tensor products of cyclic modules, shows how tensoring changes the ring of scalars, explains right exactness and the Hom-tensor adjunction, and interprets the tensor product of matrices (the Kronecker product).",
      ],
      key: [
        "**Universal property.** $M\\otimes_RN$ comes with a bilinear map $\\otimes:M\\times N\\to M\\otimes N$, $(m,n)\\mapsto m\\otimes n$, such that every bilinear $\\beta:M\\times N\\to P$ factors uniquely as $\\beta=\\tilde\\beta\\circ\\otimes$ with $\\tilde\\beta$ linear. This determines $M\\otimes N$ up to unique isomorphism.",
        "**Construction.** Take the free module on pairs $(m,n)$ and divide by the relations making $(m,n)\\mapsto m\\otimes n$ bilinear: $(m+m')\\otimes n=m\\otimes n+m'\\otimes n$, $m\\otimes(n+n')=\\cdots$, $(rm)\\otimes n=m\\otimes(rn)=r(m\\otimes n)$. Every element is a finite sum of **pure tensors** $m\\otimes n$, but not every element is a pure tensor.",
        "**Vector spaces.** If $\\{e_i\\}$ and $\\{f_j\\}$ are bases of $V$ and $W$ then $\\{e_i\\otimes f_j\\}$ is a basis of $V\\otimes W$, so $\\dim=mn$. In coordinates a tensor is a matrix $\\sum c_{ij}e_i\\otimes f_j$; it is a pure tensor iff the matrix has rank $1$. In $\\mathbb R^2\\otimes\\mathbb R^2$, $e_1\\otimes f_1+e_2\\otimes f_2$ has rank $2$: it is **entangled**.",
        "**Cyclic modules.** $\\mathbb Z/m\\otimes_{\\mathbb Z}\\mathbb Z/n\\cong\\mathbb Z/\\gcd(m,n)$. So $\\mathbb Z/4\\otimes\\mathbb Z/6\\cong\\mathbb Z/2$ and $\\mathbb Z/2\\otimes\\mathbb Z/3=0$. More generally $R/I\\otimes_RR/J\\cong R/(I+J)$, and $R\\otimes_RM\\cong M$.",
        "**Torsion dies against divisible groups.** $\\mathbb Q\\otimes_{\\mathbb Z}\\mathbb Z/n=0$: for $q\\otimes a$, write $q=n\\cdot\\frac qn$, so $q\\otimes a=\\frac qn\\otimes na=\\frac qn\\otimes0=0$.",
        "**Extension of scalars.** For a ring map $R\\to S$ and an $R$-module $M$, $S\\otimes_RM$ is an $S$-module. For a real vector space $V$ this is the complexification $V\\otimes_{\\mathbb R}\\mathbb C$: $\\mathbb R^2\\otimes\\mathbb C\\cong\\mathbb C^2$. Also $\\mathbb C\\otimes_{\\mathbb R}\\mathbb C\\cong\\mathbb C\\times\\mathbb C$ (real dimension $4$) and $R[x]\\otimes_RR[y]\\cong R[x,y]$.",
        "**Exactness.** Tensoring is **right exact**: $A\\to B\\to C\\to0$ exact gives $A\\otimes N\\to B\\otimes N\\to C\\otimes N\\to0$ exact, but injections need not stay injective. Tensoring the injection $\\mathbb Z\\xrightarrow{2}\\mathbb Z$ with $\\mathbb Z/2$ gives the zero map $\\mathbb Z/2\\xrightarrow0\\mathbb Z/2$, which is not injective. Modules for which tensoring preserves injections are called **flat**.",
        "**Hom-tensor adjunction.** $\\operatorname{Hom}_R(M\\otimes_RN,P)\\cong\\operatorname{Hom}_R(M,\\operatorname{Hom}_R(N,P))$: a bilinear map is the same as a linear map into a space of linear maps (currying).",
        "**Kronecker product.** If $A$ ($m\\times m$) and $B$ ($n\\times n$) represent maps on $V$ and $W$, then $A\\otimes B$ represents the tensor map on $V\\otimes W$: block matrix with blocks $a_{ij}B$. $\\operatorname{tr}(A\\otimes B)=\\operatorname{tr}A\\operatorname{tr}B$, $\\det(A\\otimes B)=(\\det A)^n(\\det B)^m$, and eigenvalues are the products $\\lambda_i\\mu_j$. For $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$, $B=\\operatorname{diag}(1,2,3)$: trace $5\\cdot6=30$ and $\\det=(-2)^3\\cdot6^2=-288$.",
      ],
      theory: [
        "**Uniqueness from the universal property.** If $(T,\\tau)$ and $(T',\\tau')$ both satisfy the property, each factors the other's bilinear map through itself, and the composites are identities by the uniqueness clause. The same argument works for any object defined by a universal property.",
        "**Why $R/I\\otimes R/J\\cong R/(I+J)$.** A bilinear map out of $R/I\\times R/J$ is determined by the image of $(\\bar1,\\bar1)$, an element $p\\in P$ that must be killed by both $I$ and $J$, hence by $I+J$. So bilinear maps correspond to elements of $P$ killed by $I+J$, which is exactly the set of linear maps out of $R/(I+J)$. By the universal property $R/I\\otimes R/J\\cong R/(I+J)$.",
        "**Right exactness from adjunction.** Since $-\\otimes N$ is left adjoint to $\\operatorname{Hom}(N,-)$, it preserves cokernels (colimits). Left adjoints are right exact; right adjoints like $\\operatorname{Hom}(N,-)$ are left exact. The failure of the other side of exactness is measured by $\\operatorname{Tor}$ and $\\operatorname{Ext}$.",
        "**Dimension count.** A bilinear map on bases is determined by its values on pairs $(e_i,f_j)$, giving an arbitrary choice of $mn$ values. A linear map on a space with basis $\\{e_i\\otimes f_j\\}$ has the same freedom, so $\\dim(V\\otimes W)=mn$.",
        "**Rank of a tensor and entanglement.** A tensor in $V\\otimes W$ corresponds to a matrix; it is a pure (product) tensor iff the matrix has rank $1$. In quantum mechanics the state space of two systems is $V\\otimes W$ and a state is entangled iff it is not a pure tensor (e.g. the Bell state $\\frac1{\\sqrt2}(e_1\\otimes f_1+e_2\\otimes f_2)$).",
      ],
      proofs: [
        "**$\\mathbb Z/4\\otimes\\mathbb Z/6$.** Generated by $\\bar1\\otimes\\bar1$. Since $4(\\bar1\\otimes\\bar1)=\\bar4\\otimes\\bar1=0$ and $6(\\bar1\\otimes\\bar1)=\\bar1\\otimes\\bar6=0$, and $2=6-4$ is a combination of these, $2(\\bar1\\otimes\\bar1)=0$. The map $(a,b)\\mapsto ab\\bmod2$ is bilinear, so the element $\\bar1\\otimes\\bar1\\ne0$. Hence the tensor product is $\\mathbb Z/2$ (order $2=\\gcd(4,6)$).",
        "**$\\mathbb Z/2\\otimes\\mathbb Z/3=0$.** The module is generated by $\\bar1\\otimes\\bar1$, which is killed by $2$ (since $2\\bar1=0$ in $\\mathbb Z/2$) and by $3$ (since $3\\bar1=0$ in $\\mathbb Z/3$), hence by $1=3-2$. So $\\bar1\\otimes\\bar1=0$ and the whole tensor product is $0$. Equivalently $\\gcd(2,3)=1$ and $\\mathbb Z/1=0$.",
        "**$\\mathbb C\\otimes_{\\mathbb R}\\mathbb C\\cong\\mathbb C\\times\\mathbb C$.** Real dimension $2\\cdot2=4$. The map $z\\otimes w\\mapsto(zw,z\\bar w)$ is $\\mathbb R$-bilinear, hence defines a ring homomorphism to $\\mathbb C\\times\\mathbb C$ (real dimension $4$). It sends $1\\otimes1\\mapsto(1,1)$ and $i\\otimes1-1\\otimes i\\mapsto(0,2i)$, so it is surjective, hence an isomorphism by dimensions. It reflects $\\mathbb C=\\mathbb R[x]/(x^2+1)$ and $x^2+1$ splits over $\\mathbb C$.",
        "**Failure of left exactness.** The sequence $0\\to\\mathbb Z\\xrightarrow{2}\\mathbb Z\\to\\mathbb Z/2\\to0$ is exact. Tensor with $\\mathbb Z/2$: $\\mathbb Z/2\\xrightarrow{2=0}\\mathbb Z/2\\to\\mathbb Z/2\\to0$. The first map is zero, not injective, so exactness on the left is lost; the kernel $\\mathbb Z/2$ is $\\operatorname{Tor}_1(\\mathbb Z/2,\\mathbb Z/2)$.",
        "**Kronecker determinant.** $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$ ($\\det=-2$, trace $5$), $B=\\operatorname{diag}(1,2,3)$ ($\\det=6$, trace $6$). $A\\otimes B$ is $6\\times6$ with trace $30$ and determinant $(-2)^3\\cdot6^2=-8\\cdot36=-288$, confirmed by direct computation.",
        "**An entangled tensor.** $T=e_1\\otimes f_1+e_2\\otimes f_2$ corresponds to the identity matrix, of rank $2$. If it were a pure tensor $u\\otimes v$ its matrix would be $uv^T$ of rank $1$. So it is not a pure tensor.",
      ],
      example: [
        "**Quantum mechanics.** Composite systems live in the tensor product of the component spaces; entanglement, the source of quantum computing's power, is the existence of non-pure tensors.",
        "**Representation theory and geometry.** The tensor product of representations gives new representations, and tensor powers build exterior and symmetric powers: differential forms live in $\\Lambda^k$ (of dimension $\\binom nk$, e.g. $\\Lambda^2(\\mathbb R^4)$ has dimension $6$), and $\\operatorname{Sym}^2(\\mathbb R^3)$ has dimension $6$.",
        "**Changing coefficients.** Tensoring with $\\mathbb Q$ turns an abelian group into a vector space and kills torsion; tensoring with $\\mathbb F_p$ reduces a $\\mathbb Z$-module mod $p$. Complexification lets us find eigenvalues of real matrices.",
      ],
      mistakes: [
        "Thinking every element of $M\\otimes N$ is a pure tensor $m\\otimes n$; general elements are sums.",
        "Assuming $m\\otimes n=0$ forces $m=0$ or $n=0$. In $\\mathbb Z/2\\otimes\\mathbb Z/3$ we have $\\bar1\\otimes\\bar1=0$ although neither factor is zero, and $\\mathbb Q\\otimes\\mathbb Z/n=0$ although both modules are nonzero.",
        "Assuming tensoring preserves injections. It is only right exact (use flat modules).",
        "Forgetting which ring the tensor is over: $\\mathbb C\\otimes_{\\mathbb R}\\mathbb C$ is $4$-dimensional over $\\mathbb R$, while $\\mathbb C\\otimes_{\\mathbb C}\\mathbb C=\\mathbb C$.",
        "Confusing the Kronecker product $A\\otimes B$ (size $mn\\times mn$) with the ordinary product $AB$.",
      ],
      formulas: [
        "$\\dim(V\\otimes W)=\\dim V\\cdot\\dim W$",
        "$\\mathbb Z/m\\otimes\\mathbb Z/n\\cong\\mathbb Z/\\gcd(m,n)$; $R/I\\otimes R/J\\cong R/(I+J)$",
        "$\\operatorname{Hom}(M\\otimes N,P)\\cong\\operatorname{Hom}(M,\\operatorname{Hom}(N,P))$",
        "$\\operatorname{tr}(A\\otimes B)=\\operatorname{tr}A\\operatorname{tr}B$; $\\det(A\\otimes B)=(\\det A)^n(\\det B)^m$",
        "$\\dim\\Lambda^kV=\\binom nk$; $\\dim\\operatorname{Sym}^kV=\\binom{n+k-1}k$",
      ],
      deep: {
        intro: [
          "**Tor and Ext.** The derived functors of $\\otimes$ and $\\operatorname{Hom}$ measure the failure of exactness. $\\operatorname{Tor}_1(\\mathbb Z/m,\\mathbb Z/n)\\cong\\mathbb Z/\\gcd(m,n)$ and the Universal Coefficient Theorem in topology uses them to relate homology with different coefficients.",
          "**Tensor algebra and Clifford algebras.** The tensor algebra $T(V)=\\bigoplus V^{\\otimes k}$ is the free algebra on $V$; quotienting by relations gives the symmetric algebra (polynomials), the exterior algebra (alternating forms) and Clifford algebras (used for spinors).",
          "**Tensors in physics and geometry.** A tensor of type $(p,q)$ is an element of $V^{\\otimes p}\\otimes(V^*)^{\\otimes q}$; the metric, curvature and stress-energy are tensor fields.",
        ],
        key: [
          "**Tor and Ext** measure failure of exactness.",
          "**Tensor algebra** is free; symmetric, exterior, Clifford are quotients.",
          "**Tensor fields** carry geometry and physics.",
        ],
        example: [
          "**Torsion.** $\\operatorname{Tor}_1(\\mathbb Z/2,\\mathbb Z/2)=\\mathbb Z/2$, matching the kernel found above.",
          "**Symmetric algebra.** $\\operatorname{Sym}(V)$ is the polynomial ring $k[x_1,\\dots,x_n]$ for $\\dim V=n$.",
          "**Metric tensor.** $g_{ij}$ is a $(0,2)$ tensor: a bilinear form $V\\times V\\to\\mathbb R$.",
        ],
        mistakes: [
          "Ignoring $\\operatorname{Tor}$ when tensoring a sequence.",
          "Confusing symmetric power with tensor power.",
          "Treating tensor indices as just arrays rather than transformation rules.",
        ],
        formulas: [
          "$\\operatorname{Tor}_1(\\mathbb Z/m,\\mathbb Z/n)=\\mathbb Z/\\gcd(m,n)$",
          "$T(V)=\\bigoplus_kV^{\\otimes k}$",
          "type $(p,q)$: $V^{\\otimes p}\\otimes(V^*)^{\\otimes q}$",
        ],
      },
      quiz: [
        mc("Basics", "The tensor product $M\\otimes N$ is built so that bilinear maps $M\\times N\\to P$ correspond to", "linear maps $M\\otimes N\\to P$", ["linear maps $M\\to P$", "ring homomorphisms", "isomorphisms"], "The universal property."),
        mc("Basics", "If $\\dim V=2$ and $\\dim W=3$ then $\\dim(V\\otimes W)$ is", "$6$", ["$5$", "$2$", "$9$"], "$mn$."),
        mc("Key ideas", "$\\mathbb Z/4\\otimes_{\\mathbb Z}\\mathbb Z/6$ is", "$\\mathbb Z/2$", ["$\\mathbb Z/12$", "$\\mathbb Z/24$", "$0$"], "$\\mathbb Z/\\gcd(4,6)$."),
        mc("Key ideas", "A tensor in $V\\otimes W$ is a pure tensor exactly when its matrix has", "rank $1$", ["rank $2$", "full rank", "zero trace"], "Entangled means rank at least $2$."),
        mc("Worked examples", "$\\mathbb Q\\otimes_{\\mathbb Z}\\mathbb Z/n$ is", "$0$", ["$\\mathbb Q$", "$\\mathbb Z/n$", "$\\mathbb Q/n$"], "$q\\otimes a=\\frac qn\\otimes na=0$."),
        mc("Worked examples", "$\\mathbb C\\otimes_{\\mathbb R}\\mathbb C$ has real dimension", "$4$ (it is isomorphic to $\\mathbb C\\times\\mathbb C$)", ["$2$", "$1$", "$8$"], "$2\\cdot2$."),
        mc("Worked examples", "For $A$ of size $2\\times2$ with $\\det A=-2$ and $B=\\operatorname{diag}(1,2,3)$, $\\det(A\\otimes B)$ is", "$-288$", ["$-12$", "$288$", "$-36$"], "$(-2)^3\\cdot6^2$.", true),
        mc("Theory and proofs", "Tensoring with a fixed module is", "right exact but not always left exact", ["left exact but not right exact", "always exact", "never exact"], "It is a left adjoint."),
        mc("Theory and proofs", "The Hom-tensor adjunction says $\\operatorname{Hom}(M\\otimes N,P)\\cong$", "$\\operatorname{Hom}(M,\\operatorname{Hom}(N,P))$", ["$\\operatorname{Hom}(M,P)\\otimes N$", "$\\operatorname{Hom}(N,P)\\oplus M$", "$M\\otimes\\operatorname{Hom}(N,P)$"], "Currying."),
        mc("Theory and proofs", "$R/I\\otimes_RR/J$ is isomorphic to", "$R/(I+J)$", ["$R/(I\\cap J)$", "$R/IJ$", "$R/I\\times R/J$"], "Elements killed by both are killed by $I+J$.", true),
        mc("Common mistakes", "Every element of $M\\otimes N$ is", "a finite sum of pure tensors", ["a pure tensor", "of the form $m\\otimes m$", "zero or a unit"], "Pure tensors only span."),
        mc("Common mistakes", "Tensoring the injection $\\mathbb Z\\xrightarrow2\\mathbb Z$ with $\\mathbb Z/2$ gives", "the zero map, which is not injective", ["an isomorphism", "an injection", "a surjection onto $\\mathbb Z$"], "So $\\mathbb Z/2$ is not flat.", true),
        mc("Common mistakes", "The ring over which the tensor is taken matters, because", "$\\mathbb C\\otimes_{\\mathbb R}\\mathbb C$ and $\\mathbb C\\otimes_{\\mathbb C}\\mathbb C$ differ", ["it never matters", "only fields matter", "tensors are always over $\\mathbb Z$"], "Dimension $4$ versus $1$ over the respective fields."),
        mc("Quick reference", "The trace of the Kronecker product $A\\otimes B$ is", "$\\operatorname{tr}A\\cdot\\operatorname{tr}B$", ["$\\operatorname{tr}A+\\operatorname{tr}B$", "$\\operatorname{tr}(AB)$", "$\\det A\\det B$"], "Eigenvalues multiply."),
        mc("Quick reference", "A module $N$ for which $-\\otimes N$ preserves injections is called", "flat", ["free", "torsion", "projective only"], "$\\mathbb Z/2$ is not flat; $\\mathbb Q$ is."),
      ],
    },
    {
      id: "noetherian-rings-ascending-chain-condition-hilbert-basis-theorem-primary-decomposition-nakayama-lemma",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Noetherian Rings: The Ascending Chain Condition, the Hilbert Basis Theorem, Primary Decomposition and Nakayama's Lemma",
      keywords: ["noetherian ring ascending chain condition on ideals", "hilbert basis theorem proof leading coefficients", "every ideal is finitely generated", "noetherian modules and exact sequences", "primary decomposition of ideals", "lasker noether theorem", "nakayama lemma", "non noetherian ring polynomial ring in infinitely many variables", "krull principal ideal theorem", "x squared x y as an intersection of primary ideals", "noetherian induction", "finitely generated algebras over a field are noetherian"],
      intro: [
        "A ring is **Noetherian**, named after Emmy Noether, if its ideals cannot keep growing forever: every ascending chain $I_1\\subseteq I_2\\subseteq I_3\\subseteq\\cdots$ is eventually constant. Equivalently, **every ideal is finitely generated**. This is a finiteness condition, and it turns out to be exactly the right one: nearly all rings that arise in algebraic geometry and number theory are Noetherian, and it makes induction arguments available.",
        "The **Hilbert basis theorem** shows the condition is inherited by polynomial rings: if $R$ is Noetherian, so is $R[x]$. Hence $k[x_1,\\dots,x_n]$ and $\\mathbb Z[x_1,\\dots,x_n]$ are Noetherian, and so is every ring finitely generated over them. The consequences are far-reaching: every algebraic set is cut out by finitely many equations, every ideal has a **primary decomposition** (a generalization of prime factorization of integers), and Nakayama's lemma lets one pass from local to global information.",
        "This guide proves the equivalent forms of the Noetherian condition, proves the Hilbert basis theorem, extends the idea to modules, works a primary decomposition, and states Nakayama's lemma and Krull's theorems.",
      ],
      key: [
        "**Three equivalent conditions.** For a ring $R$: (1) ascending chain condition (ACC) on ideals; (2) every nonempty set of ideals has a maximal element; (3) every ideal is finitely generated. $R$ is **Noetherian** if these hold.",
        "**Examples.** Fields, $\\mathbb Z$, every PID (each ideal is principal), $k[x_1,\\dots,x_n]$, $\\mathbb Z[x]$, quotients of Noetherian rings, localizations. In $\\mathbb Z$, the chain $(60)\\subset(12)\\subset(6)\\subset(2)$ stops, since an integer has finitely many divisors.",
        "**A non-example.** $k[x_1,x_2,x_3,\\dots]$ in infinitely many variables: the chain $(x_1)\\subset(x_1,x_2)\\subset(x_1,x_2,x_3)\\subset\\cdots$ never stabilizes, and the ideal $(x_1,x_2,\\dots)$ is not finitely generated.",
        "**Hilbert basis theorem.** If $R$ is Noetherian then $R[x]$ is Noetherian. Hence every ideal of $k[x_1,\\dots,x_n]$ is finitely generated, so every algebraic set $V(I)$ is the common zero set of finitely many polynomials.",
        "**Noetherian modules.** A module is Noetherian if its submodules satisfy ACC. In a short exact sequence $0\\to A\\to B\\to C\\to0$, $B$ is Noetherian iff $A$ and $C$ are. So a finitely generated module over a Noetherian ring is Noetherian, and every submodule of $R^n$ is finitely generated.",
        "**Primary decomposition.** In a Noetherian ring every proper ideal is a finite intersection of **primary ideals** (ideals $Q$ where $ab\\in Q$, $a\\notin Q$ implies $b^n\\in Q$ for some $n$). In $\\mathbb Z$ this is factorization: $(12)=(4)\\cap(3)$. In $k[x,y]$: $(x^2,xy)=(x)\\cap(x^2,y)$.",
        "**Embedded components.** The ideal $(x^2,xy)$ has radical $(x)$ but the decomposition above has a second component $(x^2,y)$ with radical $(x,y)$ (the origin): geometrically the $y$-axis plus an **embedded point** at the origin that does not appear as a separate set but is detected by the algebra.",
        "**Nakayama's lemma.** If $M$ is a finitely generated $R$-module, $I$ an ideal contained in the Jacobson radical (for a local ring, the maximal ideal $\\mathfrak m$) and $IM=M$, then $M=0$. Consequence: generators of $M/\\mathfrak mM$ lift to generators of $M$, so the minimal number of generators is $\\dim_k M/\\mathfrak mM$.",
        "**Krull's principal ideal theorem.** In a Noetherian ring, a minimal prime over a principal ideal $(f)$ has height at most $1$; more generally, a prime minimal over $n$ elements has height at most $n$. This is the algebraic form of 'one equation cuts the dimension by at most one'.",
      ],
      theory: [
        "**Equivalence of (1), (2), (3).** (1)$\\Rightarrow$(3): if $I$ is not finitely generated, choose $a_1\\in I$, then $a_2\\in I\\setminus(a_1)$, then $a_3\\in I\\setminus(a_1,a_2)$, and so on, giving a strictly increasing chain, contradicting ACC. (3)$\\Rightarrow$(1): the union $\\bigcup I_n$ of a chain is an ideal, so it is generated by finitely many elements, all of which lie in some $I_N$, so $I_n=I_N$ for $n\\ge N$. (1)$\\Leftrightarrow$(2): a nonempty set with no maximal element yields an infinite strictly increasing chain.",
        "**Proof of the Hilbert basis theorem.** Let $I\\subseteq R[x]$ be an ideal. For each $d$ let $L_d$ be the set of leading coefficients of degree-$d$ polynomials in $I$ (plus $0$); these are ideals of $R$ with $L_d\\subseteq L_{d+1}$ (multiply by $x$). By ACC they stabilize from some $d=N$ on, and each $L_d$ is finitely generated. Choose polynomials in $I$ realizing the generators of $L_0,\\dots,L_N$. These finitely many polynomials generate $I$: an element of $I$ of minimal degree not in the ideal they generate can have its leading term cancelled by a combination of them, giving a smaller-degree element of $I$ outside the ideal, a contradiction.",
        "**Quotients and localizations.** If $R$ is Noetherian and $I$ an ideal, chains of ideals in $R/I$ correspond to chains in $R$ containing $I$, so $R/I$ is Noetherian. Hence every finitely generated algebra over a field (a quotient of $k[x_1,\\dots,x_n]$) is Noetherian.",
        "**Existence of primary decomposition.** Call an ideal irreducible if it is not an intersection of two strictly larger ideals. In a Noetherian ring every ideal is a finite intersection of irreducible ideals (otherwise take a maximal counterexample, which is a proper intersection of larger ideals, each of which is a finite intersection, a contradiction: **Noetherian induction**). Irreducible ideals in a Noetherian ring are primary.",
        "**Proof of Nakayama.** Let $m_1,\\dots,m_n$ generate $M$ and suppose $IM=M$. Write $m_n=\\sum a_im_i$ with $a_i\\in I$ so $(1-a_n)m_n\\in\\sum_{i<n}Rm_i$. Since $a_n$ lies in the Jacobson radical, $1-a_n$ is a unit, so $m_n$ lies in the span of the others and $M$ has $n-1$ generators. Induct to get $M=0$.",
      ],
      proofs: [
        "**ACC in $\\mathbb Z$.** An ascending chain $(a_1)\\subseteq(a_2)\\subseteq\\cdots$ means $a_{n+1}\\mid a_n$; the absolute values form a decreasing sequence of positive integers (or the chain is zero), so it stops. Every ideal $(a)$ is principal, hence finitely generated.",
        "**A non-Noetherian chain.** In $k[x_1,x_2,\\dots]$, $x_{n+1}\\notin(x_1,\\dots,x_n)$ since every element of that ideal has all its monomials involving some $x_i$ with $i\\le n$. So $(x_1)\\subsetneq(x_1,x_2)\\subsetneq\\cdots$ is strictly increasing forever.",
        "**$(x^2,xy)=(x)\\cap(x^2,y)$.** An element $xf$ of $(x)$ lies in $(x^2,y)$ iff $xf\\equiv0\\bmod(x^2,y)$. In $k[x,y]/(x^2,y)$ (basis $1,x$) multiplication by $x$ kills exactly the classes with zero constant term, so $f$ must lie in $(x,y)$. Hence $(x)\\cap(x^2,y)=x\\cdot(x,y)=(x^2,xy)$. The component $(x)$ is prime, and $(x^2,y)$ is primary with radical $(x,y)$.",
        "**$(12)$ in $\\mathbb Z$.** $(12)=(4)\\cap(3)$ where $(4)=(2^2)$ and $(3)$ are primary (prime-power ideals) with radicals $(2)$ and $(3)$. Primary decomposition is prime factorization of integers rephrased as ideals.",
        "**Hilbert basis in action.** The ideal $I=(x^2+y^2-1,\\ x^3-y,\\ xy-1)\\subseteq\\mathbb Q[x,y]$ is generated by three polynomials by definition. The theorem guarantees even the ideal of *all* polynomials vanishing on an infinite algebraic set has a finite generating set; for instance the twisted cubic $\\{(t,t^2,t^3)\\}\\subset\\mathbb Q^3$ has ideal in $\\mathbb Q[x,y,z]$ $(y-x^2,\\ z-x^3)$, generated by two elements.",
        "**Nakayama in a local ring.** For $R=\\mathbb Z_{(p)}$ with $\\mathfrak m=(p)$ and $M$ finitely generated: if $M=pM$ then $M=0$. In particular $\\mathbb Q$ is not finitely generated over $\\mathbb Z_{(p)}$, since $\\mathbb Q=p\\mathbb Q$. If $M/pM$ is generated by one element, $M$ is cyclic.",
      ],
      example: [
        "**Algebraic geometry.** The Hilbert basis theorem says every algebraic variety is defined by finitely many equations, and the Nullstellensatz then ties ideals to geometry; Noetherian rings correspond to spaces where descending chains of closed sets stop.",
        "**Computer algebra.** Gröbner bases are a computational form of the Hilbert basis theorem: an algorithm that finds a finite generating set of nice shape, used to solve polynomial systems.",
        "**Number theory.** Rings of integers are Noetherian (indeed Dedekind), which underlies unique factorization of ideals.",
      ],
      mistakes: [
        "Assuming every subring of a Noetherian ring is Noetherian. $k[x_1,x_2,\\dots]$ sits inside the field $k(x_1,x_2,\\dots)$, which is Noetherian.",
        "Believing Noetherian means every ideal is principal. That is a PID; $k[x,y]$ is Noetherian but $(x,y)$ is not principal.",
        "Thinking a primary ideal is prime. $(4)$ in $\\mathbb Z$ is primary but not prime.",
        "Expecting primary decompositions to be unique. The minimal primes and the radicals are unique, but embedded components can vary.",
        "Applying Nakayama to a module that is not finitely generated (the lemma fails for $\\mathbb Q$ over $\\mathbb Z_{(p)}$).",
      ],
      formulas: [
        "Noetherian $\\iff$ ACC on ideals $\\iff$ every ideal finitely generated",
        "$R$ Noetherian $\\Rightarrow R[x]$ Noetherian (Hilbert basis)",
        "$0\\to A\\to B\\to C\\to0$: $B$ Noetherian $\\iff A,C$ Noetherian",
        "$I=Q_1\\cap\\cdots\\cap Q_r$, $Q_i$ primary; $\\sqrt{Q_i}$ prime",
        "Nakayama: $M$ f.g., $IM=M$, $I\\subseteq\\operatorname{Jac}(R)\\Rightarrow M=0$",
      ],
      deep: {
        intro: [
          "**Artinian rings.** The dual condition, descending chains of ideals stabilize, defines **Artinian** rings. Every Artinian ring is Noetherian (Hopkins-Levitzki) and has dimension $0$; $\\mathbb Z/n$ is Artinian but $\\mathbb Z$ is not.",
          "**Krull dimension.** The dimension of a ring is the length of the longest chain of prime ideals. $\\dim k[x_1,\\dots,x_n]=n$, matching geometric dimension; for a Noetherian local ring the dimension is finite, at most the number of generators of the maximal ideal.",
          "**Regular local rings and the Cohen structure.** A Noetherian local ring is regular if $\\mathfrak m$ is generated by $\\dim R$ elements, the algebraic version of a smooth point.",
        ],
        key: [
          "**Artinian:** descending chains stop; Artinian implies Noetherian.",
          "**Krull dimension:** longest chain of primes.",
          "**Regular local ring:** the algebraic form of a smooth point.",
        ],
        example: [
          "**Artinian example.** $\\mathbb Z/12$ has finitely many ideals, so it satisfies both chain conditions.",
          "**Dimension.** $(0)\\subset(x)\\subset(x,y)$ is a maximal chain of primes in $k[x,y]$, of length $2$.",
          "**Singular point.** $k[x,y]/(y^2-x^3)$ at the origin is not regular: $\\mathfrak m=(x,y)$ needs two generators but the dimension is $1$.",
        ],
        mistakes: [
          "Assuming Noetherian rings have finite dimension. There are Noetherian rings of infinite Krull dimension (Nagata).",
          "Thinking Artinian is the same as Noetherian.",
          "Confusing the dimension of a ring with the number of its variables when the ring is a quotient.",
        ],
        formulas: [
          "Artinian $\\Rightarrow$ Noetherian, $\\dim=0$",
          "$\\dim k[x_1,\\dots,x_n]=n$",
          "regular: $\\dim_k\\mathfrak m/\\mathfrak m^2=\\dim R$",
        ],
      },
      quiz: [
        mc("Basics", "A ring is Noetherian if", "every ascending chain of ideals is eventually constant", ["every ideal is principal", "every element is a unit", "it has only finitely many ideals"], "Equivalently every ideal is finitely generated."),
        mc("Basics", "Which ring is not Noetherian?", "$k[x_1,x_2,x_3,\\dots]$", ["$\\mathbb Z$", "$k[x,y]$", "$\\mathbb Z[x]$"], "The chain $(x_1)\\subset(x_1,x_2)\\subset\\cdots$ never stops."),
        mc("Key ideas", "The Hilbert basis theorem says that if $R$ is Noetherian then", "$R[x]$ is Noetherian", ["$R$ is a PID", "$R[x]$ is a PID", "$R$ is a field"], "So $k[x_1,\\dots,x_n]$ is Noetherian."),
        mc("Key ideas", "A primary decomposition writes an ideal as", "a finite intersection of primary ideals", ["a product of units", "a sum of primes", "an infinite union"], "Generalizes factoring integers."),
        mc("Worked examples", "In $\\mathbb Z$, the ideal $(12)$ is the intersection", "$(4)\\cap(3)$", ["$(2)\\cap(6)$", "$(3)\\cap(5)$", "$(4)\\cap(6)$"], "$4=2^2$ and $3$ are prime powers."),
        mc("Worked examples", "$(x^2,xy)$ in $k[x,y]$ equals", "$(x)\\cap(x^2,y)$", ["$(x)\\cap(y)$", "$(x^2)\\cap(y)$", "$(x,y)^2$"], "It has an embedded component at the origin."),
        mc("Worked examples", "The twisted cubic $(t,t^2,t^3)$ has ideal generated by", "$y-x^2$ and $z-x^3$", ["$xyz$", "$x^2+y^2+z^2$", "$z-xy-1$"], "Finitely many generators, as guaranteed.", true),
        mc("Theory and proofs", "In the Hilbert basis proof one considers", "the ideals of leading coefficients $L_d$ of degree-$d$ elements of $I$", ["the roots of elements of $I$", "the constant terms of $I$", "the derivatives"], "They form an ascending chain that stabilizes."),
        mc("Theory and proofs", "If $0\\to A\\to B\\to C\\to0$ is exact and $A,C$ are Noetherian modules then", "$B$ is Noetherian", ["$B$ is free", "$B$ is zero", "$B$ is Artinian"], "Chains in $B$ split into chains in $A$ and $C$."),
        mc("Theory and proofs", "Nakayama's lemma needs the module to be", "finitely generated", ["free", "a field", "torsion-free"], "It fails for $\\mathbb Q$ over $\\mathbb Z_{(p)}$.", true),
        mc("Common mistakes", "A primary ideal is", "not necessarily prime ($(4)\\subset\\mathbb Z$)", ["always prime", "always maximal", "always principal"], "Only its radical is prime."),
        mc("Common mistakes", "Noetherian does not mean principal: in $k[x,y]$ the ideal $(x,y)$ is", "finitely generated but not principal", ["principal", "not finitely generated", "zero"], "$k[x,y]$ is not a PID."),
        mc("Common mistakes", "Primary decompositions are unique in", "their minimal primes (embedded components may vary)", ["every detail", "nothing", "their number only"], "Lasker-Noether uniqueness statement.", true),
        mc("Quick reference", "A quotient of a Noetherian ring is", "Noetherian", ["Artinian", "a field", "a PID"], "Chains in $R/I$ lift to chains in $R$."),
        mc("Quick reference", "Every Artinian ring is", "Noetherian", ["a field", "a PID", "infinite"], "Hopkins-Levitzki."),
      ],
    },
  );

  // ---- Tensor products: the pure-tensor grid; the gcd table. ----
  const tensorGrid = (() => {
    const ox = 80; const oy = 44; const w = 66; const h = 28;
    let inner = text(240, 14, "R^2 tensor R^3: basis e_i x f_j (6 elements)", label("fg-ta", "middle", 12));
    ["f1", "f2", "f3"].forEach((f, j) => { inner += text(ox + j * w + w / 2, oy - 6, f, label("fg-tm", "middle", 11)); });
    ["e1", "e2"].forEach((e, i) => { inner += text(ox - 8, oy + i * h + 19, e, label("fg-tm", "end", 11)); });
    for (let i = 0; i < 2; i += 1) { for (let j = 0; j < 3; j += 1) { const diag = i === j; inner += rect(ox + j * w + 2, oy + i * h + 2, w - 4, h - 4, diag ? "fg-fill-b" : "fg-fill-a", 3) + text(ox + j * w + w / 2, oy + i * h + 20, `e${i + 1}⊗f${j + 1}`, label(diag ? "fg-tb" : "fg-ta", "middle", 11)); } }
    inner += text(ox + 1.5 * w, oy + 2 * h + 26, "a tensor = a 2 x 3 matrix of coefficients", label("fg-t", "middle", 11));
    inner += text(ox + 1.5 * w, oy + 2 * h + 46, "pure tensor = rank 1; e1 x f1 + e2 x f2 has rank 2: entangled", label("fg-tc", "middle", 10));
    inner += text(400, 56, "dimension = 2 x 3", label("fg-tb", "middle", 11)) + text(400, 76, "= 6", label("fg-tb", "middle", 11));
    return FG.svg(inner, "A 2 by 3 grid of basis tensors e_i tensor f_j for the tensor product of R squared and R cubed, giving dimension 6; a general tensor is a 2 by 3 matrix of coefficients, a pure tensor has rank 1, and the sum e1 tensor f1 plus e2 tensor f2 has rank 2 and is entangled", { w: 480, h: 176 });
  })();
  const gcdTable = (() => {
    const ns = [2, 3, 4, 6]; const g = (a, b) => (b ? g(b, a % b) : a);
    const ox = 140; const oy = 48; const w = 52; const h = 26;
    let inner = text(240, 14, "Z/m tensor Z/n = Z/gcd(m, n)", label("fg-ta", "middle", 12));
    ns.forEach((n, j) => { inner += text(ox + j * w + w / 2, oy - 6, `Z/${n}`, label("fg-tm", "middle", 10)); });
    ns.forEach((m, i) => {
      inner += text(ox - 8, oy + i * h + 19, `Z/${m}`, label("fg-tm", "end", 10));
      ns.forEach((n, j) => { const d = g(m, n); const zero = d === 1; inner += rect(ox + j * w + 2, oy + i * h + 2, w - 4, h - 4, zero ? "fg-fill-c" : "fg-fill-a", 3) + text(ox + j * w + w / 2, oy + i * h + 19, zero ? "0" : `Z/${d}`, label(zero ? "fg-tc" : "fg-ta", "middle", 11)); });
    });
    inner += text(400, 60, "coprime: 0", label("fg-tc", "middle", 10)) + text(400, 84, "Z/4 x Z/6 = Z/2", label("fg-tb", "middle", 10)) + text(400, 108, "Z/6 x Z/6 = Z/6", label("fg-t", "middle", 10));
    return FG.svg(inner, "A multiplication table of tensor products of cyclic groups Z/2, Z/3, Z/4 and Z/6: each entry is Z over the gcd of the two orders, with zero for coprime orders such as Z/2 tensor Z/3, Z/4 tensor Z/6 equal to Z/2, and Z/6 tensor Z/6 equal to Z/6", { w: 480, h: 176 });
  })();
  FIGURES["tensor-products-universal-property-extension-of-scalars-right-exactness-hom-tensor-adjunction-kronecker-product"] = [
    { section: "Key ideas", caption: "Tensors of dimension 2 and 3 form a 6-dimensional space with basis e_i tensor f_j.", svg: tensorGrid },
    { section: "Worked examples", caption: "The tensor product of cyclic groups is the cyclic group of order the gcd; coprime orders give zero.", svg: gcdTable },
  ];

  // ---- Noetherian rings: stabilizing versus infinite chains; the embedded point. ----
  const chains = (() => {
    let inner = text(240, 14, "ascending chains of ideals", label("fg-ta", "middle", 12));
    inner += text(10, 44, "Z (Noetherian):", label("fg-tb", "start", 11));
    ["(60)", "(12)", "(6)", "(2)", "(2)", "(2)"].forEach((t, i) => { inner += rect(112 + i * 56, 30, 48, 22, i < 4 ? "fg-fill-a" : "fg-fill-c", 4) + text(136 + i * 56, 45, t, label("fg-t", "middle", 11)); if (i < 5) inner += text(112 + i * 56 + 52, 45, "⊂", label("fg-tm", "middle", 11)); });
    inner += text(360, 70, "stops: ACC holds", label("fg-tc", "middle", 10));
    inner += text(10, 104, "k[x1, x2, ...]:", label("fg-tb", "start", 11));
    ["(x1)", "(x1,x2)", "(x1,x2,x3)", "(x1,..,x4)", "...", ""].forEach((t, i) => { if (t) { inner += rect(112 + i * 62, 90, t === "..." ? 30 : 56, 22, "fg-fill-b", 4) + text(112 + i * 62 + (t === "..." ? 15 : 28), 105, t, label("fg-t", "middle", 10)); } });
    inner += text(240, 138, "never stops: (x1, x2, ...) is not finitely generated", label("fg-tb", "middle", 11));
    inner += text(240, 158, "Noetherian = every chain stops = every ideal finitely generated", label("fg-tm", "middle", 10));
    return FG.svg(inner, "Two ascending chains of ideals: in the integers (60) contained in (12) contained in (6) contained in (2) then constant, so the chain stops; in a polynomial ring in infinitely many variables (x1) contained in (x1, x2) contained in (x1, x2, x3) and so on never stops, so that ring is not Noetherian", { w: 480, h: 176 });
  })();
  const embeddedPoint = (() => {
    const ox = 180; const oy = 88;
    let inner = text(240, 14, "(x^2, xy) = (x) ∩ (x^2, y): a line plus an embedded point", label("fg-ta", "middle", 12));
    inner += line(ox - 70, oy, ox + 70, oy, "fg-axis") + line(ox, oy - 62, ox, oy + 62, "fg-b");
    inner += circle(ox, oy, 6, "fg-fill-b") + text(ox + 76, oy + 4, "x", label("fg-tm", "start", 11)) + text(ox + 6, oy - 66, "y", label("fg-tm", "start", 11));
    inner += text(ox + 10, oy - 30, "V(x): the y-axis", label("fg-tb", "start", 10)) + text(ox + 12, oy + 22, "embedded point", label("fg-tc", "start", 10));
    inner += text(390, 54, "(x) prime:", label("fg-ta", "middle", 10)) + text(390, 68, "the whole line", label("fg-ta", "middle", 10)) + text(390, 98, "(x^2, y) primary:", label("fg-tb", "middle", 10)) + text(390, 112, "the origin with", label("fg-tb", "middle", 10)) + text(390, 126, "extra thickness", label("fg-tb", "middle", 10));
    return FG.svg(inner, "A plane with the y-axis drawn as the zero set of the prime ideal (x) and a dot at the origin marking the embedded component of the primary decomposition of (x squared, x y) as the intersection of (x) and (x squared, y), whose radical is the maximal ideal (x, y)", { w: 480, h: 176 });
  })();
  FIGURES["noetherian-rings-ascending-chain-condition-hilbert-basis-theorem-primary-decomposition-nakayama-lemma"] = [
    { section: "Key ideas", caption: "In a Noetherian ring every ascending chain of ideals stops; in infinitely many variables one need not.", svg: chains },
    { section: "Worked examples", caption: "The primary decomposition of (x^2, xy) has a prime component (a line) and an embedded component at the origin.", svg: embeddedPoint },
  ];
})();
