// Built-in topics (Mathematics, graduate, Commutative algebra, part 1): localization; primary decomposition;
// integral extensions.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "localization-rings-of-fractions-local-rings-primes-of-a-localization-and-local-global-principles",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Localization: Rings of Fractions, Local Rings, Primes of a Localization and Local-Global Principles",
      keywords: ["localization of a ring at a multiplicative set", "localization at a prime ideal gives a local ring", "z localized at p and z with 1 over n inverted", "primes of a localization correspond to primes missing the set", "localization is exact and flat", "module is zero iff all its localizations at maximal ideals are zero", "z mod 12 as a product of its localizations", "distinguished open sets and r f in the spectrum", "fraction field and rational functions defined at a point", "local global principle for injectivity and surjectivity", "residue field of a local ring", "k x localized at x rational functions regular at zero"],
      intro: [
        "**Localization** is the algebraic way of \"inverting\" some elements of a commutative ring $R$ in order to focus on part of it. Starting from the integers, inverting all nonzero elements produces the rational numbers; inverting only the odd numbers produces the ring of fractions with odd denominator, $\\mathbb Z_{(2)}$, in which only the prime $2$ remains. In geometry, inverting a function $f$ restricts attention to the region where $f\\ne0$, and localizing at a prime ideal zooms in on a point (or an irreducible subvariety) and looks at what happens in an infinitesimal neighborhood.",
        "Localization turns global problems into **local** ones. A ring is local if it has a unique maximal ideal, and local rings are much easier to understand (Nakayama's lemma, regularity, dimension). The **local-global principle** says that many properties of a module hold if and only if they hold after localizing at every maximal ideal: a module is zero iff all its localizations are, a map is injective or surjective iff it is so locally, and flatness is a local property.",
        "This guide constructs $S^{-1}R$ and $S^{-1}M$, identifies the primes and ideals of a localization, studies localization at a prime ideal and the resulting local rings, proves exactness and the local-global principle, and works through $\\mathbb Z$, $k[x]$ and $\\mathbb Z/12$.",
      ],
      key: [
        "**Construction.** Let $S\\subseteq R$ be a multiplicative set ($1\\in S$, closed under products). $S^{-1}R$ is the set of fractions $\\frac rs$ with $\\frac rs=\\frac{r'}{s'}$ iff $t(rs'-r's)=0$ for some $t\\in S$, with the usual operations. There is a ring map $R\\to S^{-1}R$, $r\\mapsto\\frac r1$, which is injective iff $S$ contains no zero divisors; if $0\\in S$ then $S^{-1}R=0$.",
        "**Universal property.** $R\\to S^{-1}R$ is the universal ring map under which every element of $S$ becomes a unit: a ring map $\\varphi:R\\to T$ with $\\varphi(S)\\subseteq T^\\times$ factors uniquely through $S^{-1}R$.",
        "**Standard examples.** The fraction field $\\operatorname{Frac}(R)=(R\\setminus0)^{-1}R$ of a domain ($\\mathbb Z\\to\\mathbb Q$, $k[x]\\to k(x)$). $R_f=R[\\frac1f]$ with $S=\\{1,f,f^2,\\dots\\}$: $\\mathbb Z[\\frac12]$ (numbers with denominator a power of $2$, units $\\pm2^k$) and $k[x]_x=k[x,x^{-1}]$. Localization at a prime $\\mathfrak p$: $R_{\\mathfrak p}=(R\\setminus\\mathfrak p)^{-1}R$; for $\\mathbb Z$, $\\mathbb Z_{(p)}=\\{\\frac ab:p\\nmid b\\}$.",
        "**Localization at a prime is local.** $R_{\\mathfrak p}$ has a unique maximal ideal $\\mathfrak pR_{\\mathfrak p}$, with residue field $\\kappa(\\mathfrak p)=\\operatorname{Frac}(R/\\mathfrak p)$. For $\\mathbb Z_{(p)}$ the maximal ideal is $p\\mathbb Z_{(p)}$ and the residue field is $\\mathbb F_p$; its only primes are $(0)$ and $(p)$. For $k[x]_{(x)}$ (rational functions regular at $0$) the residue field is $k$ (evaluation at $0$).",
        "**Primes and ideals of $S^{-1}R$.** Prime ideals of $S^{-1}R$ correspond bijectively to prime ideals $\\mathfrak p$ of $R$ with $\\mathfrak p\\cap S=\\emptyset$ (via $\\mathfrak p\\mapsto S^{-1}\\mathfrak p$ and contraction). So $\\operatorname{Spec}\\mathbb Z[\\frac1n]$ is $\\operatorname{Spec}\\mathbb Z$ with the primes dividing $n$ removed; $\\operatorname{Spec}R_{\\mathfrak p}$ consists of the primes contained in $\\mathfrak p$ (generizations of $\\mathfrak p$).",
        "**Geometric meaning.** In $\\operatorname{Spec}R$ the localization $R_f$ is the open set $D(f)=\\{\\mathfrak p:f\\notin\\mathfrak p\\}$ where $f$ does not vanish, and $R_{\\mathfrak p}$ is the ring of germs of functions near the point $\\mathfrak p$. Gluing the rings $R_{f_i}$ for a cover by sets $D(f_i)$ is how one defines a scheme.",
        "**Localization of modules.** $S^{-1}M=S^{-1}R\\otimes_RM$, with $\\frac ms=\\frac{m'}{s'}$ iff $t(s'm-sm')=0$ for some $t\\in S$. It is an **exact functor**: $0\\to A\\to B\\to C\\to0$ exact implies $0\\to S^{-1}A\\to S^{-1}B\\to S^{-1}C\\to0$ exact, so $S^{-1}R$ is a flat $R$-module. Localization commutes with quotients, finite sums, finite intersections and radicals.",
        "**Local-global principle.** For an $R$-module $M$: $M=0$ iff $M_{\\mathfrak m}=0$ for all maximal $\\mathfrak m$. A map $\\varphi:M\\to N$ is injective (surjective, bijective) iff $\\varphi_{\\mathfrak m}$ is for all maximal $\\mathfrak m$. Flatness, finite generation of ideals of a certain type and the property of being projective of finite rank are tested locally.",
        "**Example: $\\mathbb Z/12$.** $\\mathbb Z/12\\cong\\mathbb Z/4\\times\\mathbb Z/3$ has two maximal ideals $(2)$ and $(3)$. Localizing at $(2)$ inverts $\\{1,3,5,7,9,11\\}$; since $3\\cdot4=0$, this kills the $\\mathbb Z/3$ factor, leaving $(\\mathbb Z/12)_{(2)}=\\mathbb Z/4$; similarly $(\\mathbb Z/12)_{(3)}=\\mathbb Z/3$. An Artinian ring is the product of its localizations at maximal ideals.",
      ],
      theory: [
        "**Well-definedness and the ring structure.** The relation $\\frac rs\\sim\\frac{r'}{s'}$ iff $t(rs'-r's)=0$ is an equivalence relation (transitivity needs the extra factor $t$) and the operations $\\frac rs+\\frac{r'}{s'}=\\frac{rs'+r's}{ss'}$, $\\frac rs\\cdot\\frac{r'}{s'}=\\frac{rr'}{ss'}$ are compatible with it. The kernel of $R\\to S^{-1}R$ is $\\{r:sr=0\\text{ for some }s\\in S\\}$.",
        "**Why primes correspond.** If $\\mathfrak q$ is prime in $S^{-1}R$, its contraction $\\mathfrak q\\cap R$ is prime and misses $S$ (elements of $S$ are units). Conversely, for prime $\\mathfrak p$ with $\\mathfrak p\\cap S=\\emptyset$, $S^{-1}\\mathfrak p$ is a proper prime ideal (properness uses $\\mathfrak p\\cap S=\\emptyset$) whose contraction is $\\mathfrak p$. The two operations are inverse bijections preserving inclusions.",
        "**Why $R_{\\mathfrak p}$ is local.** An element $\\frac rs$ is a unit iff $r\\notin\\mathfrak p$ (then $\\frac sr$ is its inverse); so the non-units are exactly $\\mathfrak pR_{\\mathfrak p}$, which is an ideal. A ring whose non-units form an ideal is local with that ideal as its maximal ideal.",
        "**Exactness.** Given exact $A\\xrightarrow{f}B\\xrightarrow{g}C$ and $\\frac bs\\in S^{-1}B$ with $g(b)/s=0$ in $S^{-1}C$, there is $t\\in S$ with $tg(b)=0$, so $tb\\in\\ker g=\\operatorname{im}f$, say $tb=f(a)$, hence $\\frac bs=\\frac{f(a)}{ts}=S^{-1}f(\\frac a{ts})$. The tensor product with $S^{-1}R$ is exact because it is a direct limit of free modules $R\\xrightarrow{s}R$.",
        "**Proof of the local-global principle for $M=0$.** If $M\\neq0$ pick $0\\ne m\\in M$; its annihilator $\\operatorname{Ann}(m)$ is a proper ideal, contained in a maximal $\\mathfrak m$. Then $\\frac m1\\ne0$ in $M_{\\mathfrak m}$, because $\\frac m1=0$ would require $sm=0$ for some $s\\notin\\mathfrak m$, i.e. $s\\in\\operatorname{Ann}(m)\\subseteq\\mathfrak m$. Injectivity and surjectivity follow by applying this to the kernel and cokernel (using exactness).",
      ],
      proofs: [
        "**$\\mathbb Z_{(2)}$.** Elements are $\\frac ab$ with $b$ odd. A fraction $\\frac ab$ in lowest terms is a unit iff $a$ is odd. The non-units are $\\frac ab$ with $a$ even, the ideal $2\\mathbb Z_{(2)}$, so the ring is local with maximal ideal $(2)$ and residue field $\\mathbb Z_{(2)}/(2)\\cong\\mathbb Z/2=\\mathbb F_2$. Its primes are $(0)$ and $(2)$ (corresponding to the primes $(0),(2)$ of $\\mathbb Z$ that miss the odd numbers).",
        "**$\\mathbb Z[\\frac16]$.** Inverting $6=2\\cdot3$ inverts both $2$ and $3$. The primes of $\\mathbb Z$ missing $\\{1,6,36,\\dots\\}$ are $(0)$ and $(p)$ for $p\\ne2,3$. So $\\operatorname{Spec}\\mathbb Z[\\frac16]=\\operatorname{Spec}\\mathbb Z\\setminus\\{(2),(3)\\}$, the open set $D(6)$. The units of $\\mathbb Z[\\frac16]$ are $\\pm2^a3^b$.",
        "**$\\mathbb Z/12$ localized.** At $(2)$: $S=\\{1,3,5,7,9,11\\}$ and $3\\cdot4=12=0$ so $\\frac41=\\frac{3\\cdot4}{3}=0$; under $\\mathbb Z/12\\cong\\mathbb Z/4\\times\\mathbb Z/3$, the element $3\\mapsto(3,0)$ is inverted, killing the $\\mathbb Z/3$ factor and leaving $\\mathbb Z/4$ (a local ring with maximal ideal $(2)$). At $(3)$: $S=\\{1,2,4,5,7,8,10,11\\}$ contains $4\\mapsto(0,1)$ and inverting it kills the $\\mathbb Z/4$ factor, leaving $\\mathbb Z/3$. So $\\mathbb Z/12\\to(\\mathbb Z/12)_{(2)}\\times(\\mathbb Z/12)_{(3)}=\\mathbb Z/4\\times\\mathbb Z/3$ is an isomorphism.",
        "**$k[x]_{(x)}$.** Elements $\\frac{f}{g}$ with $g(0)\\ne0$, i.e. rational functions with no pole at $0$. The evaluation $\\frac fg\\mapsto\\frac{f(0)}{g(0)}$ is a surjection onto $k$ with kernel $(x)$, so the maximal ideal is $(x)$, every element is $x^nu$ with $u$ a unit or zero: a discrete valuation ring ($v=$ order of vanishing at $0$). Example: $\\frac{x^2+x}{1+x}=x$ has valuation $1$.",
        "**Local-global check.** The map $\\mathbb Z\\xrightarrow{2}\\mathbb Z$ is injective but not surjective. At the maximal ideal $(3)$ it becomes multiplication by the unit $2$ on $\\mathbb Z_{(3)}$, an isomorphism; at $(2)$ it is multiplication by $2$ on $\\mathbb Z_{(2)}$, injective but not surjective. So the failure of surjectivity is detected exactly at $(2)$.",
        "**Local-global check for $\\mathbb Z/6$.** For $M=\\mathbb Z/6$ over $\\mathbb Z$: $M_{(2)}=\\mathbb Z/2$ (the $3$ becomes a unit, killing the $\\mathbb Z/3$), $M_{(3)}=\\mathbb Z/3$, and $M_{(p)}=0$ for $p\\ge5$ and $M_{(0)}=0$. Since $M\\ne0$, some localization is nonzero, as the local-global principle requires.",
      ],
      example: [
        "**Number theory.** Local rings $\\mathbb Z_{(p)}$ isolate one prime at a time; global questions such as the Hasse principle ask whether a solution exists over $\\mathbb Q$ given solutions in all localizations and completions. Class groups and ideal factorization are studied one prime at a time in Dedekind domains, where each localization is a discrete valuation ring.",
        "**Algebraic geometry.** Localizing the coordinate ring at a prime gives the local ring of a variety at a point or subvariety; singularities (nonregular local rings) are detected locally, and sheaves of functions are built by gluing localizations $R_f$.",
        "**Rational functions and symbolic computation.** Working in $k[x]_{(x-a)}$ means allowing denominators that do not vanish at $a$, the setting for Taylor expansions and partial fractions; Groebner-basis computations over $\\mathbb Q$ often localize at primes to control coefficient growth.",
      ],
      mistakes: [
        "Assuming $R\\to S^{-1}R$ is injective. It is injective only if $S$ has no zero divisors; if $S$ contains $0$ the localization is the zero ring.",
        "Confusing $R_f$ with $R_{\\mathfrak p}$: $R_f$ inverts one element (an open set), $R_{\\mathfrak p}$ inverts everything outside a prime (a point).",
        "Thinking the primes of $S^{-1}R$ are all primes of $R$. Only those disjoint from $S$ survive.",
        "Forgetting the extra factor $t\\in S$ in the equality of fractions when $R$ has zero divisors.",
        "Applying the local-global principle with localizations at primes that are not maximal only for existence (any prime works for vanishing, but one needs all maximal ideals for injectivity/surjectivity tests).",
      ],
      formulas: [
        "$\\frac rs=\\frac{r'}{s'}\\iff\\exists t\\in S:\\ t(rs'-r's)=0$",
        "primes of $S^{-1}R\\ \\leftrightarrow$ primes $\\mathfrak p$ of $R$ with $\\mathfrak p\\cap S=\\emptyset$",
        "$R_{\\mathfrak p}$ local, max ideal $\\mathfrak pR_{\\mathfrak p}$, residue field $\\operatorname{Frac}(R/\\mathfrak p)$; $D(f)\\leftrightarrow R_f$",
        "$S^{-1}M=S^{-1}R\\otimes_RM$; $S^{-1}$ is exact",
        "$M=0\\iff M_{\\mathfrak m}=0$ for all maximal $\\mathfrak m$",
      ],
      deep: {
        intro: [
          "**Quotient rings of fractions and total ring of fractions.** For a ring with zero divisors, the total quotient ring $Q(R)$ inverts all non-zero-divisors; it is a product of fields for a reduced Noetherian ring (the fraction fields of the minimal primes). Normalization and the conductor measure the difference between $R$ and its integral closure inside $Q(R)$.",
          "**Sheaves and schemes.** The structure sheaf $\\mathcal O_{\\operatorname{Spec}R}$ is defined by $\\mathcal O(D(f))=R_f$ and its stalk at $\\mathfrak p$ is $R_{\\mathfrak p}$. Properties of a scheme (reduced, integral, regular) are defined by stalks, which is the geometric content of the local-global principle.",
          "**Localization of categories and derived categories.** The idea of inverting maps (not just elements) leads to localization of categories: the derived category inverts quasi-isomorphisms, and the homotopy category of spaces inverts weak equivalences.",
        ],
        key: [
          "**Total quotient ring** inverts non-zero-divisors; reduced Noetherian rings embed in a product of fields.",
          "**Schemes** are built from localizations; stalks are local rings.",
          "**Localization of categories** inverts morphisms (derived categories).",
        ],
        example: [
          "**Total quotient ring.** For $R=k[x,y]/(xy)$, $Q(R)=k(x)\\times k(y)$, one factor for each component of the cross.",
          "**Stalk.** The stalk of the structure sheaf of the affine line at the origin is $k[x]_{(x)}$, a DVR.",
          "**Derived category.** $D(R)$ inverts quasi-isomorphisms of chain complexes.",
        ],
        mistakes: [
          "Assuming the total quotient ring is a field when $R$ is not a domain.",
          "Confusing the stalk at a point with the ring of global functions.",
          "Inverting maps in a category without checking the calculus of fractions.",
        ],
        formulas: [
          "$Q(R)=(\\text{non-zero-divisors})^{-1}R$",
          "$\\mathcal O(D(f))=R_f$; stalk at $\\mathfrak p$ is $R_{\\mathfrak p}$",
          "$D(R)=K(R)[\\text{quasi-isomorphisms}^{-1}]$",
        ],
      },
      quiz: [
        mc("Basics", "Localizing $\\mathbb Z$ at the multiplicative set of odd integers gives", "the ring $\\mathbb Z_{(2)}$ of fractions with odd denominator", ["$\\mathbb Q$", "$\\mathbb Z[\\frac12]$", "$\\mathbb Z/2$"], "Only the prime $2$ remains."),
        mc("Basics", "A ring is local if", "it has a unique maximal ideal", ["it is a field", "it has finitely many elements", "it has a unique prime ideal"], "Its non-units form an ideal."),
        mc("Key ideas", "Primes of $S^{-1}R$ correspond to", "primes of $R$ that do not meet $S$", ["all primes of $R$", "maximal ideals of $R$", "ideals containing $S$"], "Elements of $S$ become units."),
        mc("Key ideas", "The ring $R_f=R[\\frac1f]$ corresponds geometrically to", "the open set where $f\\ne0$", ["a closed point", "the vanishing locus of $f$", "the whole spectrum"], "$D(f)$ in $\\operatorname{Spec}R$."),
        mc("Worked examples", "The residue field of $\\mathbb Z_{(p)}$ is", "$\\mathbb F_p$", ["$\\mathbb Q$", "$\\mathbb Z$", "$\\mathbb F_p[x]$"], "Maximal ideal $p\\mathbb Z_{(p)}$."),
        mc("Worked examples", "$(\\mathbb Z/12)_{(2)}$ is", "$\\mathbb Z/4$", ["$\\mathbb Z/12$", "$\\mathbb Z/3$", "$0$"], "Inverting $3$ kills the $\\mathbb Z/3$ factor."),
        mc("Worked examples", "The units of $\\mathbb Z[\\frac12]$ are", "$\\pm2^k$ for $k\\in\\mathbb Z$", ["$\\pm1$ only", "all nonzero elements", "$2^k$ only"], "$2$ has been inverted."),
        mc("Theory and proofs", "Localization is an exact functor because", "$S^{-1}R$ is a flat $R$-module", ["$S^{-1}R$ is a field", "$S$ is finite", "$R$ is local"], "$S^{-1}M=S^{-1}R\\otimes M$."),
        mc("Theory and proofs", "$R_{\\mathfrak p}$ is local because", "its non-units form the ideal $\\mathfrak pR_{\\mathfrak p}$", ["$\\mathfrak p$ is maximal", "$R$ is a domain", "it is a field"], "$\\frac rs$ is a unit iff $r\\notin\\mathfrak p$."),
        mc("Theory and proofs", "To prove $M=0$ from vanishing of all $M_{\\mathfrak m}$, take $m\\ne0$ and a maximal ideal containing", "$\\operatorname{Ann}(m)$", ["$(m)$", "$M$", "$R\\setminus S$"], "Then $\\frac m1\\ne0$ in $M_{\\mathfrak m}$.", true),
        mc("Common mistakes", "The map $R\\to S^{-1}R$ is injective", "iff $S$ contains no zero divisors", ["always", "never", "iff $R$ is a field"], "If $0\\in S$ then $S^{-1}R=0$."),
        mc("Common mistakes", "The equality $\\frac rs=\\frac{r'}{s'}$ in $S^{-1}R$ means", "$t(rs'-r's)=0$ for some $t\\in S$", ["$rs'=r's$ always", "$r=r'$", "$s=s'$"], "The factor $t$ matters when there are zero divisors.", true),
        mc("Common mistakes", "A map of modules is injective iff it is injective after localizing at", "every maximal ideal", ["one prime ideal", "the zero ideal only", "every element"], "The local-global principle."),
        mc("Quick reference", "$\\operatorname{Spec}\\mathbb Z[\\frac1n]$ is $\\operatorname{Spec}\\mathbb Z$ with", "the primes dividing $n$ removed", ["only the primes dividing $n$", "the point $(0)$ removed", "one point added"], "$D(n)$."),
        mc("Quick reference", "The stalk of the structure sheaf at a point $\\mathfrak p$ is", "the local ring $R_{\\mathfrak p}$", ["$R/\\mathfrak p$", "$R$", "$\\operatorname{Frac}(R)$ only"], "Germs of functions."),
      ],
    },
    {
      id: "primary-decomposition-associated-primes-radicals-minimal-primes-and-embedded-components-uniqueness-theorems",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Primary Decomposition: Associated Primes, Radicals, Minimal Primes, Embedded Components and the Uniqueness Theorems",
      keywords: ["associated primes of a module and zero divisors", "primary ideals and radical of an ideal", "embedded components are not unique", "x squared xy as two different primary decompositions", "minimal primes and irreducible components of a variety", "three coordinate axes as the ideal xy xz yz", "p squared need not be primary example in k x y z mod xy minus z squared", "lasker noether uniqueness of isolated components", "zero divisors are the union of associated primes", "radical ideal is the intersection of its minimal primes", "irredundant primary decomposition", "primary ideals in z are prime powers"],
      intro: [
        "In the integers every number factors uniquely into prime powers: $72=2^3\\cdot3^2$, which in ideal language reads $(72)=(8)\\cap(9)$. In a Noetherian ring the analogue is the **primary decomposition** $I=Q_1\\cap\\cdots\\cap Q_r$ of an ideal into **primary** ideals, the ring-theoretic generalization of prime powers. Primary ideals are the ones whose zero divisors in the quotient are all nilpotent, and each is attached to a single prime, its radical.",
        "The theory has an unavoidable subtlety that the integers hide: the primes occurring are unique, and the components at the **minimal** primes (the irreducible components of the zero set) are unique, but components at **embedded** primes are not. The **associated primes** $\\operatorname{Ass}(R/I)$ form the canonical set of primes that appear, they include all minimal primes and contain all zero divisors of $R/I$, and they link the algebra to the geometry of a variety with \"fuzz\" attached along subvarieties.",
        "This guide defines primary ideals and decompositions, proves existence, defines associated primes and radicals, works the standard examples (the three coordinate axes, the ideal $(x^2,xy)$, the non-primary prime power), and states the uniqueness theorems and geometric meaning.",
      ],
      key: [
        "**Primary ideals.** A proper ideal $Q$ is **primary** if $xy\\in Q$ and $x\\notin Q$ imply $y^n\\in Q$ for some $n$; equivalently every zero divisor of $R/Q$ is nilpotent. Its radical $\\mathfrak p=\\sqrt Q$ is prime and $Q$ is called $\\mathfrak p$-primary. In $\\mathbb Z$ the primary ideals are $(0)$ and $(p^n)$. The ideal $(12)$ is not primary: $3\\cdot4\\in(12)$ and $3\\notin(12)$, but no power of $4$ is divisible by $3$.",
        "**Radical.** $\\sqrt I=\\{x:x^n\\in I\\text{ for some }n\\}$ is the intersection of all primes containing $I$, and equals the intersection of the **minimal primes** over $I$ (finitely many in a Noetherian ring). Example: $\\sqrt{(12)}=(6)=(2)\\cap(3)$; $\\sqrt{(x^2,xy)}=(x)$.",
        "**Primary decomposition.** Every proper ideal $I$ of a Noetherian ring is a finite intersection of primary ideals, $I=Q_1\\cap\\cdots\\cap Q_r$; it can be chosen **irredundant** (no $Q_i$ can be dropped) with **distinct radicals** $\\mathfrak p_i=\\sqrt{Q_i}$. Examples: $(72)=(8)\\cap(9)$ in $\\mathbb Z$; $(xy)=(x)\\cap(y)$ in $k[x,y]$.",
        "**Associated primes.** $\\operatorname{Ass}(R/I)=\\{\\mathfrak p_1,\\dots,\\mathfrak p_r\\}$ are the primes that occur as $\\operatorname{Ann}(\\bar x)$ for some $\\bar x\\in R/I$. They are independent of the decomposition, include all minimal primes of $I$, and their union is the set of zero divisors of $R/I$. A prime in $\\operatorname{Ass}$ that is not minimal is called **embedded**.",
        "**Three coordinate axes.** $I=(xy,xz,yz)\\subset k[x,y,z]$ equals $(x,y)\\cap(x,z)\\cap(y,z)$, an intersection of three primes, so it is radical with three minimal primes; $V(I)$ is the union of the three coordinate axes (points with at most one nonzero coordinate). No embedded primes.",
        "**An embedded component.** $I=(x^2,xy)\\subset k[x,y]$ has two primary decompositions: $(x)\\cap(x^2,y)$ and $(x)\\cap(x,y)^2$. The associated primes are $(x)$ (minimal, the $y$-axis) and $(x,y)$ (embedded, the origin). The minimal component $(x)$ is unique, but the embedded component is not: both $(x^2,y)$ and $(x^2,xy,y^2)$ are $(x,y)$-primary. Geometrically: the $y$-axis with an extra structure at the origin.",
        "**A prime power that is not primary.** In $R=k[x,y,z]/(xy-z^2)$ the prime $\\mathfrak p=(x,z)$ has $\\mathfrak p^2=(x^2,xz,z^2)=(x^2,xz,xy)$ (since $z^2=xy$) and $xy\\in\\mathfrak p^2$ with $x\\notin\\mathfrak p^2$ but no power of $y$ lies in $\\mathfrak p^2$. So $\\mathfrak p^2$ is not primary: powers of primes need not be primary, though in a regular local ring they are.",
        "**Uniqueness theorems.** In an irredundant primary decomposition: (1) the set of radicals $\\{\\mathfrak p_i\\}$ equals $\\operatorname{Ass}(R/I)$ and is unique; (2) the components $Q_i$ for **minimal** $\\mathfrak p_i$ (the isolated components) are unique, namely $Q_i=I R_{\\mathfrak p_i}\\cap R$; (3) the embedded components are in general not unique.",
        "**Geometry.** $V(I)=\\bigcup V(\\mathfrak p_i)$ over the minimal primes is the decomposition of the zero set into **irreducible components**; the embedded primes record subvarieties on which $R/I$ has extra nilpotent structure invisible in the zero set. A ring is **reduced** iff $I=\\sqrt I$ iff there are no embedded primes and all components are prime. Zero divisors of a Noetherian ring $R$: $\\bigcup_{\\mathfrak p\\in\\operatorname{Ass}(R)}\\mathfrak p$.",
      ],
      theory: [
        "**Existence by Noetherian induction.** Call an ideal **irreducible** if it is not an intersection of two strictly larger ideals. If some ideal is not a finite intersection of irreducible ideals, a maximal such counterexample $I$ is reducible, $I=J\\cap K$ with $J,K\\supsetneq I$, each a finite intersection of irreducibles by maximality: contradiction. So every ideal is a finite intersection of irreducibles.",
        "**Irreducible implies primary (Noetherian).** If $I$ is irreducible and $xy\\in I$, $x\\notin I$, consider the chain $(I:y)\\subseteq(I:y^2)\\subseteq\\cdots$, which stabilizes at some $(I:y^n)=(I:y^{n+1})$. Then $I=(I+(y^n))\\cap(I:y^n)$, and irreducibility with $x\\in(I:y^n)\\setminus I$ forces $I=I+(y^n)$, so $y^n\\in I$. Hence $I$ is primary.",
        "**Associated primes and annihilators.** For $Q$ $\\mathfrak p$-primary, $\\operatorname{Ass}(R/Q)=\\{\\mathfrak p\\}$. For $I=\\bigcap Q_i$ irredundant, $\\operatorname{Ass}(R/I)=\\{\\sqrt{Q_i}\\}$: for each $i$ choose $x\\in\\bigcap_{j\\ne i}Q_j\\setminus Q_i$ (irredundancy). Then $(I:x)=(Q_i:x)$ is $\\mathfrak p_i$-primary, and a suitable choice of $x$ (making this colon ideal maximal among such) gives $(I:x)=\\mathfrak p_i$, so $\\mathfrak p_i=\\operatorname{Ann}(\\bar x)$ is associated.",
        "**Uniqueness of isolated components.** For a minimal prime $\\mathfrak p_i$ of $I$ and $S=R\\setminus\\mathfrak p_i$, localizing gives $S^{-1}I=S^{-1}Q_i$ (the other components become the unit ideal because they are not contained in $\\mathfrak p_i$, by minimality), hence $Q_i=S^{-1}I\\cap R$ is determined by $I$. For embedded primes some other $Q_j$ is contained in the localization and the contraction depends on choices.",
        "**Primary decomposition of modules.** The same theory applies to submodules $N\\subseteq M$ of a finitely generated module over a Noetherian ring: $N$ is an intersection of primary submodules, and the associated primes of $M/N$ are unique with unique isolated components. Ideal decomposition is the case $M=R$.",
      ],
      proofs: [
        "**$(x^2,xy)=(x)\\cap(x^2,y)$.** An element $xf\\in(x)$ lies in $(x^2,y)$ iff $xf\\in(x^2,y)$; modulo $(x^2,y)$ the ring has basis $1,x$ and $xf\\equiv x\\cdot f(0,0)$, which is $0$ iff $f(0,0)=0$, i.e. $f\\in(x,y)$. So the intersection is $x(x,y)=(x^2,xy)$. The ideal $(x^2,y)$ is $(x,y)$-primary: in $k[x,y]/(x^2,y)\\cong k[x]/(x^2)$ the only zero divisors are multiples of $x$, which are nilpotent.",
        "**$(x^2,xy)=(x)\\cap(x,y)^2$.** $(x,y)^2=(x^2,xy,y^2)$. Elements of $(x)\\cap(x^2,xy,y^2)$ are $xf$ with $xf\\in(x^2,xy,y^2)$; modulo $(x,y)^2$ a polynomial $xf$ is $x\\,f(0,0)$, so need $f(0,0)=0$: again $x(x,y)=(x^2,xy)$ ✓. The two decompositions differ in the embedded component $(x^2,y)$ versus $(x,y)^2$ (different ideals, same radical $(x,y)$).",
        "**$(xy,xz,yz)=(x,y)\\cap(x,z)\\cap(y,z)$.** A monomial lies in $(x,y)\\cap(x,z)\\cap(y,z)$ iff it is divisible by at least two distinct variables (a monomial involving only $x$ is not in $(y,z)$), which are exactly the monomials of $(xy,xz,yz)$; both ideals are monomial, so they are equal. The three primes are minimal, so $\\operatorname{Ass}=\\{(x,y),(x,z),(y,z)\\}$ and the zero set is the three axes.",
        "**$(12)$ and $(72)$ in $\\mathbb Z$.** $(12)=(4)\\cap(3)$ with $(4)=(2^2)$ $\\,(2)$-primary and $(3)$ $(3)$-primary; $\\operatorname{Ass}(\\mathbb Z/12)=\\{(2),(3)\\}$ and the zero divisors of $\\mathbb Z/12$ are $\\{$multiples of $2$ or $3\\}=(2)\\cup(3)$ mod $12$. Similarly $(72)=(8)\\cap(9)$.",
        "**$\\mathfrak p^2$ not primary.** In $R=k[x,y,z]/(xy-z^2)$, $\\mathfrak p=(x,z)$ is prime ($R/\\mathfrak p=k[y]$). $\\mathfrak p^2=(x^2,xz,z^2)$ and $z^2=xy$, so $xy\\in\\mathfrak p^2$. But $x\\notin\\mathfrak p^2$ (degree $1$ in $x$ alone) and $y^n\\notin\\mathfrak p^2$ for every $n$ ($R/\\mathfrak p^2$ has $y^n\\ne0$). So $xy\\in\\mathfrak p^2$ with neither $x\\in\\mathfrak p^2$ nor a power of $y$ in $\\mathfrak p^2$: not primary. Its primary decomposition has $\\mathfrak p$-primary component $\\mathfrak p^{(2)}\\supsetneq\\mathfrak p^2$ (the symbolic square).",
        "**$k[x,y]/(x^2,xy)$ zero divisors.** The ring has $\\operatorname{Ass}=\\{(x),(x,y)\\}$. The union of the associated primes is $(x,y)$, the set of zero divisors: every polynomial without constant term is annihilated by a nonzero element ($x\\cdot x=0$, $x\\cdot y=0$, so $x$ annihilates $(x,y)$), while the nilradical $(x)$ is the intersection of the minimal primes.",
      ],
      example: [
        "**Algebraic geometry.** A variety is decomposed into irreducible components by $\\sqrt I=\\bigcap\\mathfrak p_i$; embedded primes become embedded points or fuzz in schemes (non-reduced structure), essential for intersection multiplicities, Hilbert schemes, and the Hilbert polynomial.",
        "**Computer algebra.** Algorithms for primary decomposition (Gianni-Trager-Zacharias, Eisenbud-Huneke-Vasconcelos in Macaulay2, Singular) are used to split polynomial systems into components; Groebner bases compute radicals and associated primes.",
        "**Number theory.** Ideal factorization in Dedekind domains is primary decomposition with only minimal primes: every ideal is a unique product of powers of primes, the prototype of the general theory.",
      ],
      mistakes: [
        "Thinking powers of primes are primary. $(x,z)^2$ in $k[x,y,z]/(xy-z^2)$ is not.",
        "Assuming all components of a primary decomposition are unique. Only the isolated (minimal-prime) components are; embedded components vary.",
        "Confusing the radical with the ideal: $\\sqrt{(x^2,xy)}=(x)$ loses the embedded point at the origin.",
        "Forgetting irredundancy: a decomposition with repeated radicals can be merged (intersections of $\\mathfrak p$-primary ideals are $\\mathfrak p$-primary).",
        "Using zero set information alone: $V(x^2,xy)$ is the $y$-axis, but the ideal and the ring $k[x,y]/(x^2,xy)$ remember an embedded origin.",
      ],
      formulas: [
        "$Q$ primary: $xy\\in Q$, $x\\notin Q\\Rightarrow y^n\\in Q$; $\\mathfrak p=\\sqrt Q$ prime",
        "$I=Q_1\\cap\\cdots\\cap Q_r$ (irredundant, distinct radicals); $\\operatorname{Ass}(R/I)=\\{\\sqrt{Q_i}\\}$",
        "$\\sqrt I=\\bigcap_{\\mathfrak p\\text{ minimal}}\\mathfrak p$; $V(I)=\\bigcup V(\\mathfrak p_i)$",
        "isolated components: $Q_i=IR_{\\mathfrak p_i}\\cap R$ (unique); embedded: not unique",
        "zero divisors of $R/I$ $=\\bigcup_{\\mathfrak p\\in\\operatorname{Ass}(R/I)}\\mathfrak p$",
      ],
      deep: {
        intro: [
          "**Symbolic powers.** For a prime $\\mathfrak p$ the symbolic power $\\mathfrak p^{(n)}=\\mathfrak p^nR_{\\mathfrak p}\\cap R$ is the $\\mathfrak p$-primary component of $\\mathfrak p^n$. $\\mathfrak p^{(n)}=\\mathfrak p^n$ for all $n$ iff all powers are primary; symbolic powers appear in Zariski-Nagata (functions vanishing to order $n$) and the containment problem.",
          "**Primary decomposition via Groebner bases and in schemes.** Computing associated primes in polynomial rings uses Groebner bases and characteristic sets; for schemes, $\\operatorname{Ass}$ of a coherent sheaf gives its support components and embedded points (the subject of Hilbert schemes of points).",
          "**Multiplicity and length.** The length of $(R/I)_{\\mathfrak p}$ over $R_{\\mathfrak p}$ at a minimal prime is the multiplicity of the component; the sum $\\sum\\ell(R_{\\mathfrak p})\\deg(R/\\mathfrak p)$ gives the degree of a scheme (Bezout's theorem in intersection theory).",
        ],
        key: [
          "**Symbolic powers** $\\mathfrak p^{(n)}$ are the primary components of $\\mathfrak p^n$.",
          "**Associated primes of sheaves** record support components and embedded points.",
          "**Multiplicity** is the length of the localization at a minimal prime; it gives Bezout.",
        ],
        example: [
          "**Symbolic square.** In $k[x,y,z]/(xy-z^2)$, $\\mathfrak p^{(2)}=(x^2,xz,z^2,\\ldots)$ strictly contains $\\mathfrak p^2$ (as computed).",
          "**Embedded point.** The scheme $\\operatorname{Spec}k[x,y]/(x^2,xy)$ is the $y$-axis with a double structure at the origin.",
          "**Multiplicity.** The ideal $(x^2)\\subset k[x,y]$ defines the $y$-axis with multiplicity $2$ (length of $k[x]_{(x)}/(x^2)=2$).",
        ],
        mistakes: [
          "Treating symbolic powers as ordinary powers.",
          "Reading multiplicities from the zero set alone.",
          "Ignoring embedded points in Hilbert scheme computations.",
        ],
        formulas: [
          "$\\mathfrak p^{(n)}=\\mathfrak p^nR_{\\mathfrak p}\\cap R$",
          "multiplicity at $\\mathfrak p$: $\\ell_{R_{\\mathfrak p}}((R/I)_{\\mathfrak p})$",
          "$\\deg=\\sum\\ell((R/I)_{\\mathfrak p})\\deg(R/\\mathfrak p)$ over top-dimensional primes",
        ],
      },
      quiz: [
        mc("Basics", "A proper ideal $Q$ is primary if $xy\\in Q$ and $x\\notin Q$ imply", "$y^n\\in Q$ for some $n$", ["$y\\in Q$", "$x^n\\in Q$", "$xy=0$"], "Zero divisors of $R/Q$ are nilpotent."),
        mc("Basics", "In $\\mathbb Z$, the primary ideals are", "$(0)$ and $(p^n)$", ["only prime ideals", "all ideals", "$(n)$ with $n$ squarefree"], "Powers of primes."),
        mc("Key ideas", "The radical of $(x^2,xy)$ in $k[x,y]$ is", "$(x)$", ["$(x,y)$", "$(x^2)$", "$(y)$"], "The embedded point is lost."),
        mc("Key ideas", "The associated primes of $(x^2,xy)$ are", "$(x)$ and $(x,y)$", ["$(x)$ only", "$(x,y)$ only", "$(x^2)$ and $(xy)$"], "One minimal, one embedded."),
        mc("Worked examples", "$(xy,xz,yz)$ is the ideal of", "the three coordinate axes in $k^3$", ["a plane", "a point", "a cone"], "$(x,y)\\cap(x,z)\\cap(y,z)$."),
        mc("Worked examples", "$(x^2,xy)=(x)\\cap(x^2,y)=(x)\\cap(x,y)^2$ shows that", "embedded components are not unique", ["isolated components are not unique", "the radical is not unique", "the ideal is prime"], "Different $(x,y)$-primary components."),
        mc("Worked examples", "In $\\mathbb Z$, $(72)$ decomposes as", "$(8)\\cap(9)$", ["$(2)\\cap(3)$", "$(24)\\cap(3)$", "$(36)\\cap(2)$"], "Prime powers $2^3$ and $3^2$."),
        mc("Theory and proofs", "Existence of primary decomposition in Noetherian rings follows from", "Noetherian induction with irreducible ideals being primary", ["the Hilbert basis theorem only", "Zorn's lemma only", "localization"], "Maximal counterexample argument."),
        mc("Theory and proofs", "The isolated component at a minimal prime $\\mathfrak p$ is determined by", "$Q=IR_{\\mathfrak p}\\cap R$", ["the choice of decomposition", "the largest ideal", "the radical"], "Localizing kills the other components."),
        mc("Theory and proofs", "The union of the associated primes of $R/I$ is", "the set of zero divisors of $R/I$", ["the set of nilpotents", "the set of units", "the maximal ideals"], "Noetherian rings."),
        mc("Common mistakes", "A power of a prime ideal is", "not necessarily primary", ["always primary", "never primary", "always radical"], "$(x,z)^2$ in $k[x,y,z]/(xy-z^2)$.", true),
        mc("Common mistakes", "The zero set $V(x^2,xy)$ is", "the $y$-axis, though the ideal remembers an embedded origin", ["a point", "the plane", "empty"], "Radical loses the embedded point."),
        mc("Common mistakes", "A radical ideal in a Noetherian ring is", "an intersection of finitely many primes (its minimal primes)", ["always prime", "always primary", "always principal"], "No embedded components.", true),
        mc("Quick reference", "Isolated components correspond to", "minimal primes (irreducible components of $V(I)$)", ["maximal ideals", "embedded primes", "units"], "Unique."),
        mc("Quick reference", "In a Dedekind domain every ideal is", "a unique product of powers of primes", ["prime", "principal", "embedded"], "Primary decomposition without embedded primes."),
      ],
    },
    {
      id: "integral-extensions-integral-closure-lying-over-going-up-normal-domains-and-noether-normalization",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Integral Extensions: Integral Closure, Lying Over and Going Up, Normal Domains and Noether Normalization",
      keywords: ["integral element satisfies a monic polynomial", "integral closure of z in a quadratic field", "golden ratio is integral but square root of 2 over 2 is not", "lying over going up and incomparability cohen seidenberg", "normal domain integrally closed in its fraction field", "noether normalization lemma", "z sqrt minus 3 is not integrally closed", "primes of z i over 2 3 and 5 ramified inert split", "integral extensions preserve krull dimension", "hilbert nullstellensatz from noether normalization", "finite algebra versus integral extension", "conductor of a non normal ring"],
      intro: [
        "An element $b$ of a ring $B\\supseteq A$ is **integral** over $A$ if it satisfies a **monic** polynomial equation with coefficients in $A$: $b^n+a_{n-1}b^{n-1}+\\cdots+a_0=0$. Integral elements generalize algebraic integers: $\\frac{1+\\sqrt5}2$ is integral over $\\mathbb Z$ (it satisfies $x^2-x-1=0$) but $\\frac{\\sqrt2}2$ is not (its minimal polynomial $x^2-\\frac12$ is not monic over $\\mathbb Z$). The set of elements of $B$ integral over $A$ is a subring, the **integral closure** of $A$ in $B$, and a domain equal to its integral closure in its fraction field is called **normal**.",
        "Integrality is the algebraic version of a finite map with finite fibers. The **Cohen-Seidenberg theorems** (lying over, going up, incomparability) describe how prime ideals behave in an integral extension, and imply that integral extensions preserve **Krull dimension**. **Noether normalization** says every finitely generated algebra over a field is integral over a polynomial subring, which both gives the Nullstellensatz and a geometric picture: every affine variety is a finite branched cover of affine space.",
        "This guide defines integrality, shows the integral closure is a ring, computes examples (quadratic fields, $\\mathbb Z[i]$ and the splitting of primes), proves the Cohen-Seidenberg theorems and states Noether normalization with applications.",
      ],
      key: [
        "**Definition and equivalent forms.** For rings $A\\subseteq B$, $b\\in B$ is integral over $A$ iff $A[b]$ is a finitely generated $A$-module iff $b$ lies in a subring $C\\subseteq B$ that is finitely generated as an $A$-module. $B$ is integral over $A$ if every element is; $B$ is **finite** over $A$ if it is a finitely generated $A$-module (finite implies integral, and finitely generated plus integral implies finite).",
        "**The integral closure is a ring.** If $b,c$ are integral then $A[b,c]$ is a finitely generated $A$-module, so $b\\pm c$ and $bc$ are integral. Integrality is transitive: if $C$ is integral over $B$ and $B$ over $A$ then $C$ is integral over $A$.",
        "**Normal domains.** A domain $A$ is **normal** (integrally closed) if it equals its integral closure in $\\operatorname{Frac}(A)$. Every UFD is normal (rational root theorem): $\\mathbb Z$, $k[x_1,\\dots,x_n]$. Every localization of a normal domain is normal; Dedekind domains are the normal Noetherian domains of dimension $\\le1$.",
        "**Quadratic fields.** The integral closure of $\\mathbb Z$ in $\\mathbb Q(\\sqrt d)$ ($d$ squarefree) is $\\mathbb Z[\\sqrt d]$ if $d\\equiv2,3\\pmod4$ and $\\mathbb Z[\\frac{1+\\sqrt d}2]$ if $d\\equiv1\\pmod4$. So $\\mathbb Z[\\sqrt5]$ is **not** normal ($\\frac{1+\\sqrt5}2$ satisfies $x^2-x-1$), and neither is $\\mathbb Z[\\sqrt{-3}]$ ($\\omega=\\frac{-1+\\sqrt{-3}}2$ satisfies $x^2+x+1$), while $\\mathbb Z[i]$ and $\\mathbb Z[\\sqrt2]$ are normal.",
        "**Cohen-Seidenberg theorems.** Let $A\\subseteq B$ be integral. **Lying over:** every prime $\\mathfrak p$ of $A$ is the contraction of some prime $\\mathfrak q$ of $B$. **Incomparability:** if $\\mathfrak q\\subseteq\\mathfrak q'$ are primes of $B$ with the same contraction, then $\\mathfrak q=\\mathfrak q'$. **Going up:** a chain $\\mathfrak p_1\\subseteq\\mathfrak p_2$ in $A$ and $\\mathfrak q_1$ over $\\mathfrak p_1$ gives $\\mathfrak q_2\\supseteq\\mathfrak q_1$ over $\\mathfrak p_2$. If $B$ is a domain and $A$ is normal, **going down** also holds.",
        "**Dimension.** If $B$ is integral over $A$ then $\\dim B=\\dim A$ (lying over and going up give $\\ge$, incomparability gives $\\le$). Also $\\mathfrak q$ is maximal in $B$ iff $\\mathfrak q\\cap A$ is maximal in $A$.",
        "**Splitting of primes in $\\mathbb Z[i]$.** $\\mathbb Z\\subset\\mathbb Z[i]$ is integral (finite of rank $2$). Over $2$: $(2)=(1+i)^2$ (ramified, $e=2$, $f=1$); over $3$: $(3)$ stays prime (inert, $e=1$, $f=2$); over $5$: $(5)=(2+i)(2-i)$ (split, two primes with $e=f=1$). In every case $\\sum e_if_i=2=[\\mathbb Q(i):\\mathbb Q]$.",
        "**Noether normalization.** If $A$ is a finitely generated $k$-algebra there are algebraically independent $y_1,\\dots,y_d\\in A$ with $A$ **finite** over $k[y_1,\\dots,y_d]$, and $d=\\dim A$. Example: $A=k[x,y]/(xy-1)\\cong k[x,x^{-1}]$ is finite over $k[t]$, $t=x+y$, since $x^2-tx+1=0$ in $A$ makes $x$ (and then $y=t-x$) integral over $k[t]$; the hyperbola is a $2$-sheeted cover of the $t$-line. In general it is a finite projection of a variety onto affine space.",
        "**Nullstellensatz.** Noether normalization implies the weak Nullstellensatz: if a field $K$ is a finitely generated $k$-algebra, then $K$ is finite over some polynomial subring $k[y_1,\\dots,y_d]$; if $d>0$ then $y_1^{-1}\\in K$ would be integral over $k[y]$, which is impossible, so $d=0$ and $K$ is a finite extension of $k$. Hence for algebraically closed $k$ the maximal ideals of $k[x_1,\\dots,x_n]$ are $(x_1-a_1,\\dots,x_n-a_n)$.",
      ],
      theory: [
        "**Integral iff finite module.** If $b^n+a_{n-1}b^{n-1}+\\cdots+a_0=0$ then $A[b]$ is generated by $1,b,\\dots,b^{n-1}$ as an $A$-module. Conversely if $A[b]\\subseteq C$ with $C$ a finite $A$-module generated by $c_1,\\dots,c_m$, write $bc_i=\\sum a_{ij}c_j$; the matrix $bI-(a_{ij})$ kills the vector $(c_j)$, so by multiplying by its adjugate $\\det(bI-(a_{ij}))c_j=0$ for all $j$; since $1\\in C$ is a combination of the $c_j$, $\\det(bI-(a_{ij}))=0$, a monic equation for $b$ (Cayley-Hamilton trick).",
        "**Proof of lying over.** Localize at $\\mathfrak p$ and replace $A,B$ by $A_{\\mathfrak p}\\subseteq B_{\\mathfrak p}$ (still integral). Then $\\mathfrak pB_{\\mathfrak p}\\ne B_{\\mathfrak p}$ (Nakayama-type argument: otherwise $1=\\sum p_ib_i$ gives, on the finite module generated by the $b_i$, a contradiction). Take a maximal ideal $\\mathfrak n$ of $B_{\\mathfrak p}$ containing $\\mathfrak pB_{\\mathfrak p}$; its contraction is a maximal ideal of $A_{\\mathfrak p}$ (integral over a local ring: $A_{\\mathfrak p}/(\\mathfrak n\\cap A_{\\mathfrak p})\\subseteq B_{\\mathfrak p}/\\mathfrak n$, a field integral over a domain forces the domain to be a field), so it equals $\\mathfrak pA_{\\mathfrak p}$. Pull back $\\mathfrak n$ to $B$.",
        "**Incomparability.** If $\\mathfrak q\\subsetneq\\mathfrak q'$ both lie over $\\mathfrak p$, mod out by $\\mathfrak q$: $A/\\mathfrak p\\subseteq B/\\mathfrak q$ is integral with $B/\\mathfrak q$ a domain, and $\\mathfrak q'/\\mathfrak q$ a nonzero prime contracting to $0$. An integral extension of domains cannot have a nonzero ideal contracting to $0$ (take $x\\ne0$ in the ideal, a minimal monic equation has nonzero constant term in the ideal, a nonzero element of $A$), contradiction.",
        "**Why $\\mathbb Z[\\sqrt5]$ is not normal.** $\\theta=\\frac{1+\\sqrt5}2\\notin\\mathbb Z[\\sqrt5]$ yet $\\theta^2-\\theta-1=0$ is monic over $\\mathbb Z$, so $\\theta$ is in the integral closure of $\\mathbb Z[\\sqrt5]$ in its fraction field. The failure is measured by the conductor $\\mathfrak c=\\{a:a\\bar A\\subseteq A\\}=2\\mathbb Z[\\theta]$ (since $2\\theta=1+\\sqrt5\\in\\mathbb Z[\\sqrt5]$), and $\\mathbb Z[\\theta]/\\mathbb Z[\\sqrt5]\\cong\\mathbb Z/2$.",
        "**Proof idea of Noether normalization.** Write $A=k[x_1,\\dots,x_n]/I$. For a nonzero polynomial $f$ in $I$, change variables $z_i=x_i-x_n^{e^{i}}$ (Nagata's trick with a large integer $e$) so that $f$ becomes monic in $x_n$ over $k[z_1,\\dots,z_{n-1}]$ up to a nonzero constant; then $x_n$ is integral over the subalgebra generated by the $z_i$ and induction on $n$ finishes. Over an infinite field a linear change of variables suffices.",
      ],
      proofs: [
        "**Golden ratio.** $\\theta=\\frac{1+\\sqrt5}2$ satisfies $\\theta^2=\\theta+1$, monic over $\\mathbb Z$, so integral. $\\frac{\\sqrt2}2$ has minimal polynomial $x^2-\\frac12$ over $\\mathbb Q$; if it were integral over $\\mathbb Z$ (normal, since $\\mathbb Z$ is a UFD) its minimal polynomial would lie in $\\mathbb Z[x]$ (Gauss lemma). It does not, so it is not integral. Likewise $\\frac12$ is not integral over $\\mathbb Z$.",
        "**Primes of $\\mathbb Z[i]$ over $2,3,5$.** $5=(2+i)(2-i)$: both factors have norm $5$ (prime), so they are non-associate primes: $(5)=(2+i)(2-i)$, quotient $\\mathbb Z[i]/(5)\\cong\\mathbb F_5\\times\\mathbb F_5$. $3$: $a^2+b^2=3$ has no solution so $3$ is prime in $\\mathbb Z[i]$ and $\\mathbb Z[i]/(3)\\cong\\mathbb F_9$ ($f=2$). $2=-i(1+i)^2$: $\\mathbb Z[i]/(2)\\cong\\mathbb F_2[t]/(t^2)$, ramified ($e=2$). Dimensions: $\\sum e_if_i=2$ in each case.",
        "**Noether normalization of the hyperbola.** $A=k[x,y]/(xy-1)$. Set $t=x+y$. In $A$: $x^2-tx+1=x^2-(x+y)x+1=1-xy=0$ ✓. So $x$ satisfies the monic polynomial $X^2-tX+1$ over $k[t]$ and $y=t-x$ is integral too. $A=k[t][x]$ is generated by $1,x$ as a $k[t]$-module (free of rank $2$), and $t$ is transcendental (the map $k[t]\to A$ is injective since each value of $t$ gives two points of the hyperbola). So $A$ is finite over $k[t]$ and $\\dim A=1$.",
        "**$\\mathbb Z[\\sqrt{-3}]$ is not normal.** $\\omega=\\frac{-1+\\sqrt{-3}}2$ satisfies $\\omega^2+\\omega+1=0$, hence is integral over $\\mathbb Z$ and lies in the fraction field $\\mathbb Q(\\sqrt{-3})$ but not in $\\mathbb Z[\\sqrt{-3}]$ (coefficients half-integers). The integral closure is the Eisenstein integers $\\mathbb Z[\\omega]$; this is also the ring where unique factorization holds, while $4=2\\cdot2=(1+\\sqrt{-3})(1-\\sqrt{-3})$ in $\\mathbb Z[\\sqrt{-3}]$ gives two factorizations.",
        "**Going up in $\\mathbb Z\\subset\\mathbb Z[i]$.** Primes of $\\mathbb Z$: $(0)\\subset(5)$. Over $(0)$ lies $(0)$ of $\\mathbb Z[i]$; going up gives, for each prime above $(5)$, such as $(2+i)$, a chain $(0)\\subset(2+i)$, and also $(0)\\subset(2-i)$: lying over, going up and incomparability all visible; the Krull dimensions are $1=1$.",
        "**Weak Nullstellensatz via normalization.** Let $K=k[x_1,\\dots,x_n]/\\mathfrak m$ be a field finitely generated over $k$. Noether normalization gives $k[y_1,\\dots,y_d]\\subseteq K$ with $K$ finite (hence integral) over it. If $d>0$ then $y_1$ would have to be invertible in $K$ with inverse integral over $k[y]$, giving $y_1^{-1}\\in k[y]$, impossible; so $d=0$ and $K$ is finite over $k$. For $k$ algebraically closed $K=k$, so $\\mathfrak m=(x_1-a_1,\\dots,x_n-a_n)$.",
      ],
      example: [
        "**Algebraic number theory.** The ring of integers $\\mathcal O_K$ is the integral closure of $\\mathbb Z$ in a number field $K$, a Dedekind domain with unique ideal factorization; prime splitting ($e,f$ and $\\sum e_if_i=[K:\\mathbb Q]$) is governed by integral extensions and Galois theory.",
        "**Algebraic geometry.** Noether normalization shows every affine variety is a finite cover of affine space $\\mathbb A^d$, allowing induction on dimension; normalization of a singular curve (the nodal and cuspidal cubics) is the integral closure of the coordinate ring and resolves the singularity.",
        "**Invariant theory and computation.** The ring of invariants $k[x_1,\\dots,x_n]^G$ for a finite group $G$ is finite over the symmetric-function subring, and the integral closure is used to compute normalizations of curves in computer algebra.",
      ],
      mistakes: [
        "Believing integral means algebraic. Integral elements satisfy a **monic** polynomial over $A$; $\\frac12$ is algebraic over $\\mathbb Z$ but not integral.",
        "Assuming $\\mathbb Z[\\sqrt d]$ is always the ring of integers of $\\mathbb Q(\\sqrt d)$. For $d\\equiv1\\pmod4$ it is not (it needs $\\frac{1+\\sqrt d}2$).",
        "Using going down without normality and domain hypotheses; it can fail for non-normal rings.",
        "Confusing integral with finite: integral plus finitely generated as an algebra gives finite, but infinitely many algebraic integers generate an integral, not finite, extension (e.g. $\\mathbb Z\\subset\\overline{\\mathbb Z}$).",
        "Thinking lying over holds for non-integral extensions: $\\mathbb Z\\subset\\mathbb Q$ has no prime over $(2)$.",
      ],
      formulas: [
        "$b$ integral over $A$: $b^n+a_{n-1}b^{n-1}+\\cdots+a_0=0$, $a_i\\in A$; $\\iff A[b]$ finite over $A$",
        "integral closure of $\\mathbb Z$ in $\\mathbb Q(\\sqrt d)$: $\\mathbb Z[\\sqrt d]$ ($d\\equiv2,3$) or $\\mathbb Z[\\frac{1+\\sqrt d}2]$ ($d\\equiv1\\bmod4$)",
        "lying over, going up, incomparability; $\\dim B=\\dim A$ for $B$ integral over $A$",
        "$\\sum e_if_i=[L:K]$ for primes over $\\mathfrak p$",
        "Noether normalization: $A$ finite over $k[y_1,\\dots,y_d]$, $d=\\dim A$",
      ],
      deep: {
        intro: [
          "**Normalization and resolution of singularities.** The normalization $\\tilde A$ of a reduced ring $A$ is its integral closure in the total quotient ring. For curves it resolves all singularities: the nodal cubic $y^2=x^2(x+1)$ normalizes to $\\mathbb A^1$ with parameter $t=y/x$, separating the two branches, and the cusp $y^2=x^3$ to $t\\mapsto(t^2,t^3)$. The $\\delta$-invariant $\\dim\\tilde A/A$ measures the singularity.",
          "**Serre's criterion.** A Noetherian ring is normal iff it satisfies $(R_1)$ (regular in codimension one) and $(S_2)$ (Serre's condition on depth). Normal varieties are smooth in codimension one, which is why normalization is the first step in resolving singularities and why Zariski's main theorem works.",
          "**Zariski's main theorem and finite morphisms.** A quasi-finite separated morphism factors as an open immersion followed by a finite morphism; in terms of rings, integral extensions are the algebraic model of finite maps, and normality ensures connected fibers (Zariski connectedness).",
        ],
        key: [
          "**Normalization** resolves curve singularities; $\\delta$ measures them.",
          "**Serre's criterion:** normal $\\iff R_1+S_2$.",
          "**Zariski's main theorem:** quasi-finite morphisms are open subsets of finite ones.",
        ],
        example: [
          "**Node.** $k[x,y]/(y^2-x^2(x+1))\\to k[t]$, $t=y/x$, $x=t^2-1$, $y=t(t^2-1)$ is the normalization, $2$-to-$1$ over the node.",
          "**Cusp.** $k[t^2,t^3]\\subset k[t]$ has $\\delta=1$ ($t\\notin k[t^2,t^3]$ but $t^2\\cdot t=t^3$).",
          "**Non-normal surface.** The Whitney umbrella $x^2=zy^2$ is non-normal along the $z$-axis.",
        ],
        mistakes: [
          "Assuming normal rings are regular. Normal only gives regularity in codimension one.",
          "Applying Zariski's main theorem without separatedness.",
          "Computing $\\delta$ for non-reduced rings.",
        ],
        formulas: [
          "$\\delta=\\dim_k\\tilde A/A$",
          "normal $\\iff(R_1)+(S_2)$",
          "node: $x=t^2-1$, $y=t(t^2-1)$; cusp: $x=t^2$, $y=t^3$",
        ],
      },
      quiz: [
        mc("Basics", "An element $b\\in B\\supseteq A$ is integral over $A$ if it satisfies", "a monic polynomial with coefficients in $A$", ["any polynomial over $A$", "a polynomial over $B$", "a linear equation"], "$b^n+a_{n-1}b^{n-1}+\\cdots+a_0=0$."),
        mc("Basics", "A domain is normal if it is", "integrally closed in its fraction field", ["a field", "a PID only", "finite over $\\mathbb Z$"], "UFDs are normal."),
        mc("Key ideas", "The integral closure of $\\mathbb Z$ in $\\mathbb Q(\\sqrt5)$ is", "$\\mathbb Z[\\frac{1+\\sqrt5}2]$", ["$\\mathbb Z[\\sqrt5]$", "$\\mathbb Z[\\sqrt5,\\frac12]$", "$\\mathbb Q$"], "Since $5\\equiv1\\pmod4$."),
        mc("Key ideas", "Lying over says that for an integral extension $A\\subseteq B$,", "every prime of $A$ is the contraction of a prime of $B$", ["every prime of $B$ lies over $(0)$", "primes of $B$ are maximal", "$A$ is a field"], "Cohen-Seidenberg."),
        mc("Worked examples", "In $\\mathbb Z[i]$, the prime $5$", "splits as $(2+i)(2-i)$", ["stays prime", "ramifies", "becomes a unit"], "$5=1^2+2^2$."),
        mc("Worked examples", "In $\\mathbb Z[i]$, the prime $3$ is", "inert (stays prime)", ["split", "ramified", "a unit"], "$a^2+b^2=3$ has no solution."),
        mc("Worked examples", "The hyperbola $xy=1$ is finite over $k[t]$ with $t=x+y$ because", "$x^2-tx+1=0$ is monic over $k[t]$", ["$x$ is transcendental", "$t$ is a unit", "$k[t]$ is a field"], "A $2$-sheeted cover."),
        mc("Theory and proofs", "An element is integral over $A$ iff", "$A[b]$ is a finitely generated $A$-module", ["$b\\in A$", "$b$ is a unit", "$A[b]$ is a field"], "Cayley-Hamilton argument."),
        mc("Theory and proofs", "Integral extensions preserve", "Krull dimension", ["the number of primes", "regularity", "the fraction field"], "Lying over, going up and incomparability."),
        mc("Theory and proofs", "Noether normalization implies the weak Nullstellensatz because a field finitely generated over $k$", "is finite over $k$", ["is $k(x)$", "is transcendental over $k$", "has dimension $1$"], "$d=0$.", true),
        mc("Common mistakes", "$\\frac12$ over $\\mathbb Z$ is", "algebraic but not integral", ["integral", "transcendental", "a unit"], "Its monic polynomial would need to lie in $\\mathbb Z[x]$."),
        mc("Common mistakes", "$\\mathbb Z[\\sqrt{-3}]$ is", "not integrally closed (missing $\\frac{-1+\\sqrt{-3}}2$)", ["normal", "a field", "a PID"], "Its integral closure is $\\mathbb Z[\\omega]$.", true),
        mc("Common mistakes", "Lying over fails for", "non-integral extensions such as $\\mathbb Z\\subset\\mathbb Q$", ["$\\mathbb Z\\subset\\mathbb Z[i]$", "$k\\subset k[x]/(x^2)$", "finite extensions"], "No prime of $\\mathbb Q$ lies over $(2)$."),
        mc("Quick reference", "For a prime $\\mathfrak p$ with primes $\\mathfrak q_i$ above it in a degree $n$ extension,", "$\\sum e_if_i=n$", ["$\\sum e_i=n^2$", "$\\prod f_i=n$", "$e_i=f_i$"], "$2=2\\cdot1$, $3=1\\cdot2$, $5=1+1$ for $\\mathbb Z[i]$."),
        mc("Quick reference", "Noether normalization writes a finitely generated $k$-algebra as", "finite over a polynomial ring of dimension $\\dim A$", ["a polynomial ring", "a product of fields", "an Artinian ring"], "A finite projection to affine space."),
      ],
    },
  );

  // ---- Localization: Spec Z, Z_(2) and Z[1/6]; Z/12 as a product of its localizations. ----
  const specZ = (() => {
    const primes = [2, 3, 5, 7, 11, 13];
    let inner = text(240, 14, "Spec Z and its localizations: which primes survive", label("fg-ta", "middle", 12));
    inner += text(40, 50, "Z", label("fg-tb", "middle", 12)) + text(40, 90, "Z_(2)", label("fg-tb", "middle", 11)) + text(40, 130, "Z[1/6]", label("fg-tb", "middle", 11));
    [[0, [1, 1, 1, 1, 1, 1]], [1, [1, 0, 0, 0, 0, 0]], [2, [0, 0, 1, 1, 1, 1]]].forEach(([row, keep]) => {
      const y = 46 + row * 40; inner += circle(90, y, 5, "fg-fill-c") + text(90, y + 20, "(0)", label("fg-tm", "middle", 9));
      primes.forEach((p, i) => { const x = 140 + i * 50; inner += circle(x, y, 6, keep[i] ? "fg-fill-b" : "fg-fill-d") + text(x, y + 20, `(${p})`, label(keep[i] ? "fg-tb" : "fg-tm", "middle", 9)); });
    });
    inner += text(440, 90, "only (0), (2)", label("fg-tc", "middle", 9)) + text(440, 130, "all but (2),(3)", label("fg-tc", "middle", 9));
    inner += text(240, 170, "primes of a localization = primes of R that miss the multiplicative set", label("fg-t", "middle", 10));
    return FG.svg(inner, "Three rows of points in the spectrum of the integers: all primes for Z; only the zero ideal and the prime 2 survive in the localization Z at 2, where every odd number is inverted; and all primes except 2 and 3 survive in Z with one sixth inverted, the open set where 6 is non-zero", { w: 480, h: 176 });
  })();
  const z12 = (() => {
    let inner = text(240, 14, "Z/12 is the product of its localizations at (2) and (3)", label("fg-ta", "middle", 12));
    inner += rect(30, 50, 100, 46, "fg-fill-a", 4) + text(80, 78, "Z/12", label("fg-t", "middle", 14));
    inner += arrow(134, 66, 190, 50, "fg-a") + arrow(134, 82, 190, 104, "fg-b");
    inner += rect(194, 30, 110, 40, "fg-fill-b", 4) + text(249, 54, "localize at (2)", label("fg-t", "middle", 10)) + text(249, 66, "= Z/4", label("fg-tb", "middle", 12));
    inner += rect(194, 84, 110, 40, "fg-fill-c", 4) + text(249, 108, "localize at (3)", label("fg-t", "middle", 10)) + text(249, 120, "= Z/3", label("fg-tc", "middle", 12));
    inner += text(400, 58, "inverting 3 kills", label("fg-t", "middle", 10)) + text(400, 72, "the Z/3 factor", label("fg-t", "middle", 10)) + text(400, 100, "inverting 4 kills", label("fg-t", "middle", 10)) + text(400, 114, "the Z/4 factor", label("fg-t", "middle", 10));
    inner += text(240, 156, "Artinian ring = product of its localizations at maximal ideals", label("fg-tb", "middle", 10));
    return FG.svg(inner, "The ring Z mod 12 with arrows to its localization at the prime 2, which is Z mod 4, and its localization at the prime 3, which is Z mod 3; inverting 3 kills the Z mod 3 factor and inverting 4 kills the Z mod 4 factor, so the ring is the product of its localizations at its two maximal ideals", { w: 480, h: 176 });
  })();
  FIGURES["localization-rings-of-fractions-local-rings-primes-of-a-localization-and-local-global-principles"] = [
    { section: "Key ideas", caption: "Localization keeps only the primes that miss the multiplicative set.", svg: specZ },
    { section: "Worked examples", caption: "An Artinian ring splits as the product of its localizations at maximal ideals.", svg: z12 },
  ];

  // ---- Primary decomposition: the three coordinate axes; the two decompositions of (x^2, xy). ----
  const axes = (() => {
    const cx = 130; const cy = 112;
    let inner = text(240, 14, "(xy, xz, yz) = (x,y) ∩ (x,z) ∩ (y,z): the three axes", label("fg-ta", "middle", 12));
    inner += arrow(cx, cy, cx + 90, cy, "fg-a") + arrow(cx, cy, cx, cy - 76, "fg-b") + arrow(cx, cy, cx - 60, cy + 50, "fg-c");
    inner += text(cx + 98, cy + 4, "x", label("fg-ta", "start", 12)) + text(cx - 4, cy - 82, "y", label("fg-tb", "end", 12)) + text(cx - 66, cy + 62, "z", label("fg-tc", "end", 12));
    inner += circle(cx, cy, 4, "fg-fill-c");
    inner += text(350, 50, "three minimal primes:", label("fg-t", "middle", 10)) + text(350, 66, "(y,z)  (x,z)  (x,y)", label("fg-ta", "middle", 11)) + text(350, 92, "points with at most", label("fg-t", "middle", 10)) + text(350, 106, "one nonzero coordinate", label("fg-t", "middle", 10)) + text(350, 134, "radical ideal: no", label("fg-tc", "middle", 10)) + text(350, 148, "embedded components", label("fg-tc", "middle", 10));
    return FG.svg(inner, "Three coordinate axes in space meeting at the origin: the zero set of the ideal generated by xy, xz and yz, which is the intersection of the three prime ideals (y,z), (x,z) and (x,y); the ideal is radical with three minimal primes and no embedded components", { w: 480, h: 176 });
  })();
  const twoDecompositions = (() => {
    let inner = text(240, 14, "(x^2, xy) has two primary decompositions", label("fg-ta", "middle", 12));
    inner += rect(180, 30, 120, 26, "fg-fill-a", 4) + text(240, 47, "I = (x^2, xy)", label("fg-t", "middle", 12));
    inner += arrow(220, 58, 120, 86, "fg-a") + arrow(260, 58, 340, 86, "fg-b");
    inner += rect(30, 90, 190, 30, "fg-fill-b", 4) + text(125, 105, "(x)  ∩  (x^2, y)", label("fg-t", "middle", 11)) + text(125, 117, "", label("fg-tm", "middle", 9));
    inner += rect(260, 90, 190, 30, "fg-fill-c", 4) + text(355, 105, "(x)  ∩  (x, y)^2", label("fg-t", "middle", 11));
    inner += text(125, 140, "(x): minimal, unique", label("fg-tb", "middle", 10)) + text(355, 140, "(x,y)-primary part differs:", label("fg-tc", "middle", 10));
    inner += text(125, 156, "(x^2, y) vs (x,y)^2", label("fg-tc", "middle", 10)) + text(355, 156, "same radical (x,y): embedded", label("fg-tc", "middle", 10));
    return FG.svg(inner, "The ideal (x squared, x y) at the top with arrows to two different primary decompositions: (x) intersected with (x squared, y) and (x) intersected with (x, y) squared; the minimal component (x) is the same, but the embedded component at the origin differs while keeping the same radical (x, y)", { w: 480, h: 176 });
  })();
  FIGURES["primary-decomposition-associated-primes-radicals-minimal-primes-and-embedded-components-uniqueness-theorems"] = [
    { section: "Key ideas", caption: "A radical ideal is the intersection of its minimal primes; here, the three axes.", svg: axes },
    { section: "Worked examples", caption: "Embedded components are not unique: two decompositions of (x^2, xy) share only the minimal one.", svg: twoDecompositions },
  ];

  // ---- Integral extensions: how primes split in Z[i]; the hyperbola over the t-line. ----
  const splitting = (() => {
    const rows = [["2", "(1+i)^2", "ramified", "e=2, f=1"], ["3", "(3)", "inert", "e=1, f=2"], ["5", "(2+i)(2-i)", "split", "e=1,f=1 twice"], ["13", "(3+2i)(3-2i)", "split", "e=1,f=1 twice"]];
    let inner = text(240, 14, "primes of Z factored in Z[i]: sum of e*f = 2", label("fg-ta", "middle", 12));
    ["p", "in Z[i]", "type", "e, f"].forEach((h, i) => { inner += text([50, 160, 280, 390][i], 36, h, label("fg-tm", "middle", 11)); });
    inner += line(20, 44, 460, 44, "fg-axis");
    rows.forEach((r, j) => r.forEach((v, i) => { const cls = i === 2 ? (v === "split" ? "fg-ta" : v === "inert" ? "fg-tb" : "fg-tc") : "fg-t"; inner += text([50, 160, 280, 390][i], 66 + j * 26, v, label(cls, "middle", 11)); }));
    inner += text(240, 170, "p = 2 ramifies; p = 1 mod 4 splits; p = 3 mod 4 stays prime", label("fg-tm", "middle", 10));
    return FG.svg(inner, "A table of how rational primes factor in the Gaussian integers: 2 ramifies as (1+i) squared with e equal 2, 3 is inert with f equal 2, and 5 and 13 split into two conjugate primes with e and f equal to 1; in each case the sum of e times f equals 2", { w: 480, h: 176 });
  })();
  const hyperbolaCover = (() => {
    const ox = 120; const oy = 90; const sc = 22;
    let d1 = ""; let d2 = "";
    for (let x = 0.3; x <= 4.2; x += 0.1) { d1 += `${x === 0.3 ? "M" : "L"}${FG.n(ox + x * sc)},${FG.n(oy - (1 / x) * sc)} `; d2 += `${x === 0.3 ? "M" : "L"}${FG.n(ox - x * sc)},${FG.n(oy + (1 / x) * sc)} `; }
    let inner = text(240, 14, "xy = 1 is a 2-sheeted cover of the t-line (t = x + y)", label("fg-ta", "middle", 12));
    inner += line(ox - 100, oy, ox + 100, oy, "fg-axis") + line(ox, oy - 70, ox, oy + 70, "fg-axis") + path(d1, "fg-a") + path(d2, "fg-a");
    inner += line(ox - 100, 160, ox + 100, 160, "fg-b") + text(ox + 104, 164, "t", label("fg-tb", "start", 11));
    [[2, 0.5], [-2, -0.5]].forEach(([x, y]) => { inner += circle(ox + x * sc, oy - y * sc, 3.5, "fg-fill-c"); inner += line(ox + (x + y) * sc, oy - 6, ox + (x + y) * sc, 160, "fg-axis"); });
    inner += circle(ox + 2.5 * sc, 160, 4, "fg-fill-b") + text(ox + 2.5 * sc, 174, "t = 2.5", label("fg-tb", "middle", 9));
    inner += text(390, 54, "x^2 - t x + 1 = 0:", label("fg-t", "middle", 10)) + text(390, 70, "x is integral over k[t]", label("fg-ta", "middle", 10)) + text(390, 96, "2 points over", label("fg-t", "middle", 10)) + text(390, 110, "each t (|t| > 2)", label("fg-t", "middle", 10)) + text(390, 136, "finite, dimension 1", label("fg-tc", "middle", 10));
    return FG.svg(inner, "The hyperbola x y equal 1 in the plane and below it the t-axis with t equal x plus y: each value of t of absolute value above 2 has two points of the hyperbola over it, so the hyperbola is a two-sheeted cover of the line; x satisfies the monic equation x squared minus t x plus 1, equal zero, so the coordinate ring is finite over k of t by Noether normalization", { w: 480, h: 176 });
  })();
  FIGURES["integral-extensions-integral-closure-lying-over-going-up-normal-domains-and-noether-normalization"] = [
    { section: "Key ideas", caption: "In Z[i] the prime 2 ramifies, 3 is inert and primes 1 mod 4 split.", svg: splitting },
    { section: "Worked examples", caption: "Projecting the hyperbola to x + y exhibits it as a finite cover, Noether normalization in action.", svg: hyperbolaCover },
  ];
})();
