// Built-in topics (Mathematics, graduate, Homological algebra and category theory, part 2): chain complexes and homology;
// derived functors Ext and Tor; abelian categories; spectral sequences.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "chain-complexes-and-homology-long-exact-sequence-snake-lemma-chain-homotopy-and-quasi-isomorphism",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Chain Complexes and Homology: the Long Exact Sequence, the Snake Lemma, Chain Homotopy and Quasi-Isomorphism",
      keywords: ["homological algebra", "chain complex of modules and its homology", "short exact sequence of complexes gives a long exact sequence", "snake lemma and the connecting homomorphism", "chain homotopy implies equal maps on homology", "quasi isomorphism and acyclic complexes", "koszul complex for k x y", "euler characteristic of a complex equals that of its homology", "five lemma", "mapping cone of a chain map", "cycles boundaries and homology as an obstruction to exactness", "complex 0 to z to z to 0 multiplication by n", "contractible complex has zero homology"],
      intro: [
        "A **chain complex** is a sequence of modules and maps $\\cdots\\to C_{n+1}\\xrightarrow{d}C_n\\xrightarrow{d}C_{n-1}\\to\\cdots$ with $d\\circ d=0$. The **homology** $H_n(C)=\\ker d_n/\\operatorname{im}d_{n+1}$ measures how far the sequence is from being **exact**: a complex is exact exactly when its homology vanishes. This simple algebraic structure underlies the homology of spaces, the cohomology of groups, de Rham cohomology and the derived functors that measure the failure of exactness of Hom and tensor.",
        "Three tools make chain complexes computable. First, a short exact sequence of complexes produces a **long exact sequence** in homology, whose connecting map comes from the **snake lemma**. Second, **chain homotopy** gives a flexible way to prove two maps induce the same map on homology, so homotopy equivalent complexes have the same homology. Third, **quasi-isomorphisms** (chain maps inducing isomorphisms on homology) are the morphisms one inverts to pass to the derived category.",
        "This guide defines complexes and homology with examples (including the Koszul complex), proves the long exact sequence and snake lemma, develops chain homotopy and quasi-isomorphism, and computes with Euler characteristics.",
      ],
      key: [
        "**Definition.** A chain complex $(C_\\bullet,d)$ of modules has $d_{n-1}d_n=0$, so $\\operatorname{im}d_{n+1}\\subseteq\\ker d_n$; the **cycles** $Z_n=\\ker d_n$ and **boundaries** $B_n=\\operatorname{im}d_{n+1}$ give $H_n=Z_n/B_n$. A chain map $f:C\\to D$ ($fd=df$) induces $H_n(f)$; $H_n$ is a functor. A complex is **exact** (acyclic) if $H_n=0$ for all $n$.",
        "**A basic example.** $C:\\ 0\\to\\mathbb Z\\xrightarrow{\\ n\\ }\\mathbb Z\\to0$ (degrees $1,0$) for $n\\ne0$: $H_1=\\ker(n)=0$ and $H_0=\\mathbb Z/n\\mathbb Z$. So this complex is a **free resolution** of $\\mathbb Z/n$, and its homology records the cokernel; tensoring with another group will produce Tor and Ext.",
        "**The Koszul complex.** For $R=k[x,y]$: $0\\to R\\xrightarrow{d_2}R^2\\xrightarrow{d_1}R\\to0$ with $d_1(a,b)=xa+yb$ and $d_2(c)=(-yc,xc)$. It is exact except at the end: $H_0=R/(x,y)=k$, $H_1=H_2=0$ (since $x,y$ is a regular sequence). It is a free resolution of $k$ and computes $\\operatorname{Tor}^R(k,k)$ of rank $1,2,1$.",
        "**Euler characteristic.** For a bounded complex of finite-rank free modules (or finite-dimensional vector spaces), $\\sum(-1)^n\\operatorname{rank}C_n=\\sum(-1)^n\\operatorname{rank}H_n(C)$. For the Koszul complex the ranks $1,2,1$ give $1-2+1=0$, and its only homology, $k=R/(x,y)$, is a torsion $R$-module of rank $0$ ✓.",
        "**Long exact sequence.** If $0\\to A\\xrightarrow{f}B\\xrightarrow{g}C\\to0$ is a short exact sequence of complexes, there is a long exact sequence $\\cdots\\to H_n(A)\\to H_n(B)\\to H_n(C)\\xrightarrow{\\ \\partial\\ }H_{n-1}(A)\\to H_{n-1}(B)\\to\\cdots$. The **connecting homomorphism** $\\partial$ sends the class of a cycle $c\\in C_n$ to the class of $d\\tilde c$ viewed in $A_{n-1}$ where $\\tilde c\\in B_n$ lifts $c$. Mayer-Vietoris, the long exact sequence of a pair and Tor/Ext sequences are all instances.",
        "**Snake lemma.** For a commutative diagram with exact rows $A\\to B\\to C\\to0$ and $0\\to A'\\to B'\\to C'$ and vertical maps $\\alpha,\\beta,\\gamma$, there is an exact sequence $\\ker\\alpha\\to\\ker\\beta\\to\\ker\\gamma\\xrightarrow{\\delta}\\operatorname{coker}\\alpha\\to\\operatorname{coker}\\beta\\to\\operatorname{coker}\\gamma$. It is the algebraic engine behind the long exact sequence, valid in every abelian category.",
        "**Five lemma.** In a commutative diagram with exact rows $A\\to B\\to C\\to D\\to E$ over $A'\\to B'\\to C'\\to D'\\to E'$, if the four outer vertical maps $\\alpha,\\beta,\\delta,\\epsilon$ are isomorphisms (or $\\beta,\\delta$ iso, $\\alpha$ onto, $\\epsilon$ injective), then the middle map $\\gamma$ is an isomorphism. It proves, for example, that a map of spaces inducing isomorphisms on homology of subspace and pair does so on the whole.",
        "**Chain homotopy.** Chain maps $f,g:C\\to D$ are **chain homotopic** if there are $s_n:C_n\\to D_{n+1}$ with $f-g=ds+sd$. Then $H_n(f)=H_n(g)$: for a cycle $z$, $f(z)-g(z)=d(sz)+s(dz)=d(sz)$ is a boundary. A complex is **contractible** if the identity is homotopic to zero; contractible complexes are exact. Homotopy equivalences of spaces give chain homotopy equivalences of their singular complexes, which is the algebraic proof of homotopy invariance.",
        "**Quasi-isomorphism and the derived category.** A chain map inducing isomorphisms on all $H_n$ is a **quasi-isomorphism**. Homotopy equivalences are quasi-isomorphisms, but not conversely in general; for bounded-below complexes of projectives they coincide. Inverting all quasi-isomorphisms gives the **derived category** $D(R)$, where a module is replaced by any resolution of it, and where $\\operatorname{Ext}^n(M,N)=\\operatorname{Hom}_{D(R)}(M,N[n])$.",
      ],
      theory: [
        "**Well-definedness of the connecting map.** Given a cycle $c\\in C_n$, choose $b\\in B_n$ with $g(b)=c$ (surjectivity). Then $g(db)=dg(b)=dc=0$, so $db=f(a)$ for a unique $a\\in A_{n-1}$ (exactness). Moreover $f(da)=d f(a)=d(db)=0$ and $f$ is injective, so $a$ is a cycle. Changing the lift $b$ by $f(a')$ changes $a$ by $da'$, and changing $c$ by a boundary changes $a$ by a boundary; so $[c]\\mapsto[a]$ is a well-defined homomorphism $H_n(C)\\to H_{n-1}(A)$.",
        "**Exactness of the long sequence.** Exactness at $H_n(B)$: $g_*f_*=0$ since $gf=0$; if $b$ is a cycle with $g(b)=dc'$ boundary, lift $c'$ to $b'$, then $b-db'\\in\\ker g=\\operatorname{im}f$ is a cycle in $A$ whose image is $[b]$. Exactness at $H_n(C)$ and $H_{n-1}(A)$ follows by the same diagram chase. The snake lemma is the same chase for kernels and cokernels.",
        "**Chain homotopy implies equal on homology.** For a cycle $z$ in $C_n$, $dz=0$, so $(f-g)(z)=d(sz)+s(dz)=d(sz)\\in B_n(D)$; hence $[f(z)]=[g(z)]$. Functoriality gives: if $f:C\\to D$ is a homotopy equivalence with inverse $g$ then $H(g)H(f)=H(gf)=H(1)=1$ since $gf\\simeq1$.",
        "**Euler characteristic.** The ranks satisfy $\\operatorname{rank}C_n=\\operatorname{rank}Z_n+\\operatorname{rank}B_{n-1}$ and $\\operatorname{rank}Z_n=\\operatorname{rank}B_n+\\operatorname{rank}H_n$ (over a field or after tensoring with the fraction field); alternating sums telescope: $\\sum(-1)^n\\operatorname{rank}C_n=\\sum(-1)^n\\operatorname{rank}H_n$. This holds for any bounded complex of finite-rank modules.",
        "**Why exactness is local and robust.** A complex is exact iff its localization at every maximal ideal is exact (local-global), and short exact sequences of complexes give long exact sequences that let one compute $H_*$ by dévissage: break a complex into pieces whose homology is known and glue by the connecting map.",
      ],
      proofs: [
        "**Homology of $\\mathbb Z\\xrightarrow{n}\\mathbb Z$.** $d_1:C_1=\\mathbb Z\\to C_0=\\mathbb Z$ is multiplication by $n$. $Z_1=\\ker d_1=0$ ($n\\ne0$) so $H_1=0$. $Z_0=\\mathbb Z$, $B_0=n\\mathbb Z$, so $H_0=\\mathbb Z/n\\mathbb Z$. For $n=0$ both are $\\mathbb Z$. The complex is quasi-isomorphic to the module $\\mathbb Z/n$ placed in degree $0$.",
        "**Koszul complex exact in the middle.** $d_1d_2(c)=x(-yc)+y(xc)=0$ ✓. If $d_1(a,b)=xa+yb=0$ then $xa=-yb$, and since $x,y$ are coprime in the UFD $R$, $y\\mid a$: $a=-yc$, then $xa=-xyc=-yb$ gives $b=xc$, so $(a,b)=d_2(c)$: exact at $R^2$. $d_2$ is injective ($-yc=0\\Rightarrow c=0$). $H_0=R/(x,y)=k$. Euler check: ranks over $R$ are $1,2,1$ and $1-2+1=0$ while $H$ is torsion so has rank $0$ ✓.",
        "**Long exact sequence for $0\\to\\mathbb Z\\xrightarrow{2}\\mathbb Z\\to\\mathbb Z/2\\to0$ tensored with a complex.** Take $C=$ the singular complex of a space $X$ and the sequence of coefficients $0\\to C(X;\\mathbb Z)\\xrightarrow2C(X;\\mathbb Z)\\to C(X;\\mathbb Z/2)\\to0$; the long exact (Bockstein) sequence $\\cdots\\to H_n(X)\\xrightarrow2H_n(X)\\to H_n(X;\\mathbb Z/2)\\xrightarrow{\\partial}H_{n-1}(X)\\xrightarrow2\\cdots$ gives for $\\mathbb{RP}^2$: $H_1(\\mathbb{RP}^2;\\mathbb Z/2)\\cong\\operatorname{coker}(2:H_1\\to H_1)\\oplus\\ker(2:H_0\\to H_0)=\\mathbb Z/2\\oplus0$ and $H_2(\\mathbb{RP}^2;\\mathbb Z/2)\\cong\\ker(2\\text{ on }H_1=\\mathbb Z/2)=\\mathbb Z/2$ ✓ (mod-$2$ Betti numbers $1,1,1$).",
        "**Chain homotopy example.** For the identity of the contractible complex $0\\to\\mathbb Z\\xrightarrow{1}\\mathbb Z\\to0$ (degrees $1,0$): define $s_0:C_0\\to C_1$ as the identity. Then $ds+sd$ equals the identity on $C_0$ ($d s_0=1$) and on $C_1$ ($s_0d=1$), so $1\\simeq0$: contractible, hence exact, hence $H_*=0$.",
        "**Snake lemma example.** For multiplication by $2$ on $0\\to\\mathbb Z\\xrightarrow{3}\\mathbb Z\\to\\mathbb Z/3\\to0$: the vertical maps are $\\times2$ on each row; $\\ker=0$ on all three, $\\operatorname{coker}(\\times2$ on $\\mathbb Z)=\\mathbb Z/2$, $\\operatorname{coker}$ on $\\mathbb Z/3=0$. The snake sequence $0\\to0\\to0\\to\\mathbb Z/2\\xrightarrow{\\cong}\\mathbb Z/2\\to0$ is exact ✓ (the connecting map $\\ker\\gamma=0\\to\\operatorname{coker}\\alpha$ is zero and the rest isomorphism).",
        "**Euler characteristic of a simplicial complex.** For the boundary of a tetrahedron, ranks $4,6,4$ give $4-6+4=2$ and the homology ranks $(1,0,1)$ give $1+1=2$: the combinatorial and homological Euler characteristics agree by the rank identity.",
      ],
      example: [
        "**Topology.** The singular and cellular complexes compute homology; Mayer-Vietoris, the sequence of a pair and the Bockstein are long exact sequences from short exact sequences of chain complexes, and chain homotopy gives homotopy invariance.",
        "**Algebra.** The Koszul complex detects regular sequences and depth; free resolutions are chain complexes whose homology is the module; Hochschild and group cohomology are homologies of explicit complexes.",
        "**Physics and geometry.** The de Rham complex $\\Omega^0\\to\\Omega^1\\to\\Omega^2\\cdots$ with $d^2=0$ is the chain complex behind Maxwell's equations (closed vs exact forms) and the BRST complex of gauge theories.",
      ],
      mistakes: [
        "Treating $H_n$ as cycles. It is cycles modulo boundaries; a nonzero cycle may represent the zero class.",
        "Forgetting that the long exact sequence needs a **short exact sequence of complexes** (chain maps commuting with $d$), not just of modules.",
        "Confusing quasi-isomorphism with isomorphism or with homotopy equivalence; a quasi-isomorphism is only an isomorphism on homology.",
        "Dropping signs: $d^2=0$ requires $d_1d_2=0$ exactly, and the Koszul map $d_2$ needs the minus sign.",
        "Applying the Euler characteristic identity to infinite or unbounded complexes, where the sums may not make sense.",
      ],
      formulas: [
        "$d^2=0$; $H_n=\\ker d_n/\\operatorname{im}d_{n+1}$; exact iff $H_*=0$",
        "$0\\to A\\to B\\to C\\to0\\Rightarrow\\cdots\\to H_n(B)\\to H_n(C)\\xrightarrow{\\partial}H_{n-1}(A)\\to\\cdots$",
        "chain homotopy: $f-g=ds+sd\\Rightarrow H(f)=H(g)$",
        "$\\sum(-1)^n\\operatorname{rank}C_n=\\sum(-1)^n\\operatorname{rank}H_n$",
        "Koszul: $0\\to R\\xrightarrow{(-y,x)}R^2\\xrightarrow{(x,y)}R\\to k\\to0$",
      ],
      deep: {
        intro: [
          "**Triangulated structure of the derived category.** In $D(R)$ a short exact sequence of complexes gives a distinguished triangle $A\\to B\\to C\\to A[1]$ (via the mapping cone), and long exact sequences are the cohomological functors on triangulated categories. Axiomatizing triangles (Verdier) gives a setting for derived functors, stable homotopy and derived categories of sheaves.",
          "**Dold-Kan correspondence.** Chain complexes of abelian groups in non-negative degrees are equivalent to simplicial abelian groups; homotopy groups of the simplicial group are the homology of the complex. This links chain complexes to the homotopy theory of simplicial sets and spaces.",
          "**Hyperhomology and total complexes.** Double complexes with commuting $d',d''$ have a total complex $\\operatorname{Tot}(C)_n=\\bigoplus_{p+q=n}C_{p,q}$ with $d=d'+(-1)^pd''$; computing the homology of the total complex via its two filtrations leads to spectral sequences and to the balancing of Tor ($\\operatorname{Tor}^R(M,N)$ can be computed by resolving either variable).",
        ],
        key: [
          "**Triangulated categories** axiomatize distinguished triangles and cones.",
          "**Dold-Kan:** non-negative chain complexes $\\simeq$ simplicial abelian groups.",
          "**Total complexes** of double complexes lead to spectral sequences and the balance of Tor.",
        ],
        example: [
          "**Cone.** The cone of $f:C\\to D$ has $\\operatorname{cone}(f)_n=D_n\\oplus C_{n-1}$ and fits in $C\\to D\\to\\operatorname{cone}(f)\\to C[1]$.",
          "**Dold-Kan.** The simplicial abelian group $K(\\mathbb Z,n)$ corresponds to $\\mathbb Z$ in degree $n$.",
          "**Tor balance.** $\\operatorname{Tor}_1^{\\mathbb Z}(\\mathbb Z/2,\\mathbb Z/3)=0$ whichever variable is resolved.",
        ],
        mistakes: [
          "Treating the mapping cone as a quotient.",
          "Forgetting the sign convention in total complexes.",
          "Assuming Dold-Kan holds for unbounded complexes without modification.",
        ],
        formulas: [
          "$\\operatorname{cone}(f)_n=D_n\\oplus C_{n-1}$",
          "$\\operatorname{Tot}_n=\\bigoplus_{p+q=n}C_{p,q}$, $d=d'+(-1)^pd''$",
          "Dold-Kan: $\\mathrm{Ch}_{\\ge0}(\\mathrm{Ab})\\simeq\\mathrm{sAb}$",
        ],
      },
      quiz: [
        mc("Basics", "In a chain complex the differential satisfies", "$d\\circ d=0$", ["$d=0$", "$d^2=d$", "$d=\\mathrm{id}$"], "Boundaries are cycles."),
        mc("Basics", "The complex $0\\to\\mathbb Z\\xrightarrow{n}\\mathbb Z\\to0$ has $H_0=$", "$\\mathbb Z/n$", ["$\\mathbb Z$", "$0$", "$n\\mathbb Z$"], "The cokernel of multiplication by $n$."),
        mc("Key ideas", "A short exact sequence of complexes gives", "a long exact sequence in homology", ["a short exact sequence in homology", "an isomorphism of homology", "nothing"], "With a connecting homomorphism."),
        mc("Key ideas", "Chain homotopic maps induce", "the same map on homology", ["different maps on homology", "isomorphisms of complexes", "zero maps"], "$f-g=ds+sd$."),
        mc("Worked examples", "The Koszul complex $0\\to R\\to R^2\\to R$ on $x,y$ in $k[x,y]$ has $H_0=$", "$k=R/(x,y)$", ["$R$", "$0$", "$R^2$"], "Exact elsewhere."),
        mc("Worked examples", "For a contractible complex the homology is", "zero", ["the same as the identity", "free of rank $1$", "torsion"], "$1\\simeq0$."),
        mc("Worked examples", "The Euler characteristic of the tetrahedron boundary from ranks $4,6,4$ is", "$2$", ["$14$", "$0$", "$1$"], "$4-6+4$."),
        mc("Theory and proofs", "The connecting map sends the class of a cycle $c\\in C_n$ to", "the class of $d\\tilde c$ in $A_{n-1}$ for a lift $\\tilde c\\in B_n$", ["the class of $c$", "zero", "$\\tilde c$ itself"], "Lift, differentiate, pull back."),
        mc("Theory and proofs", "The snake lemma holds in", "every abelian category", ["sets only", "groups only", "topological spaces"], "A chase in kernels and cokernels."),
        mc("Theory and proofs", "The five lemma says that if four of the vertical maps are isomorphisms then", "the middle map is an isomorphism", ["all maps are zero", "the rows are exact", "the complex is contractible"], "Under exact rows.", true),
        mc("Common mistakes", "A quasi-isomorphism is a chain map inducing", "isomorphisms on all homology groups", ["isomorphisms of complexes", "homotopy equivalences always", "zero maps"], "Not necessarily an isomorphism of complexes."),
        mc("Common mistakes", "A cycle that is also a boundary represents", "the zero homology class", ["a generator", "a torsion class", "an obstruction"], "Homology kills boundaries."),
        mc("Common mistakes", "To get a long exact sequence one needs", "a short exact sequence of chain complexes", ["only a chain map", "a sequence of sets", "a contractible complex"], "Chain maps commuting with $d$.", true),
        mc("Quick reference", "The Euler characteristic identity says $\\sum(-1)^n\\operatorname{rank}C_n=$", "$\\sum(-1)^n\\operatorname{rank}H_n$", ["$\\sum\\operatorname{rank}H_n$", "$\\operatorname{rank}H_0$", "$0$"], "For bounded finite-rank complexes."),
        mc("Quick reference", "In the derived category $\\operatorname{Ext}^n(M,N)=$", "$\\operatorname{Hom}_{D(R)}(M,N[n])$", ["$\\operatorname{Hom}(M,N)\\otimes N$", "$M\\otimes N[n]$", "$H_n(M)$"], "Quasi-isomorphisms are inverted."),
      ],
    },
    {
      id: "derived-functors-ext-and-tor-projective-resolutions-extensions-group-cohomology-and-homological-dimension",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Derived Functors: Ext and Tor, Projective Resolutions, Extensions, Group Cohomology and Homological Dimension",
      keywords: ["tor and ext defined by projective resolutions", "tor 1 of z mod m and z mod n equals z mod gcd", "ext 1 classifies extensions of modules", "ext z mod 2 z mod 2 and the extension z mod 4", "flat modules are those with vanishing tor 1", "group cohomology of z mod n as ext over the group ring", "periodic resolution for the cyclic group", "projective dimension and global dimension of polynomial rings", "tor over k x mod x squared is infinite", "universal coefficient theorem as a tor and ext sequence", "left and right derived functors measure failure of exactness", "injective resolution and q mod z"],
      intro: [
        "Functors such as $-\\otimes_RN$ and $\\operatorname{Hom}_R(M,-)$ are **not exact**: they turn short exact sequences into sequences that are exact only on one side. The **derived functors** $\\operatorname{Tor}_n^R(-,N)$ and $\\operatorname{Ext}^n_R(M,-)$ measure exactly how exactness fails, and extend the one-sided exact sequence into a **long exact sequence** that continues indefinitely. They are computed by replacing a module with a **resolution** by projective (or injective) modules and applying the functor to the resolution.",
        "$\\operatorname{Tor}$ detects **torsion and flatness**: $M$ is flat iff $\\operatorname{Tor}_1(M,-)=0$, and $\\operatorname{Tor}_1^{\\mathbb Z}(\\mathbb Z/m,\\mathbb Z/n)=\\mathbb Z/\\gcd(m,n)$. $\\operatorname{Ext}^1(M,N)$ classifies **extensions** $0\\to N\\to E\\to M\\to0$: $\\operatorname{Ext}^1_{\\mathbb Z}(\\mathbb Z/2,\\mathbb Z/2)=\\mathbb Z/2$ because there are exactly two extensions, $\\mathbb Z/2\\oplus\\mathbb Z/2$ and $\\mathbb Z/4$. Applied to the group ring they give **group (co)homology**, and their vanishing characterizes **projective and injective** modules and the **homological dimension** of a ring.",
        "This guide constructs Tor and Ext via resolutions, computes them over $\\mathbb Z$ and over group rings, describes Ext as extensions, derives the universal coefficient theorem and finishes with homological dimension.",
      ],
      key: [
        "**Projective resolutions.** A projective resolution of $M$ is an exact sequence $\\cdots\\to P_2\\to P_1\\to P_0\\to M\\to0$ with each $P_i$ projective (e.g. free). Every module has one; for $M=\\mathbb Z/n$ over $\\mathbb Z$: $0\\to\\mathbb Z\\xrightarrow{n}\\mathbb Z\\to\\mathbb Z/n\\to0$. Resolutions are unique up to chain homotopy equivalence.",
        "**Definition of Tor and Ext.** $\\operatorname{Tor}_n^R(M,N)=H_n(P_\\bullet\\otimes_RN)$ and $\\operatorname{Ext}^n_R(M,N)=H^n(\\operatorname{Hom}_R(P_\\bullet,N))$ for a projective resolution $P_\\bullet\\to M$ (the result is independent of the resolution). Always $\\operatorname{Tor}_0=M\\otimes N$ and $\\operatorname{Ext}^0=\\operatorname{Hom}(M,N)$. They can also be computed by resolving the second variable (balance of Tor; injective resolutions for Ext).",
        "**Long exact sequences.** A short exact sequence $0\\to A\\to B\\to C\\to0$ gives $\\cdots\\to\\operatorname{Tor}_1(C,N)\\to A\\otimes N\\to B\\otimes N\\to C\\otimes N\\to0$ and $0\\to\\operatorname{Hom}(M,A)\\to\\operatorname{Hom}(M,B)\\to\\operatorname{Hom}(M,C)\\to\\operatorname{Ext}^1(M,A)\\to\\operatorname{Ext}^1(M,B)\\to\\cdots$. This is the precise sense in which Tor measures the failure of $\\otimes$ to be left exact and Ext the failure of Hom to be right exact.",
        "**Over $\\mathbb Z$.** Since $\\mathbb Z$ is a PID (global dimension $1$) only $\\operatorname{Tor}_0,\\operatorname{Tor}_1$ and $\\operatorname{Ext}^0,\\operatorname{Ext}^1$ can be nonzero. Resolve $\\mathbb Z/m$ by $\\mathbb Z\\xrightarrow{m}\\mathbb Z$ and tensor with $\\mathbb Z/n$: the complex $\\mathbb Z/n\\xrightarrow{m}\\mathbb Z/n$ has kernel and cokernel $\\mathbb Z/\\gcd(m,n)$, so $\\operatorname{Tor}_0=\\operatorname{Tor}_1=\\mathbb Z/\\gcd(m,n)$. Similarly $\\operatorname{Ext}^0(\\mathbb Z/m,\\mathbb Z/n)=\\operatorname{Ext}^1(\\mathbb Z/m,\\mathbb Z/n)=\\mathbb Z/\\gcd(m,n)$, and $\\operatorname{Ext}^1(\\mathbb Z/m,\\mathbb Z)=\\mathbb Z/m$, $\\operatorname{Hom}(\\mathbb Z/m,\\mathbb Z)=0$.",
        "**Ext as extensions.** $\\operatorname{Ext}^1(M,N)$ is in bijection with equivalence classes of short exact sequences $0\\to N\\to E\\to M\\to0$, the zero element being the split extension; the group structure is the Baer sum. For $M=N=\\mathbb Z/2$ the extensions are $\\mathbb Z/2\\oplus\\mathbb Z/2$ (split) and $\\mathbb Z/4$ (non-split): exactly $2$, matching $\\operatorname{Ext}^1=\\mathbb Z/2$. For $\\operatorname{Ext}^1(\\mathbb Z/2,\\mathbb Z)=\\mathbb Z/2$ the extensions are $\\mathbb Z\\oplus\\mathbb Z/2$ and $\\mathbb Z\\xrightarrow{2}\\mathbb Z\\to\\mathbb Z/2$.",
        "**Flatness and projectivity.** $N$ is **flat** iff $\\operatorname{Tor}_1(M,N)=0$ for all $M$ (and then all higher Tor vanish); over $\\mathbb Z$ flat means torsion-free ($\\mathbb Q$ is flat, $\\mathbb Z/2$ is not since $\\operatorname{Tor}_1(\\mathbb Z/2,\\mathbb Z/2)=\\mathbb Z/2\\ne0$). $M$ is **projective** iff $\\operatorname{Ext}^1(M,-)=0$; $N$ is **injective** iff $\\operatorname{Ext}^1(-,N)=0$. $\\mathbb Q$ and $\\mathbb Q/\\mathbb Z$ are injective $\\mathbb Z$-modules (divisible groups).",
        "**Homological dimension.** The projective dimension $\\operatorname{pd}M$ is the length of the shortest projective resolution; $\\operatorname{gl.dim}R=\\sup\\operatorname{pd}M$. Hilbert's syzygy theorem: $\\operatorname{gl.dim}k[x_1,\\dots,x_n]=n$ (the Koszul complex is a resolution of $k$ of length $n$). A field has global dimension $0$, a PID $\\le1$, and $\\operatorname{gl.dim}R=\\infty$ for $R=k[x]/(x^2)$: the resolution of $k$ is the infinite periodic sequence $\\cdots\\xrightarrow{x}R\\xrightarrow{x}R\\to k$, giving $\\operatorname{Tor}_n^R(k,k)=k$ for all $n$.",
        "**Group cohomology.** For a group $G$ and $G$-module $M$: $H^n(G,M)=\\operatorname{Ext}^n_{\\mathbb ZG}(\\mathbb Z,M)$ and $H_n(G,M)=\\operatorname{Tor}_n^{\\mathbb ZG}(\\mathbb Z,M)$. For the cyclic group $G=\\mathbb Z/m=\\langle g\\rangle$ the periodic resolution $\\cdots\\xrightarrow{N}\\mathbb ZG\\xrightarrow{g-1}\\mathbb ZG\\xrightarrow{N}\\mathbb ZG\\xrightarrow{g-1}\\mathbb ZG\\to\\mathbb Z$ ($N=1+g+\\cdots+g^{m-1}$) gives $H_k(G;\\mathbb Z)=\\mathbb Z,\\mathbb Z/m,0,\\mathbb Z/m,0,\\dots$ and $H^k(G;\\mathbb Z)=\\mathbb Z,0,\\mathbb Z/m,0,\\mathbb Z/m,\\dots$. For $m=2$ these are the (co)homology of $\\mathbb{RP}^\\infty=K(\\mathbb Z/2,1)$.",
        "**Universal coefficients.** For a complex $C$ of free abelian groups, $H_n(C\\otimes G)\\cong H_n(C)\\otimes G\\oplus\\operatorname{Tor}(H_{n-1}(C),G)$ and $H^n(\\operatorname{Hom}(C,G))\\cong\\operatorname{Hom}(H_n(C),G)\\oplus\\operatorname{Ext}(H_{n-1}(C),G)$: the universal coefficient theorems used in topology are the Tor and Ext of $H_{n-1}$ appearing in the long exact sequences above.",
      ],
      theory: [
        "**Independence of the resolution.** Any two projective resolutions $P_\\bullet,Q_\\bullet$ of $M$ are chain homotopy equivalent (comparison theorem: lift $1_M$ step by step using projectivity). Chain homotopy equivalences remain homotopy equivalences after applying an additive functor, so $H_*(F(P_\\bullet))\\cong H_*(F(Q_\\bullet))$ canonically.",
        "**Long exact sequence of derived functors.** Given $0\\to A\\to B\\to C\\to0$, one builds (horseshoe lemma) a resolution of $B$ out of resolutions of $A$ and $C$ so that $0\\to P^A\\to P^B\\to P^C\\to0$ is a short exact sequence of complexes of projectives, split in each degree. Applying $-\\otimes N$ or $\\operatorname{Hom}(-,N)$ keeps it exact; the long exact sequence in homology is the Tor/Ext sequence.",
        "**Why Tor is balanced.** $\\operatorname{Tor}_n(M,N)$ computed from a resolution of $M$ equals that computed from a resolution of $N$, because both equal the homology of the total complex $P_\\bullet\\otimes Q_\\bullet$ of the double complex of resolutions (each row and column is exact except in degree zero). The same double-complex argument shows Ext can be computed using injective resolutions of the second variable.",
        "**Ext and extensions (Yoneda).** Given $0\\to N\\to E\\to M\\to0$, lifting $P_0\\to M$ to $P_0\\to E$ yields a map from the kernel of $P_0\\to M$ to $N$, a cocycle in $\\operatorname{Hom}(P_1,N)$ whose class in $\\operatorname{Ext}^1$ is zero iff the extension splits. Conversely a cocycle $\\varphi:P_1\\to N$ determines the pushout $E=(N\\oplus P_0)/\\{(\\varphi(x),-d x)\\}$.",
        "**Dimension shifting.** From $0\\to K\\to P\\to M\\to0$ with $P$ projective, the long exact sequence gives $\\operatorname{Ext}^{n+1}(M,N)\\cong\\operatorname{Ext}^n(K,N)$ for $n\\ge1$ and the analogous statement for Tor; so one reduces higher Ext to lower ones and proves $\\operatorname{pd}M=n$ iff $\\operatorname{Ext}^{n}(M,-)\\ne0=\\operatorname{Ext}^{n+1}(M,-)$.",
      ],
      proofs: [
        "**$\\operatorname{Tor}^{\\mathbb Z}(\\mathbb Z/m,\\mathbb Z/n)$.** Resolution $0\\to\\mathbb Z\\xrightarrow{m}\\mathbb Z\\to\\mathbb Z/m\\to0$. Tensor with $\\mathbb Z/n$: $0\\to\\mathbb Z/n\\xrightarrow{m}\\mathbb Z/n\\to0$. $\\operatorname{Tor}_1=\\ker(m\\text{ on }\\mathbb Z/n)=\\{a:ma\\equiv0\\bmod n\\}\\cong\\mathbb Z/\\gcd(m,n)$ and $\\operatorname{Tor}_0=\\operatorname{coker}=\\mathbb Z/(m,n)=\\mathbb Z/\\gcd(m,n)$. For $m=4,n=6$: $\\mathbb Z/2$ both.",
        "**$\\operatorname{Ext}^*_{\\mathbb Z}(\\mathbb Z/m,\\mathbb Z)$.** Apply $\\operatorname{Hom}(-,\\mathbb Z)$ to the resolution: $0\\to\\mathbb Z\\xrightarrow{m}\\mathbb Z\\to0$ in degrees $0,1$. $\\operatorname{Ext}^0=\\ker m=0$ ($=\\operatorname{Hom}(\\mathbb Z/m,\\mathbb Z)$) and $\\operatorname{Ext}^1=\\mathbb Z/m\\mathbb Z$. With coefficients $\\mathbb Z/n$: $\\mathbb Z/n\\xrightarrow{m}\\mathbb Z/n$ has $\\operatorname{Ext}^0=\\operatorname{Ext}^1=\\mathbb Z/\\gcd(m,n)$.",
        "**Extensions of $\\mathbb Z/2$ by $\\mathbb Z/2$.** An extension $0\\to\\mathbb Z/2\\to E\\to\\mathbb Z/2\\to0$ has $|E|=4$: either $E\\cong\\mathbb Z/2\\oplus\\mathbb Z/2$ (split) or $E\\cong\\mathbb Z/4$ (the sub $2\\mathbb Z/4$ with quotient $\\mathbb Z/2$, non-split since $\\mathbb Z/4$ has no element of order $2$ mapping onto the generator). Exactly two classes, so $\\operatorname{Ext}^1=\\mathbb Z/2$ ✓ with the Baer sum $[\\mathbb Z/4]+[\\mathbb Z/4]=[\\text{split}]$.",
        "**$\\mathbb Z/2$ is not flat.** $0\\to\\mathbb Z\\xrightarrow{2}\\mathbb Z\\to\\mathbb Z/2\\to0$ tensored with $\\mathbb Z/2$ becomes $\\mathbb Z/2\\xrightarrow{0}\\mathbb Z/2\\to\\mathbb Z/2\\to0$ whose first map has kernel $\\mathbb Z/2=\\operatorname{Tor}_1(\\mathbb Z/2,\\mathbb Z/2)\\ne0$, so injectivity is lost.",
        "**Cohomology of $\\mathbb Z/m$.** With the periodic resolution applied to $\\operatorname{Hom}_G(-,\\mathbb Z)$ (trivial action) the maps become $0$ for $g-1$ and multiplication by $m$ for $N$, giving the complex $\\mathbb Z\\xrightarrow{0}\\mathbb Z\\xrightarrow{m}\\mathbb Z\\xrightarrow{0}\\mathbb Z\\xrightarrow{m}\\cdots$. So $H^0=\\mathbb Z$, $H^1=\\ker m/\\operatorname{im}0=0$, $H^2=\\ker0/\\operatorname{im}m=\\mathbb Z/m$, $H^3=0$, $H^4=\\mathbb Z/m$. For $m=2$: $\\mathbb Z,0,\\mathbb Z/2,0,\\mathbb Z/2,\\dots$ ✓ matches $H^*(\\mathbb{RP}^\\infty;\\mathbb Z)$.",
        "**$\\operatorname{Tor}^R_n(k,k)$ for $R=k[x]/(x^2)$.** The resolution $\\cdots\\xrightarrow{x}R\\xrightarrow{x}R\\xrightarrow{}k$ (kernel of $x$ on $R$ is $xR$, image of $x$ is $xR$: exact). Tensoring with $k=R/x$ makes all maps zero, so $\\operatorname{Tor}_n=k$ for every $n$: the resolution is infinite and $\\operatorname{pd}_Rk=\\infty$, so $R$ has infinite global dimension (it is not regular).",
      ],
      example: [
        "**Topology.** The universal coefficient theorem is the Tor/Ext sequence for chain complexes, and group (co)homology is the (co)homology of $K(G,1)$: $H^2(G;A)$ classifies central extensions and $H^1(G;A)$ classifies derivations modulo inner ones.",
        "**Algebraic geometry and number theory.** Sheaf cohomology and Galois cohomology are derived functors; $H^1(\\operatorname{Gal},\\mu_n)$ and the Brauer group $H^2$ classify torsors and division algebras; Ext groups compute deformations and obstructions.",
        "**Representation theory and physics.** Ext between representations classifies non-split extensions (indecomposable representations such as Jordan blocks); BRST cohomology in gauge theory is a derived-functor computation.",
      ],
      mistakes: [
        "Believing Tor and Ext vanish when modules are free; they vanish when one argument is projective/flat, not for general free-looking sequences.",
        "Confusing Ext of the first or second variable: $\\operatorname{Ext}^n(M,N)$ uses a resolution of $M$ (projective) or of $N$ (injective), never a projective resolution of $N$.",
        "Forgetting that $\\operatorname{Tor}_1(\\mathbb Z/m,\\mathbb Z/n)\\ne0$ even when $m,n$ are 'unrelated'; it is $\\mathbb Z/\\gcd(m,n)$, zero only for coprime $m,n$.",
        "Treating Ext as a homomorphism count. $\\operatorname{Ext}^1$ counts extensions up to equivalence, $\\operatorname{Hom}$ counts maps.",
        "Assuming every ring has finite global dimension; $k[x]/(x^2)$ and many singular rings have infinite global dimension.",
      ],
      formulas: [
        "$\\operatorname{Tor}_n(M,N)=H_n(P_\\bullet\\otimes N)$; $\\operatorname{Ext}^n(M,N)=H^n(\\operatorname{Hom}(P_\\bullet,N))$",
        "$\\operatorname{Tor}_1^{\\mathbb Z}(\\mathbb Z/m,\\mathbb Z/n)=\\operatorname{Ext}^1(\\mathbb Z/m,\\mathbb Z/n)=\\mathbb Z/\\gcd(m,n)$; $\\operatorname{Ext}^1(\\mathbb Z/m,\\mathbb Z)=\\mathbb Z/m$",
        "$\\operatorname{Ext}^1(M,N)$ = extensions $0\\to N\\to E\\to M\\to0$; flat $\\iff\\operatorname{Tor}_1=0$",
        "$H^n(G,M)=\\operatorname{Ext}^n_{\\mathbb ZG}(\\mathbb Z,M)$; $H^*(\\mathbb Z/m;\\mathbb Z)=\\mathbb Z,0,\\mathbb Z/m,0,\\mathbb Z/m,\\dots$",
        "$\\operatorname{gl.dim}k[x_1,\\dots,x_n]=n$; $\\operatorname{gl.dim}k[x]/(x^2)=\\infty$",
      ],
      deep: {
        intro: [
          "**Derived categories and RHom.** The derived functors assemble into functors on the derived category: $\\otimes^L$ and $R\\operatorname{Hom}$ with $\\operatorname{Tor}_n(M,N)=H_n(M\\otimes^LN)$ and $\\operatorname{Ext}^n(M,N)=H^n(R\\operatorname{Hom}(M,N))$; the tensor-Hom adjunction $\\otimes^L\\dashv R\\operatorname{Hom}$ holds at the derived level, and Grothendieck duality is the statement that a derived functor has an adjoint.",
          "**Grothendieck spectral sequences and composite functors.** For composable functors $F,G$ with $G$ taking injectives to $F$-acyclics there is a spectral sequence $R^pF(R^qG(M))\\Rightarrow R^{p+q}(FG)(M)$; the Lyndon-Hochschild-Serre sequence $H^p(G/N,H^q(N,M))\\Rightarrow H^{p+q}(G,M)$ and Leray's sequence for sheaves are instances.",
          "**Cohen-Macaulay and Gorenstein via Ext.** A local ring is regular iff its residue field has finite projective dimension (Serre), Gorenstein iff $\\operatorname{Ext}^i(k,R)=0$ except $i=\\dim R$ where it is $k$, and depth is the smallest $i$ with $\\operatorname{Ext}^i(k,R)\\ne0$: homological algebra characterizes the singularity type of a ring.",
        ],
        key: [
          "**Derived categories:** $\\otimes^L\\dashv R\\operatorname{Hom}$; Tor and Ext are their cohomology.",
          "**Grothendieck spectral sequence** for composite functors; LHS is an example.",
          "**Serre:** regular iff $\\operatorname{pd}k<\\infty$; Gorenstein and depth via Ext.",
        ],
        example: [
          "**LHS.** For $\\mathbb Z/4\\to\\mathbb Z/2$ with kernel $\\mathbb Z/2$: $H^p(\\mathbb Z/2,H^q(\\mathbb Z/2;\\mathbb F_2))\\Rightarrow H^{p+q}(\\mathbb Z/4;\\mathbb F_2)$.",
          "**Regularity.** $k[x]/(x^2)$ is not regular: $\\operatorname{pd}k=\\infty$.",
          "**Depth.** For $R=k[x,y]$ the first nonzero $\\operatorname{Ext}^i(k,R)$ is at $i=2=\\operatorname{depth}R$.",
        ],
        mistakes: [
          "Assuming derived functors of a composite are composites of derived functors.",
          "Using Serre's criterion for non-Noetherian rings.",
          "Confusing depth with dimension.",
        ],
        formulas: [
          "$\\operatorname{Tor}_n=H_n(M\\otimes^LN)$; $\\operatorname{Ext}^n=H^n(R\\operatorname{Hom}(M,N))$",
          "Grothendieck: $R^pF(R^qG(M))\\Rightarrow R^{p+q}(FG)(M)$",
          "regular local $\\iff\\operatorname{pd}k<\\infty$",
        ],
      },
      quiz: [
        mc("Basics", "$\\operatorname{Tor}_n(M,N)$ is computed as", "$H_n(P_\\bullet\\otimes N)$ for a projective resolution $P_\\bullet\\to M$", ["$H_n(M\\otimes N)$", "$\\operatorname{Hom}(M,N)$", "the kernel of $M\\otimes N$"], "Independent of the resolution."),
        mc("Basics", "$\\operatorname{Ext}^1(M,N)$ classifies", "extensions $0\\to N\\to E\\to M\\to0$", ["homomorphisms $M\\to N$", "tensor products", "resolutions"], "Zero iff every extension splits."),
        mc("Key ideas", "$\\operatorname{Tor}_1^{\\mathbb Z}(\\mathbb Z/m,\\mathbb Z/n)$ equals", "$\\mathbb Z/\\gcd(m,n)$", ["$\\mathbb Z/mn$", "$0$ always", "$\\mathbb Z/\\operatorname{lcm}(m,n)$"], "Kernel of $m$ on $\\mathbb Z/n$."),
        mc("Key ideas", "A module $N$ is flat iff", "$\\operatorname{Tor}_1(M,N)=0$ for all $M$", ["$\\operatorname{Ext}^1(N,M)=0$", "$N$ is free", "$N\\otimes N=0$"], "Over $\\mathbb Z$: torsion-free."),
        mc("Worked examples", "The number of extensions of $\\mathbb Z/2$ by $\\mathbb Z/2$ (up to equivalence) is", "$2$", ["$1$", "$4$", "$3$"], "$\\mathbb Z/2\\oplus\\mathbb Z/2$ and $\\mathbb Z/4$."),
        mc("Worked examples", "$\\operatorname{Ext}^1_{\\mathbb Z}(\\mathbb Z/m,\\mathbb Z)$ is", "$\\mathbb Z/m$", ["$\\mathbb Z$", "$0$", "$\\mathbb Z/m^2$"], "Cokernel of $m$ on $\\mathbb Z$."),
        mc("Worked examples", "The group cohomology $H^2(\\mathbb Z/m;\\mathbb Z)$ is", "$\\mathbb Z/m$", ["$\\mathbb Z$", "$0$", "$\\mathbb Z/m^2$"], "From the periodic resolution."),
        mc("Theory and proofs", "Independence of the resolution follows from", "any two projective resolutions being chain homotopy equivalent", ["injectivity", "compactness", "flatness"], "The comparison theorem."),
        mc("Theory and proofs", "The long exact Tor sequence comes from", "the horseshoe lemma producing a short exact sequence of resolutions", ["the snake lemma on kernels only", "the five lemma", "Zorn's lemma"], "Then apply $-\\otimes N$."),
        mc("Theory and proofs", "Hilbert's syzygy theorem says $\\operatorname{gl.dim}k[x_1,\\dots,x_n]=$", "$n$", ["$1$", "$2n$", "$\\infty$"], "The Koszul complex has length $n$."),
        mc("Common mistakes", "$\\mathbb Z/2$ is", "not flat over $\\mathbb Z$ ($\\operatorname{Tor}_1(\\mathbb Z/2,\\mathbb Z/2)\\ne0$)", ["flat", "projective", "free"], "Multiplication by $2$ becomes non-injective after tensoring."),
        mc("Common mistakes", "The ring $k[x]/(x^2)$ has", "infinite global dimension", ["global dimension $1$", "global dimension $2$", "global dimension $0$"], "The resolution of $k$ is infinite."),
        mc("Common mistakes", "$\\operatorname{Ext}^1$ counts", "extensions up to equivalence, not homomorphisms", ["homomorphisms", "elements of $M\\otimes N$", "resolutions"], "$\\operatorname{Hom}=\\operatorname{Ext}^0$."),
        mc("Quick reference", "$H^n(G,M)=$", "$\\operatorname{Ext}^n_{\\mathbb ZG}(\\mathbb Z,M)$", ["$\\operatorname{Tor}_n^{\\mathbb ZG}(\\mathbb Z,M)$", "$M^G$", "$H_n(G,M)$"], "$H_n(G,M)=\\operatorname{Tor}_n$."),
        mc("Quick reference", "$\\mathbb Q/\\mathbb Z$ is", "an injective $\\mathbb Z$-module (divisible)", ["projective", "flat but not injective", "torsion-free"], "$\\operatorname{Ext}^1(-,\\mathbb Q/\\mathbb Z)=0$."),
      ],
    },
    {
      id: "abelian-categories-additive-kernels-cokernels-exact-functors-projectives-and-the-freyd-mitchell-embedding",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Abelian Categories: Additive Structure, Kernels and Cokernels, Exact Functors, Projectives and the Freyd-Mitchell Embedding",
      keywords: ["abelian category axioms additive kernels cokernels image equals coimage", "category of banach spaces is not abelian", "free abelian groups do not form an abelian category", "exact functors left exact and right exact", "freyd mitchell embedding theorem", "enough projectives and enough injectives in modules", "snake lemma holds in every abelian category", "monomorphism is a kernel and epimorphism is a cokernel", "categories of sheaves and representations are abelian", "grothendieck abelian category with a generator", "cokernel of multiplication by 2 on z", "zero object and biproducts in additive categories"],
      intro: [
        "The proofs of the snake lemma, five lemma and long exact sequence work for modules, sheaves, representations and chain complexes alike. **Abelian categories** capture exactly the structure those proofs need: you can add morphisms, take **kernels** and **cokernels**, and the first isomorphism theorem holds in the form **image equals coimage**. Every statement of homological algebra that holds for modules over a ring and is proved by diagram chasing holds in every abelian category.",
        "The definition is a hierarchy: a category is **additive** if hom-sets are abelian groups with bilinear composition and it has a zero object and finite biproducts; it is **abelian** if in addition every morphism has a kernel and a cokernel, every monomorphism is the kernel of its cokernel and every epimorphism is the cokernel of its kernel. Examples include $R\\text{-}\\mathbf{Mod}$, $\\mathbf{Ab}$, finite-dimensional vector spaces, sheaves of abelian groups, representations of a group and chain complexes; non-examples include $\\mathbf{Grp}$, $\\mathbf{Top}$, free abelian groups and Banach spaces.",
        "This guide defines additive and abelian categories, gives the standard examples and non-examples, defines exact functors and projective and injective objects, and states the Freyd-Mitchell theorem that justifies diagram chasing with elements.",
      ],
      key: [
        "**Additive categories.** Each $\\operatorname{Hom}(A,B)$ is an abelian group with bilinear composition; there is a zero object $0$ (both initial and terminal) and finite **biproducts** $A\\oplus B$ (product and coproduct coincide). Examples: $\\mathbf{Ab}$, $R\\text{-}\\mathbf{Mod}$, $\\mathbf{Vect}_k$. Counter-example: $\\mathbf{Grp}$ (no addition of homomorphisms) and $\\mathbf{Set}$.",
        "**Kernels and cokernels.** The kernel of $f:A\\to B$ is the equalizer of $f$ and $0$ and the cokernel is the coequalizer of $f$ and $0$. In $R\\text{-}\\mathbf{Mod}$: $\\ker f$ and $B/\\operatorname{im}f$. For $f=\\times2:\\mathbb Z\\to\\mathbb Z$: $\\ker f=0$ and $\\operatorname{coker}f=\\mathbb Z/2$.",
        "**Abelian categories.** An additive category with kernels and cokernels in which every mono is a kernel and every epi is a cokernel; equivalently the canonical map from the **coimage** $A/\\ker f$ to the **image** $\\ker(\\operatorname{coker}f)$ is an isomorphism. Examples: $R\\text{-}\\mathbf{Mod}$; the category of finitely generated modules over a Noetherian ring; finite abelian groups; sheaves of abelian groups on a space; representations of a group or quiver; chain complexes $\\mathbf{Ch}(\\mathcal A)$ of an abelian category $\\mathcal A$; coherent sheaves on a Noetherian scheme.",
        "**Monos and epis.** In an abelian category $f$ is a monomorphism iff $\\ker f=0$ and an epimorphism iff $\\operatorname{coker}f=0$, and a morphism that is both is an isomorphism (the category is **balanced**). Sequences $A\\to B\\to C$ are **exact** at $B$ if $\\ker g=\\operatorname{im}f$; short exact sequences and the whole of homological algebra (snake lemma, five lemma, long exact sequences) make sense.",
        "**Non-examples.** $\\mathbf{Grp}$ is not additive. The category of **free** abelian groups is additive but not abelian: $\\times2:\\mathbb Z\\to\\mathbb Z$ has cokernel $\\mathbb Z/2$, which is not free, so cokernels do not exist in the category. $\\mathbf{Top}$ is not additive. The category $\\mathbf{Ban}$ of Banach spaces and bounded linear maps is additive with kernels and cokernels (with closed range) but not abelian: the diagonal map $\\ell^2\\to\\ell^2$, $e_n\\mapsto e_n/n$, is injective with dense but non-closed image, so it is both mono and epi but not an isomorphism, violating balancedness.",
        "**Exact functors.** An additive functor $F:\\mathcal A\\to\\mathcal B$ is **left exact** if it preserves kernels (equivalently takes $0\\to A\\to B\\to C$ exact to $0\\to FA\\to FB\\to FC$ exact), **right exact** if it preserves cokernels, **exact** if both (preserving short exact sequences). $\\operatorname{Hom}(M,-)$ is left exact; $-\\otimes N$ is right exact; localization and the forgetful functors are exact; global sections of sheaves are left exact.",
        "**Projective and injective objects.** $P$ is **projective** if $\\operatorname{Hom}(P,-)$ is exact (every epi onto the target lifts), $I$ is **injective** if $\\operatorname{Hom}(-,I)$ is exact. Free modules are projective; divisible groups ($\\mathbb Q$, $\\mathbb Q/\\mathbb Z$) are injective in $\\mathbf{Ab}$. $R\\text{-}\\mathbf{Mod}$ has **enough projectives** (every module is a quotient of a free one) and **enough injectives**, which is what makes derived functors computable. $\\mathbf{Ab}^{\\text{op}}$-type categories like finite abelian groups have enough neither.",
        "**Freyd-Mitchell embedding.** Every small abelian category embeds fully and faithfully and exactly into $R\\text{-}\\mathbf{Mod}$ for some ring $R$. So a diagram chase carried out with elements in modules is valid in every abelian category; this is why one may prove the snake lemma 'by chasing elements' in general.",
        "**Grothendieck categories.** An abelian category with exact filtered colimits and a generator (e.g. $R\\text{-}\\mathbf{Mod}$, $\\mathbf{Sh}(X)$, $\\mathbf{QCoh}(X)$) has enough injectives; this guarantees that derived functors (sheaf cohomology, Ext) exist, even though sheaf categories have no projectives in general.",
      ],
      theory: [
        "**Image equals coimage.** For a homomorphism $f:A\\to B$ the first isomorphism theorem gives $A/\\ker f\\cong\\operatorname{im}f$. In a general category one defines the coimage as $\\operatorname{coker}(\\ker f\\to A)$ and the image as $\\ker(B\\to\\operatorname{coker}f)$; the canonical comparison map between them is an isomorphism exactly in an abelian category. It is the axiom that makes exact sequences behave.",
        "**Why free abelian groups fail.** The cokernel of $\\times2:\\mathbb Z\\to\\mathbb Z$ in the category of free abelian groups would be a free abelian group $C$ with a map $q:\\mathbb Z\\to C$ killing $2$; but $q(2)=2q(1)=0$ forces $q(1)=0$ in a torsion-free $C$, so the universal cokernel is $0$ and the map $\\times2$ is monic and epic (cokernel $0$) yet not an isomorphism. So the category is not balanced, hence not abelian.",
        "**Left/right exactness from the universal property.** $\\operatorname{Hom}(M,-)$ preserves limits (hence kernels), so it is left exact; $-\\otimes N$ is a left adjoint (of $\\operatorname{Hom}(N,-)$), so it preserves colimits and cokernels: right exact. The failure of right exactness of Hom and left exactness of $\\otimes$ is measured by Ext and Tor.",
        "**Proof idea of Freyd-Mitchell.** For a small abelian category $\\mathcal A$ consider the category of left exact functors $\\mathcal A\\to\\mathbf{Ab}$, which is a Grothendieck category with a projective generator; the Yoneda-type embedding of $\\mathcal A$ into it is exact, and a Grothendieck category with a projective generator is $R\\text{-}\\mathbf{Mod}$ for $R=\\operatorname{End}(\\text{generator})$ (Gabriel-Popescu).",
        "**Enough injectives in modules.** Embed $M$ in a product of copies of the injective cogenerator $\\mathbb Q/\\mathbb Z$ (Baer's criterion): $M\\hookrightarrow\\prod_{\\operatorname{Hom}(M,\\mathbb Q/\\mathbb Z)}\\mathbb Q/\\mathbb Z$, and then dualize with $\\operatorname{Hom}_{\\mathbb Z}(R,-)$ to obtain an injective $R$-module. Injective resolutions exist for every module and define $\\operatorname{Ext}$ in the second variable.",
      ],
      proofs: [
        "**Kernel and cokernel of $\\times2$.** In $\\mathbf{Ab}$: $f=\\times2:\\mathbb Z\\to\\mathbb Z$; $\\ker f=0$; $\\operatorname{coker}f=\\mathbb Z/2\\mathbb Z$. The sequence $0\\to\\mathbb Z\\xrightarrow2\\mathbb Z\\to\\mathbb Z/2\\to0$ is short exact. Image $2\\mathbb Z$, coimage $\\mathbb Z/\\ker f=\\mathbb Z$, and the comparison map $\\mathbb Z\\to2\\mathbb Z$, $n\\mapsto2n$, is an isomorphism ✓.",
        "**$\\mathbf{Ban}$ is not abelian.** Let $T:\\ell^2\\to\\ell^2$, $Te_n=\\frac1ne_n$. $T$ is bounded and injective ($\\ker T=0$), so it is a monomorphism (a kernel of its cokernel would have to equal its image, but the image is not closed). Its range contains all finitely supported sequences, hence is dense; a map with dense range is an epimorphism in $\\mathbf{Ban}$ (two bounded maps agreeing on a dense set agree). So $T$ is mono and epi but not invertible (the inverse $e_n\\mapsto ne_n$ is unbounded): $\\mathbf{Ban}$ is not balanced, hence not abelian.",
        "**Left exactness of Hom.** Given $0\\to A\\xrightarrow{i}B\\xrightarrow{p}C$ exact, $\\operatorname{Hom}(M,A)\\to\\operatorname{Hom}(M,B)\\to\\operatorname{Hom}(M,C)$ is exact in the middle: $pg=0$ implies $g$ factors through $\\ker p=\\operatorname{im}i\\cong A$. But right exactness fails: for $\\mathbb Z\\xrightarrow2\\mathbb Z\\to\\mathbb Z/2$ and $M=\\mathbb Z/2$, $\\operatorname{Hom}(\\mathbb Z/2,\\mathbb Z)=0\\to\\operatorname{Hom}(\\mathbb Z/2,\\mathbb Z/2)=\\mathbb Z/2$ is not surjective, the cokernel being $\\operatorname{Ext}^1(\\mathbb Z/2,\\mathbb Z)=\\mathbb Z/2$ ✓.",
        "**Tensor is right exact.** $-\\otimes\\mathbb Z/2$ applied to $\\mathbb Z\\xrightarrow2\\mathbb Z\\to\\mathbb Z/2\\to0$ gives $\\mathbb Z/2\\xrightarrow0\\mathbb Z/2\\to\\mathbb Z/2\\to0$, exact at the right but the injectivity on the left of $0\\to\\mathbb Z\\to\\mathbb Z$ is lost: left exactness fails, measured by $\\operatorname{Tor}_1(\\mathbb Z/2,\\mathbb Z/2)=\\mathbb Z/2$.",
        "**Free modules are projective; $\\mathbb Z/n$ is not.** A surjection $P\\to M$ lifts any map out of a free module $F$ by choosing preimages of the images of a basis. For $\\mathbb Z/2$ and the surjection $\\mathbb Z\\to\\mathbb Z/2$ the identity of $\\mathbb Z/2$ does not lift to $\\mathbb Z/2\\to\\mathbb Z$ (the only homomorphism $\\mathbb Z/2\\to\\mathbb Z$ is $0$), so $\\mathbb Z/2$ is not projective. It is injective in the category of $\\mathbb Z/2$-modules (vector spaces over $\\mathbb F_2$) but not in $\\mathbf{Ab}$.",
        "**$\\mathbb Q/\\mathbb Z$ is injective.** By Baer's criterion, a homomorphism from an ideal $n\\mathbb Z\\to\\mathbb Q/\\mathbb Z$ sending $n\\mapsto a+\\mathbb Z$ extends to $\\mathbb Z$ by $1\\mapsto\\frac an+\\mathbb Z$ (divisibility). So $\\operatorname{Ext}^1_{\\mathbb Z}(M,\\mathbb Q/\\mathbb Z)=0$ for every $M$, and $\\mathbb Q/\\mathbb Z$ is an injective cogenerator of $\\mathbf{Ab}$ (it detects nonzero elements).",
      ],
      example: [
        "**Sheaves and geometry.** Sheaves of abelian groups on a space, quasi-coherent sheaves on a scheme and $D$-modules form abelian categories, so sheaf cohomology is a derived functor; there are no projectives but enough injectives, and the derived category of coherent sheaves is the central invariant of an algebraic variety.",
        "**Representation theory.** Representations of a group or quiver form an abelian category; Maschke's theorem says $\\operatorname{Rep}(G)$ over $\\mathbb C$ for finite $G$ is semisimple (every short exact sequence splits), and extensions between representations (Ext) classify non-split pieces, e.g. Jordan blocks.",
        "**Topology and analysis.** Chain complexes, the category of $G$-sets generating Burnside rings, and categories of Banach spaces (not abelian, so analysts use quasi-abelian or exact categories); the failure of $\\mathbf{Ban}$ to be abelian is why functional-analytic homological algebra needs extra care.",
      ],
      mistakes: [
        "Thinking any category with kernels and cokernels is abelian. Mono must equal kernel and epi cokernel (balanced): $\\mathbf{Ban}$ fails.",
        "Assuming a subcategory of an abelian category (free modules, torsion-free groups) is abelian. Cokernels may leave the subcategory.",
        "Confusing left and right exactness: $\\operatorname{Hom}(M,-)$ is left exact, $-\\otimes N$ is right exact.",
        "Assuming every abelian category has enough projectives. Sheaf categories usually do not; they have enough injectives.",
        "Using element-chasing in a general abelian category without Freyd-Mitchell or a justification via kernels and cokernels.",
      ],
      formulas: [
        "abelian: additive, kernels, cokernels, mono $=$ ker, epi $=$ coker; image $=$ coimage",
        "$\\ker f=\\operatorname{eq}(f,0)$; $\\operatorname{coker}f=\\operatorname{coeq}(f,0)$; $0\\to\\mathbb Z\\xrightarrow2\\mathbb Z\\to\\mathbb Z/2\\to0$",
        "$\\operatorname{Hom}(M,-)$ left exact; $-\\otimes N$ right exact; localization exact",
        "projective: $\\operatorname{Hom}(P,-)$ exact; injective: $\\operatorname{Hom}(-,I)$ exact",
        "Freyd-Mitchell: small abelian $\\hookrightarrow R$-Mod exact, fully faithful",
      ],
      deep: {
        intro: [
          "**Semisimple categories and Maschke.** An abelian category is semisimple if all short exact sequences split (all objects projective and injective); $\\operatorname{Rep}_{\\mathbb C}(G)$ for finite $G$ is equivalent to a product of copies of $\\mathbf{Vect}_{\\mathbb C}$, one per irreducible representation. In characteristic $p$ dividing $|G|$ it is not semisimple and Ext measures the failure.",
          "**Exact and quasi-abelian categories.** Categories like Banach spaces, Frechet spaces and locally compact abelian groups are not abelian but are **quasi-abelian** or **exact** in the sense of Quillen; their derived categories can still be defined by localizing at admissible exact sequences (Schneiders, Bondal-Orlov), the framework for homological algebra in functional analysis.",
          "**Serre quotients and localization of abelian categories.** For a Serre subcategory $\\mathcal S\\subseteq\\mathcal A$ (closed under subobjects, quotients, extensions) the quotient $\\mathcal A/\\mathcal S$ is abelian with an exact functor $\\mathcal A\\to\\mathcal A/\\mathcal S$ killing $\\mathcal S$; $\\mathbf{QCoh}(\\mathbb P^n)$ is a Serre quotient of graded modules by those of finite length (Serre's theorem).",
        ],
        key: [
          "**Semisimple categories:** all sequences split ($\\operatorname{Rep}_{\\mathbb C}(G)$ for finite $G$).",
          "**Quasi-abelian and exact categories** allow homological algebra for Banach spaces.",
          "**Serre quotients** of abelian categories are abelian; $\\mathbf{QCoh}(\\mathbb P^n)$ is one.",
        ],
        example: [
          "**Maschke.** Every extension of $\\mathbb C$-representations of $\\mathbb Z/2$ splits; over $\\mathbb F_2$ the regular representation is a non-split extension of trivial by trivial.",
          "**Banach.** The category of Banach spaces with admissible short exact sequences (closed range) is an exact category.",
          "**Serre.** $\\mathbf{Mod}\\text{-}k[x_0,\\dots,x_n]/\\text{finite length}\\simeq\\mathbf{QCoh}(\\mathbb P^n)$ on graded modules.",
        ],
        mistakes: [
          "Assuming every abelian category is semisimple.",
          "Applying abelian-category theorems to $\\mathbf{Ban}$ without admissibility.",
          "Confusing a Serre quotient with a quotient group.",
        ],
        formulas: [
          "semisimple: every short exact sequence splits",
          "exact category: admissible mono/epi (Quillen)",
          "$\\mathcal A/\\mathcal S$ for Serre $\\mathcal S$; Serre: $\\mathbf{QCoh}(\\mathbb P^n)=\\mathrm{grMod}/\\mathrm{torsion}$",
        ],
      },
      quiz: [
        mc("Basics", "An abelian category is an additive category in which", "every morphism has a kernel and cokernel, monos are kernels and epis are cokernels", ["every object is projective", "every morphism is an isomorphism", "hom-sets are finite"], "Image equals coimage."),
        mc("Basics", "Which is abelian?", "the category of $R$-modules", ["the category of groups", "the category of topological spaces", "the category of free abelian groups"], "Also sheaves and representations."),
        mc("Key ideas", "The cokernel of $\\times2:\\mathbb Z\\to\\mathbb Z$ in $\\mathbf{Ab}$ is", "$\\mathbb Z/2$", ["$0$", "$\\mathbb Z$", "$2\\mathbb Z$"], "Not free, so free abelian groups are not abelian."),
        mc("Key ideas", "$\\operatorname{Hom}(M,-)$ is", "left exact", ["right exact", "exact", "neither"], "It preserves kernels."),
        mc("Worked examples", "In $\\mathbf{Ban}$ the map $e_n\\mapsto e_n/n$ on $\\ell^2$ is mono and epi but not", "an isomorphism, so $\\mathbf{Ban}$ is not abelian", ["bounded", "injective", "linear"], "Dense non-closed range."),
        mc("Worked examples", "$-\\otimes\\mathbb Z/2$ applied to $0\\to\\mathbb Z\\xrightarrow2\\mathbb Z\\to\\mathbb Z/2\\to0$ loses", "left exactness (injectivity on the left)", ["right exactness", "the zero object", "kernels"], "Measured by $\\operatorname{Tor}_1$."),
        mc("Worked examples", "$\\mathbb Z/2$ is", "not projective in $\\mathbf{Ab}$", ["projective", "free", "torsion-free"], "$\\operatorname{id}$ does not lift through $\\mathbb Z\\to\\mathbb Z/2$."),
        mc("Theory and proofs", "The Freyd-Mitchell theorem allows", "diagram chasing with elements in any abelian category", ["every category to be abelian", "abelian categories to be small only", "chasing in $\\mathbf{Grp}$"], "Small abelian categories embed exactly in modules."),
        mc("Theory and proofs", "Enough injectives in $R$-modules follows from", "the injective cogenerator $\\mathbb Q/\\mathbb Z$ and Baer's criterion", ["projective covers", "flatness", "Zorn only"], "Divisibility."),
        mc("Theory and proofs", "A morphism that is both mono and epi in an abelian category is", "an isomorphism (balanced)", ["zero", "an equalizer only", "a projective cover"], "Kernel and cokernel both vanish."),
        mc("Common mistakes", "A full subcategory of an abelian category (such as free modules) is", "not necessarily abelian (cokernels may leave it)", ["always abelian", "always semisimple", "always small"], "$\\mathbb Z/2$ is not free."),
        mc("Common mistakes", "Sheaf categories typically have", "enough injectives but not enough projectives", ["enough projectives only", "neither", "both"], "Grothendieck categories."),
        mc("Common mistakes", "$-\\otimes N$ is", "right exact", ["left exact", "exact", "faithful"], "It is a left adjoint.", true),
        mc("Quick reference", "An additive functor is exact if it preserves", "short exact sequences (kernels and cokernels)", ["products only", "initial objects only", "epimorphisms only"], "Localization is exact."),
        mc("Quick reference", "A projective object $P$ satisfies", "$\\operatorname{Hom}(P,-)$ is exact", ["$\\operatorname{Hom}(-,P)$ is exact", "$P\\otimes-$ is exact", "$P$ is a subobject of every object"], "Free modules are projective."),
      ],
    },
    {
      id: "spectral-sequences-filtered-complexes-serre-spectral-sequence-hopf-fibration-and-path-fibration-computations",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Spectral Sequences: Filtered Complexes, Pages and Differentials, the Serre Spectral Sequence and Hopf and Path Fibration Computations",
      keywords: ["spectral sequence pages e r with differential d r", "serre spectral sequence of a fibration", "hopf fibration spectral sequence kills z in position 2 0 and 0 1", "path fibration and the homology of the loop space of s 2", "filtered complex and associated graded", "convergence of a spectral sequence to homology", "differentials d 2 as transgression", "euler characteristic is preserved from e 2 to e infinity", "lyndon hochschild serre spectral sequence", "extension problems in spectral sequences", "double complex and its two spectral sequences", "leray hirsch theorem and degenerate spectral sequences"],
      intro: [
        "A **spectral sequence** is a bookkeeping device for computing the homology of a complicated object by successive approximation. Starting from a first page $E^1$ or $E^2$ built from pieces whose homology is known, it produces pages $E^2,E^3,\\dots$ by taking homology with respect to differentials $d_r$, and the process stabilizes at $E^\\infty$, which is the **associated graded** of the answer. It is the main computational tool for the homology of fibrations, filtered spaces, group extensions and double complexes.",
        "The prototype is the **Serre spectral sequence** of a fibration $F\\to E\\to B$ (with $B$ simply connected): $E^2_{p,q}=H_p(B;H_q(F))\\Rightarrow H_{p+q}(E)$. One knows the homology of base and fiber and wants the total space; the differentials $d_r:E^r_{p,q}\\to E^r_{p-r,q+r-1}$ record the interaction. Reading it in reverse, when the total space is known (for example contractible) the differentials are **forced**, which computes the homology of the fiber, such as the loop space.",
        "This guide explains how a filtered complex yields a spectral sequence, states the Serre spectral sequence, works two complete computations (the Hopf fibration and the path fibration over $S^2$), and discusses convergence, Euler characteristics and extension problems.",
      ],
      key: [
        "**Filtered complexes.** A filtration $\\cdots\\subseteq F_{p-1}C\\subseteq F_pC\\subseteq\\cdots$ of a chain complex by subcomplexes gives graded pieces $F_pC/F_{p-1}C$. The spectral sequence has $E^0_{p,q}=(F_pC/F_{p-1}C)_{p+q}$, $d_0$ the induced differential, $E^1=H(E^0)$, and each page is the homology of the previous one: $E^{r+1}=H(E^r,d_r)$ with $d_r$ of bidegree $(-r,r-1)$ (drops total degree by $1$).",
        "**Convergence.** If the filtration is bounded, $E^r_{p,q}$ stabilizes for large $r$ to $E^\\infty_{p,q}=F_pH_{p+q}/F_{p-1}H_{p+q}$, so $H_n(C)$ has a filtration whose graded pieces are $E^\\infty_{p,n-p}$. One reads off the **size** of $H_n$ (the ranks) from $E^\\infty$ but may face an **extension problem** to recover the group structure (e.g. $\\mathbb Z/2$ versus $\\mathbb Z/4$ from $\\mathbb Z/2,\\mathbb Z/2$ pieces).",
        "**Serre spectral sequence.** For a fibration $F\\to E\\to B$ with $B$ simply connected (or with local coefficients otherwise): $E^2_{p,q}=H_p(B;H_q(F))\\Rightarrow H_{p+q}(E)$, with differentials $d_r:E^r_{p,q}\\to E^r_{p-r,q+r-1}$. The cohomological version $E_2^{p,q}=H^p(B;H^q(F))\\Rightarrow H^{p+q}(E)$ is a module over $H^*(B)$ and a multiplicative spectral sequence.",
        "**Easy cases.** If the sequence collapses at $E^2$ (all differentials vanish) then $H_n(E)$ is built from $\\bigoplus_{p+q=n}H_p(B)\\otimes H_q(F)$: for a product $E=B\\times F$ this recovers the Kunneth formula. The **Leray-Hirsch theorem**: if $H^*(E)\\to H^*(F)$ is onto, then $H^*(E)\\cong H^*(B)\\otimes H^*(F)$ as $H^*(B)$-modules and the sequence degenerates.",
        "**The Hopf fibration $S^1\\to S^3\\to S^2$.** $E^2_{p,q}=H_p(S^2)\\otimes H_q(S^1)$ is $\\mathbb Z$ at the four positions $(0,0),(2,0),(0,1),(2,1)$ and $0$ elsewhere. The only possible nonzero differential is $d_2:E^2_{2,0}\\to E^2_{0,1}$ ($\\mathbb Z\\to\\mathbb Z$). Since $H_1(S^3)=H_2(S^3)=0$, positions $(0,1)$ (total degree $1$) and $(2,0)$ (total degree $2$) must die, forcing $d_2$ to be an **isomorphism**. What survives is $(0,0)$ and $(2,1)$: $H_0=\\mathbb Z$ and $H_3=\\mathbb Z$ ✓, the homology of $S^3$.",
        "**Reading differentials backward: the path fibration.** The path fibration $\\Omega S^2\\to PS^2\\to S^2$ has contractible total space $PS^2\\simeq\\mathrm{pt}$. Its $E^2_{p,q}=H_p(S^2)\\otimes H_q(\\Omega S^2)$ has columns $p=0$ and $p=2$ only. For the total space to have homology of a point, $d_2:E^2_{2,q}\\to E^2_{0,q+1}$ must be an isomorphism for every $q\\ge0$ (otherwise classes would survive). Hence $H_{q+1}(\\Omega S^2)\\cong H_q(\\Omega S^2)$ for all $q$ and, with $H_0=\\mathbb Z$, $H_q(\\Omega S^2)=\\mathbb Z$ for every $q\\ge0$ (indeed $\\Omega S^2\\simeq S^1\\times\\Omega S^3$).",
        "**Euler characteristic.** The Euler characteristic of the total complex is preserved by passing to homology on each page: if $E^2$ is finite, $\\chi(E^2)=\\chi(E^\\infty)=\\chi(H_*(E))$. For the Hopf example: $E^2$ has ranks $1,1,1,1$ in total degrees $0,1,2,3$, so $\\chi=1-1+1-1=0$ and $\\chi(S^3)=0$ ✓. Multiplicativity $\\chi(E)=\\chi(B)\\chi(F)$: $\\chi(S^3)=\\chi(S^2)\\chi(S^1)=2\\cdot0$ ✓.",
        "**Other spectral sequences.** The **Lyndon-Hochschild-Serre** sequence $H^p(G/N;H^q(N;M))\\Rightarrow H^{p+q}(G;M)$ for a normal subgroup; the two spectral sequences of a **double complex** (filter by rows or by columns; their agreement proves the balance of Tor); the **Grothendieck** spectral sequence $R^pF(R^qG(M))\\Rightarrow R^{p+q}(FG)(M)$; the **Atiyah-Hirzebruch** sequence $H^p(X;E^q(\\mathrm{pt}))\\Rightarrow E^{p+q}(X)$ for a generalized cohomology theory; and the **Adams** spectral sequence for homotopy groups of spheres.",
        "**Two-column and two-row cases.** If a spectral sequence has only two nonzero rows or columns, the only differential is $d_2$ and the result is a long exact sequence: the **Gysin** sequence for a sphere bundle $S^{n-1}\\to E\\to B$ ($\\cdots\\to H_k(E)\\to H_k(B)\\xrightarrow{\\cap e}H_{k-n}(B)\\to H_{k-1}(E)\\to\\cdots$) and the **Wang** sequence for a fibration over $S^n$ are examples.",
      ],
      theory: [
        "**Construction from an exact couple or filtration.** Let $A=H_*(F_pC)$, $D=H_*(C)$-type groups; the long exact sequences of $0\\to F_{p-1}C\\to F_pC\\to F_pC/F_{p-1}C\\to0$ assemble into an exact couple $A\\to A\\to E\\to A$; deriving the couple repeatedly yields pages $E^r$ with differentials $d_r=j\\circ k^{-1}\\circ i^{\\,r-1}$-type maps. Each $d_r$ is built by lifting a class $r$ filtration steps down.",
        "**Why $E^\\infty$ computes the graded of homology.** For a bounded filtration, a class in $E^r_{p,q}$ survives to $E^{r+1}$ iff its representing chain can be completed to a cycle modulo lower filtration $r$ levels down; surviving forever means it lifts to an actual cycle in $F_pC$. The cycles in $F_pC$ modulo boundaries and modulo $F_{p-1}$ are exactly $F_pH/F_{p-1}H$, which equals $E^\\infty_{p,q}$.",
        "**Origin of the Serre spectral sequence.** Filter the singular chains of $E$ by the skeleta of the base: $F_pC(E)=C(\\pi^{-1}(B^p))$. The graded piece is $H_*(\\pi^{-1}(B^p),\\pi^{-1}(B^{p-1}))=\\bigoplus_{p\\text{-cells}}H_*(F)$ (the fibration is trivial over each cell), so $E^1_{p,q}=C_p^{CW}(B;H_q(F))$ and $E^2=H_p(B;H_q(F))$.",
        "**Why the total differential drops degree and the sequence is first quadrant.** With $E^2_{p,q}=0$ for $p<0$ or $q<0$, $d_r:E^r_{p,q}\\to E^r_{p-r,q+r-1}$ leaves the first quadrant after finitely many pages at each spot, so each $E^r_{p,q}$ stabilizes (the differentials into and out of it vanish for $r>\\max(p,q+1)$), giving convergence for first-quadrant spectral sequences.",
        "**Multiplicative structure.** In cohomology the Serre spectral sequence is a spectral sequence of algebras: $d_r$ is a derivation with respect to the product, $E_{r+1}$ inherits the product, and the product on $E_\\infty$ is the associated graded of the cup product on $H^*(E)$. This reduces many differentials to their values on generators and gives, e.g., $H^*(\\mathbb{CP}^n)$ from the fibration $S^1\\to S^{2n+1}\\to\\mathbb{CP}^n$.",
      ],
      proofs: [
        "**Hopf fibration, step by step.** $E^2_{p,q}=H_p(S^2)\\otimes H_q(S^1)$, nonzero only for $p\\in\\{0,2\\}$, $q\\in\\{0,1\\}$: four copies of $\\mathbb Z$. The differential $d_2$ maps $(2,q)\\to(0,q+1)$: only $d_2:E^2_{2,0}\\to E^2_{0,1}$ can be nonzero ($(2,1)\\to(0,2)$ lands in zero). $E^3=E^\\infty$. The total degrees of the classes: $(0,0)\\mapsto0$, $(0,1)\\mapsto1$, $(2,0)\\mapsto2$, $(2,1)\\mapsto3$. $H_*(S^3)=(\\mathbb Z,0,0,\\mathbb Z)$ forces degrees $1$ and $2$ to vanish, so $d_2:E^2_{2,0}\\to E^2_{0,1}$ must kill both, i.e. it is an isomorphism $\\mathbb Z\\xrightarrow{\\cong}\\mathbb Z$. The survivors $E^\\infty_{0,0}=E^\\infty_{2,1}=\\mathbb Z$ give $H_0=H_3=\\mathbb Z$.",
        "**Path fibration over $S^2$.** $E^2_{p,q}=H_p(S^2)\\otimes H_q(\\Omega S^2)$ with $p\\in\\{0,2\\}$ (assume $H_q(\\Omega S^2)$ free). Only $d_2:E^2_{2,q}\\to E^2_{0,q+1}$ is possible. The total space is contractible, so $E^\\infty_{p,q}=0$ except at $(0,0)=\\mathbb Z$. Position $(0,1)$ must be killed by $d_2$ from $(2,0)=H_0(\\Omega S^2)=\\mathbb Z$, so $H_1(\\Omega S^2)=\\mathbb Z$ (and $d_2$ is onto an iso onto its image); then $(2,1)\\to(0,2)$ gives $H_2(\\Omega S^2)\\cong H_1(\\Omega S^2)=\\mathbb Z$, and so on: $H_q(\\Omega S^2)=\\mathbb Z$ for all $q$. This matches $\\Omega S^2\\simeq S^1\\times\\Omega S^3$ ($H_*(\\Omega S^3)=\\mathbb Z$ in even degrees and $H_*(S^1)=\\mathbb Z$ in degrees $0,1$: product ranks $1,1,1,1,\\dots$).",
        "**Euler characteristic bookkeeping.** For the Hopf sequence $E^2$ has ranks $1,1,1,1$ in total degrees $0,1,2,3$, so $\\chi(E^2)=1-1+1-1=0$. The differential $d_2$ removes a pair of classes in adjacent total degrees ($1$ and $2$), which does not change the alternating sum. $E^\\infty$ has ranks $1$ in degrees $0$ and $3$: $\\chi=1-1=0=\\chi(S^3)$ ✓.",
        "**Degenerate case: $T^2\\to S^1$ trivial.** $E^2_{p,q}=H_p(S^1)\\otimes H_q(S^1)$ with $p,q\\in\\{0,1\\}$: ranks $1,1,1,1$ in total degrees $0,1,1,2$; all differentials $d_2:E^2_{2,q}\\to E^2_{0,q+1}$ vanish since $E^2_{2,q}=0$ ($S^1$ has no $H_2$). Collapse gives $H_0=\\mathbb Z$, $H_1=\\mathbb Z^2$, $H_2=\\mathbb Z$, the homology of $T^2$ (Kunneth).",
        "**$\\mathbb{CP}^1$ via the Hopf fibration, in cohomology.** The class $x\\in H^2(\\mathbb{CP}^1)$ and $y\\in H^1(S^1)$ with $d_2(y)=x$ (since $H^2(S^3)=0$); the multiplicative structure gives $d_2(y\\cdot x^k)=x^{k+1}$ and shows $H^*(\\mathbb{CP}^n)=\\mathbb Z[x]/(x^{n+1})$ from $S^1\\to S^{2n+1}\\to\\mathbb{CP}^n$: $d_2(y)=x$ kills $x^{n+1}$ against $yx^n$ in total degree $2n+1$, leaving $H^*(S^{2n+1})$.",
        "**A Gysin sequence from a two-row spectral sequence.** For the sphere bundle $S^1\\to S^3\\to S^2$ the two rows $q=0,1$ give the long exact sequence $\\cdots\\to H_k(S^3)\\to H_k(S^2)\\xrightarrow{\\cap e}H_{k-2}(S^2)\\to H_{k-1}(S^3)\\to\\cdots$; with the Euler class $e=\\pm1$ (generator) in $H^2(S^2)$, the map $H_2(S^2)\\to H_0(S^2)$ is an isomorphism, matching $d_2$ above.",
      ],
      example: [
        "**Computing homotopy and homology of spaces.** The Serre spectral sequence of path fibrations computes the homology of loop spaces and Eilenberg-MacLane spaces (e.g. $H^*(K(\\mathbb Z,2))=H^*(\\mathbb{CP}^\\infty)=\\mathbb Z[x]$), and together with Hurewicz and Freudenthal produces the first homotopy groups of spheres.",
        "**Group cohomology and number theory.** The Lyndon-Hochschild-Serre spectral sequence computes $H^*(G)$ from a normal subgroup and quotient (cohomology of dihedral and wreath products, of $SL_2(\\mathbb Z)$ as an amalgam), and the Hochschild-Serre sequence in Galois cohomology gives inflation-restriction.",
        "**Algebraic geometry and mathematical physics.** The Leray spectral sequence of a map of sheaves, the Hodge-to-de Rham spectral sequence and the Atiyah-Hirzebruch spectral sequence in K-theory are central tools; in physics, BRST cohomology and Floer theory use spectral sequences from filtrations by energy or ghost number.",
      ],
      mistakes: [
        "Forgetting that differentials have bidegree $(-r,r-1)$ and so lower the total degree by $1$; a differential between classes in the same total degree is impossible.",
        "Ignoring local coefficients: for non-simply-connected base the $E^2$ term uses $H_p(B;\\mathcal H_q(F))$ with the $\\pi_1$-action.",
        "Treating $E^\\infty$ as the answer. It gives only the associated graded of $H_*$; solving the extension problem is a separate step.",
        "Assuming a spectral sequence collapses because the target is small; check which differentials are possible, then use known homology to force the nonzero ones.",
        "Using the same differential for different page numbers: $d_2$ acts on $E^2$, $d_3$ on $E^3$, and a class killed by $d_2$ is gone from $E^3$.",
      ],
      formulas: [
        "$E^{r+1}=H(E^r,d_r)$; $d_r:E^r_{p,q}\\to E^r_{p-r,q+r-1}$; $E^\\infty_{p,q}=F_pH_{p+q}/F_{p-1}H_{p+q}$",
        "Serre: $E^2_{p,q}=H_p(B;H_q(F))\\Rightarrow H_{p+q}(E)$ (cohomology: $E_2^{p,q}=H^p(B;H^q(F))$)",
        "$\\chi(E^2)=\\chi(E^\\infty)=\\chi(H_*(E))$; $\\chi(E)=\\chi(B)\\chi(F)$",
        "Hopf: $d_2:E^2_{2,0}\\xrightarrow{\\cong}E^2_{0,1}$; path fibration: $d_2:E^2_{2,q}\\xrightarrow{\\cong}E^2_{0,q+1}$",
        "LHS: $H^p(G/N;H^q(N;M))\\Rightarrow H^{p+q}(G;M)$",
      ],
      deep: {
        intro: [
          "**Exact couples and Massey products.** Every spectral sequence arises from an exact couple, and differentials can be refined to higher operations (Massey products) that detect non-trivial structure invisible to the cup product; spectral sequence differentials are often called secondary and higher operations.",
          "**Adams spectral sequence and the homotopy groups of spheres.** The Adams spectral sequence $\\operatorname{Ext}_{\\mathcal A}(H^*(X;\\mathbb F_p),\\mathbb F_p)\\Rightarrow\\pi_*^s(X)^\\wedge_p$ uses the Steenrod algebra $\\mathcal A$ and converges to the $p$-completed stable homotopy; its $E_2$ is computed by Ext over a Hopf algebra (minimal resolutions), and the first differentials were crucial for computing the stable stems, the Kervaire invariant problem and the existence of exotic spheres.",
          "**Derived categories and the Beilinson spectral sequence.** In algebraic geometry spectral sequences are shadows of filtrations in derived categories; the Beilinson resolution of the diagonal of $\\mathbb P^n$ gives a spectral sequence expressing any coherent sheaf through the line bundles $\\mathcal O(-i)$.",
        ],
        key: [
          "**Exact couples** produce spectral sequences; Massey products refine differentials.",
          "**Adams spectral sequence:** $\\operatorname{Ext}_{\\mathcal A}$ converges to stable homotopy.",
          "**Beilinson:** resolves sheaves on $\\mathbb P^n$ by $\\mathcal O(-i)$.",
        ],
        example: [
          "**Adams.** $\\operatorname{Ext}^{1,2}_{\\mathcal A}$ detects the Hopf map $\\eta\\in\\pi_1^s=\\mathbb Z/2$ (filtration $1$) and $\\nu\\in\\pi_3^s=\\mathbb Z/24$ at the prime $2$.",
          "**Massey product.** The Borromean rings are detected by a triple Massey product, not by pairwise linking (cup products).",
          "**Beilinson.** For $\\mathcal F=\\mathcal O_{\\mathbb P^1}(1)$ the spectral sequence collapses at a single term.",
        ],
        mistakes: [
          "Assuming the Adams spectral sequence computes unstable groups.",
          "Treating Massey products as ordinary cup products.",
          "Forgetting completion in the Adams convergence.",
        ],
        formulas: [
          "$\\operatorname{Ext}_{\\mathcal A}(H^*X,\\mathbb F_p)\\Rightarrow\\pi_*^s(X)^\\wedge_p$",
          "Massey: $\\langle a,b,c\\rangle$ defined when $ab=bc=0$",
          "Beilinson resolution of the diagonal of $\\mathbb P^n$",
        ],
      },
      quiz: [
        mc("Basics", "Each page of a spectral sequence is obtained from the previous by", "taking homology with respect to the differential $d_r$", ["taking a quotient by $E^0$", "adding a new row", "taking a direct limit"], "$E^{r+1}=H(E^r,d_r)$."),
        mc("Basics", "The Serre spectral sequence of $F\\to E\\to B$ has $E^2_{p,q}=$", "$H_p(B;H_q(F))$", ["$H_p(F;H_q(B))$", "$H_{p+q}(E)$", "$H_p(E)\\otimes H_q(B)$"], "Converging to $H_{p+q}(E)$."),
        mc("Key ideas", "The differential $d_r$ has bidegree", "$(-r,\\ r-1)$", ["$(r,-r)$", "$(-r,r)$", "$(0,-1)$"], "It lowers total degree by $1$."),
        mc("Key ideas", "$E^\\infty$ computes", "the associated graded of the homology of the filtered complex", ["the homology itself without extensions", "the fiber only", "the Euler class"], "An extension problem may remain."),
        mc("Worked examples", "In the Hopf fibration spectral sequence, $d_2:E^2_{2,0}\\to E^2_{0,1}$ is", "an isomorphism $\\mathbb Z\\to\\mathbb Z$", ["zero", "multiplication by $2$", "undefined"], "Since $H_1(S^3)=H_2(S^3)=0$."),
        mc("Worked examples", "The homology of the loop space $\\Omega S^2$ is", "$\\mathbb Z$ in every degree $q\\ge0$", ["$\\mathbb Z$ in degrees $0$ and $1$ only", "$0$ above degree $0$", "$\\mathbb Z/2$ in odd degrees"], "From the path fibration; $\\Omega S^2\\simeq S^1\\times\\Omega S^3$."),
        mc("Worked examples", "For a trivial fibration $T^2\\to S^1$, the Serre spectral sequence", "collapses at $E^2$ and recovers the Kunneth formula", ["has $d_2\\ne0$", "has no $E^2$ term", "computes $\\pi_1$"], "No differentials are possible."),
        mc("Theory and proofs", "The Serre spectral sequence arises by filtering the chains of $E$ by", "the skeleta of the base", ["the fibers' homotopy groups", "the covering degree", "the Euler class"], "$F_pC(E)=C(\\pi^{-1}B^p)$."),
        mc("Theory and proofs", "For a first-quadrant spectral sequence", "each position stabilizes after finitely many pages", ["differentials never vanish", "the sequence never converges", "only $d_2$ is defined"], "Differentials leave the quadrant."),
        mc("Theory and proofs", "The cohomological Serre spectral sequence is multiplicative, so $d_r$ is", "a derivation with respect to the product", ["a ring homomorphism", "zero on generators", "an inclusion"], "It is determined by its values on generators.", true),
        mc("Common mistakes", "Differentials relate classes whose total degrees differ by", "$1$", ["$0$", "$2$", "$r$"], "$(p,q)\\to(p-r,q+r-1)$ has total degree $p+q-1$."),
        mc("Common mistakes", "For a non-simply-connected base the $E^2$ term uses", "local coefficients $H_p(B;\\mathcal H_q(F))$", ["trivial coefficients always", "no coefficients", "cohomology of $F$ only"], "The $\\pi_1$-action matters."),
        mc("Common mistakes", "Knowing $E^\\infty$ gives the homology up to", "extension problems (e.g. $\\mathbb Z/4$ versus $\\mathbb Z/2\\oplus\\mathbb Z/2$)", ["nothing", "a Poincare dual", "a covering space"], "Associated graded only.", true),
        mc("Quick reference", "The Euler characteristic satisfies", "$\\chi(E^2)=\\chi(E^\\infty)=\\chi(H_*(E))$", ["$\\chi(E^2)=0$", "$\\chi(E^\\infty)=\\chi(F)$", "$\\chi(H_*)=\\chi(B)+\\chi(F)$"], "Differentials cancel pairs."),
        mc("Quick reference", "The Lyndon-Hochschild-Serre spectral sequence computes", "$H^*(G;M)$ from $H^p(G/N;H^q(N;M))$", ["$\\pi_1$ of a fibration", "$K$-theory only", "Tor over $\\mathbb Z$"], "For a normal subgroup $N$."),
      ],
    },
  );

  // ---- Chain complexes: the Koszul complex; a short exact sequence of complexes and its long exact sequence. ----
  const koszul = (() => {
    let inner = text(240, 14, "Koszul complex of x, y in R = k[x, y]", label("fg-ta", "middle", 12));
    inner += text(60, 70, "0", label("fg-tm", "middle", 14)) + arrow(76, 66, 110, 66, "fg-a") + text(135, 70, "R", label("fg-t", "middle", 16)) + arrow(152, 66, 205, 66, "fg-a") + text(178, 56, "(-y, x)", label("fg-tb", "middle", 9)) + text(235, 70, "R^2", label("fg-t", "middle", 16)) + arrow(258, 66, 311, 66, "fg-a") + text(285, 56, "(x, y)", label("fg-tb", "middle", 9)) + text(335, 70, "R", label("fg-t", "middle", 16)) + arrow(352, 66, 385, 66, "fg-a") + text(405, 70, "k", label("fg-tc", "middle", 16));
    inner += text(135, 98, "C2", label("fg-tm", "middle", 10)) + text(235, 98, "C1", label("fg-tm", "middle", 10)) + text(335, 98, "C0", label("fg-tm", "middle", 10)) + text(405, 98, "H0 = R/(x,y)", label("fg-tc", "middle", 9));
    inner += text(240, 128, "d1 d2 (c) = x(-y c) + y(x c) = 0   exact at R^2 since x, y coprime", label("fg-t", "middle", 10));
    inner += text(240, 148, "ranks 1, 2, 1: chi = 0; homology is only k at the right end", label("fg-tb", "middle", 10));
    return FG.svg(inner, "The Koszul complex for the variables x and y in the polynomial ring k of x, y: zero to R to R squared to R to k, with maps minus y comma x and x comma y, exact at the middle and left, with only the cokernel k equal to R modulo x and y as homology; the ranks 1, 2, 1 give Euler characteristic 0", { w: 480, h: 176 });
  })();
  const longExact = (() => {
    const xs = [40, 120, 200, 280, 360, 440];
    const labels = ["H_n(A)", "H_n(B)", "H_n(C)", "H_(n-1)(A)", "H_(n-1)(B)", "H_(n-1)(C)"];
    let inner = text(240, 14, "0 -> A -> B -> C -> 0 gives a long exact sequence", label("fg-ta", "middle", 12));
    xs.forEach((x, i) => { inner += text(x, 70, labels[i], label(i === 2 ? "fg-tc" : "fg-t", "middle", 10)); if (i < 5) inner += arrow(x + 24, 66, xs[i + 1] - 24, 66, i === 2 ? "fg-c" : "fg-a"); });
    inner += text(240, 34, "connecting map", label("fg-tc", "middle", 10)) + path("M200,56 C220,42 260,42 280,56", "fg-c");
    inner += text(240, 106, "the connecting map d: H_n(C) -> H_(n-1)(A): lift a cycle to B,", label("fg-t", "middle", 10)) + text(240, 122, "apply d, and the result lies in A", label("fg-t", "middle", 10));
    inner += text(240, 150, "Mayer-Vietoris, Bockstein, Tor and Ext sequences are all of this form", label("fg-tb", "middle", 10));
    return FG.svg(inner, "A row of six homology groups connected by arrows: H n of A, H n of B, H n of C, then a curved connecting arrow to H n minus 1 of A, followed by H n minus 1 of B and H n minus 1 of C, the long exact sequence coming from a short exact sequence of chain complexes; the connecting map lifts a cycle, applies the differential and lands in A", { w: 480, h: 176 });
  })();
  FIGURES["chain-complexes-and-homology-long-exact-sequence-snake-lemma-chain-homotopy-and-quasi-isomorphism"] = [
    { section: "Key ideas", caption: "The Koszul complex of a regular sequence is exact except at the end.", svg: koszul },
    { section: "Worked examples", caption: "A short exact sequence of complexes unfolds into a long exact sequence of homology groups.", svg: longExact },
  ];

  // ---- Ext and Tor: the table over Z; the periodic resolution for Z/m. ----
  const torExtTable = (() => {
    const rows = [["Tor_0, Tor_1 (Z/m, Z/n)", "Z/gcd(m, n) each"], ["Ext^0, Ext^1 (Z/m, Z/n)", "Z/gcd(m, n) each"], ["Ext^1 (Z/m, Z)", "Z/m"], ["Hom (Z/m, Z)", "0"], ["Ext^1 (Z/2, Z/2)", "Z/2: two extensions"]];
    let inner = text(240, 14, "derived functors over Z (gl. dim 1: only degrees 0 and 1)", label("fg-ta", "middle", 12));
    ["functor", "value"].forEach((h, i) => { inner += text([140, 350][i], 36, h, label("fg-tm", "middle", 11)); });
    inner += line(20, 44, 460, 44, "fg-axis");
    rows.forEach((r, j) => r.forEach((v, i) => { inner += text([140, 350][i], 62 + j * 20, v, label(i === 1 ? "fg-ta" : "fg-t", "middle", 11)); }));
    inner += text(240, 170, "Z/2 + Z/2 (split) and Z/4 (non-split) are the 2 extensions of Z/2 by Z/2", label("fg-tc", "middle", 9));
    return FG.svg(inner, "A table of derived functors over the integers: Tor 0 and Tor 1 of Z mod m with Z mod n are each Z mod gcd of m and n; Ext 0 and Ext 1 of the same pair are also Z mod gcd; Ext 1 of Z mod m with Z is Z mod m while Hom of Z mod m to Z is 0; and Ext 1 of Z mod 2 with Z mod 2 equals Z mod 2, corresponding to the two extensions Z mod 2 plus Z mod 2 and Z mod 4", { w: 480, h: 176 });
  })();
  const cyclicGroup = (() => {
    let inner = text(240, 14, "(co)homology of the cyclic group Z/m from a periodic resolution", label("fg-ta", "middle", 12));
    const xs = [70, 140, 210, 280, 350]; const homo = ["Z", "Z/m", "0", "Z/m", "0"]; const cohom = ["Z", "0", "Z/m", "0", "Z/m"];
    ["k = 0", "1", "2", "3", "4"].forEach((h, i) => { inner += text(xs[i], 40, h, label("fg-tm", "middle", 10)); });
    inner += text(24, 72, "H_k", label("fg-tb", "middle", 11)) + text(24, 112, "H^k", label("fg-ta", "middle", 11));
    xs.forEach((x, i) => { inner += rect(x - 26, 58, 52, 22, "fg-fill-b", 3) + text(x, 74, homo[i], label(homo[i] === "0" ? "fg-tm" : "fg-tb", "middle", 12)) + rect(x - 26, 98, 52, 22, "fg-fill-a", 3) + text(x, 114, cohom[i], label(cohom[i] === "0" ? "fg-tm" : "fg-ta", "middle", 12)); });
    inner += text(430, 70, "periodic with", label("fg-t", "middle", 10)) + text(430, 84, "period 2", label("fg-t", "middle", 10)) + text(430, 108, "m = 2: RP^inf", label("fg-tc", "middle", 10));
    inner += text(240, 150, "complex ... Z --N--> Z --(g-1)--> Z --N--> Z -> Z gives Z/m in alternating degrees", label("fg-t", "middle", 9));
    return FG.svg(inner, "Two rows of groups indexed by degree k from 0 to 4: the homology of the cyclic group Z mod m is Z, Z mod m, 0, Z mod m, 0 and the cohomology is Z, 0, Z mod m, 0, Z mod m, periodic of period 2; for m equal to 2 these are the (co)homology groups of the infinite real projective space", { w: 480, h: 176 });
  })();
  FIGURES["derived-functors-ext-and-tor-projective-resolutions-extensions-group-cohomology-and-homological-dimension"] = [
    { section: "Key ideas", caption: "Over the integers Tor and Ext vanish above degree 1 and are controlled by gcd.", svg: torExtTable },
    { section: "Worked examples", caption: "A periodic resolution gives the alternating pattern of group homology and cohomology.", svg: cyclicGroup },
  ];

  // ---- Abelian categories: image equals coimage; abelian versus non-abelian examples. ----
  const imageCoimage = (() => {
    let inner = text(240, 14, "image = coimage for f = (x2): Z -> Z", label("fg-ta", "middle", 12));
    inner += rect(30, 50, 80, 30, "fg-fill-a", 4) + text(70, 70, "Z", label("fg-t", "middle", 14)) + arrow(114, 65, 190, 65, "fg-a") + text(152, 57, "f = x2", label("fg-ta", "middle", 10)) + rect(194, 50, 80, 30, "fg-fill-b", 4) + text(234, 70, "Z", label("fg-t", "middle", 14)) + arrow(278, 65, 350, 65, "fg-b") + rect(354, 50, 90, 30, "fg-fill-c", 4) + text(399, 70, "Z/2 = coker", label("fg-t", "middle", 10));
    inner += text(70, 100, "coimage Z/ker f = Z", label("fg-tm", "middle", 9)) + text(234, 100, "image = 2Z", label("fg-tm", "middle", 9));
    inner += arrow(70, 108, 70, 130, "fg-c") + text(100, 124, "comparison", label("fg-tc", "start", 9));
    inner += rect(30, 134, 80, 24, "fg-fill-d", 4) + text(70, 150, "Z", label("fg-t", "middle", 12)) + arrow(114, 146, 190, 146, "fg-c") + rect(194, 134, 80, 24, "fg-fill-d", 4) + text(234, 150, "2Z", label("fg-t", "middle", 12));
    inner += text(380, 112, "isomorphism: n goes to 2n", label("fg-tc", "middle", 10)) + text(380, 146, "this is what fails in Ban", label("fg-tm", "middle", 9));
    return FG.svg(inner, "The map multiplication by 2 from Z to Z with its cokernel Z mod 2 on the right and below it the comparison between coimage Z modulo the kernel, which is Z, and the image 2Z, an isomorphism sending n to 2n: the image-equals-coimage axiom of abelian categories", { w: 480, h: 176 });
  })();
  const abelianList = (() => {
    const yes = ["R-modules, Ab, Vect", "sheaves of abelian groups", "representations of G or a quiver", "chain complexes over an abelian category", "finite abelian groups"];
    const no = ["Grp (not additive)", "Top, Set (not additive)", "free abelian groups (coker leaves)", "Banach spaces (mono+epi not iso)"];
    let inner = text(240, 14, "abelian categories and non-examples", label("fg-ta", "middle", 12));
    inner += text(120, 36, "abelian", label("fg-tb", "middle", 12)) + text(360, 36, "not abelian", label("fg-tc", "middle", 12));
    yes.forEach((y, i) => { inner += rect(24, 46 + i * 24, 200, 20, "fg-fill-a", 3) + text(124, 60 + i * 24, y, label("fg-t", "middle", 10)); });
    no.forEach((n, i) => { inner += rect(250, 46 + i * 24, 210, 20, "fg-fill-c", 3) + text(355, 60 + i * 24, n, label("fg-t", "middle", 10)); });
    inner += text(240, 172, "need: kernels, cokernels, mono = kernel, epi = cokernel", label("fg-tm", "middle", 9));
    return FG.svg(inner, "Two columns of categories: abelian ones on the left, such as modules, abelian groups, vector spaces, sheaves of abelian groups, representations, chain complexes and finite abelian groups, and non-abelian ones on the right, such as groups which are not additive, topological spaces and sets, free abelian groups whose cokernels leave the category, and Banach spaces where a map can be mono and epi without being an isomorphism", { w: 480, h: 176 });
  })();
  FIGURES["abelian-categories-additive-kernels-cokernels-exact-functors-projectives-and-the-freyd-mitchell-embedding"] = [
    { section: "Key ideas", caption: "In an abelian category the coimage and the image of every map are isomorphic.", svg: imageCoimage },
    { section: "Worked examples", caption: "Familiar categories fall on either side; the failures show which axiom is missing.", svg: abelianList },
  ];

  // ---- Spectral sequences: the Hopf E^2 grid; the path-fibration grid. ----
  const hopfGrid = (() => {
    const ox = 130; const oy = 128; const w = 70; const h = 36;
    let inner = text(240, 14, "Serre spectral sequence of S^1 -> S^3 -> S^2: d2 kills (2,0) and (0,1)", label("fg-ta", "middle", 12));
    inner += text(ox - 24, oy - 18, "q = 0", label("fg-tm", "end", 10)) + text(ox - 24, oy - 18 - h, "q = 1", label("fg-tm", "end", 10));
    ["p = 0", "p = 1", "p = 2"].forEach((p, i) => { inner += text(ox + i * w + 18, oy + 14, p, label("fg-tm", "middle", 10)); });
    [[0, 0, "Z", "fg-fill-a"], [2, 0, "Z", "fg-fill-c"], [0, 1, "Z", "fg-fill-c"], [2, 1, "Z", "fg-fill-a"]].forEach(([p, q, v, c]) => { inner += rect(ox + p * w, oy - 32 - q * h, 36, 28, c, 3) + text(ox + p * w + 18, oy - 12 - q * h, v, label("fg-t", "middle", 13)); });
    inner += arrow(ox + 2 * w - 4, oy - 22, ox + 36 + 6, oy - 22 - h + 6, "fg-c") + text(ox + w, oy - 98, "d2 (isomorphism)", label("fg-tc", "middle", 9));
    inner += text(400, 56, "survivors:", label("fg-t", "middle", 10)) + text(400, 72, "(0,0): H0 = Z", label("fg-ta", "middle", 10)) + text(400, 88, "(2,1): H3 = Z", label("fg-ta", "middle", 10)) + text(400, 112, "= homology of S^3", label("fg-tc", "middle", 10));
    return FG.svg(inner, "A grid of the E 2 page of the Serre spectral sequence of the Hopf fibration with a copy of Z at positions (0,0), (2,0), (0,1) and (2,1); an arrow d 2 from (2,0) to (0,1) is an isomorphism, killing both classes, and the survivors at (0,0) and (2,1) give the homology Z, 0, 0, Z of the 3-sphere", { w: 480, h: 176 });
  })();
  const pathGrid = (() => {
    const ox = 110; const oy = 140; const w = 130; const h = 22;
    let inner = text(240, 14, "path fibration over S^2: contractible total space forces d2 isomorphisms", label("fg-ta", "middle", 11));
    ["p = 0", "p = 2"].forEach((p, i) => { inner += text(ox + i * w + 18, oy + 14, p, label("fg-tm", "middle", 10)); });
    for (let q = 0; q < 4; q += 1) { inner += text(ox - 20, oy - 12 - q * h, `q=${q}`, label("fg-tm", "end", 9)); inner += rect(ox, oy - 26 - q * h, 36, 18, "fg-fill-a", 2) + text(ox + 18, oy - 13 - q * h, "Z", label("fg-t", "middle", 11)) + rect(ox + w, oy - 26 - q * h, 36, 18, "fg-fill-b", 2) + text(ox + w + 18, oy - 13 - q * h, "Z", label("fg-t", "middle", 11)); if (q < 3) inner += arrow(ox + w - 2, oy - 18 - q * h, ox + 40, oy - 18 - (q + 1) * h, "fg-c"); }
    inner += text(380, 58, "d2: E(2,q) -> E(0,q+1)", label("fg-tc", "middle", 10)) + text(380, 74, "is an isomorphism", label("fg-tc", "middle", 10)) + text(380, 100, "so H_q(Omega S^2) = Z", label("fg-t", "middle", 10)) + text(380, 114, "for every q >= 0", label("fg-ta", "middle", 10));
    return FG.svg(inner, "Two columns p equals 0 and p equals 2 of the Serre spectral sequence of the path fibration over the 2-sphere, each with a copy of Z at every height q, and arrows d 2 from the right column at height q to the left column at height q plus 1, all isomorphisms because the total space is contractible; this shows the homology of the loop space of S2 is Z in every degree", { w: 480, h: 176 });
  })();
  FIGURES["spectral-sequences-filtered-complexes-serre-spectral-sequence-hopf-fibration-and-path-fibration-computations"] = [
    { section: "Key ideas", caption: "In the Hopf case d_2 is forced to be an isomorphism because the sphere has no middle homology.", svg: hopfGrid },
    { section: "Worked examples", caption: "A contractible total space forces every d_2 to be an isomorphism, computing the loop space.", svg: pathGrid },
  ];
})();
