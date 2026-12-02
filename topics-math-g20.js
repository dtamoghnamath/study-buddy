// Built-in topics (Mathematics, graduate, Representation theory, part 2): representations of Lie groups;
// quiver representations.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "representations-of-lie-groups-su2-so3-spin-peter-weyl-theorem-characters-and-weights",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Representations of Lie Groups: SU(2), SO(3) and Spin, the Peter-Weyl Theorem, Characters and Weights",
      keywords: ["representations of u 1 are characters e to the i n theta", "irreducible representations of su 2 are symmetric powers of the defining representation", "character of su 2 representation sin n plus 1 theta over sin theta", "so 3 representations have odd dimension and spherical harmonics", "su 2 double covers so 3 and half integer spin", "peter weyl theorem decomposition of l2 of a compact group", "haar measure and orthogonality of characters on su 2", "unitary representations of compact groups are completely reducible", "weyl integration formula for su 2", "hydrogen atom degeneracy from so 4", "clebsch gordan for angular momentum addition", "lie group representation differentiates to a lie algebra representation"],
      intro: [
        "A **representation of a Lie group** $G$ is a continuous (smooth) homomorphism $\\rho:G\\to GL(V)$. Differentiating at the identity gives a representation $d\\rho$ of the **Lie algebra** $\\mathfrak g$, and in the other direction, exponentiating a Lie algebra representation recovers $\\rho$ when $G$ is connected and simply connected. So the representation theory of $SU(2)$ is the representation theory of $\\mathfrak{sl}_2$ made global: one irreducible $V_n$ of each dimension $n+1$, labelled by **spin** $j=\\frac n2$.",
        "For **compact** groups the theory is as good as for finite groups: every unitary representation is a direct sum of irreducibles (average over the **Haar measure** instead of a finite sum), characters are orthogonal with respect to integration over the group, and the **Peter-Weyl theorem** says the matrix coefficients of irreducibles span $L^2(G)$, generalizing Fourier series on the circle. The picture explains the spectrum of the hydrogen atom, the quantization of angular momentum and the structure of spherical harmonics.",
        "This guide treats $U(1)$, $SU(2)$ and $SO(3)$ in detail (including the role of the double cover and half-integer spin), states Peter-Weyl and the Weyl integration formula, works with characters and Clebsch-Gordan series, and indicates what changes for non-compact groups.",
      ],
      key: [
        "**From groups to Lie algebras.** For a smooth representation $\\rho:G\\to GL(V)$, $d\\rho:\\mathfrak g\\to\\mathfrak{gl}(V)$ is a Lie algebra representation with $\\rho(\\exp X)=\\exp(d\\rho(X))$. If $G$ is connected and simply connected, every Lie algebra representation integrates to a group representation. $G$-invariant subspaces of a connected group are exactly the $\\mathfrak g$-invariant ones.",
        "**$U(1)$.** The irreducible representations of the circle $U(1)=\\{e^{i\\theta}\\}$ are the characters $\\chi_n(e^{i\\theta})=e^{in\\theta}$, $n\\in\\mathbb Z$, all $1$-dimensional (abelian group); the decomposition of $L^2(U(1))$ into the $\\chi_n$ is **Fourier series**, the prototype of Peter-Weyl.",
        "**$SU(2)$.** The irreducible representations are $V_n=\\mathrm{Sym}^n(\\mathbb C^2)$, of dimension $n+1$ (spin $j=\\frac n2$), the integrated version of $\\mathfrak{sl}_2$'s $V_n$. The torus $\\{\\operatorname{diag}(e^{i\\theta},e^{-i\\theta})\\}$ acts on $V_n$ with weights $e^{ik\\theta}$, $k=n,n-2,\\dots,-n$; the **character** is $\\chi_n(\\theta)=e^{in\\theta}+e^{i(n-2)\\theta}+\\cdots+e^{-in\\theta}=\\dfrac{\\sin((n+1)\\theta)}{\\sin\\theta}$. For $n=1$: $2\\cos\\theta$; at $\\theta=\\frac\\pi3$: $\\chi_1=1$.",
        "**$SO(3)$ and the double cover.** $SU(2)\\to SO(3)$ is a $2:1$ covering with kernel $\\{\\pm1\\}$. The representation $V_n$ of $SU(2)$ factors through $SO(3)$ iff $-1$ acts trivially, i.e. iff $n$ is **even**. So the irreducible representations of $SO(3)$ are $V_{2\\ell}$ of dimension $2\\ell+1$ ($\\ell=0,1,2,\\dots$): the spherical harmonics of degree $\\ell$. The odd ones (half-integer spin $\\frac12,\\frac32,\\dots$) are **projective** representations of $SO(3)$ and genuine representations only of $SU(2)=\\mathrm{Spin}(3)$.",
        "**Clebsch-Gordan for angular momentum.** Tensor products add spins: $V_m\\otimes V_n=V_{m+n}\\oplus V_{m+n-2}\\oplus\\cdots\\oplus V_{|m-n|}$. Two spin-$\\frac12$ particles ($4=2\\times2$) combine as $\\frac12\\otimes\\frac12=1\\oplus0$ ($4=3+1$); spin $1$ with spin $1$: $1\\otimes1=2\\oplus1\\oplus0$ ($9=5+3+1$). The characters multiply: $\\chi_m\\chi_n=\\sum_k\\chi_{m+n-2k}$.",
        "**Haar measure and orthogonality.** A compact group has a unique bi-invariant probability measure (Haar measure), allowing averaging $\\int_G\\cdot\\,dg$ in place of $\\frac1{|G|}\\sum$. Hence every unitary representation is completely reducible, Schur's lemma holds, and irreducible characters are orthonormal: $\\int_G\\chi_V\\overline{\\chi_W}\\,dg=\\delta_{VW}$. For $SU(2)$ the Haar measure on conjugacy classes (parametrized by $\\theta\\in[0,\\pi]$) is $\\frac2\\pi\\sin^2\\theta\\,d\\theta$ and $\\frac2\\pi\\int_0^\\pi\\chi_m\\chi_n\\sin^2\\theta\\,d\\theta=\\delta_{mn}$.",
        "**Peter-Weyl theorem.** For a compact group $G$, $L^2(G)\\cong\\widehat\\bigoplus_{V\\in\\widehat G}V\\otimes V^*$ as a $G\\times G$-representation: the matrix coefficients of the irreducible unitary representations form an orthogonal basis of $L^2(G)$,  with $\\|\\text{coefficient}\\|^2=\\frac1{\\dim V}$. For $U(1)$ this is Fourier series; for finite groups it is the decomposition of $\\mathbb C[G]$; for $SU(2)$ and $SO(3)$ it gives the Wigner $D$-matrices and spherical harmonics as an orthogonal basis of functions on the group or sphere.",
        "**Weyl integration formula.** Integrals of class functions reduce to the maximal torus $T$: $\\int_Gf\\,dg=\\frac1{|W|}\\int_Tf(t)|\\Delta(t)|^2\\,dt$ with $\\Delta$ the Weyl denominator. For $SU(2)$: $|\\Delta|^2=|e^{i\\theta}-e^{-i\\theta}|^2=4\\sin^2\\theta$, giving the measure $\\sin^2\\theta\\,d\\theta$ above. The Weyl character formula gives $\\chi_n=\\frac{e^{i(n+1)\\theta}-e^{-i(n+1)\\theta}}{e^{i\\theta}-e^{-i\\theta}}$.",
        "**Spherical harmonics and the hydrogen atom.** $L^2(S^2)=\\bigoplus_{\\ell\\ge0}V_{2\\ell}$ (the harmonic polynomials of degree $\\ell$), with $\\mathfrak{so}(3)$ acting by angular momentum. The hydrogen energy level $n$ has degeneracy $\\sum_{\\ell=0}^{n-1}(2\\ell+1)=n^2$ (times $2$ for spin): $1,4,9$ for $n=1,2,3$, the extra degeneracy explained by a hidden $SO(4)$ symmetry (Runge-Lenz vector), whose irreducible representation $V_{n-1}\\otimes V_{n-1}$ restricts to $\\bigoplus_{\\ell<n}V_{2\\ell}$ under $SO(3)$.",
        "**Non-compact groups.** For non-compact $G$ such as $SL_2(\\mathbb R)$, $SO(3,1)$ (Lorentz) or the Poincare group, nontrivial unitary irreducibles are **infinite-dimensional** (principal series, discrete series); finite-dimensional ones exist but are not unitary. Wigner classified particles as unitary irreducibles of the Poincare group: mass and spin. The Fourier transform decomposes $L^2(\\mathbb R)$ into the characters $e^{i\\xi x}$ of the translation group.",
      ],
      theory: [
        "**Complete reducibility for compact groups.** Given an invariant subspace $W\\subset V$ choose any inner product on $V$ and average it over $G$ with Haar measure to obtain an invariant inner product; the orthogonal complement of $W$ is then invariant. Finite-dimensional unitary representations therefore decompose into irreducibles; in the infinite-dimensional (Hilbert space) setting Peter-Weyl gives the decomposition of $L^2(G)$.",
        "**Why the irreducibles of $SU(2)$ are $\\mathrm{Sym}^n$.** The Lie algebra representation of $\\mathfrak{su}(2)\\otimes\\mathbb C=\\mathfrak{sl}_2$ on $\\mathrm{Sym}^n\\mathbb C^2$ (homogeneous polynomials $x^ay^b$, $a+b=n$) has weights $a-b=n,n-2,\\dots,-n$, matching $V_n$; $SU(2)$ is simply connected, so each $\\mathfrak{sl}_2$-representation integrates, and irreducibility is the same at group and algebra level. There are no others because $\\mathfrak{sl}_2$ has none.",
        "**Which $V_n$ descend to $SO(3)$.** The covering $\\pi:SU(2)\\to SO(3)$ has $\\ker\\pi=\\{\\pm I\\}$. The element $-I=\\operatorname{diag}(e^{i\\pi},e^{-i\\pi})$ acts on $V_n$ by $e^{ik\\pi}=(-1)^k$ with $k\\equiv n\\bmod2$, so by $(-1)^n$. It is trivial exactly when $n$ is even, and then $V_n$ is a representation of $SU(2)/\\{\\pm1\\}=SO(3)$. The odd ones are the **spinor** representations, observed in nature: electrons ($V_1$) return to $-1$ times their state under a $2\\pi$ rotation.",
        "**Proof of orthogonality of $SU(2)$ characters.** A class function on $SU(2)$ is determined by its value on $\\operatorname{diag}(e^{i\\theta},e^{-i\\theta})$; with the measure $\\frac2\\pi\\sin^2\\theta\\,d\\theta$ on $[0,\\pi]$: $\\frac2\\pi\\int_0^\\pi\\sin((m+1)\\theta)\\sin((n+1)\\theta)\\,d\\theta=\\delta_{mn}$, because $\\chi_m\\chi_n\\sin^2\\theta=\\sin((m+1)\\theta)\\sin((n+1)\\theta)$ and the sine functions are orthogonal on $[0,\\pi]$ with norm$^2$ $\\frac\\pi2$.",
        "**Weight multiplicities and characters.** The character restricted to the maximal torus is a Laurent polynomial $\\sum_\\mu m_\\mu e^{i\\mu\\theta}$ recording the **weights** $\\mu$ with multiplicities; it determines the representation (as the character does for finite groups) and satisfies the Weyl symmetry $\\mu\\leftrightarrow-\\mu$. Tensor product multiplies these polynomials, so Clebsch-Gordan series is polynomial identities: $\\chi_m\\chi_n=\\sum_{k=0}^{\\min(m,n)}\\chi_{m+n-2k}$.",
      ],
      proofs: [
        "**The character formula for $SU(2)$.** On $V_n=\\mathrm{Sym}^n\\mathbb C^2$ with basis $x^ay^b$ ($a+b=n$) the torus element $\\operatorname{diag}(e^{i\\theta},e^{-i\\theta})$ acts by $x\\mapsto e^{i\\theta}x$, $y\\mapsto e^{-i\\theta}y$, so $x^ay^b\\mapsto e^{i(a-b)\\theta}x^ay^b$. Then $\\chi_n(\\theta)=\\sum_{a=0}^ne^{i(2a-n)\\theta}=e^{-in\\theta}\\frac{e^{2i(n+1)\\theta}-1}{e^{2i\\theta}-1}=\\frac{\\sin((n+1)\\theta)}{\\sin\\theta}$. For $n=2$: $e^{2i\\theta}+1+e^{-2i\\theta}=1+2\\cos2\\theta$, and $\\frac{\\sin3\\theta}{\\sin\\theta}=3-4\\sin^2\\theta=1+2\\cos2\\theta$ ✓.",
        "**Numerical orthogonality.** $\\frac2\\pi\\int_0^\\pi\\sin^2(3\\theta)\\,d\\theta=1$ (the norm of $\\chi_2$) and $\\frac2\\pi\\int_0^\\pi\\sin(3\\theta)\\sin(4\\theta)\\,d\\theta=0$ (orthogonality of $\\chi_2,\\chi_3$); computed numerically with midpoint sums: $1.0000$ and $-0.0000$, and $1.0000$ for $\\chi_1$.",
        "**Dimension check of Clebsch-Gordan.** $V_1\\otimes V_1$: $\\chi_1^2=4\\cos^2\\theta=2+2\\cos2\\theta=(1+2\\cos2\\theta)+1=\\chi_2+\\chi_0$ ✓. $V_1\\otimes V_2$: $(2\\cos\\theta)(1+2\\cos2\\theta)=2\\cos\\theta+2\\cos3\\theta+2\\cos\\theta=\\chi_3+\\chi_1$ ($\\chi_3=2\\cos3\\theta+2\\cos\\theta$, $\\chi_1=2\\cos\\theta$), dimension $6=4+2$ ✓.",
        "**$-I$ acts by $(-1)^n$.** On $V_1=\\mathbb C^2$, $-I$ acts as $-1$ (nontrivial): the spin-$\\frac12$ representation is not a representation of $SO(3)$. On $V_2=\\mathfrak{sl}_2\\otimes\\mathbb C$ (adjoint), $-I$ acts trivially (conjugation by $-I$ is the identity), so $V_2$ descends to $SO(3)$: it is the vector representation $\\mathbb C^3$ of rotations. Every even $V_{2\\ell}$ is a polynomial representation of $SO(3)$ of degree $\\ell$.",
        "**Hydrogen degeneracies.** The $SO(4)$ irreducible representation labelled by $n$ has dimension $n^2$ and restricts to $SO(3)$ as $\\bigoplus_{\\ell=0}^{n-1}V_{2\\ell}$ with dimensions $1+3+5+\\cdots+(2n-1)=n^2$. For $n=3$: $1+3+5=9$; with the electron's spin $\\frac12$, the full degeneracy $2n^2=18$ matches the periodic table's shell sizes $2,8,18$.",
        "**Fourier series as Peter-Weyl.** For $G=U(1)$ every irreducible is $\\chi_n(\\theta)=e^{in\\theta}$ with $V\\otimes V^*$ one-dimensional, so $L^2(U(1))=\\widehat\\bigoplus_n\\mathbb Ce^{in\\theta}$. The orthonormality $\\frac1{2\\pi}\\int e^{i(m-n)\\theta}d\\theta=\\delta_{mn}$ is exactly Schur orthogonality for the circle, and Parseval's identity is the Plancherel theorem for $G$.",
      ],
      example: [
        "**Quantum mechanics.** Angular momentum states form representations of $SU(2)$; the allowed total spins when adding particles are given by Clebsch-Gordan; spherical harmonics $Y_\\ell^m$ are the weight vectors of $V_{2\\ell}$ and the Wigner $D$-matrices are its matrix coefficients; atomic spectra and the periodic table follow from the degeneracies $2n^2$.",
        "**Particle physics.** The Standard Model gauge group $SU(3)\\times SU(2)\\times U(1)$ and its representations classify quarks and leptons; the eightfold way arranges hadrons in representations of $SU(3)$ (octet and decuplet); Wigner's classification identifies particles with irreducible unitary representations of the Poincare group.",
        "**Signal processing and robotics.** Harmonic analysis on $SO(3)$ and $S^2$ (spherical harmonics, Wigner $D$) is used in $3$D shape matching, cosmic microwave background analysis, rotation-equivariant neural networks and in computing orientation distributions.",
      ],
      mistakes: [
        "Thinking $SU(2)$ and $SO(3)$ have the same representations. Only the $V_n$ with $n$ even (odd dimension $n+1$) descend to $SO(3)$; half-integer spins do not.",
        "Forgetting the weights of $V_n$ go in steps of $2$ from $n$ to $-n$, giving dimension $n+1$, not $n$.",
        "Using the wrong measure when integrating characters over $SU(2)$: it is $\\frac2\\pi\\sin^2\\theta\\,d\\theta$, not uniform in $\\theta$.",
        "Assuming non-compact groups have unitary finite-dimensional irreducibles. Non-trivial unitary irreducibles are infinite-dimensional.",
        "Confusing the Lie algebra representation with the group representation for non-simply-connected groups: integration can fail ($V_1$ of $\\mathfrak{so}(3)=\\mathfrak{su}(2)$ does not integrate to $SO(3)$).",
      ],
      formulas: [
        "$U(1)$: $\\chi_n(e^{i\\theta})=e^{in\\theta}$; $SU(2)$: $V_n=\\mathrm{Sym}^n\\mathbb C^2$, $\\dim=n+1$, $\\chi_n=\\dfrac{\\sin((n+1)\\theta)}{\\sin\\theta}$",
        "$SO(3)$: $V_{2\\ell}$, $\\dim=2\\ell+1$ (spherical harmonics); $V_n$ descends iff $n$ even",
        "$V_m\\otimes V_n=\\bigoplus_{k=0}^{\\min(m,n)}V_{m+n-2k}$; $\\chi_m\\chi_n=\\sum\\chi_{m+n-2k}$",
        "$\\int_G\\chi_V\\overline{\\chi_W}\\,dg=\\delta_{VW}$; $SU(2)$: $dg=\\frac2\\pi\\sin^2\\theta\\,d\\theta$",
        "Peter-Weyl: $L^2(G)=\\widehat\\bigoplus V\\otimes V^*$; Weyl: $\\int_Gf=\\frac1{|W|}\\int_Tf|\\Delta|^2$",
      ],
      deep: {
        intro: [
          "**Highest weight theorem for compact groups.** Irreducible representations of a compact connected Lie group $G$ with maximal torus $T$ correspond to dominant weights (the Theorem of the Highest Weight); the Weyl character formula and the Borel-Weil theorem realize $V_\\lambda$ as holomorphic sections of a line bundle on the flag variety $G/T$, linking representation theory and geometry. For $SU(2)$, $G/T=\\mathbb{CP}^1$ and $V_n=H^0(\\mathbb{CP}^1,\\mathcal O(n))$.",
          "**Unitary dual and Harish-Chandra theory.** For semisimple non-compact groups, Harish-Chandra's theory describes the unitary dual via principal and discrete series and the Plancherel measure on $L^2(G)$; the Langlands program relates automorphic representations of $GL_n(\\mathbb A)$ to Galois representations, unifying number theory and representation theory.",
          "**Quantum groups and topological invariants.** The quantum group $U_q(\\mathfrak{sl}_2)$ has representation category giving the Jones polynomial of knots (via the Temperley-Lieb algebra); Reshetikhin-Turaev constructs $3$-manifold invariants from its representations at roots of unity.",
        ],
        key: [
          "**Borel-Weil:** $V_n=H^0(\\mathbb{CP}^1,\\mathcal O(n))$ for $SU(2)$.",
          "**Harish-Chandra and Langlands:** unitary duals and automorphic representations.",
          "**Quantum groups** produce knot invariants such as the Jones polynomial.",
        ],
        example: [
          "**Borel-Weil.** $H^0(\\mathbb{CP}^1,\\mathcal O(2))$ is the space of quadratic polynomials in two variables, $3$-dimensional: $V_2$.",
          "**Jones polynomial.** The Jones polynomial of the trefoil is $-t^{-4}+t^{-3}+t^{-1}$, computed from the representation $V_1$ of $U_q(\\mathfrak{sl}_2)$.",
          "**Principal series.** The representation of $SL_2(\\mathbb R)$ on functions on the circle with weight $\\sigma+it$ is unitary irreducible for real $t$.",
        ],
        mistakes: [
          "Applying the highest weight theorem to non-compact groups (representations are infinite-dimensional).",
          "Confusing quantum groups with groups (they are Hopf algebras).",
          "Assuming Borel-Weil gives all representations without dominance conditions.",
        ],
        formulas: [
          "$V_n\\cong H^0(\\mathbb{CP}^1,\\mathcal O(n))$",
          "$V(-1)^{n}$-twist: $-I$ acts by $(-1)^n$ on $V_n$",
          "Jones polynomial from $\\mathfrak{sl}_2$ at $q=e^{i\\pi/(k+2)}$",
        ],
      },
      quiz: [
        mc("Basics", "The irreducible representations of the circle $U(1)$ are", "the characters $e^{in\\theta}$, $n\\in\\mathbb Z$", ["the sine and cosine functions", "$V_n$ of dimension $n+1$", "only the trivial one"], "Fourier series."),
        mc("Basics", "The irreducible representation $V_n$ of $SU(2)$ has dimension", "$n+1$ (spin $n/2$)", ["$n$", "$2n+1$", "$n^2$"], "$\\mathrm{Sym}^n\\mathbb C^2$."),
        mc("Key ideas", "The character of $V_n$ on $\\operatorname{diag}(e^{i\\theta},e^{-i\\theta})$ is", "$\\dfrac{\\sin((n+1)\\theta)}{\\sin\\theta}$", ["$\\cos n\\theta$", "$n\\theta$", "$e^{in\\theta}$"], "Sum of weights $e^{ik\\theta}$."),
        mc("Key ideas", "The representation $V_n$ of $SU(2)$ factors through $SO(3)$ iff", "$n$ is even", ["$n$ is odd", "$n=0$ only", "$n$ is prime"], "$-I$ acts by $(-1)^n$."),
        mc("Worked examples", "$V_1\\otimes V_1$ equals", "$V_2\\oplus V_0$ (spin $1$ plus spin $0$)", ["$V_2$", "$V_1\\oplus V_1$", "$V_3\\oplus V_0$"], "$4=3+1$."),
        mc("Worked examples", "The hydrogen level $n=3$ has orbital degeneracy", "$9$", ["$3$", "$6$", "$27$"], "$1+3+5$ (times $2$ for spin)."),
        mc("Worked examples", "The measure for integrating class functions over $SU(2)$ is", "$\\frac2\\pi\\sin^2\\theta\\,d\\theta$ on $[0,\\pi]$", ["$d\\theta/\\pi$", "$\\cos\\theta\\,d\\theta$", "$\\sin\\theta\\,d\\theta$"], "From the Weyl integration formula."),
        mc("Theory and proofs", "Complete reducibility for compact groups is proved by", "averaging an inner product with Haar measure", ["Zorn's lemma", "the Killing form", "Burnside's lemma"], "The complement is then invariant."),
        mc("Theory and proofs", "The Peter-Weyl theorem says matrix coefficients of irreducibles are", "an orthogonal basis of $L^2(G)$", ["linearly dependent", "a basis of $\\mathfrak g$", "constant"], "Generalizes Fourier series."),
        mc("Theory and proofs", "Every Lie algebra representation integrates to the group when $G$ is", "connected and simply connected", ["compact only", "abelian", "finite"], "$SU(2)$ yes, $SO(3)$ no."),
        mc("Common mistakes", "Half-integer spin representations are", "representations of $SU(2)$ but not of $SO(3)$", ["of $SO(3)$ only", "of both", "of neither"], "They are spinors."),
        mc("Common mistakes", "Non-trivial unitary irreducibles of a non-compact semisimple group are", "infinite-dimensional", ["finite-dimensional", "one-dimensional", "trivial"], "E.g. $SL_2(\\mathbb R)$ principal series.", true),
        mc("Common mistakes", "Weights of $V_n$ run", "from $n$ to $-n$ in steps of $2$", ["from $n$ to $0$", "from $1$ to $n$", "over all integers"], "$n+1$ weights."),
        mc("Quick reference", "Fourier series is the Peter-Weyl theorem for", "the circle group $U(1)$", ["$SU(2)$", "$S_3$", "$\\mathbb R$ only"], "$L^2(U(1))=\\bigoplus\\mathbb Ce^{in\\theta}$."),
        mc("Quick reference", "$SU(2)\\to SO(3)$ is", "a $2:1$ covering with kernel $\\{\\pm I\\}$", ["an isomorphism", "$3:1$", "a quotient by $S_3$"], "$SU(2)=\\mathrm{Spin}(3)$."),
      ],
    },
    {
      id: "quiver-representations-path-algebras-gabriel-theorem-dynkin-diagrams-tits-form-and-indecomposables",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Quiver Representations: Path Algebras, Gabriel's Theorem, Dynkin Diagrams, the Tits Form and Indecomposables",
      keywords: ["quiver is a directed graph and a representation assigns vector spaces and linear maps", "indecomposable representations of a quiver", "gabriel theorem finite type iff dynkin diagram a d e", "indecomposables correspond to positive roots", "tits quadratic form and dimension vectors", "kronecker quiver and a family of indecomposables over p 1", "path algebra of a quiver is hereditary", "euler form and ext between quiver representations", "jordan quiver modules over k x", "linear a n quiver indecomposables are intervals", "reflection functors bernstein gelfand ponomarev", "subspace problem and d4 quiver"],
      intro: [
        "A **quiver** is just a directed graph. A **representation** of a quiver $Q$ assigns a vector space $V_i$ to each vertex $i$ and a linear map $V_a:V_{s(a)}\\to V_{t(a)}$ to each arrow $a$. This tiny definition contains a huge amount of linear algebra: a representation of the quiver with one vertex and one loop is a linear operator (Jordan form), a representation of the quiver with two vertices and two arrows (the **Kronecker quiver**) is a pair of matrices up to equivalence, and representations of a chain $1\\to2\\to\\cdots\\to n$ are chains of linear maps, the objects of persistent homology.",
        "The central question is to classify the **indecomposable** representations, those that cannot be written as a direct sum of two nonzero ones, since every representation is a direct sum of indecomposables (Krull-Schmidt). **Gabriel's theorem** gives a striking answer: a connected quiver has only **finitely many** indecomposables if and only if its underlying graph is a **Dynkin diagram** of type $A_n,D_n,E_6,E_7,E_8$, and then the indecomposables correspond bijectively to the **positive roots** of the corresponding root system, with dimension vectors given by the roots. This connects quivers to Lie algebras and singularities (ADE classification).",
        "This guide defines quiver representations and the path algebra, classifies the indecomposables of $A_n$ and discusses $D_4$, states and illustrates Gabriel's theorem with the Tits quadratic form, and examines the infinite-type examples (the Jordan and Kronecker quivers).",
      ],
      key: [
        "**Definition.** A quiver $Q=(Q_0,Q_1,s,t)$: vertices, arrows $a:s(a)\\to t(a)$. A representation $V=((V_i)_{i\\in Q_0},(V_a)_{a\\in Q_1})$ with $V_a:V_{s(a)}\\to V_{t(a)}$ linear; a morphism is a family of maps $f_i:V_i\\to W_i$ commuting with all arrows. The **dimension vector** is $\\underline{\\dim}V=(\\dim V_i)_i$. Representations form an abelian category $\\operatorname{Rep}(Q)$, equivalent to modules over the **path algebra** $kQ$ (basis: paths; multiplication: concatenation).",
        "**Path algebra.** For $A_3:\\ 1\\xrightarrow{a}2\\xrightarrow{b}3$ the paths are $e_1,e_2,e_3,a,b,ba$: $\\dim kQ=6$. The path algebra is finite-dimensional iff $Q$ has no oriented cycles. It is **hereditary** (submodules of projectives are projective), so $\\operatorname{Ext}^n=0$ for $n\\ge2$.",
        "**Krull-Schmidt and indecomposables.** Every finite-dimensional representation is a direct sum of indecomposables, uniquely up to isomorphism and order. The simples are the one-dimensional representations $S_i$ (dimension vector $e_i$, all maps zero) for acyclic $Q$.",
        "**The quiver $A_n$.** For the linear orientation $1\\to2\\to\\cdots\\to n$ every indecomposable is an **interval module** $I[i,j]$: dimension $1$ on vertices $i\\le k\\le j$ with identity maps and $0$ elsewhere. There are $\\binom{n+1}2=\\frac{n(n+1)}2$ of them: $A_2$ has $3$ ($(1,0),(0,1),(1,1)$), $A_3$ has $6$. The decomposition of a representation into intervals is the **barcode** of persistent homology.",
        "**Gabriel's theorem.** A connected quiver $Q$ has finitely many isomorphism classes of indecomposable representations iff the underlying graph is one of the Dynkin diagrams $A_n$ ($n\\ge1$), $D_n$ ($n\\ge4$), $E_6,E_7,E_8$ (regardless of orientation). Moreover $V\\mapsto\\underline{\\dim}V$ gives a bijection between indecomposables and the **positive roots** of the root system, so the number of indecomposables is the number of positive roots: $A_n$: $\\frac{n(n+1)}2$; $D_4$: $12$; $D_n$: $n(n-1)$; $E_6$: $36$; $E_7$: $63$; $E_8$: $120$.",
        "**The Tits form.** $q_Q(d)=\\sum_{i}d_i^2-\\sum_{a:i\\to j}d_id_j$. Gabriel: $Q$ is of finite type iff $q_Q$ is **positive definite**, and then the indecomposables have dimension vectors the positive roots, namely vectors $d>0$ with $q_Q(d)=1$. For $A_2$: $q=d_1^2+d_2^2-d_1d_2$, positive definite, with $q=1$ at $(1,0),(0,1),(1,1)$ ✓. For the quiver $\\bullet\\Rightarrow\\bullet$ (two parallel arrows): $q=d_1^2+d_2^2-2d_1d_2=(d_1-d_2)^2$, positive **semi**definite, zero at $(1,1)$: infinite type.",
        "**Euler form and Ext.** For a hereditary algebra, $\\dim\\operatorname{Hom}(V,W)-\\dim\\operatorname{Ext}^1(V,W)=\\langle\\underline\\dim V,\\underline\\dim W\\rangle=\\sum_id_ie_i-\\sum_{a:i\\to j}d_ie_j$. In $A_2$: $\\langle e_1,e_2\\rangle=0-1=-1$, so $\\operatorname{Hom}(S_1,S_2)=0$ and $\\dim\\operatorname{Ext}^1(S_1,S_2)=1$: the unique nonsplit extension is the indecomposable of dimension vector $(1,1)$.",
        "**Infinite type: Jordan and Kronecker.** The Jordan quiver (one vertex, one loop) has representations $=k[x]$-modules $=$ (vector space, operator): the indecomposables are the Jordan blocks $J_n(\\lambda)$, a one-parameter family per dimension. The **Kronecker quiver** $1\\rightrightarrows2$: a pair of maps $(A,B):V_1\\to V_2$. In dimension $(1,1)$ the indecomposables are given by a point $[a:b]\\in\\mathbb P^1$: a whole $\\mathbb P^1$ of non-isomorphic representations. Kronecker classified all indecomposables (preprojective, preinjective and regular, parametrized by $\\mathbb P^1$ and Jordan data).",
        "**The $D_4$ quiver and subspace problems.** $D_4$ is the star with a center $0$ and three arms $1,2,3$ (arrows into the center): a representation is a vector space $V_0$ with three maps into it, the **three-subspace problem**. Its $12$ indecomposables have the $12$ positive roots as dimension vectors: $e_0$, $e_1,e_2,e_3$, $e_0+e_i$ ($3$), $e_0+e_i+e_j$ ($3$), $e_0+e_1+e_2+e_3$ and the maximal root $2e_0+e_1+e_2+e_3$ (three lines in a plane in general position): $4+3+3+1+1=12$. **Four** subspaces of a plane (the affine quiver $\\tilde D_4$) already give a one-parameter family, the cross-ratio of four lines.",
        "**Reflection functors and the proof.** Bernstein-Gelfand-Ponomarev's reflection functors $S_i^\\pm$ change the orientation at a sink or source $i$ and act on dimension vectors by the simple reflection $s_i(d)=d-\\langle d,\\alpha_i\\rangle_{\\text{sym}}\\alpha_i$; applying them repeatedly reduces any indecomposable to a simple one, proving that dimension vectors form a single Weyl group orbit of the simple roots, the positive roots.",
      ],
      theory: [
        "**Representations as modules.** A representation $V$ gives a $kQ$-module $M=\\bigoplus V_i$ with the arrows acting by the $V_a$ and the trivial paths $e_i$ projecting to the summands; conversely a $kQ$-module decomposes by the idempotents $e_i$. So $\\operatorname{Rep}(Q)\\simeq kQ\\text{-}\\mathrm{mod}$. Projective modules $P_i=kQe_i$ correspond to paths starting at $i$; for $A_3$ above, $P_1$ has dimension vector $(1,1,1)$, $P_2=(0,1,1)$, $P_3=(0,0,1)$.",
        "**Hereditary: Ext vanishes in degree $\\ge2$.** The path algebra has projective resolutions of length at most one: $0\\to\\bigoplus_{a}P_{t(a)}\\otimes V_{s(a)}\\to\\bigoplus_iP_i\\otimes V_i\\to V\\to0$ (the standard resolution of a representation). Applying $\\operatorname{Hom}(-,W)$ gives the exact sequence $0\\to\\operatorname{Hom}(V,W)\\to\\bigoplus_i\\operatorname{Hom}(V_i,W_i)\\to\\bigoplus_a\\operatorname{Hom}(V_{s(a)},W_{t(a)})\\to\\operatorname{Ext}^1(V,W)\\to0$, whose Euler count is the formula $\\dim\\operatorname{Hom}-\\dim\\operatorname{Ext}^1=\\sum d_ie_i-\\sum d_ie_j$.",
        "**Why a root has $q(d)=1$.** An indecomposable $V$ over an algebraically closed field of finite type has $\\operatorname{End}(V)=k$ and $\\operatorname{Ext}^1(V,V)=0$ (rigid), so $q(d)=\\langle d,d\\rangle=\\dim\\operatorname{End}-\\dim\\operatorname{Ext}^1=1$. Conversely, if $q$ is positive definite the integral solutions of $q(d)=1$ are the roots, finitely many, and each is realized by exactly one indecomposable.",
        "**Positive definiteness and Dynkin diagrams.** The symmetrization of $q$ is the quadratic form whose bilinear form is the Cartan matrix $C=2I-\\text{adj}$ of the graph: $q(d)=\\frac12d^TCd$. $C$ is positive definite iff the graph is a Dynkin diagram of type ADE (the classification of positive definite Cartan matrices of simply laced type), semidefinite iff it is an affine (Euclidean) diagram $\\tilde A_n,\\tilde D_n,\\tilde E_{6,7,8}$ (tame type), indefinite otherwise (wild type).",
        "**Tame and wild.** Affine quivers have infinitely many indecomposables in one-parameter families (tame, classified by Donovan-Freislich and Nazarova); all other connected quivers are wild, where classification is as hard as classifying pairs of matrices up to simultaneous conjugation (the **Drozd trichotomy**: finite, tame, wild).",
      ],
      proofs: [
        "**Indecomposables of $A_2$.** $1\\xrightarrow{a}2$: a representation is a linear map $V_a:V_1\\to V_2$. Up to isomorphism (rank-nullity) it is a direct sum of $\\ker$ (the simple $S_1$, dimension vector $(1,0)$), the cokernel (the simple $S_2$, $(0,1)$) and copies of the identity $k\\to k$ ($(1,1)$). So there are exactly $3$ indecomposables, matching the $3$ positive roots of $A_2$ ($\\alpha_1,\\alpha_2,\\alpha_1+\\alpha_2$) and the intervals $[1,1],[2,2],[1,2]$.",
        "**Counting positive roots.** Generating all roots by reflecting simple roots in the Cartan matrix (computed): $A_2$: $3$; $A_3$: $6$; $D_4$: $12$; $E_6$: $36$; $E_8$: $120$. For $D_4$ with center $0$ and arms $1,2,3$ the roots are $e_0$, $e_1,e_2,e_3$ ($4$ simple roots), $e_0+e_i$ ($3$), $e_0+e_i+e_j$ ($3$), $e_0+e_1+e_2+e_3$ ($1$) and $2e_0+e_1+e_2+e_3$ ($1$): total $12$ ✓.",
        "**Tits form of $A_2$.** $q(d_1,d_2)=d_1^2+d_2^2-d_1d_2$. Values: $q(1,0)=1$, $q(0,1)=1$, $q(1,1)=1$, $q(2,1)=4+1-2=3$, $q(1,2)=3$, $q(2,2)=4$, so the vectors with $q=1$ are exactly the three roots, and $q$ is positive definite ($=(d_1-\\frac{d_2}2)^2+\\frac34d_2^2>0$).",
        "**Kronecker quiver is infinite type.** $q(d_1,d_2)=d_1^2+d_2^2-2d_1d_2=(d_1-d_2)^2$ vanishes at $(1,1),(2,2),\\dots$ (isotropic vectors). For $d=(1,1)$ a representation is a pair $(\\alpha,\\beta)\\in k^2\\setminus0$ of scalars (the two maps $k\\to k$), isomorphic to $(\\alpha',\\beta')$ iff proportional (rescaling $V_1$ and $V_2$). So the isomorphism classes of indecomposables of dimension $(1,1)$ are the points $[\\alpha:\\beta]$ of $\\mathbb P^1(k)$: infinitely many.",
        "**$\\operatorname{Ext}$ in $A_2$.** $\\langle e_1,e_2\\rangle=d_1e_1\\cdot$ formula: $\\sum_id_ie_i=1\\cdot0+0\\cdot1=0$ and $\\sum_{a:1\\to2}d_1e_2=1\\cdot1=1$, so $\\dim\\operatorname{Hom}(S_1,S_2)-\\dim\\operatorname{Ext}^1(S_1,S_2)=0-1=-1$. Since $\\operatorname{Hom}(S_1,S_2)=0$, $\\dim\\operatorname{Ext}^1=1$: the extension $0\\to S_2\\to E\\to S_1\\to0$ with $E=(k\\xrightarrow{1}k)$ is non-split. The reverse, $\\operatorname{Ext}^1(S_2,S_1)=0$: every extension of $S_2$ by $S_1$ splits.",
        "**Persistence barcode.** A persistence module $H_1(X_{\\epsilon_1})\\to H_1(X_{\\epsilon_2})\\to H_1(X_{\\epsilon_3})\\to H_1(X_{\\epsilon_4})$ is a representation of $A_4$ with $10$ possible interval summands $I[i,j]$; the decomposition into intervals records when each loop is born (at $i$) and dies (after $j$), a bar $[i,j]$ in the barcode. The multiplicities of the intervals are unique by Krull-Schmidt.",
      ],
      example: [
        "**Topological data analysis.** Persistence modules are representations of $A_n$ (and $\\mathbb R$ with the linear order); their interval decomposition (the barcode or persistence diagram) is the basic invariant used in shape analysis, materials science, neuroscience and machine learning.",
        "**Lie theory and singularities.** Gabriel's ADE theorem links quivers to the simple Lie algebras (via roots, and Kac's theorem extends it to all quivers via Kac-Moody algebras) and to the Kleinian singularities $\\mathbb C^2/\\Gamma$ for finite $\\Gamma\\subset SU(2)$ through the McKay correspondence.",
        "**Linear algebra problems.** Classification problems such as pairs of matrices up to equivalence (Kronecker), a linear operator up to similarity (Jordan) and subspace arrangements are quiver representation problems with a uniform solution method; neural networks with linear layers are representations of a quiver and their symmetries are its endomorphisms.",
      ],
      mistakes: [
        "Thinking a quiver representation is a representation of a group. It assigns vector spaces and maps to a directed graph, with no relations or inverses.",
        "Assuming the number of indecomposables depends on the orientation of arrows. For Dynkin diagrams it depends only on the underlying graph (Gabriel), though the modules themselves differ.",
        "Confusing the number of indecomposables with the number of vertices: $A_n$ has $\\frac{n(n+1)}2$, $D_4$ has $12$, $E_8$ has $120$.",
        "Forgetting the dimension vector is a vector over vertices: $(1,1,0)$ and $(0,1,1)$ are different roots of $A_3$.",
        "Expecting finite type for every small quiver: the Kronecker quiver with only two vertices already has infinitely many indecomposables.",
      ],
      formulas: [
        "$V_a:V_{s(a)}\\to V_{t(a)}$; $\\underline\\dim V=(\\dim V_i)$; $\\operatorname{Rep}(Q)\\simeq kQ\\text{-mod}$",
        "$A_n$: $\\frac{n(n+1)}2$ interval modules; Gabriel: finite type $\\iff$ ADE; indecomposables $\\leftrightarrow$ positive roots",
        "Tits form $q(d)=\\sum d_i^2-\\sum_{a:i\\to j}d_id_j$; roots: $q(d)=1$; positive definite $\\iff$ Dynkin",
        "$\\dim\\operatorname{Hom}(V,W)-\\dim\\operatorname{Ext}^1(V,W)=\\sum d_ie_i-\\sum_{a:i\\to j}d_ie_j$",
        "positive roots: $D_4$: $12$, $E_6$: $36$, $E_7$: $63$, $E_8$: $120$; Kronecker: $q=(d_1-d_2)^2$",
      ],
      deep: {
        intro: [
          "**Kac's theorem.** For an arbitrary quiver without loops, the dimension vectors of indecomposables over a finite field or algebraically closed field are exactly the positive roots of the associated Kac-Moody algebra (real and imaginary roots); real roots have unique indecomposables, imaginary roots come in families whose number is given by a polynomial in $q$ with nonnegative integer coefficients (Kac's conjecture, proved by Hausel).",
          "**Moduli of quiver representations.** Stability conditions (King) and geometric invariant theory construct moduli spaces $\\mathcal M_d^{ss}(Q,\\theta)$ of semistable representations; they include Grassmannians (quiver $\\bullet\\to\\bullet$ with dimension $(k,n)$), projective spaces (Kronecker) and Nakajima quiver varieties, central in geometric representation theory and in the construction of Hilbert schemes of points.",
          "**Derived categories and cluster algebras.** The derived category of a Dynkin quiver is determined by the diagram and carries the Auslander-Reiten quiver; cluster algebras (Fomin-Zelevinsky) are categorified by cluster categories of quivers, linking quiver mutation to combinatorics of triangulations and to Teichmuller theory.",
        ],
        key: [
          "**Kac's theorem:** indecomposables $\\leftrightarrow$ roots of a Kac-Moody algebra.",
          "**Moduli of representations:** King stability; Grassmannians, Nakajima varieties.",
          "**Cluster algebras** are categorified by quiver representation theory.",
        ],
        example: [
          "**Moduli.** For the Kronecker quiver and dimension $(1,1)$ the moduli space of stable representations is $\\mathbb P^1$; for the Grassmannian quiver $\\bullet\\to\\bullet$ with $(k,n)$ one gets $\\operatorname{Gr}(k,n)$.",
          "**Cluster.** The cluster algebra of type $A_2$ has $5$ cluster variables (the pentagon), matching $3$ roots plus $2$ negative simples.",
          "**Imaginary root.** For $\\tilde A_1$ (Kronecker) $\\delta=(1,1)$ is an imaginary root with a $\\mathbb P^1$ of indecomposables ($q+1$ over $\\mathbb F_q$).",
        ],
        mistakes: [
          "Applying Gabriel's finiteness to non-Dynkin quivers.",
          "Assuming moduli of all representations exist without stability.",
          "Confusing clusters with roots.",
        ],
        formulas: [
          "$A_d(q)$: number of absolutely indecomposables over $\\mathbb F_q$ of dimension $d$ (Kac polynomial)",
          "$\\mathcal M_{(k,n)}^{ss}\\cong\\operatorname{Gr}(k,n)$ for $\\bullet\\to\\bullet$",
          "cluster variables of $A_n$: $\\frac{n(n+3)}2$",
        ],
      },
      quiz: [
        mc("Basics", "A representation of a quiver assigns", "a vector space to each vertex and a linear map to each arrow", ["a group to each vertex", "a number to each arrow", "a matrix to the whole graph"], "Directed graph plus linear algebra."),
        mc("Basics", "The path algebra of $1\\to2\\to3$ has dimension", "$6$", ["$3$", "$4$", "$9$"], "Paths $e_1,e_2,e_3,a,b,ba$."),
        mc("Key ideas", "Gabriel's theorem says a connected quiver has finite type iff its underlying graph is", "a Dynkin diagram of type $A,D,E$", ["a tree", "a cycle", "any connected graph"], "Independent of orientation."),
        mc("Key ideas", "The indecomposables of a Dynkin quiver correspond to", "the positive roots (via dimension vectors)", ["the vertices", "the arrows", "the subgroups of $S_n$"], "Roots have $q(d)=1$."),
        mc("Worked examples", "The number of indecomposables of $A_3$ is", "$6$", ["$3$", "$4$", "$12$"], "Intervals $[i,j]$ in $\\{1,2,3\\}$."),
        mc("Worked examples", "The number of indecomposables of $D_4$ is", "$12$", ["$6$", "$24$", "$16$"], "$12$ positive roots."),
        mc("Worked examples", "For the Kronecker quiver the Tits form is", "$(d_1-d_2)^2$, with infinite type", ["$d_1^2+d_2^2$", "positive definite", "$d_1d_2$"], "Zero at $(1,1)$: a $\\mathbb P^1$ of indecomposables."),
        mc("Theory and proofs", "Quiver representations are the same as", "modules over the path algebra $kQ$", ["representations of groups", "linear operators on one space", "sheaves"], "Idempotents $e_i$ give the vertex spaces."),
        mc("Theory and proofs", "For a hereditary algebra, $\\dim\\operatorname{Hom}-\\dim\\operatorname{Ext}^1$ equals", "the Euler form $\\sum d_ie_i-\\sum_{a:i\\to j}d_ie_j$", ["$d_1+d_2$", "the number of arrows", "$0$"], "Extensions vanish above degree $1$."),
        mc("Theory and proofs", "A root satisfies $q(d)=1$ because an indecomposable of finite type has", "$\\operatorname{End}=k$ and $\\operatorname{Ext}^1(V,V)=0$", ["$V$ simple", "$d=1$", "two summands"], "Rigid objects."),
        mc("Common mistakes", "In $A_2$ the extension of $S_1$ by $S_2$ is", "the nonsplit indecomposable of dimension vector $(1,1)$", ["split", "zero", "$S_1\\oplus S_2$"], "$\\operatorname{Ext}^1(S_1,S_2)=k$."),
        mc("Common mistakes", "Finite type depends on", "the underlying graph (not the orientation)", ["the orientation only", "the number of vertices only", "the field"], "Gabriel's theorem.", true),
        mc("Common mistakes", "The Jordan quiver (one loop) has", "infinitely many indecomposables (Jordan blocks)", ["one indecomposable", "no indecomposables", "finitely many"], "$k[x]$-modules."),
        mc("Quick reference", "In persistent homology the interval modules of $A_n$ give", "the barcode", ["the Betti numbers", "the Euler characteristic", "the fundamental group"], "Birth and death of features."),
        mc("Quick reference", "Positive definiteness of the Tits form characterizes", "Dynkin diagrams (finite type)", ["affine diagrams", "wild quivers", "all quivers"], "Semidefinite: tame; indefinite: wild."),
      ],
    },
  );

  // ---- Lie group representations: the SU(2) characters; the orbital degeneracies and hydrogen levels. ----
  const su2Chars = (() => {
    const ox = 50; const oy = 100; const sx = 78; const sy = 18;
    let inner = text(240, 14, "SU(2) characters sin((n+1) t)/sin t on the torus angle t", label("fg-ta", "middle", 12));
    inner += line(ox, oy, ox + sx * Math.PI + 6, oy, "fg-axis") + line(ox, oy - 62, ox, oy + 44, "fg-axis");
    [[1, "fg-a"], [2, "fg-b"], [3, "fg-c"]].forEach(([n, k]) => {
      let d = ""; for (let i = 1; i <= 120; i += 1) { const t = (i / 120) * Math.PI; const v = Math.sin((n + 1) * t) / Math.sin(t); d += `${i === 1 ? "M" : "L"}${FG.n(ox + t * sx / 1)},${FG.n(oy - v * sy / (n >= 2 ? 1.4 : 1))} `; }
      inner += path(d, k);
    });
    inner += text(ox + sx * Math.PI + 4, oy + 14, "pi", label("fg-tm", "middle", 9)) + text(ox - 6, oy - 36, "dim", label("fg-tm", "end", 9));
    inner += text(420, 54, "n = 1: 2 cos t", label("fg-ta", "middle", 10)) + text(420, 70, "n = 2: 1 + 2 cos 2t", label("fg-tb", "middle", 10)) + text(420, 86, "n = 3: 2 cos 3t + 2 cos t", label("fg-tc", "middle", 10)) + text(420, 112, "orthonormal for", label("fg-t", "middle", 10)) + text(420, 126, "(2/pi) sin^2 t dt", label("fg-t", "middle", 10));
    return FG.svg(inner, "Graphs over the angle t from 0 to pi of the SU(2) characters sine of (n plus 1) t over sine t for n equal 1, 2 and 3: 2 cosine t, 1 plus 2 cosine 2t, and 2 cosine 3t plus 2 cosine t, whose values at t equal 0 are the dimensions 2, 3 and 4; they are orthonormal for the Haar measure two over pi times sine squared t d t", { w: 480, h: 176 });
  })();
  const hydrogen = (() => {
    const levels = [[1, [1]], [2, [1, 3]], [3, [1, 3, 5]]];
    let inner = text(240, 14, "SO(3) pieces V_(2l) of the hydrogen levels: n^2 = 1 + 3 + 5 + ...", label("fg-ta", "middle", 12));
    levels.forEach(([n, parts], j) => {
      const y = 50 + j * 36; inner += text(40, y + 4, `n = ${n}`, label("fg-tb", "middle", 11));
      let x = 80; parts.forEach((d, l) => { const w = 40 + d * 6; inner += rect(x, y - 12, w, 24, ["fg-fill-a", "fg-fill-b", "fg-fill-c"][l], 3) + text(x + w / 2, y + 4, `l=${l}: ${d}`, label("fg-t", "middle", 9)); x += w + 6; });
      inner += text(x + 8, y + 4, `total ${n * n}  (x2 spin = ${2 * n * n})`, label("fg-tc", "start", 10));
    });
    inner += text(240, 168, "shell sizes 2, 8, 18 of the periodic table: hidden SO(4) symmetry", label("fg-tm", "middle", 10));
    return FG.svg(inner, "Rows for the hydrogen energy levels n equal 1, 2 and 3 showing boxes for the orbital angular momentum l from 0 to n minus 1 with dimensions 2l plus 1: n equal 1 has 1; n equal 2 has 1 plus 3 for a total of 4; n equal 3 has 1 plus 3 plus 5 for a total of 9; doubling for spin gives 2, 8 and 18, the shell sizes of the periodic table, explained by a hidden SO(4) symmetry", { w: 480, h: 176 });
  })();
  FIGURES["representations-of-lie-groups-su2-so3-spin-peter-weyl-theorem-characters-and-weights"] = [
    { section: "Key ideas", caption: "The characters of SU(2) are orthonormal for the Haar measure; their values at t = 0 are the dimensions.", svg: su2Chars },
    { section: "Worked examples", caption: "Orbital pieces add up to n squared, explaining the degeneracy of hydrogen.", svg: hydrogen },
  ];

  // ---- Quiver representations: the A_3 interval modules; the Kronecker quiver's P^1 family. ----
  const intervals = (() => {
    let inner = text(240, 14, "A_3: 1 -> 2 -> 3 has 6 indecomposables (intervals)", label("fg-ta", "middle", 12));
    const xs = [70, 130, 190];
    xs.forEach((x, i) => { inner += circle(x, 40, 9, "fg-fill-a") + text(x, 44, String(i + 1), label("fg-t", "middle", 11)); if (i < 2) inner += arrow(x + 12, 40, xs[i + 1] - 12, 40, "fg-a"); });
    const ints = [[1, 1], [2, 2], [3, 3], [1, 2], [2, 3], [1, 3]];
    ints.forEach(([a, b], j) => { const y = 70 + j * 16; xs.forEach((x, i) => { const on = i + 1 >= a && i + 1 <= b; inner += circle(x, y, 5, on ? "fg-fill-b" : "fg-fill-d"); }); for (let k = a; k < b; k += 1) inner += line(xs[k - 1] + 5, y, xs[k] - 5, y, "fg-b"); inner += text(240, y + 4, `[${a},${b}]  dim vector (${[1, 2, 3].map((v) => (v >= a && v <= b ? 1 : 0)).join(",")})`, label("fg-t", "start", 10)); });
    inner += text(420, 100, "= barcode bars", label("fg-tc", "middle", 10)) + text(420, 114, "of persistent", label("fg-tc", "middle", 10)) + text(420, 128, "homology", label("fg-tc", "middle", 10));
    return FG.svg(inner, "The linear quiver 1 to 2 to 3 at the top and below it its six indecomposable representations drawn as intervals: [1,1], [2,2], [3,3], [1,2], [2,3] and [1,3], each with dimension vector one on the vertices of the interval and zero elsewhere; these are the bars of a persistence barcode", { w: 480, h: 176 });
  })();
  const kronecker = (() => {
    let inner = text(240, 14, "Kronecker quiver: a P^1 of indecomposables of dimension (1,1)", label("fg-ta", "middle", 12));
    inner += circle(70, 70, 12, "fg-fill-a") + text(70, 74, "k", label("fg-t", "middle", 12)) + circle(190, 70, 12, "fg-fill-b") + text(190, 74, "k", label("fg-t", "middle", 12));
    inner += arrow(84, 62, 176, 62, "fg-a") + text(130, 54, "a", label("fg-ta", "middle", 11)) + arrow(84, 78, 176, 78, "fg-b") + text(130, 94, "b", label("fg-tb", "middle", 11));
    inner += text(130, 120, "(a, b) ~ (c a, c b): the point [a : b] in P^1", label("fg-t", "middle", 11));
    inner += circle(330, 90, 40, "fg-fill-c") + circle(330, 50, 4, "fg-fill-b") + text(330, 94, "P^1", label("fg-tc", "middle", 13)) + text(330, 150, "q(d) = (d1 - d2)^2 = 0 at (1,1)", label("fg-t", "middle", 10));
    inner += text(130, 150, "infinite type: not Dynkin", label("fg-tb", "middle", 10));
    return FG.svg(inner, "Two vertices each carrying a copy of k with two parallel arrows a and b, a representation of the Kronecker quiver; representations of dimension (1,1) correspond to the point a:b of the projective line, drawn as a circle on the right, because rescaling the two spaces identifies pairs of proportional scalars; the Tits form is the square of d1 minus d2, zero at (1,1), showing infinite type", { w: 480, h: 176 });
  })();
  FIGURES["quiver-representations-path-algebras-gabriel-theorem-dynkin-diagrams-tits-form-and-indecomposables"] = [
    { section: "Key ideas", caption: "The indecomposables of a linear quiver are the interval modules, the bars of a barcode.", svg: intervals },
    { section: "Worked examples", caption: "Two parallel arrows already give a whole projective line of indecomposables: infinite type.", svg: kronecker },
  ];
})();
