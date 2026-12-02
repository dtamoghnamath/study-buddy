// Built-in topics (Mathematics, graduate, Representation theory, part 1): representations of finite groups;
// character theory; Lie algebras.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "representations-of-finite-groups-maschke-theorem-schur-lemma-irreducibles-and-the-regular-representation",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Representations of Finite Groups: Maschke's Theorem, Schur's Lemma, Irreducibles and the Regular Representation",
      keywords: ["representation theory", "group representation", "group representations", "group representation as a homomorphism to gl v", "maschke theorem complete reducibility", "schur lemma intertwining maps between irreducibles", "sum of squares of irreducible dimensions equals group order", "number of irreducible representations equals number of conjugacy classes", "irreducible representations of s3 and s4 and a4 dimensions", "regular representation decomposes with multiplicity equal to dimension", "permutation representation of s3 is trivial plus standard", "group algebra decomposes as a product of matrix algebras", "representations of abelian groups are one dimensional", "maschke fails in characteristic p dividing the group order", "quaternion group q8 and dihedral group d4 share a character table"],
      intro: [
        "A **representation** of a group $G$ on a vector space $V$ is a homomorphism $\\rho:G\\to GL(V)$: each group element acts as an invertible linear map, compatibly with multiplication. Representation theory studies groups by letting them act on vector spaces, converting abstract group theory into linear algebra. A symmetry of a molecule, a permutation of data, a rotation of space or a change of gauge all act linearly on the objects they move, so representations are how symmetry enters physics, chemistry, statistics and number theory.",
        "For finite groups over the complex numbers the theory is remarkably clean. **Maschke's theorem** says every representation splits into **irreducible** pieces (no invariant subspaces), **Schur's lemma** controls maps between irreducibles, and the irreducibles are counted and measured by the group: their number equals the number of conjugacy classes and the **sum of the squares of their dimensions is $|G|$**. The **regular representation** contains every irreducible, each with multiplicity equal to its dimension.",
        "This guide defines representations, proves Maschke and Schur, derives the counting results, works out the irreducibles of $S_3$ and other small groups, and explains where complete reducibility fails.",
      ],
      key: [
        "**Definition and examples.** $\\rho:G\\to GL(V)$ with $\\rho(gh)=\\rho(g)\\rho(h)$; $\\dim V$ is the degree. Examples: the trivial representation; the sign of a permutation ($S_n\\to\\{\\pm1\\}$); the **permutation representation** on $\\mathbb C^n$ (permuting basis vectors); the **regular representation** $\\mathbb C[G]$ (basis $G$, action by left multiplication); the rotation of $\\mathbb Z/n$ acting on $\\mathbb C$ by $k\\mapsto e^{2\\pi ik/n}$.",
        "**Subrepresentations and irreducibles.** A subspace $W\\subseteq V$ with $\\rho(g)W\\subseteq W$ is a subrepresentation. $V\\ne0$ is **irreducible** if it has no proper nonzero subrepresentation. A homomorphism of representations (**intertwiner**) is a linear $T$ with $T\\rho_V(g)=\\rho_W(g)T$; isomorphic representations are the same for our purposes.",
        "**Maschke's theorem.** If $G$ is finite and the field has characteristic not dividing $|G|$ (e.g. $\\mathbb C$), every subrepresentation $W\\subseteq V$ has an invariant complement: $V=W\\oplus W'$. Hence every representation is a direct sum of irreducibles. Proof: start with any projection $P:V\\to W$ and average $\\tilde P=\\frac1{|G|}\\sum_g\\rho(g)P\\rho(g)^{-1}$, which is $G$-equivariant with $\\tilde P|_W=1$.",
        "**Schur's lemma.** If $V,W$ are irreducible and $T:V\\to W$ an intertwiner, then $T=0$ or $T$ is an isomorphism. Over $\\mathbb C$, $\\operatorname{End}_G(V)=\\mathbb C\\cdot1$ for irreducible $V$ (an eigenvalue $\\lambda$ of $T$ makes $T-\\lambda$ a non-isomorphism, hence $0$). Consequence: irreducible representations of an abelian group over $\\mathbb C$ are $1$-dimensional (each $\\rho(g)$ commutes with all $\\rho(h)$, so is a scalar).",
        "**Abelian groups.** For $G=\\mathbb Z/n$ the irreducibles are the $n$ characters $\\chi_j(k)=e^{2\\pi ijk/n}$, $j=0,\\dots,n-1$, and $\\mathbb C[\\mathbb Z/n]=\\bigoplus_j\\mathbb C_{\\chi_j}$; diagonalizing the regular representation is the **discrete Fourier transform**. For $\\mathbb Z/n\\times\\mathbb Z/m$ the characters are products.",
        "**Counting the irreducibles.** The number of irreducible representations of a finite group over $\\mathbb C$ equals the **number of conjugacy classes**, and $\\sum_i(\\dim V_i)^2=|G|$. $S_3$ has $3$ classes and irreducibles of dimensions $1,1,2$: $1+1+4=6$. $A_4$ has $4$ classes: $1,1,1,3$: $1+1+1+9=12$. $S_4$ has $5$ classes: $1,1,2,3,3$: $1+1+4+9+9=24$. $Q_8$ and $D_4$ each have $5$ classes: $1,1,1,1,2$: $4+4=8$. The dimension of each irreducible divides $|G|$.",
        "**The regular representation.** $\\mathbb C[G]\\cong\\bigoplus_iV_i^{\\oplus\\dim V_i}$ as a representation. Dimension count: $|G|=\\sum(\\dim V_i)^2$. As an algebra (Wedderburn) $\\mathbb C[G]\\cong\\prod_iM_{d_i}(\\mathbb C)$. So every irreducible occurs in the regular representation, with multiplicity its dimension.",
        "**Standard representation of $S_3$.** The permutation representation $\\mathbb C^3$ of $S_3$ contains the invariant line spanned by $(1,1,1)$ (trivial) and its complement $\\{x_1+x_2+x_3=0\\}$, the $2$-dimensional **standard** representation, which is irreducible: $\\mathbb C^3=\\mathrm{triv}\\oplus\\mathrm{std}$. The three irreducibles of $S_3$ are triv, sign and std.",
        "**Operations.** The direct sum, tensor product ($\\rho_V\\otimes\\rho_W$), dual ($\\rho^*(g)=\\rho(g^{-1})^T$) and $\\operatorname{Hom}(V,W)=V^*\\otimes W$ are representations. The $G$-invariants $V^G$ and $\\operatorname{Hom}_G(V,W)$ count trivial pieces and intertwiners. For $S_3$: $\\mathrm{std}\\otimes\\mathrm{std}=\\mathrm{triv}\\oplus\\mathrm{sign}\\oplus\\mathrm{std}$ ($4=1+1+2$).",
        "**Failure in characteristic $p$.** If $p\\mid|G|$ Maschke's theorem fails: over $\\mathbb F_2$ the group $\\mathbb Z/2=\\{1,g\\}$ acts on $\\mathbb F_2^2$ by $g\\mapsto\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$; the line spanned by $e_1$ is invariant but has no invariant complement (the representation is indecomposable but not irreducible). Modular representation theory studies these.",
      ],
      theory: [
        "**Proof of Maschke (details).** Let $P:V\\to W$ be any linear projection ($P|_W=1$). Define $\\tilde P=\\frac1{|G|}\\sum_{g}\\rho(g)P\\rho(g)^{-1}$. Since $W$ is invariant, $\\tilde P$ maps into $W$ and equals $1$ on $W$. And $\\rho(h)\\tilde P\\rho(h)^{-1}=\\tilde P$ (reindex the sum), so $\\tilde P$ is a $G$-equivariant projection and $\\ker\\tilde P$ is an invariant complement. Division by $|G|$ is where characteristic matters.",
        "**Proof of Schur.** For an intertwiner $T:V\\to W$, $\\ker T$ and $\\operatorname{im}T$ are subrepresentations. Irreducibility forces $\\ker T\\in\\{0,V\\}$ and $\\operatorname{im}T\\in\\{0,W\\}$: either $T=0$ or $T$ is bijective. Over $\\mathbb C$, $T:V\\to V$ has an eigenvalue $\\lambda$ and $T-\\lambda$ is an intertwiner with nonzero kernel, hence zero, so $T=\\lambda$.",
        "**Why the sum of squares is $|G|$.** By Schur, $\\dim\\operatorname{Hom}_G(V_i,V_j)=\\delta_{ij}$. Decompose the regular representation $\\mathbb C[G]=\\bigoplus m_iV_i$; then $m_i=\\dim\\operatorname{Hom}_G(\\mathbb C[G],V_i)=\\dim V_i$ (a $G$-map out of $\\mathbb C[G]$ is determined by the image of the basis vector $e$, an arbitrary element of $V_i$). Taking dimensions, $|G|=\\sum(\\dim V_i)^2$.",
        "**Why the number of irreducibles is the number of classes.** The center $Z(\\mathbb C[G])$ has dimension equal to the number of conjugacy classes (class sums form a basis). By Wedderburn $\\mathbb C[G]=\\prod M_{d_i}(\\mathbb C)$ has center of dimension equal to the number of factors, i.e. the number of irreducibles. So the two numbers agree.",
        "**Representations as modules.** A representation of $G$ over $\\mathbb C$ is exactly a left module over the group algebra $\\mathbb C[G]$; Maschke says $\\mathbb C[G]$ is semisimple (every module is a direct sum of simples, every short exact sequence splits); for $p\\mid|G|$ the group algebra over $\\mathbb F_p$ is not semisimple and $\\operatorname{Ext}^1_G\\ne0$ (group cohomology).",
      ],
      proofs: [
        "**Irreducibles of $S_3$.** Conjugacy classes of $S_3$: $\\{e\\}$, transpositions ($3$), $3$-cycles ($2$): three classes, hence three irreducibles with $d_1^2+d_2^2+d_3^2=6$. The trivial and sign give $1,1$, so $d_3^2=4$: $d_3=2$. ✓ The standard representation realizes it as the symmetries of an equilateral triangle acting on the plane (rotations by $120^\\circ$ for $3$-cycles, reflections for transpositions).",
        "**Dimension counts.** $A_4$: classes $\\{e\\}$, $(12)(34)$-type ($3$), two classes of $3$-cycles ($4$ each): $4$ classes; $12=1+1+1+9$ (the three $1$-diml come from $A_4/V_4=\\mathbb Z/3$, the $3$-diml is the rotation group of the tetrahedron). $S_4$: $5$ classes; $24=1+1+4+9+9$. $Q_8$: classes $\\{1\\},\\{-1\\},\\{\\pm i\\},\\{\\pm j\\},\\{\\pm k\\}$: $5$ classes, $8=1+1+1+1+4$; the same for $D_4$.",
        "**Averaging projection example.** For $V=\\mathbb C^3$ with $S_3$ permuting coordinates and $W=\\operatorname{span}(1,1,1)$, start with $P(x)=(x_1,x_1,x_1)$ (projection to $W$ along $\\{x_1=0\\}$, not invariant). Averaging over the six permutations gives $\\tilde P(x)=\\frac{x_1+x_2+x_3}3(1,1,1)$, the orthogonal projection; its kernel $\\{x_1+x_2+x_3=0\\}$ is the invariant complement, the standard representation.",
        "**Maschke fails over $\\mathbb F_2$.** $g=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$ on $\\mathbb F_2^2$ has $g^2=I$ in characteristic $2$, a representation of $\\mathbb Z/2$. An invariant line must be spanned by an eigenvector of $g$; $ge_1=e_1$ but $ge_2=e_1+e_2$, so $\\langle e_1\\rangle$ is the unique invariant line and has no invariant complement. Averaging would require dividing by $|G|=2=0$.",
        "**$\\mathrm{std}\\otimes\\mathrm{std}$ for $S_3$.** Dimension $4$. The invariant of $\\mathrm{std}\\otimes\\mathrm{std}$ (the symmetric bilinear form on the plane) gives triv; the antisymmetric part $\\Lambda^2\\mathrm{std}$ is $1$-dimensional with $S_3$ acting by $\\det$: reflections have determinant $-1$, rotations $+1$, so it is sign; the remaining $2$-dimensional piece is std again. So $\\mathrm{std}\\otimes\\mathrm{std}=\\mathrm{triv}\\oplus\\mathrm{sign}\\oplus\\mathrm{std}$ ✓ (verified with characters in the next guide).",
        "**Abelian groups are one-dimensional.** For $\\mathbb Z/3=\\langle g\\rangle$ any irreducible $V$ has $\\rho(g)$ commuting with $\\rho(g)$, so $\\rho(g)$ is an intertwiner of $V$ and, by Schur, a scalar $\\lambda$ with $\\lambda^3=1$. The three irreducibles are $\\lambda\\in\\{1,\\omega,\\omega^2\\}$, $\\omega=e^{2\\pi i/3}$; $3=1+1+1$ ✓.",
      ],
      example: [
        "**Physics and chemistry.** Symmetry groups of molecules and crystals (point groups, space groups) act on states; irreducible representations label energy levels and selection rules in spectroscopy, and degenerate levels correspond to irreducible representations of dimension greater than $1$.",
        "**Statistics and signal processing.** The discrete Fourier transform is the decomposition of $\\mathbb C[\\mathbb Z/n]$ into characters; Fourier analysis on $S_n$ (the irreducibles of the symmetric group) underlies ranking data, the analysis of card shuffling (Diaconis) and the cutoff phenomenon for random walks.",
        "**Number theory and combinatorics.** Galois representations, modular forms and Artin $L$-functions come from representations of Galois groups; counting orbits (Burnside's lemma) is a statement about the permutation representation: $\\#\\text{orbits}=\\dim V^G=\\frac1{|G|}\\sum\\chi(g)$.",
      ],
      mistakes: [
        "Assuming every representation is irreducible or that irreducible means $1$-dimensional. Only abelian groups (over $\\mathbb C$) have all irreducibles one-dimensional.",
        "Using Maschke in characteristic dividing $|G|$, where invariant subspaces may have no invariant complement.",
        "Forgetting that Schur's lemma $\\operatorname{End}_G(V)=\\mathbb C$ needs an algebraically closed field (over $\\mathbb R$ the rotation representation of $\\mathbb Z/4$ on $\\mathbb R^2$ is irreducible with endomorphism algebra $\\mathbb C$).",
        "Confusing the number of irreducibles with their dimensions: the count is the number of conjugacy classes, while $\\sum d_i^2=|G|$.",
        "Treating isomorphic representations as different because they use different bases; only the intertwiner class matters.",
      ],
      formulas: [
        "$\\rho:G\\to GL(V)$; Maschke: $V=W\\oplus W'$; $\\tilde P=\\frac1{|G|}\\sum\\rho(g)P\\rho(g)^{-1}$",
        "Schur: $\\operatorname{Hom}_G(V_i,V_j)=\\delta_{ij}\\mathbb C$ (irreducibles over $\\mathbb C$)",
        "$\\sum_i(\\dim V_i)^2=|G|$; $\\#\\text{irreps}=\\#\\text{conjugacy classes}$",
        "$\\mathbb C[G]\\cong\\bigoplus V_i^{\\dim V_i}\\cong\\prod M_{d_i}(\\mathbb C)$",
        "$S_3$: $1,1,2$; $A_4$: $1,1,1,3$; $S_4$: $1,1,2,3,3$; $Q_8,D_4$: $1,1,1,1,2$",
      ],
      deep: {
        intro: [
          "**Modular representation theory.** When $p\\mid|G|$ the group algebra $kG$ is not semisimple; blocks, projective indecomposables and the Cartan and decomposition matrices organize the theory, and Brauer characters replace ordinary characters. The cohomology of $G$ with coefficients in $k$ controls extensions between simples.",
          "**Induction and restriction; Mackey and Frobenius reciprocity.** For $H\\le G$, restriction $\\operatorname{Res}^G_H$ and induction $\\operatorname{Ind}_H^G$ are adjoint (Frobenius reciprocity), and Mackey's formula decomposes the restriction of an induced representation; together they build all irreducibles of $S_n$ (Young subgroups and the Specht modules).",
          "**Representations of $S_n$ and Young diagrams.** The irreducible representations of $S_n$ over $\\mathbb C$ are indexed by partitions of $n$ (Young diagrams); the dimension is the number of standard Young tableaux (hook length formula). For $n=4$: partitions $(4),(3,1),(2,2),(2,1,1),(1^4)$ give dimensions $1,3,2,3,1$ ✓.",
        ],
        key: [
          "**Modular representations:** $kG$ not semisimple when $p\\mid|G|$; Brauer characters and blocks.",
          "**Frobenius reciprocity and Mackey** relate induction and restriction.",
          "**$S_n$:** irreps $\\leftrightarrow$ partitions; dimension from the hook length formula.",
        ],
        example: [
          "**Hook length.** For $\\lambda=(3,1)$ of $S_4$: hook lengths $4,2,1,1$, $\\dim=\\frac{4!}{4\\cdot2\\cdot1\\cdot1}=3$.",
          "**Frobenius reciprocity.** $\\operatorname{Hom}_G(\\operatorname{Ind}_H^GW,V)\\cong\\operatorname{Hom}_H(W,\\operatorname{Res}V)$; inducing the trivial representation of $S_{n-1}$ to $S_n$ gives the permutation representation $\\mathrm{triv}\\oplus\\mathrm{std}$.",
          "**Modular.** $\\mathbb F_2[\\mathbb Z/2]\\cong\\mathbb F_2[x]/(x^2)$ has a unique simple module (the trivial one) and a non-split self-extension.",
        ],
        mistakes: [
          "Applying ordinary character theory in characteristic dividing $|G|$.",
          "Confusing induction with restriction (they are adjoint, not inverse).",
          "Assuming partitions give dimensions directly (the hook length formula is needed).",
        ],
        formulas: [
          "$\\operatorname{Hom}_G(\\operatorname{Ind}_H^GW,V)\\cong\\operatorname{Hom}_H(W,\\operatorname{Res}V)$",
          "hook length: $\\dim S^\\lambda=\\frac{n!}{\\prod h(\\square)}$",
          "$\\mathbb F_pG$ semisimple $\\iff p\\nmid|G|$",
        ],
      },
      quiz: [
        mc("Basics", "A representation of $G$ on $V$ is", "a homomorphism $G\\to GL(V)$", ["a subgroup of $V$", "a function $V\\to G$", "a quotient of $G$"], "Each element acts as an invertible linear map."),
        mc("Basics", "An irreducible representation is one with", "no proper nonzero invariant subspace", ["dimension $1$", "trivial action", "a basis of eigenvectors"], "Only abelian groups have all irreducibles one-dimensional."),
        mc("Key ideas", "Maschke's theorem says that over $\\mathbb C$ every representation of a finite group", "is a direct sum of irreducibles", ["is irreducible", "is one-dimensional", "has a trivial summand"], "Averaging gives an invariant complement."),
        mc("Key ideas", "For irreducible $V,W$, an intertwiner $T:V\\to W$ is", "zero or an isomorphism (Schur)", ["always zero", "always an isomorphism", "always injective"], "Kernel and image are subrepresentations."),
        mc("Worked examples", "The dimensions of the irreducibles of $S_3$ are", "$1,1,2$", ["$1,2,3$", "$1,1,1,3$", "$2,2,2$"], "$1+1+4=6$."),
        mc("Worked examples", "The permutation representation of $S_3$ on $\\mathbb C^3$ is", "trivial $\\oplus$ standard", ["sign $\\oplus$ standard", "irreducible", "three trivial pieces"], "$(1,1,1)$ spans the trivial part."),
        mc("Worked examples", "$S_4$ has irreducibles of dimensions", "$1,1,2,3,3$", ["$1,1,1,1,4$", "$1,2,3,4$", "$2,2,2,3$"], "$1+1+4+9+9=24$."),
        mc("Theory and proofs", "The sum of the squares of the dimensions of the irreducibles equals", "$|G|$", ["the number of classes", "$|G|^2$", "the exponent of $G$"], "Regular representation decomposition."),
        mc("Theory and proofs", "The number of irreducible representations equals", "the number of conjugacy classes", ["the order of the center", "the number of subgroups", "$|G|$"], "Dimension of the center of $\\mathbb C[G]$."),
        mc("Theory and proofs", "In the proof of Maschke the averaging uses", "division by $|G|$", ["Schur's lemma", "the center of $G$", "a basis of $V$"], "Fails when $p\\mid|G|$."),
        mc("Common mistakes", "Maschke's theorem can fail when", "the characteristic of the field divides $|G|$", ["$G$ is abelian", "$V$ is finite-dimensional", "the field is $\\mathbb C$"], "E.g. $\\mathbb Z/2$ over $\\mathbb F_2$."),
        mc("Common mistakes", "Over $\\mathbb R$, Schur's lemma gives $\\operatorname{End}_G(V)=\\mathbb R$", "only sometimes (it can be $\\mathbb C$ or $\\mathbb H$)", ["always", "never", "only for abelian groups"], "The rotation representation of $\\mathbb Z/4$ on $\\mathbb R^2$.", true),
        mc("Common mistakes", "Irreducible representations of a nonabelian group", "can have dimension greater than $1$", ["are always one-dimensional", "do not exist", "are always trivial"], "$S_3$ has a $2$-dimensional one."),
        mc("Quick reference", "The regular representation contains each irreducible $V_i$ with multiplicity", "$\\dim V_i$", ["$1$", "$|G|$", "$\\dim V_i^2$"], "$\\mathbb C[G]=\\bigoplus V_i^{\\dim V_i}$."),
        mc("Quick reference", "A representation of $G$ over $\\mathbb C$ is the same as", "a module over the group algebra $\\mathbb C[G]$", ["a quotient of $G$", "an abelian subgroup", "a character"], "Semisimple by Maschke."),
      ],
    },
    {
      id: "character-theory-orthogonality-relations-character-tables-decomposing-representations-and-frobenius-schur-indicator",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Character Theory: Orthogonality Relations, Character Tables, Decomposing Representations and the Frobenius-Schur Indicator",
      keywords: ["character of a representation is the trace of rho g", "orthogonality relations for irreducible characters", "character table of s3 and s4", "decomposing a representation using inner products of characters", "class functions and the column orthogonality relation", "irreducible if and only if the norm of the character is one", "frobenius schur indicator real complex quaternionic", "character of the regular representation", "tensor product multiplies characters", "burnside lemma as the dimension of invariants", "frobenius reciprocity for induced characters", "q8 two dimensional representation is quaternionic"],
      intro: [
        "The **character** of a representation $\\rho:G\\to GL(V)$ is the function $\\chi_V(g)=\\operatorname{tr}\\rho(g)$. It forgets the matrices but remembers enough to determine the representation: **two complex representations of a finite group are isomorphic iff they have the same character.** Characters are constant on conjugacy classes (class functions) and obey two striking **orthogonality relations**, so the irreducible characters form an orthonormal basis of the space of class functions.",
        "The **character table** of $G$, with rows the irreducible characters and columns the conjugacy classes, is the central computational object. Using it, one decomposes any representation by taking inner products, tests irreducibility by checking $\\langle\\chi,\\chi\\rangle=1$, multiplies characters to decompose tensor products, and answers counting questions like the number of orbits (Burnside's lemma). A finer invariant, the **Frobenius-Schur indicator**, says whether an irreducible representation is real, complex or quaternionic.",
        "This guide defines characters and their basic properties, proves the orthogonality relations, builds the character tables of $S_3$ and $S_4$, decomposes representations, and discusses the Frobenius-Schur indicator with examples.",
      ],
      key: [
        "**Definition and basic properties.** $\\chi_V(g)=\\operatorname{tr}\\rho(g)$. Then $\\chi(1)=\\dim V$, $\\chi(hgh^{-1})=\\chi(g)$ (class function), $\\chi(g^{-1})=\\overline{\\chi(g)}$, $|\\chi(g)|\\le\\chi(1)$, $\\chi_{V\\oplus W}=\\chi_V+\\chi_W$, $\\chi_{V\\otimes W}=\\chi_V\\chi_W$, $\\chi_{V^*}=\\overline{\\chi_V}$. The regular representation has $\\chi_{\\mathrm{reg}}(1)=|G|$ and $\\chi_{\\mathrm{reg}}(g)=0$ for $g\\ne1$.",
        "**Inner product and orthogonality.** On class functions, $\\langle\\alpha,\\beta\\rangle=\\frac1{|G|}\\sum_g\\alpha(g)\\overline{\\beta(g)}$. **Row orthogonality:** for irreducible characters $\\langle\\chi_i,\\chi_j\\rangle=\\delta_{ij}$. **Column orthogonality:** $\\sum_i\\chi_i(g)\\overline{\\chi_i(h)}=|C_G(g)|$ if $g,h$ are conjugate and $0$ otherwise. The irreducible characters form an orthonormal basis of the class functions.",
        "**Decomposition.** If $V=\\bigoplus m_iV_i$ then $m_i=\\langle\\chi_V,\\chi_i\\rangle$ and $\\langle\\chi_V,\\chi_V\\rangle=\\sum m_i^2$. So $V$ is irreducible iff $\\langle\\chi_V,\\chi_V\\rangle=1$; and the number of copies of the trivial representation is $\\dim V^G=\\frac1{|G|}\\sum_g\\chi_V(g)$.",
        "**Character table of $S_3$.** Classes $e$ (size $1$), transpositions (size $3$), $3$-cycles (size $2$): triv $=(1,1,1)$, sign $=(1,-1,1)$, std $=(2,0,-1)$. Check $\\langle\\mathrm{std},\\mathrm{std}\\rangle=\\frac{4+3\\cdot0+2\\cdot1}6=1$ and $\\langle\\mathrm{std},\\mathrm{triv}\\rangle=\\frac{2+0-2}6=0$.",
        "**Decomposing the permutation representation.** The permutation character of $S_3$ on $3$ points counts fixed points: $\\chi=(3,1,0)$. Then $\\langle\\chi,\\mathrm{triv}\\rangle=\\frac{3+3+0}6=1$, $\\langle\\chi,\\mathrm{sign}\\rangle=\\frac{3-3+0}6=0$, $\\langle\\chi,\\mathrm{std}\\rangle=\\frac{6+0+0}6=1$: $\\chi=\\mathrm{triv}+\\mathrm{std}$ ✓, and $\\langle\\chi,\\chi\\rangle=\\frac{9+3+0}6=2=1^2+1^2$.",
        "**Tensor products.** $\\mathrm{std}\\otimes\\mathrm{std}$ has character $(4,0,1)$: $\\langle,\\mathrm{triv}\\rangle=\\frac{4+0+2}6=1$, $\\langle,\\mathrm{sign}\\rangle=\\frac{4-0+2}6=1$, $\\langle,\\mathrm{std}\\rangle=\\frac{8+0-2}6=1$, so $\\mathrm{std}^{\\otimes2}=\\mathrm{triv}+\\mathrm{sign}+\\mathrm{std}$ (dimension $4=1+1+2$).",
        "**Character table of $S_4$.** Classes $e$ ($1$), $(12)$ ($6$), $(12)(34)$ ($3$), $(123)$ ($8$), $(1234)$ ($6$): triv $(1,1,1,1,1)$; sign $(1,-1,1,1,-1)$; the $2$-dimensional $(2,0,2,-1,0)$ (from $S_4\\to S_3$); the standard $3$-dimensional $(3,1,-1,0,-1)$ (fixed points minus $1$); its twist by sign $(3,-1,-1,0,1)$. Verify $\\langle\\chi_3,\\chi_3\\rangle=\\frac{9+6+3+0+6}{24}=1$.",
        "**Burnside's lemma.** For $G$ acting on a finite set $X$ the permutation character is $\\chi(g)=|X^g|$, and the number of orbits $=\\dim(\\mathbb C^X)^G=\\frac1{|G|}\\sum_g|X^g|$. Example: $S_3$ acting on $3$ points: $\\frac{3+3\\cdot1+2\\cdot0}6=1$ orbit.",
        "**Frobenius-Schur indicator.** For irreducible $\\chi$, $\\nu(\\chi)=\\frac1{|G|}\\sum_g\\chi(g^2)\\in\\{1,0,-1\\}$: $+1$ if the representation is **real** (defined over $\\mathbb R$, with a symmetric invariant bilinear form), $0$ if **complex** ($\\chi$ not real-valued), $-1$ if **quaternionic** (real-valued but not realizable over $\\mathbb R$, with an invariant alternating form). Examples: all irreducibles of $S_n$ are real ($+1$); the non-trivial characters of $\\mathbb Z/3$ have $\\nu=0$; the $2$-dimensional representation of $Q_8$ has $\\nu=-1$ (its elements $\\pm i,\\pm j,\\pm k$ square to $-1$): $\\frac{2+2+6\\cdot(-2)}8=-1$.",
      ],
      theory: [
        "**Proof of row orthogonality.** For irreps $V,W$ and any linear $A:V\\to W$, the average $\\tilde A=\\frac1{|G|}\\sum\\rho_W(g)A\\rho_V(g)^{-1}$ is an intertwiner, hence $0$ if $V\\not\\cong W$ and $\\frac{\\operatorname{tr}A}{\\dim V}\\cdot1$ if $V=W$ (Schur). Taking matrix entries ($A$ a matrix unit) gives the orthogonality of matrix coefficients (Schur orthogonality), and summing the diagonal entries gives $\\langle\\chi_V,\\chi_W\\rangle=\\delta_{VW}$.",
        "**Characters determine representations.** If $V=\\bigoplus m_iV_i$ then $\\chi_V=\\sum m_i\\chi_i$, and orthonormality gives $m_i=\\langle\\chi_V,\\chi_i\\rangle$, so $\\chi_V$ determines the multiplicities and hence $V$ up to isomorphism (using Maschke). Two representations with the same character are isomorphic; characteristic zero is essential.",
        "**Column orthogonality via completeness.** The irreducible characters, being orthonormal class functions and as numerous as the classes (number of irreps = number of classes), form an orthonormal basis of the space of class functions. The character table is therefore a unitary matrix after scaling the columns by $\\sqrt{|\\mathrm{class}|/|G|}$, and unitary matrices have orthonormal columns, which is the column relation.",
        "**Values of characters are algebraic integers.** $\\rho(g)$ has finite order $n$, so its eigenvalues are $n$-th roots of unity and $\\chi(g)$ is a sum of roots of unity, an algebraic integer; $\\chi(g)\\in\\mathbb Z$ for $S_n$. This integrality (with class sizes) yields the theorem that $\\dim V_i$ divides $|G|$ and Burnside's $p^aq^b$ theorem (groups of order $p^aq^b$ are solvable).",
        "**Frobenius reciprocity and induction.** For $H\\le G$, the induced character is $\\operatorname{Ind}\\psi(g)=\\frac1{|H|}\\sum_{x\\in G,\\,x^{-1}gx\\in H}\\psi(x^{-1}gx)$ and $\\langle\\operatorname{Ind}\\psi,\\chi\\rangle_G=\\langle\\psi,\\operatorname{Res}\\chi\\rangle_H$. Inducing the trivial character of $H$ gives the permutation character on $G/H$.",
      ],
      proofs: [
        "**Orthogonality check for $S_3$.** Class sizes $1,3,2$. $\\langle\\mathrm{triv},\\mathrm{sign}\\rangle=\\frac{1\\cdot1+3\\cdot(-1)+2\\cdot1}6=0$. $\\langle\\mathrm{sign},\\mathrm{std}\\rangle=\\frac{1\\cdot2+3\\cdot0+2\\cdot(-1)}6=0$. $\\langle\\mathrm{std},\\mathrm{std}\\rangle=\\frac{4+0+2}6=1$. Column check: $\\sum_i\\chi_i(e)^2=1+1+4=6=|C(e)|$ and $\\sum_i\\chi_i((123))^2=1+1+1=3=|C((123))|$.",
        "**$S_4$ orthogonality.** With class sizes $(1,6,3,8,6)$: $\\langle\\chi_2,\\chi_2\\rangle=\\frac{4+0+12+8+0}{24}=1$ for the $2$-dimensional character $(2,0,2,-1,0)$, and for the two $3$-dimensional characters $(3,1,-1,0,-1)$ and $(3,-1,-1,0,1)$: $\\frac{9-6+3+0-6}{24}=0$ ✓. The squares of the dimensions add to $1+1+4+9+9=24$.",
        "**Decomposition of the permutation representation of $S_4$ on $4$ points.** $\\chi=(4,2,0,1,0)$ (fixed points). $\\langle\\chi,\\mathrm{triv}\\rangle=\\frac{4+12+0+8+0}{24}=1$; $\\langle\\chi,\\chi_3\\rangle=\\frac{12+12+0+0+0}{24}=1$ with $\\chi_3=(3,1,-1,0,-1)$; so $\\chi=\\mathrm{triv}+\\chi_3$ and $\\langle\\chi,\\chi\\rangle=\\frac{16+24+0+8+0}{24}=2$ ✓.",
        "**Frobenius-Schur for $Q_8$.** The $2$-dimensional irreducible has $\\chi(1)=2$, $\\chi(-1)=-2$, $\\chi(\\pm i)=\\chi(\\pm j)=\\chi(\\pm k)=0$. Squares: $1^2=1$, $(-1)^2=1$, and each of the six elements $\\pm i,\\pm j,\\pm k$ squares to $-1$. So $\\sum\\chi(g^2)=2+2+6\\cdot\\chi(-1)=4-12=-8$ and $\\nu=-8/8=-1$: quaternionic (it is the representation on $\\mathbb H=\\mathbb C^2$). For $D_4$, with the same character table, $\\sum\\chi(g^2)$ includes $\\chi(1)=2$ eight times: $\\nu=+1$ (real, the symmetries of the square). The two groups have **identical character tables** but different indicators on the squaring map.",
        "**$\\mathbb Z/3$ indicators.** For $\\chi_1(k)=\\omega^k$: $\\sum\\chi_1(g^2)=1+\\omega^2+\\omega^4=1+\\omega^2+\\omega=0$, so $\\nu=0$: complex. For the trivial character $\\nu=1$.",
        "**Burnside count of necklaces.** Colorings of the vertices of a square with $2$ colors under rotation ($\\mathbb Z/4$): fixed colorings are $16$ (identity), $2$ (rotation by $90^\\circ$), $4$ (by $180^\\circ$), $2$ (by $270^\\circ$): orbits $=\\frac{16+2+4+2}4=6$. This is $\\dim(\\mathbb C^{16})^{\\mathbb Z/4}$.",
      ],
      example: [
        "**Chemistry and physics.** The characters of point groups give the symmetry of molecular vibrations and orbitals; the reduction of a representation into irreducibles (done with the inner product formula) determines which vibrational modes are infrared or Raman active; angular momentum addition is the decomposition of tensor products (next guides).",
        "**Combinatorics and statistics.** Burnside and Polya counting (necklaces, graphs, chemical isomers) come from characters of permutation representations; the cutoff time of random shuffles is computed from the characters of $S_n$ (the Diaconis-Shahshahani theorem).",
        "**Number theory.** Artin $L$-functions are built from characters of Galois groups; the orthogonality relations are used to isolate arithmetic progressions (Dirichlet characters mod $m$ detect primes $\\equiv a\\bmod m$).",
      ],
      mistakes: [
        "Thinking the character of a tensor product is the tensor of characters. It is the pointwise **product** $\\chi_V\\chi_W$.",
        "Forgetting the complex conjugate in the inner product $\\langle\\alpha,\\beta\\rangle=\\frac1{|G|}\\sum\\alpha\\overline{\\beta}$ (matters for non-real characters).",
        "Ignoring class sizes when computing inner products: sum over **group elements** (or weight classes by their size).",
        "Believing characters determine the group. Non-isomorphic groups like $Q_8$ and $D_4$ have the same character table.",
        "Assuming real-valued character means realizable over $\\mathbb R$. The quaternionic case ($\\nu=-1$) is real-valued but not real.",
      ],
      formulas: [
        "$\\chi_V(g)=\\operatorname{tr}\\rho(g)$; $\\chi_{V\\oplus W}=\\chi_V+\\chi_W$, $\\chi_{V\\otimes W}=\\chi_V\\chi_W$, $\\chi_{V^*}=\\overline{\\chi_V}$",
        "$\\langle\\alpha,\\beta\\rangle=\\frac1{|G|}\\sum_g\\alpha(g)\\overline{\\beta(g)}$; $\\langle\\chi_i,\\chi_j\\rangle=\\delta_{ij}$; $m_i=\\langle\\chi_V,\\chi_i\\rangle$",
        "irreducible $\\iff\\langle\\chi,\\chi\\rangle=1$; $\\dim V^G=\\frac1{|G|}\\sum\\chi_V(g)$",
        "column orthogonality: $\\sum_i\\chi_i(g)\\overline{\\chi_i(h)}=|C_G(g)|\\,[g\\sim h]$",
        "$\\nu(\\chi)=\\frac1{|G|}\\sum_g\\chi(g^2)\\in\\{1,0,-1\\}$ (real, complex, quaternionic)",
      ],
      deep: {
        intro: [
          "**Peter-Weyl for finite groups and Fourier analysis.** The matrix coefficients of the irreducible representations form an orthogonal basis of $\\mathbb C[G]$ viewed as functions on $G$, giving a Fourier transform $f\\mapsto\\hat f(\\rho)=\\sum_gf(g)\\rho(g)$ with a Plancherel formula $\\sum|f(g)|^2=\\frac1{|G|}\\sum_\\rho d_\\rho\\|\\hat f(\\rho)\\|^2$; convolution becomes matrix multiplication, a fast Fourier transform on $S_n$ is used in ranking and signal processing.",
          "**Brauer's characterization and Artin induction.** Every character of $G$ is a $\\mathbb Z$-linear combination of characters induced from elementary subgroups (Brauer's theorem), which implies $L$-functions of Galois representations are meromorphic; Artin's conjecture asks for holomorphy.",
          "**Character varieties and McKay correspondence.** Characters of representations of a finitely generated group form an algebraic variety (character variety), central in geometry of surfaces and $3$-manifolds; the McKay correspondence relates the character tables of finite subgroups of $SU(2)$ to the affine ADE Dynkin diagrams.",
        ],
        key: [
          "**Fourier transform on $G$:** Plancherel and convolution become matrix operations.",
          "**Brauer's theorem:** characters are integral combinations of induced characters.",
          "**McKay correspondence:** finite subgroups of $SU(2)$ $\\leftrightarrow$ ADE diagrams.",
        ],
        example: [
          "**Plancherel.** For $S_3$: $\\sum|f(g)|^2=\\frac16(\\|\\hat f(\\mathrm{triv})\\|^2+\\|\\hat f(\\mathrm{sign})\\|^2+2\\|\\hat f(\\mathrm{std})\\|_{HS}^2)$.",
          "**McKay.** The binary tetrahedral group (order $24$) has irreps of dimensions $1,1,1,2,2,2,3$, matching the affine $E_6$ diagram.",
          "**Dirichlet.** The characters of $(\\mathbb Z/m)^\\times$ separate residue classes via orthogonality.",
        ],
        mistakes: [
          "Treating the Fourier transform on $S_n$ as scalar-valued.",
          "Forgetting that Brauer's theorem uses virtual (not actual) characters.",
          "Confusing the McKay graph with the character table.",
        ],
        formulas: [
          "$\\hat f(\\rho)=\\sum_gf(g)\\rho(g)$; $\\sum|f|^2=\\frac1{|G|}\\sum d_\\rho\\|\\hat f(\\rho)\\|^2$",
          "$\\widehat{f*h}=\\hat f\\hat h$",
          "McKay: tensoring with the defining representation of $\\Gamma\\subset SU(2)$ gives the affine ADE graph",
        ],
      },
      quiz: [
        mc("Basics", "The character of a representation $\\rho$ is", "$\\chi(g)=\\operatorname{tr}\\rho(g)$", ["$\\det\\rho(g)$", "$\\rho(g)$ itself", "the eigenvectors of $\\rho(g)$"], "A class function."),
        mc("Basics", "The character of the regular representation at $g\\ne1$ is", "$0$", ["$|G|$", "$1$", "$-1$"], "Only the identity fixes basis vectors."),
        mc("Key ideas", "Irreducible characters satisfy $\\langle\\chi_i,\\chi_j\\rangle=$", "$\\delta_{ij}$", ["$|G|$", "$\\dim V_i$", "$0$ always"], "Orthonormal basis of class functions."),
        mc("Key ideas", "A representation is irreducible iff its character has", "$\\langle\\chi,\\chi\\rangle=1$", ["$\\chi(1)=1$", "$\\chi$ real", "$\\chi(g)\\ne0$"], "$\\sum m_i^2=1$."),
        mc("Worked examples", "The character of the standard representation of $S_3$ on $(e,\\text{transposition},3\\text{-cycle})$ is", "$(2,0,-1)$", ["$(2,1,-1)$", "$(3,1,0)$", "$(1,-1,1)$"], "Dimension $2$."),
        mc("Worked examples", "The permutation character of $S_3$ on $3$ points, $(3,1,0)$, decomposes as", "triv $+$ std", ["sign $+$ std", "triv $+$ sign", "std $+$ std"], "$\\langle\\chi,\\mathrm{triv}\\rangle=\\langle\\chi,\\mathrm{std}\\rangle=1$."),
        mc("Worked examples", "$\\mathrm{std}\\otimes\\mathrm{std}$ for $S_3$ equals", "triv $+$ sign $+$ std", ["std $+$ std", "triv $+$ triv $+$ std", "sign $+$ sign $+$ std"], "Character $(4,0,1)$."),
        mc("Theory and proofs", "Row orthogonality is proved by averaging a matrix and applying", "Schur's lemma", ["Maschke's theorem only", "the Sylow theorems", "Lagrange's theorem"], "The average is an intertwiner."),
        mc("Theory and proofs", "Characters determine representations because", "multiplicities are given by $m_i=\\langle\\chi_V,\\chi_i\\rangle$", ["$\\chi$ is injective on $G$", "all representations are irreducible", "$\\chi=\\det$"], "In characteristic zero."),
        mc("Theory and proofs", "The Frobenius-Schur indicator is", "$\\frac1{|G|}\\sum\\chi(g^2)$", ["$\\frac1{|G|}\\sum\\chi(g)^2$", "$\\chi(1)$", "$\\sum\\chi(g)$"], "Takes values $1,0,-1$.", true),
        mc("Common mistakes", "$Q_8$ and $D_4$ have", "identical character tables but are not isomorphic", ["different character tables", "no character table", "the same indicators"], "The squaring map differs."),
        mc("Common mistakes", "The character of $V\\otimes W$ is", "the product $\\chi_V\\chi_W$", ["the sum $\\chi_V+\\chi_W$", "$\\chi_V\\otimes\\chi_W$", "$\\chi_V\\circ\\chi_W$"], "Eigenvalues multiply."),
        mc("Common mistakes", "A quaternionic representation has indicator", "$-1$ (real-valued character but not realizable over $\\mathbb R$)", ["$+1$", "$0$", "$2$"], "$Q_8$'s $2$-dimensional representation."),
        mc("Quick reference", "Burnside's lemma says the number of orbits is", "$\\frac1{|G|}\\sum_g|X^g|$", ["$\\sum_g|X^g|$", "$|X|/|G|$", "$|G|/|X|$"], "$\\dim(\\mathbb C^X)^G$."),
        mc("Quick reference", "$\\dim V^G=$", "$\\frac1{|G|}\\sum_g\\chi_V(g)$", ["$\\chi_V(1)$", "$\\sum_g\\chi_V(g)^2$", "$\\max\\chi_V$"], "The multiplicity of the trivial representation."),
      ],
    },
    {
      id: "lie-algebras-brackets-sl2-and-its-representations-killing-form-semisimplicity-and-classification",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Lie Algebras: Brackets, sl2 and Its Representations, the Killing Form, Semisimplicity and Classification",
      keywords: ["sl2", "sl 2", "lie algebra bracket antisymmetric and jacobi identity", "lie algebra of a lie group as the tangent space at the identity", "sl2 e f h relations and irreducible representations", "clebsch gordan decomposition of tensor products of sl2 representations", "killing form of sl2", "cartan criterion semisimple lie algebras", "classification of simple lie algebras a b c d e f g", "so 3 cross product lie algebra", "heisenberg algebra nilpotent", "weights highest weight and weight spaces", "adjoint representation and roots of sl3", "lie theorem solvable engel nilpotent"],
      intro: [
        "A **Lie algebra** is a vector space $\\mathfrak g$ with a bilinear **bracket** $[x,y]$ that is antisymmetric and satisfies the **Jacobi identity** $[x,[y,z]]+[y,[z,x]]+[z,[x,y]]=0$. It is the linearization of a **Lie group** (a group that is also a smooth manifold): the tangent space at the identity carries a bracket measuring the failure of commutativity to first order, and most of the structure of the group, especially its representations, is encoded in this finite-dimensional linear object.",
        "The model example is the space of square matrices with the **commutator** $[A,B]=AB-BA$: $\\mathfrak{gl}_n$, its subalgebras $\\mathfrak{sl}_n$ (trace zero), $\\mathfrak{so}_n$ (skew-symmetric) and $\\mathfrak{su}_n$. The simplest nonabelian simple example, $\\mathfrak{sl}_2$ with basis $e,f,h$, has a complete representation theory (one irreducible of each dimension) that is the template for the whole subject, and the classification of simple Lie algebras into the families $A_n,B_n,C_n,D_n$ and the exceptional $E_6,E_7,E_8,F_4,G_2$ is one of the great theorems of mathematics.",
        "This guide defines Lie algebras and their basic examples, works out $\\mathfrak{sl}_2$ and its representations (including Clebsch-Gordan), introduces the Killing form and semisimplicity, and surveys root decompositions and the classification.",
      ],
      key: [
        "**Definition.** A bilinear $[\\cdot,\\cdot]:\\mathfrak g\\times\\mathfrak g\\to\\mathfrak g$ with $[x,x]=0$ (hence $[x,y]=-[y,x]$) and the Jacobi identity. An abelian Lie algebra has $[x,y]=0$. A representation is a linear map $\\rho:\\mathfrak g\\to\\mathfrak{gl}(V)$ with $\\rho([x,y])=[\\rho x,\\rho y]$. The **adjoint representation** $\\operatorname{ad}x(y)=[x,y]$ is the representation of $\\mathfrak g$ on itself (Jacobi $\\Leftrightarrow\\operatorname{ad}$ is a representation).",
        "**Matrix examples.** $\\mathfrak{gl}_n$ ($\\dim n^2$); $\\mathfrak{sl}_n=\\{\\operatorname{tr}=0\\}$ ($\\dim n^2-1$, so $\\mathfrak{sl}_2$ has $\\dim3$); $\\mathfrak{so}_n=\\{A^T=-A\\}$ ($\\dim\\frac{n(n-1)}2$, so $\\mathfrak{so}_3$ has $\\dim3$); $\\mathfrak{su}_n$ (skew-Hermitian, trace zero, $\\dim n^2-1$). The **Heisenberg algebra** has basis $x,y,z$ with $[x,y]=z$, $z$ central: a nilpotent Lie algebra of $3\\times3$ strictly upper triangular matrices.",
        "**From groups to algebras.** $\\mathfrak g=T_eG$ with $[X,Y]=\\frac{d}{dt}\\big|_0\\frac{d}{ds}\\big|_0\\,\\gamma(t)\\sigma(s)\\gamma(t)^{-1}$ (for matrix groups the commutator $XY-YX$). $\\mathfrak{so}(3)$, the Lie algebra of rotations, has a basis $L_1,L_2,L_3$ with $[L_i,L_j]=\\varepsilon_{ijk}L_k$, isomorphic to $\\mathbb R^3$ with the **cross product**; $\\mathfrak{so}(3)\\cong\\mathfrak{su}(2)$ although the groups $SO(3)$ and $SU(2)$ differ (a double cover).",
        "**$\\mathfrak{sl}_2$.** Basis $e=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}$, $f=\\begin{pmatrix}0&0\\\\1&0\\end{pmatrix}$, $h=\\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix}$ with $[h,e]=2e$, $[h,f]=-2f$, $[e,f]=h$ (raising and lowering operators; checked: $he-eh=2e$ etc.). It is **simple**: no proper nonzero ideals.",
        "**Representations of $\\mathfrak{sl}_2$.** For each $n\\ge0$ there is exactly one irreducible representation $V_n$ of dimension $n+1$ (on homogeneous polynomials of degree $n$ in two variables; $V_1=\\mathbb C^2$ the defining representation, $V_2=\\mathfrak{sl}_2$ the adjoint). The operator $h$ acts diagonally with **weights** $n,n-2,\\dots,-n$, each of multiplicity $1$; $e$ raises the weight by $2$ and $f$ lowers it by $2$; a **highest weight vector** $v_0$ with $ev_0=0$, $hv_0=nv_0$ generates $V_n$ by applying $f$: $v_k=f^kv_0$ with $f^{n+1}v_0=0$.",
        "**Weyl's complete reducibility and Clebsch-Gordan.** Every finite-dimensional representation of $\\mathfrak{sl}_2$ over $\\mathbb C$ is a direct sum of the $V_n$, determined by its weight multiplicities. The tensor product decomposes as $V_m\\otimes V_n\\cong V_{m+n}\\oplus V_{m+n-2}\\oplus\\cdots\\oplus V_{|m-n|}$. Examples: $V_1\\otimes V_1=V_2\\oplus V_0$ ($4=3+1$: two spin-$\\frac12$ particles combine to spin $1$ or $0$); $V_2\\otimes V_3=V_5\\oplus V_3\\oplus V_1$ ($12=6+4+2$).",
        "**The Killing form and semisimplicity.** $K(x,y)=\\operatorname{tr}(\\operatorname{ad}x\\operatorname{ad}y)$ is a symmetric invariant bilinear form. For $\\mathfrak{sl}_2$ with basis $(e,h,f)$: $\\operatorname{ad}h=\\operatorname{diag}(2,0,-2)$ so $K(h,h)=8$, and $K(e,f)=4$. **Cartan's criterion:** $\\mathfrak g$ is **semisimple** (a direct sum of simple Lie algebras, no nonzero abelian ideals) iff $K$ is nondegenerate; $\\mathfrak g$ is solvable iff $K(\\mathfrak g,[\\mathfrak g,\\mathfrak g])=0$. On the Lie algebra of a compact group $K$ is negative definite.",
        "**Solvable and nilpotent algebras.** $\\mathfrak g$ is solvable if the derived series $\\mathfrak g\\supset[\\mathfrak g,\\mathfrak g]\\supset[[\\mathfrak g,\\mathfrak g],[\\mathfrak g,\\mathfrak g]]\\supset\\cdots$ reaches $0$; nilpotent if the lower central series does. **Lie's theorem:** a representation of a solvable Lie algebra over $\\mathbb C$ has a common eigenvector (so upper triangular form); **Engel's theorem:** if each $\\operatorname{ad}x$ is nilpotent then $\\mathfrak g$ is nilpotent. Upper triangular matrices form a solvable algebra; strictly upper triangular ones a nilpotent algebra.",
        "**Roots and classification.** For a semisimple $\\mathfrak g$ choose a Cartan subalgebra $\\mathfrak h$ (maximal abelian, acting diagonalizably under $\\operatorname{ad}$); then $\\mathfrak g=\\mathfrak h\\oplus\\bigoplus_{\\alpha\\in\\Phi}\\mathfrak g_\\alpha$ with root spaces of dimension $1$. For $\\mathfrak{sl}_2$: $\\Phi=\\{\\pm\\alpha\\}$ ($\\mathfrak h=\\mathbb Ch$). For $\\mathfrak{sl}_3$: $\\dim=8=2+6$ roots. Simple Lie algebras over $\\mathbb C$ are classified by connected Dynkin diagrams: $A_n(\\mathfrak{sl}_{n+1})$, $B_n(\\mathfrak{so}_{2n+1})$, $C_n(\\mathfrak{sp}_{2n})$, $D_n(\\mathfrak{so}_{2n})$ and $E_6,E_7,E_8,F_4,G_2$ (dimensions $78,133,248,52,14$).",
      ],
      theory: [
        "**Why the Lie algebra of $SO(3)$ is the cross product.** Rotations by small angles about the axes have derivatives the skew matrices $L_i$ with $(L_i)_{jk}=-\\varepsilon_{ijk}$; the commutator of infinitesimal rotations about $x$ and $y$ is an infinitesimal rotation about $z$, giving $[L_1,L_2]=L_3$. The map $L_i\\mapsto e_i$ identifies $[\\cdot,\\cdot]$ with the cross product, and $\\mathfrak{su}(2)$ with basis $\\frac{i}{2}\\sigma_k$ (Pauli matrices) satisfies the same relations.",
        "**Weights of $\\mathfrak{sl}_2$-representations.** If $hv=\\lambda v$ then $h(ev)=(\\lambda+2)ev$ and $h(fv)=(\\lambda-2)fv$ (from $[h,e]=2e$). A finite-dimensional representation has a highest weight vector $v_0$ ($ev_0=0$, $hv_0=\\lambda v_0$); applying $f$ gives $v_k=f^kv_0$ with $ev_k=k(\\lambda-k+1)v_{k-1}$. Finite dimension forces $f^{n+1}v_0=0$ for some $n$, and then $0=ef^{n+1}v_0=(n+1)(\\lambda-n)f^nv_0$ gives $\\lambda=n\\in\\mathbb Z_{\\ge0}$, so the irreducible is $V_n$ with weights $n,n-2,\\dots,-n$.",
        "**Proof of Clebsch-Gordan.** The weights of $V_m\\otimes V_n$ are sums $a+b$ with $a\\in\\{m,m-2,\\dots,-m\\}$, $b\\in\\{n,\\dots,-n\\}$. The multiplicity of weight $w$ is the number of pairs; subtracting the weight diagram of $V_{m+n}$, then of $V_{m+n-2}$ and so on peels off irreducibles, leaving $\\bigoplus_{k=0}^{\\min(m,n)}V_{m+n-2k}$. Dimension check: $(m+1)(n+1)=\\sum_k(m+n-2k+1)$.",
        "**Cartan's criterion and the Killing form.** For solvable $\\mathfrak g$ Lie's theorem puts $\\operatorname{ad}$ in upper triangular form, so $\\operatorname{ad}x\\operatorname{ad}y$ has trace $0$ whenever $y\\in[\\mathfrak g,\\mathfrak g]$ (strictly upper triangular), giving $K(\\mathfrak g,[\\mathfrak g,\\mathfrak g])=0$; the converse and the nondegeneracy for semisimple algebras use Jordan decomposition of $\\operatorname{ad}$. Nondegenerate $K$ lets one decompose $\\mathfrak g$ into simple ideals orthogonal under $K$.",
        "**Complete reducibility (Weyl).** For semisimple $\\mathfrak g$ the Casimir element $C=\\sum x_ix^i$ (dual bases for $K$) acts on a representation commuting with $\\mathfrak g$, with scalar value on each irreducible; Whitehead's lemmas $H^1(\\mathfrak g,V)=H^2(\\mathfrak g,V)=0$ imply every extension of representations splits. For $\\mathfrak{sl}_2$ the Casimir $C=ef+fe+\\frac12h^2$ acts on $V_n$ by $\\frac{n(n+2)}2$.",
      ],
      proofs: [
        "**The $\\mathfrak{sl}_2$ relations.** $he=\\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix}\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}$ and $eh=\\begin{pmatrix}0&-1\\\\0&0\\end{pmatrix}$, so $[h,e]=2e$. Similarly $[h,f]=-2f$. $ef=\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}$, $fe=\\begin{pmatrix}0&0\\\\0&1\\end{pmatrix}$ so $[e,f]=\\operatorname{diag}(1,-1)=h$ ✓.",
        "**Killing form of $\\mathfrak{sl}_2$.** In the basis $(e,h,f)$: $\\operatorname{ad}h=\\operatorname{diag}(2,0,-2)$, $\\operatorname{tr}(\\operatorname{ad}h)^2=4+0+4=8$. $\\operatorname{ad}e$: $e\\mapsto0$, $h\\mapsto-2e$, $f\\mapsto h$; $\\operatorname{ad}f$: $e\\mapsto-h$, $h\\mapsto2f$, $f\\mapsto0$. $\\operatorname{ad}e\\operatorname{ad}f$: $e\\mapsto\\operatorname{ad}e(-h)=2e$, $h\\mapsto\\operatorname{ad}e(2f)=2h$, $f\\mapsto0$: trace $4=K(e,f)$. The Gram matrix in $(e,h,f)$ is $\\begin{pmatrix}0&0&4\\\\0&8&0\\\\4&0&0\\end{pmatrix}$ with determinant $-128\\ne0$: nondegenerate, so $\\mathfrak{sl}_2$ is semisimple.",
        "**Clebsch-Gordan for $V_2\\otimes V_3$.** Weights of $V_2$: $2,0,-2$; of $V_3$: $3,1,-1,-3$. Sums: $5,3,1,-1;\\ 3,1,-1,-3;\\ 1,-1,-3,-5$: multiplicities $w=5{:}1$, $3{:}2$, $1{:}3$, $-1{:}3$, $-3{:}2$, $-5{:}1$ (total $12$). $V_5$ contributes weights $5,3,1,-1,-3,-5$ once each; remaining multiplicities $3{:}1$, $1{:}2$, $-1{:}2$, $-3{:}1$: $V_3$ (weights $3,1,-1,-3$); remaining $1{:}1$, $-1{:}1$: $V_1$. So $V_2\\otimes V_3=V_5\\oplus V_3\\oplus V_1$ ✓.",
        "**Two spin-$\\frac12$ particles.** $V_1\\otimes V_1$ has weights $2,0,0,-2$. $V_2$ takes $2,0,-2$ leaving one weight $0$: $V_0$. The triplet (spin $1$, symmetric tensors $\\mathrm{Sym}^2$) and the singlet (spin $0$, the antisymmetric $\\Lambda^2$, $v_1\\otimes v_2-v_2\\otimes v_1$) match $V_1\\otimes V_1=V_2\\oplus V_0$.",
        "**Jacobi for matrices.** $[A,[B,C]]+[B,[C,A]]+[C,[A,B]]=A(BC-CB)-(BC-CB)A+\\cdots$; expanding all $12$ terms, each product $ABC,ACB,BAC,BCA,CAB,CBA$ appears once with a plus and once with a minus sign and everything cancels. So $\\mathfrak{gl}_n$ is a Lie algebra, and so is any subspace closed under the bracket ($\\mathfrak{sl}_n$ since $\\operatorname{tr}[A,B]=0$).",
        "**Casimir of $V_n$.** On the highest weight vector $v_0$ ($ev_0=0$, $hv_0=nv_0$): $Cv_0=(ef+fe+\\frac12h^2)v_0=(2fe+h+\\frac12h^2)v_0$ since $ef=fe+h$; so $Cv_0=(0+n+\\frac{n^2}2)v_0=\\frac{n(n+2)}2v_0$. For $n=1$: $\\frac32$; $n=2$: $4$. The Casimir distinguishes the $V_n$ in a tensor product: in $V_1\\otimes V_1$ it takes the values $4$ (on $V_2$) and $0$ (on $V_0$).",
      ],
      example: [
        "**Physics.** Angular momentum operators form $\\mathfrak{su}(2)$; spin-$j$ particles carry $V_{2j}$; adding angular momenta is Clebsch-Gordan; the Standard Model uses $\\mathfrak{su}(3)\\oplus\\mathfrak{su}(2)\\oplus\\mathfrak u(1)$ with quarks, leptons and gauge bosons in its representations; $E_8$ appears in string theory.",
        "**Geometry and analysis.** Lie algebras are the infinitesimal symmetries of differential equations and homogeneous spaces; the Lie algebra of vector fields on a manifold generates flows; Killing vector fields of a Riemannian metric form a Lie algebra of isometries.",
        "**Algebra and combinatorics.** Root systems and Weyl groups control the combinatorics of Schubert calculus; Kac-Moody algebras (affine versions) govern conformal field theory and the monstrous moonshine; the Jacobi identity is the associativity of the commutator in any associative algebra.",
      ],
      mistakes: [
        "Confusing the Lie group with its Lie algebra: $SU(2)$ and $SO(3)$ have the same Lie algebra but are different groups.",
        "Forgetting that the bracket is antisymmetric and not associative; the Jacobi identity replaces associativity.",
        "Thinking irreducible representations of $\\mathfrak{sl}_2$ have dimension limited to $1,2,3$: there is one of every dimension $n+1$.",
        "Using the Clebsch-Gordan series with the wrong range: $V_m\\otimes V_n$ contains $V_{m+n},\\dots,V_{|m-n|}$ in steps of $2$.",
        "Assuming $K$ is nondegenerate for every Lie algebra; it is degenerate for solvable (e.g. abelian and Heisenberg) algebras.",
      ],
      formulas: [
        "$[x,y]=-[y,x]$; Jacobi: $[x,[y,z]]+[y,[z,x]]+[z,[x,y]]=0$; $\\operatorname{ad}x(y)=[x,y]$",
        "$\\mathfrak{sl}_2$: $[h,e]=2e$, $[h,f]=-2f$, $[e,f]=h$; $V_n$ has dimension $n+1$, weights $n,n-2,\\dots,-n$",
        "$V_m\\otimes V_n=\\bigoplus_{k=0}^{\\min(m,n)}V_{m+n-2k}$; $\\dim\\mathfrak{sl}_n=n^2-1$, $\\dim\\mathfrak{so}_n=\\frac{n(n-1)}2$",
        "$K(x,y)=\\operatorname{tr}(\\operatorname{ad}x\\operatorname{ad}y)$; $K(h,h)=8$, $K(e,f)=4$ on $\\mathfrak{sl}_2$; semisimple $\\iff K$ nondegenerate",
        "Casimir of $\\mathfrak{sl}_2$ on $V_n$: $\\frac{n(n+2)}2$",
      ],
      deep: {
        intro: [
          "**Highest weight theory and the Weyl character formula.** Irreducible finite-dimensional representations of a semisimple $\\mathfrak g$ are classified by dominant integral weights $\\lambda$; the character of $V_\\lambda$ is $\\sum_{w\\in W}\\operatorname{sgn}(w)e^{w(\\lambda+\\rho)}/\\sum_{w\\in W}\\operatorname{sgn}(w)e^{w\\rho}$, with dimension $\\prod_{\\alpha>0}\\frac{\\langle\\lambda+\\rho,\\alpha^\\vee\\rangle}{\\langle\\rho,\\alpha^\\vee\\rangle}$. For $\\mathfrak{sl}_2$ this gives $\\dim V_n=n+1$.",
          "**Universal enveloping algebras and PBW.** A Lie algebra embeds in its universal enveloping algebra $U(\\mathfrak g)$ (the associative algebra generated with $xy-yx=[x,y]$); the Poincare-Birkhoff-Witt theorem gives a monomial basis, and representations of $\\mathfrak g$ are modules over $U(\\mathfrak g)$. $U(\\mathfrak{sl}_2)$ and quantum groups $U_q(\\mathfrak{sl}_2)$ deform it.",
          "**Infinite-dimensional representations and Verma modules.** Highest weight modules with any complex weight $\\lambda$ (Verma modules $M(\\lambda)=U(\\mathfrak g)\\otimes_{U(\\mathfrak b)}\\mathbb C_\\lambda$) give category $\\mathcal O$; the Kazhdan-Lusztig conjectures describe their composition factors; for $\\mathfrak{sl}_2$ $M(\\lambda)$ is irreducible unless $\\lambda\\in\\mathbb Z_{\\ge0}$, when it has the finite-dimensional quotient $V_\\lambda$.",
        ],
        key: [
          "**Weyl character formula** gives characters and dimensions of all irreducibles.",
          "**Universal enveloping algebra** and PBW turn Lie algebra representations into module theory.",
          "**Verma modules** and category $\\mathcal O$ extend to infinite dimensions.",
        ],
        example: [
          "**Weyl dimension for $\\mathfrak{sl}_3$.** $V_{(a,b)}$ has $\\dim=\\frac{(a+1)(b+1)(a+b+2)}2$: $(1,0)$ gives $3$, $(1,1)$ gives $8$, $(2,0)$ gives $6$.",
          "**PBW.** $U(\\mathfrak{sl}_2)$ has basis $f^ah^be^c$.",
          "**Verma.** $M(0)$ for $\\mathfrak{sl}_2$ has submodule $M(-2)$ with quotient the trivial representation $V_0$.",
        ],
        mistakes: [
          "Applying the finite-dimensional classification to infinite-dimensional modules.",
          "Confusing $U(\\mathfrak g)$ with the symmetric algebra (they have the same size but different multiplication).",
          "Using integral dominant weights that are not integral for non-simply-connected groups.",
        ],
        formulas: [
          "$\\dim V_{(a,b)}=\\frac{(a+1)(b+1)(a+b+2)}2$ for $\\mathfrak{sl}_3$",
          "PBW: ordered monomials form a basis of $U(\\mathfrak g)$",
          "$M(\\lambda)$ irreducible iff $\\lambda\\notin\\mathbb Z_{\\ge0}$ ($\\mathfrak{sl}_2$)",
        ],
      },
      quiz: [
        mc("Basics", "The bracket of a Lie algebra satisfies", "antisymmetry and the Jacobi identity", ["associativity", "commutativity", "$[x,y]=xy$"], "It replaces associativity."),
        mc("Basics", "The dimension of $\\mathfrak{sl}_2$ is", "$3$", ["$4$", "$2$", "$1$"], "$n^2-1$ with $n=2$."),
        mc("Key ideas", "The relations of $\\mathfrak{sl}_2$ are", "$[h,e]=2e$, $[h,f]=-2f$, $[e,f]=h$", ["$[h,e]=e$, $[e,f]=0$", "$[e,f]=1$", "$[h,e]=h$"], "Raising and lowering operators."),
        mc("Key ideas", "The irreducible representation $V_n$ of $\\mathfrak{sl}_2$ has dimension", "$n+1$", ["$n$", "$2n$", "$n^2$"], "Weights $n,n-2,\\dots,-n$."),
        mc("Worked examples", "$V_1\\otimes V_1$ decomposes as", "$V_2\\oplus V_0$", ["$V_2$", "$V_1\\oplus V_1$", "$V_3\\oplus V_0$"], "$4=3+1$: triplet and singlet."),
        mc("Worked examples", "$V_2\\otimes V_3$ decomposes as", "$V_5\\oplus V_3\\oplus V_1$", ["$V_5\\oplus V_1$", "$V_6$", "$V_5\\oplus V_4\\oplus V_3$"], "$12=6+4+2$."),
        mc("Worked examples", "The Killing form value $K(h,h)$ on $\\mathfrak{sl}_2$ is", "$8$", ["$2$", "$4$", "$0$"], "$\\operatorname{tr}\\operatorname{diag}(2,0,-2)^2$."),
        mc("Theory and proofs", "A highest weight vector of $\\mathfrak{sl}_2$ satisfies", "$ev_0=0$ and $hv_0=nv_0$", ["$fv_0=0$", "$hv_0=0$", "$ev_0=v_0$"], "It generates $V_n$ under $f$."),
        mc("Theory and proofs", "Cartan's criterion says $\\mathfrak g$ is semisimple iff the Killing form is", "nondegenerate", ["zero", "positive", "diagonal"], "For solvable algebras it vanishes on $[\\mathfrak g,\\mathfrak g]$."),
        mc("Theory and proofs", "Clebsch-Gordan is proved by comparing", "weight multiplicities in the tensor product with those of the $V_k$", ["traces of $e$", "the Casimir only", "dimensions of centers"], "Peel off weight diagrams.", true),
        mc("Common mistakes", "$SU(2)$ and $SO(3)$ have", "the same Lie algebra but are different groups", ["the same group", "different Lie algebras", "no Lie algebra"], "$SU(2)\\to SO(3)$ is a double cover."),
        mc("Common mistakes", "The Heisenberg algebra is", "nilpotent, with a degenerate Killing form", ["semisimple", "simple", "abelian"], "$[x,y]=z$ central."),
        mc("Common mistakes", "A Lie algebra bracket is generally", "not associative", ["associative", "commutative", "idempotent"], "Jacobi instead of associativity.", true),
        mc("Quick reference", "$\\mathfrak{so}(3)$ is isomorphic to", "$\\mathbb R^3$ with the cross product", ["$\\mathbb R^3$ with the dot product", "$\\mathfrak{gl}_3$", "an abelian algebra"], "$[L_i,L_j]=\\varepsilon_{ijk}L_k$."),
        mc("Quick reference", "The simple Lie algebras over $\\mathbb C$ fall into", "$A_n,B_n,C_n,D_n$ and $E_6,E_7,E_8,F_4,G_2$", ["only $A_n$", "$A_n$ and $B_n$ only", "infinitely many sporadic types"], "Dynkin diagram classification."),
      ],
    },
  );

  // ---- Representations of finite groups: dimensions as a bar chart; the S3 regular representation. ----
  const dimsFigure = (() => {
    const groups = [["S3 (order 6)", [1, 1, 2]], ["A4 (order 12)", [1, 1, 1, 3]], ["S4 (order 24)", [1, 1, 2, 3, 3]], ["Q8 / D4 (order 8)", [1, 1, 1, 1, 2]]];
    let inner = text(240, 14, "irreducible dimensions: the squares add up to |G|", label("fg-ta", "middle", 12));
    groups.forEach(([name, ds], j) => {
      const y = 46 + j * 30; inner += text(70, y + 4, name, label("fg-tb", "middle", 10));
      let x = 150; ds.forEach((d) => { inner += rect(x, y - 11, 18 + d * 8, 22, ["fg-fill-a", "fg-fill-b", "fg-fill-c"][d > 2 ? 2 : d - 1], 3) + text(x + (18 + d * 8) / 2, y + 5, String(d), label("fg-t", "middle", 12)); x += 22 + d * 8; });
      inner += text(x + 6, y + 4, `${ds.map((d) => d * d).join("+")} = ${ds.reduce((a, d) => a + d * d, 0)}`, label("fg-tc", "start", 9));
    });
    inner += text(240, 172, "number of irreducibles = number of conjugacy classes", label("fg-tm", "middle", 10));
    return FG.svg(inner, "Boxes labelled with the dimensions of the irreducible representations of four groups: S3 with 1, 1, 2, A4 with 1, 1, 1, 3, S4 with 1, 1, 2, 3, 3, and Q8 and D4 with 1, 1, 1, 1, 2; next to each, the squares of the dimensions add to the group order 6, 12, 24 and 8", { w: 480, h: 176 });
  })();
  const s3Std = (() => {
    const cx = 130; const cy = 92; const r = 54;
    const pts = [0, 1, 2].map((k) => [cx + r * Math.cos(-Math.PI / 2 + (2 * Math.PI * k) / 3), cy + r * Math.sin(-Math.PI / 2 + (2 * Math.PI * k) / 3)]);
    let inner = text(240, 14, "S3 permutes the 3 corners: C^3 = trivial + standard", label("fg-ta", "middle", 12));
    inner += FG.poly(pts, "fg-fill-a");
    ["1", "2", "3"].forEach((n, i) => { inner += circle(pts[i][0], pts[i][1], 5, "fg-fill-b") + text(pts[i][0] + (i === 0 ? 0 : i === 1 ? 14 : -14), pts[i][1] + (i === 0 ? -10 : 14), n, label("fg-tb", "middle", 11)); });
    inner += circle(cx, cy, 3, "fg-fill-c") + text(cx, cy + 14, "(1,1,1)", label("fg-tc", "middle", 9));
    inner += text(350, 50, "trivial: the line (1,1,1)", label("fg-t", "middle", 10)) + text(350, 66, "standard: plane x1+x2+x3 = 0", label("fg-t", "middle", 10)) + text(350, 92, "chi = (3, 1, 0) =", label("fg-tc", "middle", 10)) + text(350, 106, "(1,1,1) + (2, 0, -1)", label("fg-tc", "middle", 10)) + text(350, 134, "<chi, chi> = 2: two pieces", label("fg-tb", "middle", 10));
    return FG.svg(inner, "An equilateral triangle with corners numbered 1, 2, 3 and its centre marked with the vector (1,1,1): the symmetric group S3 permutes the corners, so the permutation representation on C cubed splits into the trivial line through (1,1,1) and the two-dimensional standard representation on the plane where the coordinates sum to zero; the character 3, 1, 0 is 1, 1, 1 plus 2, 0, minus 1", { w: 480, h: 176 });
  })();
  FIGURES["representations-of-finite-groups-maschke-theorem-schur-lemma-irreducibles-and-the-regular-representation"] = [
    { section: "Key ideas", caption: "The squares of the irreducible dimensions always add up to the order of the group.", svg: dimsFigure },
    { section: "Worked examples", caption: "The permutation representation of S3 splits into the trivial and the standard representation.", svg: s3Std },
  ];

  // ---- Character theory: the S3 character table; the S4 character table. ----
  const s3Table = (() => {
    const hdr = ["", "e (1)", "(12) (3)", "(123) (2)"]; const rows = [["triv", "1", "1", "1"], ["sign", "1", "-1", "1"], ["std", "2", "0", "-1"], ["perm", "3", "1", "0"]];
    let inner = text(240, 14, "character table of S3 (class sizes in brackets)", label("fg-ta", "middle", 12));
    hdr.forEach((h, i) => { inner += text([60, 150, 250, 350][i], 38, h, label("fg-tm", "middle", 11)); });
    inner += line(20, 46, 400, 46, "fg-axis");
    rows.forEach((r, j) => r.forEach((v, i) => { inner += text([60, 150, 250, 350][i], 70 + j * 24, v, label(i === 0 ? "fg-tb" : j === 3 ? "fg-tc" : "fg-t", "middle", 12)); }));
    inner += text(430, 70, "<chi,chi>=1", label("fg-ta", "middle", 9)) + text(430, 94, "<chi,chi>=1", label("fg-ta", "middle", 9)) + text(430, 118, "<chi,chi>=1", label("fg-ta", "middle", 9)) + text(430, 142, "perm = triv + std", label("fg-tc", "middle", 9));
    inner += text(240, 172, "<chi,psi> = (1/6) sum |class| chi psi; rows orthonormal", label("fg-tm", "middle", 10));
    return FG.svg(inner, "A table with rows trivial, sign, standard and permutation characters of S3 and columns for the identity, transpositions and 3-cycles with class sizes 1, 3 and 2: trivial 1,1,1; sign 1,-1,1; standard 2,0,-1; permutation 3,1,0 which equals trivial plus standard; each irreducible row has norm 1", { w: 480, h: 176 });
  })();
  const s4Table = (() => {
    const hdr = ["", "e(1)", "(12)(6)", "(12)(34)(3)", "(123)(8)", "(1234)(6)"];
    const rows = [["triv", "1", "1", "1", "1", "1"], ["sign", "1", "-1", "1", "1", "-1"], ["2-dim", "2", "0", "2", "-1", "0"], ["std 3", "3", "1", "-1", "0", "-1"], ["std 3 x sign", "3", "-1", "-1", "0", "1"]];
    const xs = [56, 140, 215, 300, 375, 440];
    let inner = text(240, 14, "character table of S4", label("fg-ta", "middle", 12));
    hdr.forEach((h, i) => { inner += text(xs[i], 36, h, label("fg-tm", "middle", 9)); });
    inner += line(20, 42, 470, 42, "fg-axis");
    rows.forEach((r, j) => r.forEach((v, i) => { inner += text(xs[i], 64 + j * 22, v, label(i === 0 ? "fg-tb" : "fg-t", "middle", 11)); }));
    inner += text(240, 168, "dims 1,1,2,3,3 : 1+1+4+9+9 = 24; perm on 4 points (4,2,0,1,0) = triv + std 3", label("fg-tc", "middle", 9));
    return FG.svg(inner, "The character table of S4 with classes identity, transpositions, double transpositions, 3-cycles and 4-cycles of sizes 1, 6, 3, 8, 6: trivial 1,1,1,1,1; sign 1,-1,1,1,-1; the 2-dimensional 2,0,2,-1,0; the standard 3-dimensional 3,1,-1,0,-1; and its twist by sign 3,-1,-1,0,1; the dimensions squared add to 24", { w: 480, h: 176 });
  })();
  FIGURES["character-theory-orthogonality-relations-character-tables-decomposing-representations-and-frobenius-schur-indicator"] = [
    { section: "Key ideas", caption: "Each row has norm one, and the permutation character splits as trivial plus standard.", svg: s3Table },
    { section: "Worked examples", caption: "The table of S4 has five rows because there are five conjugacy classes.", svg: s4Table },
  ];

  // ---- Lie algebras: the weight diagram of V_n; the Clebsch-Gordan for V_2 x V_3. ----
  const weightLadder = (() => {
    let inner = text(240, 14, "sl2: e raises weights by 2, f lowers by 2 (V_3 shown)", label("fg-ta", "middle", 12));
    const ws = [3, 1, -1, -3]; const x0 = 90; const dx = 90;
    ws.forEach((w, i) => { inner += rect(x0 + i * dx - 24, 54, 48, 28, "fg-fill-a", 4) + text(x0 + i * dx, 73, `v${i}`, label("fg-t", "middle", 12)) + text(x0 + i * dx, 102, `h = ${w}`, label("fg-tb", "middle", 10)); if (i < 3) { inner += arrow(x0 + i * dx + 28, 60, x0 + (i + 1) * dx - 28, 60, "fg-b") + arrow(x0 + (i + 1) * dx - 28, 76, x0 + i * dx + 28, 76, "fg-a"); } });
    inner += text(x0 + 45, 50, "f", label("fg-tb", "middle", 10)) + text(x0 + 45, 92, "e", label("fg-ta", "middle", 10));
    inner += text(240, 128, "highest weight vector v0: e v0 = 0, h v0 = 3 v0; f^4 v0 = 0", label("fg-t", "middle", 10));
    inner += text(240, 148, "[h,e] = 2e, [h,f] = -2f, [e,f] = h;  dim V_n = n + 1", label("fg-tc", "middle", 10));
    return FG.svg(inner, "A row of four basis vectors v0 to v3 of the 4-dimensional representation V3 of sl2 with weights 3, 1, minus 1, minus 3, with arrows f going right lowering the weight by 2 and arrows e going left raising it by 2; v0 is a highest weight vector killed by e", { w: 480, h: 176 });
  })();
  const cgFigure = (() => {
    let inner = text(240, 14, "Clebsch-Gordan: V_2 x V_3 = V_5 + V_3 + V_1 (12 = 6 + 4 + 2)", label("fg-ta", "middle", 12));
    const ws = [5, 3, 1, -1, -3, -5]; const mult = [1, 2, 3, 3, 2, 1]; const x0 = 70; const dx = 68;
    ws.forEach((w, i) => { inner += text(x0 + i * dx, 40, `${w}`, label("fg-tm", "middle", 10)); for (let k = 0; k < mult[i]; k += 1) { inner += circle(x0 + i * dx, 114 - k * 18, 6, "fg-fill-a"); } });
    inner += text(24, 114, "mult.", label("fg-tm", "start", 9));
    const seg = (levels, k, cls) => levels.map((i) => circle(x0 + i * dx, 114 - k * 18, 6, cls)).join("");
    inner += seg([0, 1, 2, 3, 4, 5], 0, "fg-fill-b") + seg([1, 2, 3, 4], 1, "fg-fill-c") + seg([2, 3], 2, "fg-fill-d");
    inner += text(x0 + 5 * dx + 38, 114, "V5", label("fg-tb", "start", 10)) + text(x0 + 5 * dx + 38, 96, "V3", label("fg-tc", "start", 10)) + text(x0 + 5 * dx + 38, 78, "V1", label("fg-tm", "start", 10));
    inner += text(240, 150, "weights of the tensor product: sums of weights; peel off V5, then V3, then V1", label("fg-t", "middle", 10));
    inner += text(240, 168, "weight multiplicities 1, 2, 3, 3, 2, 1 = total 12", label("fg-tm", "middle", 9));
    return FG.svg(inner, "A weight diagram of the tensor product of V2 and V3 for sl2: weights 5, 3, 1, minus 1, minus 3, minus 5 with multiplicities 1, 2, 3, 3, 2, 1 as stacked dots, colored by the three summands V5 with weights from 5 down to minus 5, V3 with weights 3 to minus 3 and V1 with weights 1 and minus 1, which together account for all 12 dimensions", { w: 480, h: 176 });
  })();
  FIGURES["lie-algebras-brackets-sl2-and-its-representations-killing-form-semisimplicity-and-classification"] = [
    { section: "Key ideas", caption: "Raising and lowering operators move along the weight ladder of an irreducible representation.", svg: weightLadder },
    { section: "Worked examples", caption: "Stacked weight multiplicities peel off into V5, V3 and V1.", svg: cgFigure },
  ];
})();
