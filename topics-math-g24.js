// Built-in topics (Mathematics, graduate, Algebraic geometry, part 2): schemes.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "schemes-prime-spectrum-structure-sheaf-generic-points-nilpotents-and-fibre-products",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Schemes: the Prime Spectrum, Structure Sheaf, Generic Points, Nilpotents and Fibre Products",
      keywords: ["scheme as a locally ringed space", "spec of a ring prime spectrum zariski topology", "structure sheaf o of spec a", "generic point of an irreducible closed set", "non reduced scheme spec k[x]/(x^2) dual numbers", "fibre product of schemes", "functor of points and the yoneda lemma", "spec z and the splitting of primes in z[i]", "affine scheme anti equivalence with commutative rings", "closed points and maximal ideals of a scheme", "grothendieck relative point of view and base change", "spec of a product of fields"],
      intro: [
        "Classical varieties record only the maximal ideals of a coordinate ring (the points of $k^n$ when $k=\\bar k$). Grothendieck's idea was to attach a geometric space to **every** commutative ring $A$, using **all prime ideals** as points. The resulting **affine scheme** $\\operatorname{Spec}A$ makes $\\mathbb Z$, $k[x]/(x^2)$ and $k[x,y]$ geometric objects of the same kind, so number theory and geometry become one subject.",
        "Three ingredients: the **set** $\\operatorname{Spec}A$ of primes, the **Zariski topology** whose closed sets are $V(I)=\\{\\mathfrak p\\supseteq I\\}$, and the **structure sheaf** $\\mathcal O$ with $\\mathcal O(D(f))=A_f$. A **scheme** is a space locally isomorphic to such affine pieces, glued like a manifold from charts.",
        "This guide builds $\\operatorname{Spec}A$, gives the standard examples ($\\operatorname{Spec}\\mathbb Z$, $\\mathbb A^1_k$, the double point, the node), explains generic points and nilpotents, and introduces fibre products and the functor of points.",
      ],
      key: [
        "**Spec of a ring.** $\\operatorname{Spec}A=\\{\\text{prime ideals}\\}$. Closed sets: $V(I)=\\{\\mathfrak p:\\mathfrak p\\supseteq I\\}$. Basic open sets $D(f)=\\{\\mathfrak p:f\\notin\\mathfrak p\\}$ form a base and $D(f)\\cong\\operatorname{Spec}A_f$. The space is quasi-compact; closed points are exactly the maximal ideals.",
        "**Structure sheaf.** $\\mathcal O(D(f))=A_f$, the stalk at $\\mathfrak p$ is the local ring $A_{\\mathfrak p}$, and $f\\in A$ is a function whose value at $\\mathfrak p$ is its image in the residue field $\\kappa(\\mathfrak p)=A_{\\mathfrak p}/\\mathfrak pA_{\\mathfrak p}$. Different points have different residue fields.",
        "**Spec of the integers.** The points of $\\operatorname{Spec}\\mathbb Z$ are $(0)$ and $(p)$ for each prime $p$. The closed points are the $(p)$ with residue field $\\mathbb F_p$; the point $(0)$ is **generic**: its closure is everything, and its residue field is $\\mathbb Q$. A number $n$ is a function with value $n\\bmod p$ at $(p)$.",
        "**Affine line.** $\\operatorname{Spec}k[x]$ has the generic point $(0)$ and a closed point $(x-a)$ for each $a\\in k=\\bar k$. Over $k=\\mathbb R$ it also has the closed points $(x^2+1)$ with residue field $\\mathbb C$ (a conjugate pair of complex points counted once).",
        "**Nilpotents.** $\\operatorname{Spec}k[x]/(x^2)$ has one point but a non-reduced structure: the function $x$ is nonzero but vanishes at the unique point, recording a tangent vector (the **double point**). Nilpotents are invisible to the classical point set but carry first-order information: multiplicity, tangent spaces and deformations.",
        "**Irreducible closed sets and generic points.** In a scheme, every irreducible closed subset has a unique generic point, namely the prime $\\mathfrak p$ with $\\overline{\\{\\mathfrak p\\}}=V(\\mathfrak p)$. So subvarieties correspond to points. The generic point of $V(y-x^2)\\subset\\mathbb A^2$ is the prime $(y-x^2)$.",
        "**Affine schemes and rings.** $A\\mapsto\\operatorname{Spec}A$ is an anti-equivalence between commutative rings and affine schemes; morphisms $\\operatorname{Spec}B\\to\\operatorname{Spec}A$ are ring maps $A\\to B$. A scheme is a locally ringed space covered by affine open subschemes; $\\operatorname{Proj}$ of a graded ring is glued from $\\operatorname{Spec}S_{(f)}$.",
        "**Fibre products.** $\\operatorname{Spec}B\\times_{\\operatorname{Spec}A}\\operatorname{Spec}C=\\operatorname{Spec}(B\\otimes_AC)$. The fibre of a morphism over a point is $X\\times_Y\\operatorname{Spec}\\kappa(y)$. For $\\mathbb Z[i]$ over $\\mathbb Z$: the fibre over $(5)$ is $\\operatorname{Spec}\\mathbb F_5[x]/(x^2+1)=\\operatorname{Spec}\\mathbb F_5[x]/((x-2)(x-3))$, two points: $5$ **splits**.",
        "**Functor of points.** A scheme $X$ is determined by $T\\mapsto X(T)=\\operatorname{Hom}(T,X)$ (Yoneda). Points with values in a ring $R$: $\\mathbb A^n(R)=R^n$, $\\mathbb P^n(R)$ = rank-one projective quotients of $R^{n+1}$. Working over a base $S$ and changing the base by fibre product is Grothendieck's **relative point of view**.",
      ],
      theory: [
        "**Zariski topology is a topology.** $V(0)=\\operatorname{Spec}A$, $V(A)=\\emptyset$, $V(I)\\cup V(J)=V(IJ)$ (a prime containing $IJ$ contains $I$ or $J$) and $\\bigcap V(I_\\alpha)=V(\\sum I_\\alpha)$. $D(f)\\cap D(g)=D(fg)$ since primes are prime.",
        "**Quasi-compactness.** If $\\operatorname{Spec}A=\\bigcup D(f_i)$ then $(f_i)=A$, so $1=\\sum a_if_i$ is a finite sum, and finitely many $D(f_i)$ already cover. In particular every open subset of $\\operatorname{Spec}$ of a Noetherian ring is quasi-compact (the topology is Noetherian).",
        "**Closed points.** $\\overline{\\{\\mathfrak p\\}}=V(\\mathfrak p)$, so $\\mathfrak p$ is a closed point iff it is maximal. $\\operatorname{Spec}A$ need not be Hausdorff (in fact it is $T_0$ but not $T_1$ unless every prime is maximal), because points specialize: $(0)\\rightsquigarrow(p)$.",
        "**Sheaf gluing on the base.** Define $\\mathcal O(D(f))=A_f$ with restriction maps the natural localizations $A_f\\to A_{fg}$. The sheaf axiom on a cover $\\{D(f_i)\\}$ follows from the exactness of $0\\to A\\to\\prod A_{f_i}\\to\\prod A_{f_if_j}$, which is checked by faithful flatness when $(f_i)=A$. Stalks: $\\varinjlim_{f\\notin\\mathfrak p}A_f=A_{\\mathfrak p}$.",
        "**Reduced vs non-reduced.** The nilradical $N$ of $A$ is the intersection of all primes, so $\\operatorname{Spec}A$ and $\\operatorname{Spec}A/N$ have the same underlying space; only the sheaf remembers the nilpotents. A scheme is **reduced** if all local rings have no nilpotents.",
        "**Fibre products exist** because tensor products of rings are coproducts in the category of commutative rings; they glue to arbitrary schemes. The product $\\mathbb A^m\\times\\mathbb A^n=\\mathbb A^{m+n}$ has a Zariski topology that is not the product topology (the diagonal in $\\mathbb A^1\\times\\mathbb A^1$ is closed).",
      ],
      proofs: [
        "**Spec of $k[x]/(x^2)$.** Primes of $k[x]/(x^2)$ correspond to primes of $k[x]$ containing $x^2$, hence containing $x$: only $(x)$. So one point, with structure ring $k[x]/(x^2)$, residue field $k$, and tangent space of dimension $1$ ($\\mathfrak m/\\mathfrak m^2=(x)$).",
        "**Splitting of primes in $\\mathbb Z[i]$.** Fibre over $(p)$ is $\\operatorname{Spec}\\mathbb F_p[x]/(x^2+1)$. Roots of $x^2+1$ mod $p$: $p=2$: $x=1$ (double root: $(x+1)^2$), $2$ **ramifies** (nonreduced fibre); $p=3$: none, $3$ is **inert** (one point, residue field $\\mathbb F_9$); $p=5$: $x=2,3$, two points, $5$ splits ($5=(2+i)(2-i)$); $p=13$: $x=5,8$, splits.",
        "**The node.** $A=k[x,y]/(y^2-x^2(x+1))$ is a nodal cubic: at the origin the local ring has $\\mathfrak m/\\mathfrak m^2$ of dimension $2$ (singular point); the normalization $t\\mapsto(t^2-1,t(t^2-1))$ sends $t=\\pm1$ to the node.",
        "**Spec of a product.** $\\operatorname{Spec}(k\\times k)$ is two points (a disconnected scheme); $\\mathbb Z/6\\cong\\mathbb Z/2\\times\\mathbb Z/3$ gives $\\operatorname{Spec}=\\{(2),(3)\\}$, the fibre of $\\operatorname{Spec}\\mathbb Z$ over the divisors of $6$, and $\\mathbb Z/4$ has one point $(2)$ with a nilpotent $2$.",
        "**Distinguished open sets.** In $\\operatorname{Spec}\\mathbb Z$, $D(6)=\\operatorname{Spec}\\mathbb Z[\\frac16]$ contains every prime except $(2)$ and $(3)$; its sections are fractions with denominators $2^a3^b$, and $\\mathbb Z[\\frac16]/(5)=\\mathbb F_5$ still has the closed point $(5)$ ✓.",
      ],
      example: [
        "**Arithmetic geometry.** Treating $\\operatorname{Spec}\\mathbb Z[x]/(f)$ as a surface over $\\operatorname{Spec}\\mathbb Z$ lets us read ramification and reduction mod $p$ geometrically; Faltings' and Wiles' work use arithmetic surfaces and Neron models.",
        "**Deformation theory and moduli.** Nilpotent thickenings $\\operatorname{Spec}k[\\varepsilon]/(\\varepsilon^2)\\to X$ are tangent vectors, so the tangent space of a moduli space classifies first-order deformations; Hilbert and Quot schemes represent functors of points.",
        "**Intersection multiplicities.** Intersecting $y=0$ with the parabola $y=x^2$ gives $\\operatorname{Spec}k[x]/(x^2)$, a double point: the scheme-theoretic intersection records the tangency with multiplicity $2$.",
      ],
      mistakes: [
        "Thinking points of $\\operatorname{Spec}A$ are only maximal ideals. Non-closed points (generic points) are essential: they make closed sets irreducible subvarieties.",
        "Believing $\\operatorname{Spec}A$ is Hausdorff or that the Zariski topology is the product topology on $\\mathbb A^m\\times\\mathbb A^n$.",
        "Forgetting nilpotents: $\\operatorname{Spec}k[x]/(x^2)$ and $\\operatorname{Spec}k$ have the same points but are different schemes.",
        "Writing a function's value at a point as an element of $A$: it lies in the residue field $\\kappa(\\mathfrak p)$ and varies from point to point.",
        "Reversing arrows: morphisms of schemes $\\operatorname{Spec}B\\to\\operatorname{Spec}A$ correspond to ring maps $A\\to B$ going the other way.",
      ],
      formulas: [
        "$\\operatorname{Spec}A=\\{\\mathfrak p\\}$, $V(I)=\\{\\mathfrak p\\supseteq I\\}$, $D(f)=\\{f\\notin\\mathfrak p\\}\\cong\\operatorname{Spec}A_f$",
        "$\\mathcal O(D(f))=A_f$; stalk $A_{\\mathfrak p}$; residue field $\\kappa(\\mathfrak p)=A_{\\mathfrak p}/\\mathfrak pA_{\\mathfrak p}$",
        "$\\operatorname{Hom}(\\operatorname{Spec}B,\\operatorname{Spec}A)=\\operatorname{Hom}(A,B)$; $X\\times_Y Z$ locally $\\operatorname{Spec}(B\\otimes_AC)$",
        "fibre over $y$: $X_y=X\\times_Y\\operatorname{Spec}\\kappa(y)$; $\\mathbb Z[i]$: $5$ splits, $3$ inert, $2$ ramified",
      ],
      deep: {
        intro: [
          "**Properties of morphisms.** Schemes support the notions of separated (analogue of Hausdorff: the diagonal is closed), proper (universally closed and separated), flat, smooth and etale morphisms. Projective schemes are proper; $\\operatorname{Spec}$ of a field extension is etale iff the extension is separable.",
          "**Representability.** The functor $T\\mapsto\\{\\text{closed subschemes of }\\mathbb P^n_T\\text{ with Hilbert polynomial }P\\}$ is represented by the Hilbert scheme; $\\mathbb P^n$ itself represents line-bundle-with-sections data. These constructions are the source of moduli spaces.",
        ],
        key: [
          "**Separated and proper** morphisms play the roles of Hausdorff and compact.",
          "**Flat families** give the right notion of continuously varying fibres.",
          "**Representable functors** produce moduli spaces such as the Hilbert scheme.",
        ],
        example: [
          "**Smooth vs etale.** $\\operatorname{Spec}\\mathbb Z[i]\\to\\operatorname{Spec}\\mathbb Z$ is etale away from $2$.",
          "**Flatness.** $\\operatorname{Spec}k[x,t]/(xt-1)\\to\\operatorname{Spec}k[t]$ is flat but not proper (the fibre disappears at $t=0$).",
          "**Hilbert scheme.** Subschemes of $\\mathbb P^2$ with Hilbert polynomial $dm+1-\\frac{(d-1)(d-2)}2$ form $\\mathbb P^{N}$ with $N=\\binom{d+2}2-1$.",
        ],
        mistakes: [
          "Assuming every morphism of schemes is closed on points; only proper ones are.",
          "Treating etale as injective on points; it is a local isomorphism on tangent spaces and may have fibres of any finite size.",
          "Mistaking flat for surjective.",
        ],
        formulas: [
          "proper $=$ separated $+$ finite type $+$ universally closed",
          "etale at $x$ iff flat with $\\Omega=0$ and unramified",
          "$N=\\binom{d+2}{2}-1$ parametrizes plane curves of degree $d$",
        ],
      },
      quiz: [
        mc("Basics", "The points of $\\operatorname{Spec}A$ are", "the prime ideals of $A$", ["only the maximal ideals", "the elements of $A$", "the units of $A$"], "All primes, including non-closed points."),
        mc("Basics", "Which point of $\\operatorname{Spec}\\mathbb Z$ is generic?", "$(0)$", ["$(2)$", "$(1)$", "there is none"], "Its closure is the whole space."),
        mc("Key ideas", "$\\mathcal O(D(f))$ for the structure sheaf of $\\operatorname{Spec}A$ is", "the localization $A_f$", ["$A/(f)$", "$A$", "$f A$"], "Inverting $f$."),
        mc("Key ideas", "$\\operatorname{Spec}k[x]/(x^2)$ has", "one point and a nonreduced structure", ["two points", "no points", "a reduced structure"], "$x$ is nilpotent, nonzero."),
        mc("Worked examples", "In $\\mathbb Z[i]$ the prime $5$", "splits into two primes", ["stays prime", "ramifies", "disappears"], "$x^2+1=(x-2)(x-3)$ mod $5$."),
        mc("Worked examples", "In $\\mathbb Z[i]$ the prime $3$ is", "inert", ["split", "ramified", "a unit"], "$x^2+1$ has no root mod $3$."),
        mc("Worked examples", "The fibre of $\\operatorname{Spec}\\mathbb Z[i]\\to\\operatorname{Spec}\\mathbb Z$ over $(2)$ is", "nonreduced (ramified)", ["two reduced points", "empty", "a field with 4 elements"], "$x^2+1=(x+1)^2$ mod $2$."),
        mc("Theory and proofs", "A prime $\\mathfrak p$ gives a closed point iff", "$\\mathfrak p$ is maximal", ["$\\mathfrak p=0$", "$\\mathfrak p$ is principal", "always"], "$\\overline{\\{\\mathfrak p\\}}=V(\\mathfrak p)$."),
        mc("Theory and proofs", "The stalk of $\\mathcal O$ at $\\mathfrak p$ is", "$A_{\\mathfrak p}$", ["$A/\\mathfrak p$", "$A_f$ for a fixed $f$", "$\\operatorname{Frac}A$ always"], "Direct limit of $A_f$, $f\\notin\\mathfrak p$."),
        mc("Theory and proofs", "$\\operatorname{Spec}A$ is quasi-compact because", "a cover by $D(f_i)$ has $1=\\sum a_if_i$ (finite sum)", ["it is finite", "it is Hausdorff", "$A$ is a field"], "Finitely many $f_i$ suffice."),
        mc("Common mistakes", "Morphisms $\\operatorname{Spec}B\\to\\operatorname{Spec}A$ correspond to", "ring maps $A\\to B$", ["ring maps $B\\to A$", "set maps", "ideals of $A$"], "The functor reverses arrows."),
        mc("Common mistakes", "The Zariski topology on $\\mathbb A^1\\times\\mathbb A^1$ is", "not the product topology", ["the product topology", "discrete", "Hausdorff"], "The diagonal is closed but not in the product topology."),
        mc("Common mistakes", "$\\operatorname{Spec}A$ and $\\operatorname{Spec}A/N$ ($N$ nilradical)", "have the same points but different structure sheaves", ["are always different spaces", "are identical schemes", "have different residue fields"], "Nilpotents live in the sheaf.", true),
        mc("Quick reference", "The fibre product $\\operatorname{Spec}B\\times_{\\operatorname{Spec}A}\\operatorname{Spec}C$ is", "$\\operatorname{Spec}(B\\otimes_AC)$", ["$\\operatorname{Spec}(B\\times C)$", "$\\operatorname{Spec}(B\\oplus C)$", "$\\operatorname{Spec}A$"], "Tensor product is the coproduct of rings."),
        mc("Quick reference", "Value of $f\\in A$ at $\\mathfrak p$ lies in", "the residue field $\\kappa(\\mathfrak p)$", ["$A$", "$\\mathbb Z$", "$\\mathfrak p$"], "It varies from point to point."),
      ],
    },
  );

  // ---- Figures: Spec Z and splitting of primes in Z[i]. ----
  const specZ = (() => {
    let inner = text(240, 14, "Spec Z: a generic point (0) over closed points (p)", label("fg-ta", "middle", 12));
    inner += circle(240, 50, 5, "fg-fill-c") + text(240, 38, "(0): generic, residue field Q", label("fg-tc", "middle", 10));
    [2, 3, 5, 7, 11].forEach((p, k) => { const x = 60 + k * 90; inner += line(240, 55, x, 120, "fg-c", true) + circle(x, 125, 5, "fg-fill-a") + text(x, 145, `(${p})`, label("fg-ta", "middle", 11)) + text(x, 160, `F_${p}`, label("fg-tm", "middle", 10)); });
    return FG.svg(inner, "The prime spectrum of the integers drawn as a top point labelled zero, the generic point with residue field the rationals, joined by dashed lines to a row of closed points labelled by the primes 2, 3, 5, 7 and 11 with residue fields the finite fields of those orders", { w: 480, h: 176 });
  })();
  const splitFig = (() => {
    let inner = text(240, 14, "Z[i] over Z: how primes split (fibre = Spec F_p[x]/(x^2+1))", label("fg-ta", "middle", 12));
    inner += line(40, 120, 440, 120, "fg-axis") + line(40, 50, 440, 50, "fg-axis");
    const data = [[2, 1, "ramified"], [3, 1, "inert"], [5, 2, "split"], [13, 2, "split"]];
    data.forEach(([p, n, kind], k) => { const x = 80 + k * 100; inner += circle(x, 120, 4, "fg-fill-a") + text(x, 138, `(${p})`, label("fg-ta", "middle", 10)); inner += arrow(x, 82, x, 114, "fg-b");
      if (n === 1) inner += circle(x, 50, 5, kind === "ramified" ? "fg-fill-c" : "fg-fill-b"); else { inner += circle(x - 12, 50, 4, "fg-fill-b") + circle(x + 12, 50, 4, "fg-fill-b"); }
      inner += text(x, 36, kind, label(kind === "ramified" ? "fg-tc" : "fg-tb", "middle", 10)); });
    inner += text(240, 162, "roots of x^2+1 mod p: p=2: 1 (double); 3: none; 5: 2,3; 13: 5,8", label("fg-tm", "middle", 9));
    return FG.svg(inner, "Two rows: the top row shows points of the spectrum of the Gaussian integers over primes 2, 3, 5 and 13 of the bottom row; over 2 one point marked ramified, over 3 one point marked inert, over 5 and 13 two points each marked split, with arrows pointing down to the integers", { w: 480, h: 176 });
  })();
  FIGURES["schemes-prime-spectrum-structure-sheaf-generic-points-nilpotents-and-fibre-products"] = [
    { section: "Key ideas", caption: "Every closed point is a prime number; the generic point (0) specializes to all of them.", svg: specZ },
    { section: "Worked examples", caption: "Over each prime, the fibre of Z[i] has one or two points depending on the roots of x^2 + 1.", svg: splitFig },
  ];
})();
