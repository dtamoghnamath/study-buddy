// Built-in topics (Mathematics, graduate, Homological algebra and category theory, part 1): categories and functors;
// adjunctions; limits and colimits.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "categories-functors-and-natural-transformations-yoneda-lemma-equivalence-of-categories",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Categories, Functors and Natural Transformations: Examples, the Yoneda Lemma and Equivalence of Categories",
      keywords: ["category theory", "categories and functors", "definition of a category objects morphisms composition", "functors as structure preserving maps between categories", "natural transformation and naturality square", "double dual embedding is natural but v to v star is not", "yoneda lemma representable functors", "projections x squared to x as natural transformations", "equivalence of categories versus isomorphism of categories", "forgetful functor and fundamental group functor", "monoid and poset as categories", "monomorphism epimorphism and isomorphism in a category", "brouwer fixed point theorem from functoriality of pi 1", "category of matrices equivalent to finite dimensional vector spaces"],
      intro: [
        "Mathematics is full of structures (groups, rings, spaces, vector spaces) and structure-preserving maps between them. **Category theory** studies this pattern abstractly: a **category** has **objects** and **morphisms** (arrows) between them that compose associatively and have identities. The point is to describe constructions by how they relate to maps rather than by what the objects are made of, which reveals that very different constructions, such as the product of sets, of groups and of spaces, are the same idea.",
        "A **functor** maps one category to another preserving composition and identities; examples include forgetting structure ($\\mathbf{Grp}\\to\\mathbf{Set}$), taking the fundamental group ($\\mathbf{Top}_*\\to\\mathbf{Grp}$) or homology, and $\\operatorname{Hom}(A,-)$. A **natural transformation** is a map between functors, a family of morphisms compatible with all arrows, and captures what 'canonical' means: the isomorphism of a finite-dimensional vector space with its double dual is natural, but its isomorphism with its dual space (which needs a basis) is not.",
        "This guide defines categories, functors and natural transformations with standard examples, proves a simple topological application of functoriality, states and illustrates the Yoneda lemma, and explains equivalence of categories.",
      ],
      key: [
        "**Category.** Objects, morphisms $f:A\\to B$, composition $g\\circ f$ (associative) and identities $1_A$. Examples: $\\mathbf{Set}$ (sets and functions), $\\mathbf{Grp}$, $\\mathbf{Ab}$, $\\mathbf{Ring}$, $\\mathbf{Vect}_k$, $\\mathbf{Top}$ (continuous maps), $\\mathbf{Man}$ (smooth maps). A **monoid** is a category with one object; a **poset** is a category with at most one morphism between objects ($a\\le b$); a **group** is a category with one object where every morphism is invertible (a **groupoid**).",
        "**Special morphisms.** $f$ is a **monomorphism** if $fg=fh\\Rightarrow g=h$ (injective in $\\mathbf{Set},\\mathbf{Grp}$), an **epimorphism** if $gf=hf\\Rightarrow g=h$ (surjective in $\\mathbf{Set},\\mathbf{Grp}$, but $\\mathbb Z\\to\\mathbb Q$ is an epimorphism in $\\mathbf{Ring}$ without being surjective), an **isomorphism** if it has a two-sided inverse. Bijective continuous maps need not be isomorphisms in $\\mathbf{Top}$ (homeomorphisms are the isomorphisms).",
        "**Functors.** A covariant functor $F:\\mathcal C\\to\\mathcal D$ sends objects to objects and morphisms $f:A\\to B$ to $F(f):F(A)\\to F(B)$ with $F(gf)=F(g)F(f)$, $F(1_A)=1_{F(A)}$; a contravariant functor reverses arrows. Examples: forgetful functors, the free group/vector space functor, $\\pi_1:\\mathbf{Top}_*\\to\\mathbf{Grp}$, $H_n$, the power set $\\mathcal P:\\mathbf{Set}\\to\\mathbf{Set}$, the dual space $V\\mapsto V^*$ (contravariant), and $\\operatorname{Hom}(A,-)$.",
        "**Functors preserve isomorphisms.** If $f:A\\to B$ is an isomorphism then $F(f)$ is an isomorphism with inverse $F(f^{-1})$. This gives **impossibility proofs**: there is no retraction $r:D^2\\to S^1$ since $\\pi_1(S^1)=\\mathbb Z\\to\\pi_1(D^2)=0\\to\\pi_1(S^1)=\\mathbb Z$ would factor the identity of $\\mathbb Z$ through $0$; hence every continuous $f:D^2\\to D^2$ has a fixed point (Brouwer).",
        "**Natural transformations.** For functors $F,G:\\mathcal C\\to\\mathcal D$, a natural transformation $\\eta:F\\Rightarrow G$ is a family $\\eta_A:F(A)\\to G(A)$ such that $G(f)\\circ\\eta_A=\\eta_B\\circ F(f)$ for every $f:A\\to B$ (the **naturality square** commutes). It is a **natural isomorphism** if all $\\eta_A$ are isomorphisms. Example: $\\det:GL_n(R)\\to R^\\times$ is natural in the commutative ring $R$.",
        "**Natural versus non-natural.** For finite-dimensional vector spaces the map $V\\to V^{\\ast\\ast}$, $v\\mapsto(\\varphi\\mapsto\\varphi(v))$ is a natural isomorphism (no choices), but no natural isomorphism $V\\cong V^*$ exists, because it would need a basis or inner product; the isomorphism depends on that choice and is not compatible with linear maps.",
        "**Yoneda lemma.** For a locally small category $\\mathcal C$, an object $A$ and a functor $F:\\mathcal C\\to\\mathbf{Set}$: $\\operatorname{Nat}(\\operatorname{Hom}(A,-),F)\\cong F(A)$, natural in $A$ and $F$, via $\\eta\\mapsto\\eta_A(1_A)$. Consequently the Yoneda embedding $A\\mapsto\\operatorname{Hom}(-,A)$ is fully faithful: an object is determined up to isomorphism by the morphisms into it. Slogan: **an object is what the maps into it say it is.**",
        "**Yoneda in $\\mathbf{Set}$.** $\\operatorname{Hom}(2,-)$ is $X\\mapsto X^2$ and $\\operatorname{Hom}(1,-)$ is $X\\mapsto X$. Yoneda says $\\operatorname{Nat}(\\operatorname{Hom}(2,-),\\operatorname{Hom}(1,-))\\cong\\operatorname{Hom}(1,2)=\\{0,1\\}$: there are exactly **two** natural maps $X^2\\to X$, the two projections. And $\\operatorname{Nat}(\\operatorname{Hom}(1,-),\\operatorname{Hom}(2,-))\\cong\\operatorname{Hom}(2,1)$ is a single point: the diagonal $X\\to X^2$.",
        "**Equivalence of categories.** Functors $F:\\mathcal C\\to\\mathcal D$, $G:\\mathcal D\\to\\mathcal C$ with natural isomorphisms $GF\\cong1_{\\mathcal C}$ and $FG\\cong1_{\\mathcal D}$. Equivalent categories have the same categorical properties but need not be isomorphic. Example: finite-dimensional vector spaces over $k$ are equivalent to the category whose objects are the natural numbers and morphisms $m\\to n$ are $n\\times m$ matrices (choose a basis for each space); this is not an isomorphism because a vector space has many bases.",
      ],
      theory: [
        "**Proof of the Yoneda lemma.** Given $\\eta:\\operatorname{Hom}(A,-)\\Rightarrow F$, set $x=\\eta_A(1_A)\\in F(A)$. For any $f:A\\to B$, naturality applied to $1_A$ gives $\\eta_B(f)=\\eta_B(f\\circ1_A)=F(f)(\\eta_A(1_A))=F(f)(x)$, so $\\eta$ is determined by $x$. Conversely any $x\\in F(A)$ defines $\\eta_B(f)=F(f)(x)$, which is natural since $F(g)F(f)(x)=F(gf)(x)$. The two maps are inverse bijections.",
        "**Fully faithful.** Applying Yoneda to $F=\\operatorname{Hom}(B,-)$: natural transformations $\\operatorname{Hom}(A,-)\\Rightarrow\\operatorname{Hom}(B,-)$ correspond to morphisms $B\\to A$. So $\\operatorname{Hom}(A,-)\\cong\\operatorname{Hom}(B,-)$ naturally iff $A\\cong B$: an object is recovered from its functor of maps, as a topological space is determined by its continuous maps from test spaces.",
        "**Equivalence criterion.** A functor $F$ is an equivalence iff it is **fully faithful** (bijective on each Hom set) and **essentially surjective** (every object of $\\mathcal D$ is isomorphic to some $F(A)$). This is the standard way to prove two categories are equivalent without constructing an inverse, using choice to pick preimages.",
        "**Why functoriality gives impossibility results.** Any property preserved by functors (isomorphism, injective/surjective in algebraic categories for split cases, commutative diagrams) transfers from topology to algebra; an algebraic obstruction ($\\mathbb Z\\not\\to0\\to\\mathbb Z$ composing to identity) forbids the topological configuration. This is the paradigm of algebraic topology: replace spaces by algebraic invariants functorially.",
        "**Hom-sets and size.** Locally small means $\\operatorname{Hom}(A,B)$ is a set for all $A,B$; small means the objects also form a set. $\\mathbf{Set}$ is locally small but not small. Yoneda needs local smallness to speak of $\\operatorname{Nat}$ as a set.",
      ],
      proofs: [
        "**No retraction $D^2\\to S^1$.** Suppose $r:D^2\\to S^1$ with $r\\circ i=1_{S^1}$ for the inclusion $i:S^1\\to D^2$. Apply $\\pi_1$: $\\pi_1(r)\\circ\\pi_1(i)=1_{\\mathbb Z}$ factors as $\\mathbb Z\\to\\pi_1(D^2)=0\\to\\mathbb Z$, the zero map, not the identity. Contradiction. Brouwer: a fixed-point-free $f:D^2\\to D^2$ would give a retraction $x\\mapsto$ the point of $S^1$ hit by the ray from $f(x)$ through $x$.",
        "**Naturality of $V\\to V^{\\ast\\ast}$.** For $T:V\\to W$ the diagram requires $T^{\\ast\\ast}(\\mathrm{ev}_v)=\\mathrm{ev}_{Tv}$: $T^{\\ast\\ast}(\\mathrm{ev}_v)(\\psi)=\\mathrm{ev}_v(T^*\\psi)=(\\psi\\circ T)(v)=\\psi(Tv)=\\mathrm{ev}_{Tv}(\\psi)$ ✓. For $V\\to V^*$ via a basis, changing the basis by $P$ changes the isomorphism to one differing by $P^TP$, so it is not natural (not compatible with all isomorphisms).",
        "**The two natural maps $X^2\\to X$.** A natural $\\eta_X:X\\times X\\to X$ is determined by $\\eta_2(\\mathrm{id}_2)\\in\\operatorname{Hom}(1,2)$-data: take $X=2=\\{0,1\\}$ and the pair $(0,1)$; $\\eta(0,1)\\in\\{0,1\\}$. If $\\eta(0,1)=0$ then for any $(a,b)$ the map $0\\mapsto a$, $1\\mapsto b$ gives $\\eta(a,b)=a$ (first projection); if $\\eta(0,1)=1$ then $\\eta(a,b)=b$. So exactly $|\\operatorname{Hom}(1,2)|=2$ natural transformations ✓.",
        "**Diagonal.** $\\operatorname{Nat}(X\\mapsto X,\\ X\\mapsto X^2)\\cong\\operatorname{Hom}(2,1)$ has one element, the unique map $2\\to1$ giving $x\\mapsto(x,x)$: the diagonal is the only natural way to produce a pair from a single element.",
        "**Matrices versus vector spaces.** $\\mathbf{Mat}_k$ (objects $n\\in\\mathbb N$, morphisms $n\\times m$ matrices) maps to $\\mathbf{FinVect}_k$ by $n\\mapsto k^n$. This functor is fully faithful (linear maps $k^m\\to k^n$ are exactly matrices) and essentially surjective (every finite-dimensional space is isomorphic to some $k^n$): an equivalence, though $\\mathbf{FinVect}_k$ has far more objects (it is not isomorphic to $\\mathbf{Mat}_k$).",
        "**Epimorphism that is not surjective.** In $\\mathbf{Ring}$, $\\iota:\\mathbb Z\\to\\mathbb Q$: if $g,h:\\mathbb Q\\to R$ agree on $\\mathbb Z$, then $g(\\frac1n)=g(n)^{-1}=h(n)^{-1}=h(\\frac1n)$, so $g=h$. So $\\iota$ is an epimorphism though not surjective.",
      ],
      example: [
        "**Algebraic topology.** Homotopy groups, homology and cohomology are functors, and their naturality (every continuous map induces a homomorphism compatible with composition) is what makes them computable invariants and gives proofs of Brouwer's fixed point theorem, Borsuk-Ulam and the hairy ball theorem.",
        "**Programming languages.** In functional programming the list and `Maybe` type constructors are functors (they map functions to functions on containers), natural transformations such as `head` are polymorphic functions, and monads (a functor with extra structure) model effects; the Yoneda lemma underlies continuation-passing style.",
        "**Representation theory and logic.** Categories of representations, sheaves and modules are abelian categories related by functors; the Curry-Howard-Lambek correspondence identifies cartesian closed categories with the simply typed lambda calculus.",
      ],
      mistakes: [
        "Thinking categories are about sets and functions only. Morphisms need not be functions (in a poset, a morphism is the relation $\\le$).",
        "Confusing a functor with a function on objects only: it must also act on morphisms compatibly with composition.",
        "Assuming a monomorphism is injective in every category, or an epimorphism surjective ($\\mathbb Z\\to\\mathbb Q$ in $\\mathbf{Ring}$).",
        "Calling any family of isomorphisms natural. Naturality requires the squares to commute for all morphisms ($V\\cong V^*$ is not natural).",
        "Treating equivalence of categories as isomorphism. Equivalence only needs isomorphism up to natural isomorphism.",
      ],
      formulas: [
        "functor: $F(gf)=F(g)F(f)$, $F(1_A)=1_{F(A)}$; naturality: $G(f)\\eta_A=\\eta_BF(f)$",
        "Yoneda: $\\operatorname{Nat}(\\operatorname{Hom}(A,-),F)\\cong F(A)$, $\\eta\\mapsto\\eta_A(1_A)$",
        "$\\operatorname{Nat}(\\operatorname{Hom}(A,-),\\operatorname{Hom}(B,-))\\cong\\operatorname{Hom}(B,A)$",
        "equivalence $\\iff$ fully faithful and essentially surjective",
        "$V\\to V^{\\ast\\ast}$ natural iso; $V\\cong V^*$ not natural",
      ],
      deep: {
        intro: [
          "**Higher categories and homotopy type theory.** In a $2$-category there are morphisms between morphisms; in an $\\infty$-category all higher homotopies are included. Topological spaces up to homotopy form an $\\infty$-groupoid, and homotopy type theory interprets types as spaces and equalities as paths, with the univalence axiom identifying equivalence and equality.",
          "**Monoidal categories and string diagrams.** A monoidal category has a tensor product (as $\\mathbf{Vect}$ with $\\otimes$, $\\mathbf{Set}$ with $\\times$); string diagrams give a graphical calculus used in quantum physics, knot invariants and topological quantum field theory (a TQFT is a monoidal functor from cobordisms to vector spaces).",
          "**Topos theory.** A topos is a category behaving like the category of sets (finite limits, exponentials, a subobject classifier): sheaves on a space form a topos, giving a universe where logic is intuitionistic; Grothendieck topoi generalize spaces and underlie étale cohomology.",
        ],
        key: [
          "**$\\infty$-categories** include higher homotopies; homotopy type theory reads types as spaces.",
          "**Monoidal categories** model tensor products; TQFTs are monoidal functors.",
          "**Topoi** are categories like $\\mathbf{Set}$; sheaf topoi generalize spaces.",
        ],
        example: [
          "**TQFT.** A $2$-dimensional TQFT is a commutative Frobenius algebra: it assigns $V$ to a circle and $V\\otimes V\\to V$ to a pair of pants.",
          "**Sheaves.** The category of sheaves of sets on a point is $\\mathbf{Set}$; on a space it is a topos whose internal logic encodes continuity.",
          "**Types as spaces.** The identity type of $a,b$ in a type $A$ is the space of paths from $a$ to $b$.",
        ],
        mistakes: [
          "Thinking a $2$-category is just a category with more objects.",
          "Assuming a tensor product in a monoidal category is the cartesian product.",
          "Treating a topos as only a generalization of topological spaces.",
        ],
        formulas: [
          "TQFT: $Z:\\mathbf{Cob}_d\\to\\mathbf{Vect}$ monoidal",
          "topos: finite limits, exponentials, subobject classifier $\\Omega$",
          "$\\operatorname{Id}_A(a,b)\\simeq$ path space",
        ],
      },
      quiz: [
        mc("Basics", "A category consists of objects and morphisms with", "associative composition and identity morphisms", ["a metric", "a topology", "a group structure on objects"], "No other data is required."),
        mc("Basics", "A functor sends morphisms $f:A\\to B$ to", "$F(f):F(A)\\to F(B)$ preserving composition and identities", ["objects only", "$F(B)\\to F(A)$ always", "isomorphisms only"], "Contravariant functors reverse arrows."),
        mc("Key ideas", "The Yoneda lemma says $\\operatorname{Nat}(\\operatorname{Hom}(A,-),F)\\cong$", "$F(A)$", ["$\\operatorname{Hom}(A,A)$", "$F(A)^2$", "$A$"], "Via $\\eta\\mapsto\\eta_A(1_A)$."),
        mc("Key ideas", "$V\\to V^{\\ast\\ast}$ is natural, but $V\\to V^*$ is not because", "the latter needs a choice of basis or inner product", ["$V^*$ is smaller", "$V$ is not a set", "$V^{\\ast\\ast}=0$"], "Naturality means compatibility with all linear maps."),
        mc("Worked examples", "The number of natural transformations $X^2\\to X$ on $\\mathbf{Set}$ is", "$2$ (the two projections)", ["$1$", "$4$", "infinitely many"], "$|\\operatorname{Hom}(1,2)|=2$."),
        mc("Worked examples", "There is no retraction $D^2\\to S^1$ because applying $\\pi_1$ would factor $1_{\\mathbb Z}$ through", "$0$", ["$\\mathbb Z/2$", "$\\mathbb Z$ itself", "$\\mathbb Q$"], "$\\pi_1(D^2)=0$."),
        mc("Worked examples", "$\\mathbb Z\\to\\mathbb Q$ in $\\mathbf{Ring}$ is", "an epimorphism that is not surjective", ["a monomorphism only", "an isomorphism", "neither epi nor mono"], "Ring maps out of $\\mathbb Q$ are determined on $\\mathbb Z$."),
        mc("Theory and proofs", "The Yoneda embedding is", "fully faithful", ["essentially surjective", "constant", "contravariant on morphisms only"], "Natural maps $\\operatorname{Hom}(A,-)\\to\\operatorname{Hom}(B,-)$ are maps $B\\to A$."),
        mc("Theory and proofs", "A functor is an equivalence iff it is", "fully faithful and essentially surjective", ["bijective on objects", "an isomorphism", "surjective on morphisms only"], "No inverse need be constructed."),
        mc("Theory and proofs", "Functors preserve", "isomorphisms", ["monomorphisms always", "all limits", "objects' elements"], "$F(f^{-1})$ is the inverse of $F(f)$."),
        mc("Common mistakes", "Bijective continuous maps in $\\mathbf{Top}$ are", "not necessarily isomorphisms (homeomorphisms)", ["always isomorphisms", "never injective", "always open"], "$[0,2\\pi)\\to S^1$."),
        mc("Common mistakes", "Equivalent categories are", "not necessarily isomorphic", ["always isomorphic", "always equal", "always small"], "$\\mathbf{FinVect}_k\\simeq\\mathbf{Mat}_k$."),
        mc("Common mistakes", "A monoid is a category with", "one object", ["no morphisms", "two objects", "only isomorphisms"], "Morphisms are the monoid elements.", true),
        mc("Quick reference", "The functor $\\operatorname{Hom}(A,-):\\mathbf{Set}\\to\\mathbf{Set}$ for $A=2$ is", "$X\\mapsto X^2$", ["$X\\mapsto2^X$", "$X\\mapsto X$", "$X\\mapsto X+2$"], "Pairs of elements."),
        mc("Quick reference", "A groupoid is a category in which", "every morphism is invertible", ["there is one object", "every object is initial", "morphisms are injective"], "A group is a one-object groupoid."),
      ],
    },
    {
      id: "adjunctions-free-forgetful-tensor-hom-galois-connections-unit-counit-and-preservation-of-limits",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Adjunctions: Free and Forgetful Functors, Tensor-Hom, Galois Connections, Unit and Counit and Preservation of Limits",
      keywords: ["adjoint functors hom f a b equals hom a g b", "free group functor is left adjoint to the forgetful functor", "tensor hom adjunction and currying", "unit and counit and the triangle identities", "left adjoints preserve colimits and right adjoints preserve limits", "galois connection between posets floor and ceiling", "abelianization is left adjoint to inclusion of abelian groups", "homomorphisms from a free group to s3", "product functor is left adjoint to function space", "monad from an adjunction free monoid lists", "discrete and indiscrete topology adjoints to the forgetful functor", "stone cech compactification as an adjoint"],
      intro: [
        "An **adjunction** is the most pervasive structure in mathematics: a pair of functors $F:\\mathcal C\\rightleftarrows\\mathcal D:G$ with a natural bijection $\\operatorname{Hom}_{\\mathcal D}(FA,B)\\cong\\operatorname{Hom}_{\\mathcal C}(A,GB)$. Maps out of $F(A)$ correspond to maps into $G(B)$, so $F$ is the **best approximation** of a $\\mathcal C$-object by a $\\mathcal D$-object, and $G$ the best way back. Free constructions, completions, tensor products and abelianization are all left adjoints; forgetful functors and function spaces are right adjoints.",
        "The clearest example is **free and forgetful**: a group homomorphism out of the free group $F(X)$ is exactly a function from the set $X$ to the underlying set of the target group. Another is **currying**: $\\operatorname{Hom}(A\\otimes B,C)\\cong\\operatorname{Hom}(A,\\operatorname{Hom}(B,C))$, in which the tensor product is left adjoint to Hom. Adjunctions come with a **unit** and **counit**, and a powerful consequence: **left adjoints preserve colimits and right adjoints preserve limits**.",
        "This guide defines adjunctions via hom-sets and via unit and counit, works through free/forgetful pairs, tensor-Hom and Galois connections, proves the preservation theorem, and introduces the monad an adjunction produces.",
      ],
      key: [
        "**Definition.** $F\\dashv G$ ($F$ left adjoint to $G$) means a bijection $\\varphi_{A,B}:\\operatorname{Hom}_{\\mathcal D}(FA,B)\\to\\operatorname{Hom}_{\\mathcal C}(A,GB)$ natural in $A$ and $B$. Equivalently there are natural transformations, the **unit** $\\eta:1_{\\mathcal C}\\Rightarrow GF$ and **counit** $\\varepsilon:FG\\Rightarrow1_{\\mathcal D}$, satisfying the **triangle identities** $G\\varepsilon\\circ\\eta G=1_G$ and $\\varepsilon F\\circ F\\eta=1_F$.",
        "**Free and forgetful.** The free group functor $F:\\mathbf{Set}\\to\\mathbf{Grp}$ is left adjoint to the forgetful $U:\\mathbf{Grp}\\to\\mathbf{Set}$: $\\operatorname{Hom}_{\\mathbf{Grp}}(F(X),H)\\cong\\operatorname{Hom}_{\\mathbf{Set}}(X,UH)$. The unit $X\\to UF(X)$ is the inclusion of generators. Likewise for vector spaces (free vector space), rings (polynomial rings), modules (free modules), monoids (lists/words).",
        "**Counting check.** A homomorphism $F_2\\to S_3$ is determined by the images of the two free generators, any elements of $S_3$: $|S_3|^2=36$ homomorphisms, which equals $|\\operatorname{Hom}_{\\mathbf{Set}}(\\{a,b\\},UH)|=6^2$ ✓. The universal property of the free group is the adjunction in disguise.",
        "**Tensor-Hom.** For modules over a commutative ring, $-\\otimes_RB\\dashv\\operatorname{Hom}_R(B,-)$: $\\operatorname{Hom}(A\\otimes B,C)\\cong\\operatorname{Hom}(A,\\operatorname{Hom}(B,C))$. In $\\mathbf{Set}$ this is currying, $-\\times B\\dashv(-)^B$: for finite sets $|C|^{|A||B|}=(|C|^{|B|})^{|A|}$. In programming, `(A, B) -> C` versus `A -> (B -> C)`.",
        "**More adjunctions.** Abelianization $\\mathbf{Grp}\\to\\mathbf{Ab}$, $G\\mapsto G/[G,G]$, is left adjoint to the inclusion $\\mathbf{Ab}\\hookrightarrow\\mathbf{Grp}$. For $\\mathbf{Top}\\to\\mathbf{Set}$: discrete topology $\\dashv$ underlying set $\\dashv$ indiscrete topology. The Stone-Cech compactification is left adjoint to the inclusion of compact Hausdorff spaces into Tychonoff spaces. The diagonal $\\Delta:\\mathcal C\\to\\mathcal C\\times\\mathcal C$ has the coproduct as left adjoint and the product as right adjoint.",
        "**Galois connections.** For posets (categories with at most one arrow) an adjunction is a pair of order-preserving maps with $F(a)\\le b\\iff a\\le G(b)$. Example: the ceiling and the inclusion $\\iota:\\mathbb Z\\to\\mathbb R$: $\\lceil x\\rceil\\le n\\iff x\\le n$, so $\\lceil\\cdot\\rceil\\dashv\\iota$; and $n\\le x\\iff n\\le\\lfloor x\\rfloor$, so $\\iota\\dashv\\lfloor\\cdot\\rfloor$. The classical Galois correspondence between subfields and subgroups is an (order-reversing) adjunction.",
        "**Preservation of limits and colimits.** A **right** adjoint preserves all limits that exist (products, equalizers, pullbacks, terminal objects); a **left** adjoint preserves all colimits (coproducts, coequalizers, pushouts, initial objects). Examples: the forgetful $U:\\mathbf{Grp}\\to\\mathbf{Set}$ preserves products ($U(G\\times H)=UG\\times UH$) but not coproducts; the free group functor sends a disjoint union to the free product, $F(X\\sqcup Y)=F(X)*F(Y)$; $-\\otimes B$ preserves colimits so tensor products commute with direct sums and cokernels (right exactness).",
        "**Unit and counit in examples.** Free/forgetful: the counit $FU(H)\\to H$ evaluates a word in the elements of $H$ using the group law. Tensor-Hom: the counit is evaluation $\\operatorname{Hom}(B,C)\\otimes B\\to C$ and the unit is $A\\to\\operatorname{Hom}(B,A\\otimes B)$, $a\\mapsto(b\\mapsto a\\otimes b)$.",
        "**Monads.** An adjunction $F\\dashv G$ gives a **monad** $T=GF$ with unit $\\eta$ and multiplication $G\\varepsilon F:T^2\\Rightarrow T$. For free/forgetful on $\\mathbf{Set}\\to\\mathbf{Mon}$ the monad is $T(X)=\\text{lists on }X$ with multiplication concatenation of lists of lists; its algebras are exactly monoids. Monads model algebraic structure and, in programming, computational effects.",
      ],
      theory: [
        "**Equivalence of the two definitions.** From the hom-set bijection define $\\eta_A=\\varphi(1_{FA})$ and $\\varepsilon_B=\\varphi^{-1}(1_{GB})$; naturality of $\\varphi$ gives the triangle identities. Conversely from $\\eta,\\varepsilon$ define $\\varphi(f)=Gf\\circ\\eta_A$ and $\\psi(g)=\\varepsilon_B\\circ Fg$; the triangle identities show these are inverse bijections.",
        "**Adjoints are unique.** If $G$ has left adjoints $F,F'$ then $\\operatorname{Hom}(FA,B)\\cong\\operatorname{Hom}(A,GB)\\cong\\operatorname{Hom}(F'A,B)$ naturally in $B$, so by Yoneda $FA\\cong F'A$ naturally. Adjoint functors, when they exist, are determined up to natural isomorphism.",
        "**Proof that right adjoints preserve limits.** Let $G$ have left adjoint $F$ and $L=\\lim D_i$ in $\\mathcal D$. Then $\\operatorname{Hom}(A,GL)\\cong\\operatorname{Hom}(FA,L)\\cong\\lim\\operatorname{Hom}(FA,D_i)\\cong\\lim\\operatorname{Hom}(A,GD_i)$, which says $GL$ with the induced cone is the limit of $GD_i$. The case of colimits for left adjoints is dual.",
        "**Adjoint functor theorem.** A functor $G:\\mathcal D\\to\\mathcal C$ between complete locally small categories has a left adjoint iff it preserves limits and satisfies a solution set condition (Freyd). This is how one proves existence of free constructions, the Stone-Cech compactification and sheafification without constructing them by hand.",
        "**Why abelianization is a left adjoint.** A homomorphism $G\\to A$ into an abelian group kills commutators, hence factors uniquely through $G/[G,G]$; so $\\operatorname{Hom}_{\\mathbf{Ab}}(G^{ab},A)\\cong\\operatorname{Hom}_{\\mathbf{Grp}}(G,A)$ naturally, the universal property of the quotient.",
      ],
      proofs: [
        "**Free group homomorphisms to $S_3$.** A homomorphism $F(a,b)\\to S_3$ is determined freely by the images of $a$ and $b$; there are $6$ choices for each, so $36$ homomorphisms. Under the adjunction these correspond to the $36$ functions $\\{a,b\\}\\to S_3$ ✓. For comparison, homomorphisms $\\mathbb Z^2\\to S_3$ (out of the abelianization side) are pairs of commuting elements, of which there are $|G|\\cdot k=6\\cdot3=18$ ($k=3$ conjugacy classes).",
        "**Currying count.** $|\\operatorname{Hom}(A\\times B,C)|=|C|^{|A||B|}$ and $|\\operatorname{Hom}(A,C^B)|=(|C|^{|B|})^{|A|}=|C|^{|A||B|}$ ✓. For $|A|=2,|B|=3,|C|=2$ both equal $2^6=64$.",
        "**Floor and ceiling as adjoints.** For $x\\in\\mathbb R$, $n\\in\\mathbb Z$: $\\lceil x\\rceil\\le n$ iff $x\\le n$ (if $x\\le n$ then the smallest integer $\\ge x$ is at most $n$; conversely $x\\le\\lceil x\\rceil\\le n$). And $n\\le x$ iff $n\\le\\lfloor x\\rfloor$. These two bijections are the adjunctions $\\lceil\\cdot\\rceil\\dashv\\iota\\dashv\\lfloor\\cdot\\rfloor$. Consequence: $\\iota$ preserves meets and joins that exist, e.g. $\\lfloor\\cdot\\rfloor$ preserves $\\min$ ($\\lfloor\\min(x,y)\\rfloor=\\min(\\lfloor x\\rfloor,\\lfloor y\\rfloor)$) as a right adjoint preserves limits (meets).",
        "**$U$ preserves products but not coproducts.** $U(\\mathbb Z/2\\times\\mathbb Z/3)=\\mathbb Z/2\\times\\mathbb Z/3=U(\\mathbb Z/2)\\times U(\\mathbb Z/3)$ as sets (product preserved). The coproduct in $\\mathbf{Grp}$ is the free product $\\mathbb Z/2*\\mathbb Z/3$, an infinite group, while the coproduct in $\\mathbf{Set}$ is the disjoint union with $2+3=5$ elements: $U(\\mathbb Z/2*\\mathbb Z/3)\\ne U(\\mathbb Z/2)\\sqcup U(\\mathbb Z/3)$.",
        "**Free functor preserves coproducts.** $F(X\\sqcup Y)=F(X)*F(Y)$: a homomorphism out of $F(X\\sqcup Y)$ to $H$ is a function $X\\sqcup Y\\to UH$, i.e. a pair of functions $X\\to UH$, $Y\\to UH$, i.e. a pair of homomorphisms $F(X)\\to H$, $F(Y)\\to H$, i.e. a homomorphism $F(X)*F(Y)\\to H$. So $F(\\{a,b\\})=F(\\{a\\})*F(\\{b\\})=\\mathbb Z*\\mathbb Z$.",
        "**Monad of lists.** $T(X)=X^*$ (finite lists). $\\eta(x)=[x]$ and $\\mu:T^2X\\to TX$ flattens $[[1,2],[3]]\\mapsto[1,2,3]$; the unit and associativity laws are the laws of lists. The algebras $TA\\to A$ are monoids: $[a,b]\\mapsto ab$.",
      ],
      example: [
        "**Algebra and topology.** Free objects (free groups, polynomial rings, free modules), completions and localizations, abelianization, sheafification, the Stone-Cech compactification and geometric realization/singular complex are all left adjoints; forgetful functors and Hom functors are right adjoints.",
        "**Logic and computer science.** Quantifiers are adjoints to substitution ($\\exists\\dashv\\text{weakening}\\dashv\\forall$, Lawvere); currying is the tensor-Hom adjunction; monads package effects (state, exceptions, IO) in functional languages like Haskell.",
        "**Order theory and analysis.** Galois connections appear in closure operators, abstract interpretation (abstraction and concretization form a Galois connection), formal concept analysis and Legendre duality.",
      ],
      mistakes: [
        "Confusing left and right: left adjoints are the 'free' constructions and preserve colimits; right adjoints preserve limits. The forgetful functor is a right adjoint.",
        "Expecting every functor to have an adjoint. A functor that fails to preserve limits (or colimits) cannot be a right (left) adjoint.",
        "Mixing the hom-set direction: $\\operatorname{Hom}(FA,B)\\cong\\operatorname{Hom}(A,GB)$, with $F$ on the left of the hom on the left-hand side.",
        "Forgetting naturality of the bijection; an unnatural bijection of hom-sets does not make an adjunction.",
        "Assuming $U$ preserves coproducts because it preserves products.",
      ],
      formulas: [
        "$F\\dashv G$: $\\operatorname{Hom}(FA,B)\\cong\\operatorname{Hom}(A,GB)$ natural; unit $\\eta:1\\Rightarrow GF$, counit $\\varepsilon:FG\\Rightarrow1$",
        "triangle identities: $G\\varepsilon\\circ\\eta G=1_G$, $\\varepsilon F\\circ F\\eta=1_F$",
        "$-\\otimes B\\dashv\\operatorname{Hom}(B,-)$; $-\\times B\\dashv(-)^B$; free $\\dashv$ forgetful",
        "right adjoints preserve limits; left adjoints preserve colimits",
        "Galois connection: $F(a)\\le b\\iff a\\le G(b)$; monad $T=GF$",
      ],
      deep: {
        intro: [
          "**Monadicity and Beck's theorem.** The comparison functor from $\\mathcal D$ to the category of algebras of the monad $GF$ is an equivalence iff $G$ creates certain coequalizers (Beck's monadicity theorem): $\\mathbf{Grp},\\mathbf{Ring},\\mathbf{Vect}$ are monadic over $\\mathbf{Set}$, while $\\mathbf{Top}\\to\\mathbf{Set}$ is not. Monads give a categorical definition of an algebraic theory.",
          "**Kan extensions.** Every adjunction, limit, colimit and universal construction is a Kan extension: the left Kan extension of $F:\\mathcal A\\to\\mathcal C$ along $K:\\mathcal A\\to\\mathcal B$ is the best functor $\\mathcal B\\to\\mathcal C$ extending $F$ (left adjoint to precomposition with $K$). 'All concepts are Kan extensions' (Mac Lane).",
          "**Derived functors as adjoint derivatives.** Total derived functors of an adjoint pair on model categories (left Quillen and right Quillen functors) form derived adjunctions, such as $\\otimes^L\\dashv R\\operatorname{Hom}$ on derived categories, extending tensor-Hom to homological algebra.",
        ],
        key: [
          "**Monadicity:** algebras over $GF$ recover algebraic categories over $\\mathbf{Set}$.",
          "**Kan extensions** unify limits, colimits and adjoints.",
          "**Derived adjunction:** $\\otimes^L\\dashv R\\operatorname{Hom}$.",
        ],
        example: [
          "**Monadic.** $\\mathbf{Grp}\\simeq$ algebras of the free group monad on $\\mathbf{Set}$.",
          "**Not monadic.** $\\mathbf{Top}\\to\\mathbf{Set}$ has both adjoints but is not monadic because the structure is a topology, not an algebraic operation.",
          "**Left Kan extension.** The colimit of a diagram is the left Kan extension along $\\mathcal A\\to1$.",
        ],
        mistakes: [
          "Believing every adjoint pair is monadic.",
          "Confusing the monad of an adjunction with the comonad $FG$.",
          "Treating Kan extensions as optional (they unify the subject).",
        ],
        formulas: [
          "$T=GF$ monad: $\\eta:1\\to T$, $\\mu=G\\varepsilon F:T^2\\to T$",
          "$\\operatorname{Lan}_K\\dashv K^*$ (precomposition)",
          "$\\otimes^L\\dashv R\\operatorname{Hom}$",
        ],
      },
      quiz: [
        mc("Basics", "$F\\dashv G$ means there is a natural bijection", "$\\operatorname{Hom}(FA,B)\\cong\\operatorname{Hom}(A,GB)$", ["$\\operatorname{Hom}(A,B)\\cong\\operatorname{Hom}(FA,GB)$", "$F(A)\\cong G(A)$", "$\\operatorname{Hom}(A,FB)\\cong\\operatorname{Hom}(GA,B)$"], "$F$ is the left adjoint."),
        mc("Basics", "The free group functor $F:\\mathbf{Set}\\to\\mathbf{Grp}$ is", "left adjoint to the forgetful functor", ["right adjoint to the forgetful functor", "an equivalence", "its own inverse"], "Homomorphisms out of $F(X)$ are functions out of $X$."),
        mc("Key ideas", "The tensor-Hom adjunction is", "$\\operatorname{Hom}(A\\otimes B,C)\\cong\\operatorname{Hom}(A,\\operatorname{Hom}(B,C))$", ["$A\\otimes B\\cong B\\otimes A$", "$\\operatorname{Hom}(A,C)\\otimes B\\cong\\operatorname{Hom}(A,B\\otimes C)$", "$A\\otimes\\operatorname{Hom}\\cong A$"], "Currying."),
        mc("Key ideas", "Left adjoints preserve", "colimits", ["limits", "monomorphisms only", "nothing"], "E.g. free functors send disjoint unions to free products."),
        mc("Worked examples", "The number of homomorphisms $F_2\\to S_3$ is", "$36$", ["$6$", "$12$", "$18$"], "$6^2$ choices of images of the generators."),
        mc("Worked examples", "$\\lceil x\\rceil\\le n\\iff x\\le n$ shows that ceiling is", "left adjoint to the inclusion $\\mathbb Z\\to\\mathbb R$", ["right adjoint to the inclusion", "an equivalence", "not order-preserving"], "A Galois connection."),
        mc("Worked examples", "The forgetful functor $\\mathbf{Grp}\\to\\mathbf{Set}$ preserves", "products but not coproducts", ["coproducts but not products", "neither", "both"], "$\\mathbb Z/2*\\mathbb Z/3$ is infinite."),
        mc("Theory and proofs", "Right adjoints preserve limits because", "$\\operatorname{Hom}(A,GL)\\cong\\operatorname{Hom}(FA,L)\\cong\\lim\\operatorname{Hom}(FA,D_i)$", ["they are exact", "they are faithful", "they are bijective on objects"], "Then Yoneda identifies $GL$."),
        mc("Theory and proofs", "The unit $\\eta_A$ is obtained from the bijection as", "$\\varphi(1_{FA}):A\\to GFA$", ["$\\varphi(1_A)$", "$F(1_A)$", "$\\varphi^{-1}(1_{GB})$"], "The counit is $\\varphi^{-1}(1_{GB})$."),
        mc("Theory and proofs", "Adjoints are unique up to", "natural isomorphism (by Yoneda)", ["equality", "nothing", "isomorphism of categories only"], "Two left adjoints agree."),
        mc("Common mistakes", "A functor that does not preserve products cannot be", "a right adjoint", ["a left adjoint", "faithful", "an equivalence only"], "Right adjoints preserve limits."),
        mc("Common mistakes", "In $\\operatorname{Hom}(FA,B)\\cong\\operatorname{Hom}(A,GB)$, the left adjoint is", "$F$, applied to the source", ["$G$", "both", "neither"], "Free constructions are left adjoints.", true),
        mc("Common mistakes", "The abelianization functor is", "left adjoint to the inclusion $\\mathbf{Ab}\\to\\mathbf{Grp}$", ["right adjoint to the inclusion", "the inclusion itself", "an equivalence"], "Maps into abelian groups factor through $G/[G,G]$."),
        mc("Quick reference", "The monad of the free/forgetful adjunction on $\\mathbf{Set}\\to\\mathbf{Mon}$ is", "the list monad ($\\mu$ flattens lists of lists)", ["the power set monad", "the identity monad", "the maybe monad"], "Its algebras are monoids."),
        mc("Quick reference", "In programming, currying corresponds to", "the product-exponential adjunction $-\\times B\\dashv(-)^B$", ["the free-forgetful adjunction", "a monad only", "an equivalence"], "`(A,B)->C` vs `A->B->C`."),
      ],
    },
    {
      id: "limits-and-colimits-products-coproducts-equalizers-pullbacks-pushouts-and-universal-properties",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Limits and Colimits: Products, Coproducts, Equalizers, Pullbacks, Pushouts and Universal Properties",
      keywords: ["limit and colimit as universal cones and cocones", "product and coproduct in set grp ab and top", "pullback fiber product of sets example", "pushout gluing of spaces and amalgamated product", "equalizer and coequalizer kernel and cokernel", "terminal and initial objects and zero object", "free product versus direct sum as coproduct", "inverse limit z p as limit of z mod p n", "direct limit prufer group as colimit of z mod p n", "complete and cocomplete categories", "biproduct in abelian groups", "disjoint union is the coproduct in sets and top"],
      intro: [
        "Many constructions in mathematics, such as products, intersections, kernels, fiber products, disjoint unions, quotients and gluing, are instances of one idea: a **limit** or a **colimit**, an object characterized by a **universal property** with respect to a diagram. A limit is the best object **mapping to** a diagram (compatibly with all its arrows); a colimit is the best object **receiving** maps from it. The cartesian product, the kernel and the pullback are limits; the disjoint union, the cokernel and the pushout (gluing) are colimits.",
        "Seeing them as limits and colimits explains why the same universal property works in $\\mathbf{Set}$, $\\mathbf{Grp}$, $\\mathbf{Top}$ and $\\mathbf{Vect}$, even though the concrete constructions differ (the coproduct is a disjoint union of sets, a free product of groups and a direct sum of vector spaces). It also gives the framework for **preservation**: right adjoints preserve limits, left adjoints preserve colimits, and exact functors preserve finite limits and colimits.",
        "This guide defines limits and colimits through the basic shapes (products, equalizers, pullbacks and their duals), computes them in standard categories, introduces inverse and direct limits, and explains completeness and preservation.",
      ],
      key: [
        "**Cones and limits.** For a diagram $D:J\\to\\mathcal C$, a **cone** is an object $L$ with morphisms $L\\to D_j$ commuting with the diagram. A **limit** is a universal cone: every other cone factors uniquely through it. A **colimit** is the dual: a universal cocone, with maps $D_j\\to C$.",
        "**Terminal and initial objects.** The limit of the empty diagram is the **terminal** object $1$ (unique map from every object): a singleton in $\\mathbf{Set}$ and $\\mathbf{Top}$, the trivial group in $\\mathbf{Grp}$. The colimit of the empty diagram is the **initial** object: $\\emptyset$ in $\\mathbf{Set}$ and $\\mathbf{Top}$, the trivial group in $\\mathbf{Grp}$ (so $\\mathbf{Grp}$ and $\\mathbf{Ab}$ have a **zero object**, both initial and terminal).",
        "**Products and coproducts.** The product $A\\times B$ has projections $\\pi_A,\\pi_B$ and the universal property $\\operatorname{Hom}(X,A\\times B)\\cong\\operatorname{Hom}(X,A)\\times\\operatorname{Hom}(X,B)$; the coproduct $A\\sqcup B$ has injections with $\\operatorname{Hom}(A\\sqcup B,X)\\cong\\operatorname{Hom}(A,X)\\times\\operatorname{Hom}(B,X)$. Concretely: product $=$ cartesian product (in $\\mathbf{Set},\\mathbf{Grp},\\mathbf{Top}$ with the product topology), coproduct $=$ disjoint union in $\\mathbf{Set}$ and $\\mathbf{Top}$, **free product** $G*H$ in $\\mathbf{Grp}$, **direct sum** in $\\mathbf{Ab}$ and $\\mathbf{Vect}$ (where finite product and coproduct coincide: a **biproduct**).",
        "**Equalizers and coequalizers.** The equalizer of $f,g:A\\to B$ is $\\{a:f(a)=g(a)\\}\\hookrightarrow A$ (a limit); the **kernel** of a homomorphism $f$ is the equalizer of $f$ and the zero map. The coequalizer is the quotient $B/\\sim$ by the relation generated by $f(a)\\sim g(a)$; the **cokernel** $B/\\operatorname{im}f$ is the coequalizer of $f$ and $0$. Equalizers in $\\mathbf{Top}$ carry the subspace topology.",
        "**Pullbacks.** The pullback (fiber product) of $f:A\\to C$ and $g:B\\to C$ is $A\\times_CB=\\{(a,b):f(a)=g(b)\\}$ with projections; in $\\mathbf{Set}$ its size is $\\sum_{c}|f^{-1}(c)||g^{-1}(c)|$. Example: $f:\\{1,2,3\\}\\to\\{a,b\\}$ with $1,2\\mapsto a$, $3\\mapsto b$ and $g:\\{4,5\\}\\to\\{a,b\\}$ with $4\\mapsto a$, $5\\mapsto b$ has pullback $\\{(1,4),(2,4),(3,5)\\}$ of size $2\\cdot1+1\\cdot1=3$. Preimage $f^{-1}(U)$ is the pullback along the inclusion $U\\hookrightarrow C$; the intersection $A\\cap B$ is the pullback of two inclusions.",
        "**Pushouts.** The pushout of $f:C\\to A$ and $g:C\\to B$ glues $A$ and $B$ along $C$: $A\\sqcup_CB=(A\\sqcup B)/(f(c)\\sim g(c))$. In $\\mathbf{Top}$: gluing two discs along their boundary circle, $D^2\\sqcup_{S^1}D^2=S^2$; attaching a cell is a pushout. In $\\mathbf{Grp}$: the **amalgamated free product** $G*_CH$, the group version of Seifert-van Kampen ($\\pi_1(X\\cup Y)=\\pi_1X*_{\\pi_1(X\\cap Y)}\\pi_1Y$).",
        "**Inverse and direct limits.** A limit over a chain $\\cdots\\to A_2\\to A_1$ is an **inverse limit**: $\\mathbb Z_p=\\varprojlim\\mathbb Z/p^n$ (compatible sequences), $k[[x]]=\\varprojlim k[x]/(x^n)$. A colimit over $A_1\\to A_2\\to\\cdots$ is a **direct limit**: $\\mathbb Z[\\frac1p]/\\mathbb Z=\\varinjlim\\mathbb Z/p^n$ (the Pruefer group $\\mathbb Z(p^\\infty)$), $\\mathbb Q=\\varinjlim\\mathbb Z\\xrightarrow{2}\\mathbb Z\\xrightarrow{3}\\mathbb Z\\to\\cdots$-type systems, and $S^\\infty=\\varinjlim S^n$.",
        "**Complete and cocomplete.** A category is **complete** if it has all small limits (equivalently, products and equalizers), **cocomplete** if it has all small colimits. $\\mathbf{Set},\\mathbf{Grp},\\mathbf{Ab},\\mathbf{Ring},\\mathbf{Top},\\mathbf{Vect}$ are both; the category of finite sets is only finitely complete and cocomplete. Pullbacks and a terminal object give all finite limits.",
        "**Preservation.** A functor **preserves** a limit if it sends the limit cone to a limit cone. $\\operatorname{Hom}(A,-)$ preserves all limits; the forgetful functor $\\mathbf{Grp}\\to\\mathbf{Set}$ preserves limits (product, kernels) but not colimits; $-\\otimes B$ preserves colimits (it is right exact, $\\otimes$ commutes with direct sums), not limits. A functor preserving finite limits and finite colimits is **exact**.",
      ],
      theory: [
        "**Uniqueness of limits.** If $L,L'$ are both limits of $D$, the universal properties give maps $L\\to L'$ and $L'\\to L$ whose composites are the identity (by uniqueness of factorization through the universal cone), so $L\\cong L'$ uniquely. All universal constructions are defined up to unique isomorphism.",
        "**Constructing limits.** Every limit is built from products and equalizers: $\\lim D=\\{(x_j)\\in\\prod_jD_j:D(u)x_j=x_{j'}\\text{ for each arrow }u:j\\to j'\\}$, the equalizer of two maps $\\prod_jD_j\\rightrightarrows\\prod_{u:j\\to j'}D_{j'}$. Dually colimits are built from coproducts and coequalizers. So a category with products and equalizers is complete.",
        "**Pullbacks from products and equalizers.** $A\\times_CB$ is the equalizer of $A\\times B\\rightrightarrows C$ given by $(a,b)\\mapsto f(a)$ and $(a,b)\\mapsto g(b)$. A category with a terminal object and pullbacks has finite products ($A\\times B=A\\times_1B$) and equalizers.",
        "**Limits commute with limits, colimits with colimits.** Limits commute with limits (products commute with products, kernels with products); in $\\mathbf{Set}$ filtered colimits commute with finite limits (e.g. direct limits of groups are exact), but infinite products do not commute with direct limits: $\\varinjlim\\prod\\ne\\prod\\varinjlim$ in general.",
        "**Free product as coproduct.** A homomorphism $G*H\\to K$ is determined freely by homomorphisms $G\\to K$ and $H\\to K$ (on a reduced word $g_1h_1g_2\\ldots$, apply each factor), so the free product satisfies the coproduct universal property. For abelian groups the coproduct is smaller: $G\\oplus H=G*H/[G,H]$.",
      ],
      proofs: [
        "**Pullback of finite sets.** $f:\\{1,2,3\\}\\to\\{a,b\\}$, $f(1)=f(2)=a$, $f(3)=b$ and $g:\\{4,5\\}\\to\\{a,b\\}$, $g(4)=a$, $g(5)=b$. Pairs with $f(x)=g(y)$: over $a$: $x\\in\\{1,2\\}$, $y=4$ giving $(1,4),(2,4)$; over $b$: $x=3$, $y=5$ giving $(3,5)$. Total $3=2\\cdot1+1\\cdot1$. The sum $\\sum_c|f^{-1}(c)||g^{-1}(c)|$ always counts the pullback, generalizing the product ($C=1$: $|A||B|$).",
        "**Pullback of squaring with itself.** $f:\\mathbb R\\to\\mathbb R$, $f(x)=x^2$. The pullback $\\mathbb R\\times_{\\mathbb R}\\mathbb R=\\{(x,y):x^2=y^2\\}=\\{y=x\\}\\cup\\{y=-x\\}$, two crossing lines, the fiber product of the double cover with itself; it contains the diagonal as the copy corresponding to the identity.",
        "**Free product $\\mathbb Z/2*\\mathbb Z/3$.** Elements are reduced words alternating nontrivial elements $a$ (order $2$) and $b^{\\pm1}$ (order $3$): $1,a,b,b^2,ab,ab^2,ba,\\ldots$. It is infinite, isomorphic to $PSL_2(\\mathbb Z)$; its abelianization is the direct sum $\\mathbb Z/2\\oplus\\mathbb Z/3=\\mathbb Z/6$ (coproduct in $\\mathbf{Ab}$). The coproduct in $\\mathbf{Set}$ of the underlying sets has $2+3=5$ elements, not equal to $U(\\mathbb Z/2*\\mathbb Z/3)$.",
        "**The $p$-adic integers as an inverse limit.** $\\mathbb Z_p=\\varprojlim\\mathbb Z/p^n$: an element is a sequence $(a_n)$ with $a_n\\in\\mathbb Z/p^n$ and $a_{n+1}\\equiv a_n\\bmod p^n$. For $p=3$ the sequence $(1,4,13,40,\\dots)$ ($a_n=\\frac{3^n-1}2$) is compatible and represents $-\\frac12$ ($=1+3+9+\\cdots$ as $-\\frac12(3-1)\\cdots$): $\\sum3^k=\\frac1{1-3}=-\\frac12$.",
        "**The Pruefer group as a direct limit.** $\\mathbb Z/p\\hookrightarrow\\mathbb Z/p^2\\hookrightarrow\\mathbb Z/p^3\\cdots$ via multiplication by $p$; the colimit is $\\mathbb Z(p^\\infty)=\\{\\frac a{p^n}\\}/\\mathbb Z\\subset\\mathbb Q/\\mathbb Z$, an infinite abelian $p$-group in which every element is divisible by $p$ and every proper subgroup is finite. $\\mathbb Q/\\mathbb Z=\\bigoplus_p\\mathbb Z(p^\\infty)$.",
        "**$S^2$ as a pushout.** $D^2\\leftarrow S^1\\to D^2$ (both maps the boundary inclusion) has pushout $D^2\\cup_{S^1}D^2=S^2$ (upper and lower hemispheres). Seifert-van Kampen gives $\\pi_1(S^2)=1*_{\\pi_1(S^1)}1$ with $\\pi_1(S^1)=\\mathbb Z\\to1$: the amalgamated product of trivial groups is trivial. The torus $T^2=$ pushout of $S^1\\vee S^1\\leftarrow S^1\\to D^2$.",
      ],
      example: [
        "**Algebra and geometry.** Kernels, intersections and fiber products (limits) define subvarieties and schemes; gluing local pieces along overlaps is a colimit (pushouts of open sets give manifolds and schemes); $p$-adic numbers, formal power series and profinite groups are inverse limits.",
        "**Topology.** CW complexes are colimits of skeleta; the quotient and attaching constructions are pushouts; Seifert-van Kampen computes $\\pi_1$ of a pushout; homotopy limits and colimits refine ordinary ones in homotopy theory.",
        "**Databases and programming.** Joins are pullbacks (fiber products over a key), merging record schemas along common fields is a pushout; type theory interprets products and sum types (coproducts) as limits and colimits, and tuples versus tagged unions are product and coproduct.",
      ],
      mistakes: [
        "Thinking the coproduct is always the disjoint union. It is in $\\mathbf{Set}$ and $\\mathbf{Top}$ but a free product in $\\mathbf{Grp}$ and a direct sum in $\\mathbf{Ab}$ and $\\mathbf{Vect}$.",
        "Confusing limits and colimits: limits map **into** the diagram (products, kernels, pullbacks), colimits receive maps **from** it (coproducts, cokernels, pushouts).",
        "Assuming the forgetful functor preserves all colimits. It preserves limits but not coproducts ($U(G*H)\\ne UG\\sqcup UH$).",
        "Forgetting compatibility: the elements of a limit are families compatible with the diagram arrows, not arbitrary families.",
        "Treating pushouts as plain unions. The gluing identifies $f(c)\\sim g(c)$ and the result is a quotient of the disjoint union.",
      ],
      formulas: [
        "$\\operatorname{Hom}(X,\\lim D)\\cong\\lim\\operatorname{Hom}(X,D_j)$; $\\operatorname{Hom}(\\operatorname{colim}D,X)\\cong\\lim\\operatorname{Hom}(D_j,X)$",
        "$A\\times_CB=\\{(a,b):f(a)=g(b)\\}$; $|A\\times_CB|=\\sum_c|f^{-1}c||g^{-1}c|$",
        "$A\\sqcup_CB=(A\\sqcup B)/(f(c)\\sim g(c))$; $\\ker f=\\operatorname{eq}(f,0)$, $\\operatorname{coker}f=\\operatorname{coeq}(f,0)$",
        "coproduct: $\\sqcup$ (Set, Top), $*$ (Grp), $\\oplus$ (Ab, Vect)",
        "$\\mathbb Z_p=\\varprojlim\\mathbb Z/p^n$; $\\mathbb Z(p^\\infty)=\\varinjlim\\mathbb Z/p^n$",
      ],
      deep: {
        intro: [
          "**Filtered colimits and exactness.** Filtered (directed) colimits commute with finite limits in $\\mathbf{Set}$ and in module categories, which makes direct limits of exact sequences exact and underlies that localization $S^{-1}$ (a filtered colimit) is exact. Inverse limits are only left exact (Mittag-Leffler controls $\\varprojlim^1$).",
          "**Homotopy limits and colimits.** Ordinary limits and colimits are not invariant under homotopy equivalence of diagrams; homotopy limits and colimits (derived versions, with a bar-construction model) fix this, e.g. the homotopy pushout of $D^n\\leftarrow S^{n-1}\\to\\mathrm{pt}$ is $S^n$ and Mayer-Vietoris is the exactness of a homotopy pushout.",
          "**Ends, coends and Kan extensions.** Limits and colimits over a category $J$ are right and left Kan extensions along $J\\to1$; ends and coends generalize them to functors of mixed variance and give the formulas for natural transformations and tensor products of functors.",
        ],
        key: [
          "**Filtered colimits** commute with finite limits; inverse limits are not right exact ($\\varprojlim^1$).",
          "**Homotopy (co)limits** are homotopy-invariant versions; Mayer-Vietoris follows.",
          "**Ends and coends** generalize limits to mixed variance.",
        ],
        example: [
          "**Mittag-Leffler failure.** $\\varprojlim^1$ of $\\cdots\\to\\mathbb Z\\xrightarrow p\\mathbb Z\\xrightarrow p\\mathbb Z$ is $\\mathbb Z_p/\\mathbb Z\\ne0$.",
          "**Homotopy pushout.** The homotopy pushout of $\\mathrm{pt}\\leftarrow S^{n-1}\\to\\mathrm{pt}$ is the suspension $S^n$ (the ordinary pushout is a point).",
          "**End.** $\\operatorname{Nat}(F,G)=\\int_A\\operatorname{Hom}(FA,GA)$ is an end.",
        ],
        mistakes: [
          "Assuming inverse limits preserve surjections.",
          "Using ordinary pushouts where homotopy pushouts are needed.",
          "Confusing ends with limits over the same category.",
        ],
        formulas: [
          "$\\varprojlim$ left exact; $\\varinjlim$ exact on filtered systems",
          "$\\operatorname{Nat}(F,G)=\\int_A\\operatorname{Hom}(FA,GA)$",
          "$\\operatorname{hocolim}(\\mathrm{pt}\\leftarrow S^{n-1}\\to\\mathrm{pt})\\simeq S^n$",
        ],
      },
      quiz: [
        mc("Basics", "A limit of a diagram is", "a universal cone over the diagram", ["a universal cocone", "a quotient", "the largest object"], "Every other cone factors uniquely through it."),
        mc("Basics", "The coproduct in the category of groups is", "the free product", ["the direct product", "the disjoint union of sets", "the direct sum"], "$G*H$."),
        mc("Key ideas", "The pullback of $f:A\\to C$ and $g:B\\to C$ in $\\mathbf{Set}$ is", "$\\{(a,b):f(a)=g(b)\\}$", ["$A\\sqcup B$", "$A\\cup B$", "$A\\times B$ always"], "The fiber product."),
        mc("Key ideas", "The kernel of a homomorphism $f$ is the equalizer of $f$ and", "the zero map", ["the identity", "$f^{-1}$", "the inclusion"], "A limit."),
        mc("Worked examples", "In the finite set example $f:\\{1,2,3\\}\\to\\{a,b\\}$, $g:\\{4,5\\}\\to\\{a,b\\}$ the pullback has size", "$3$", ["$5$", "$6$", "$2$"], "$2\\cdot1+1\\cdot1$."),
        mc("Worked examples", "$D^2\\sqcup_{S^1}D^2$ (gluing along the boundary) is", "the sphere $S^2$", ["the torus", "a disc", "the projective plane"], "A pushout in $\\mathbf{Top}$."),
        mc("Worked examples", "The $p$-adic integers are an inverse limit of", "$\\mathbb Z/p^n$", ["$\\mathbb Z[\\frac1p]$", "$p^n\\mathbb Z$", "$\\mathbb Z/p$ only"], "Compatible sequences."),
        mc("Theory and proofs", "Every limit can be constructed from", "products and equalizers", ["pushouts only", "coproducts", "monomorphisms"], "$\\lim D$ is an equalizer of two products."),
        mc("Theory and proofs", "Limits are unique up to", "unique isomorphism", ["equality", "nothing", "homotopy only"], "From the universal property."),
        mc("Theory and proofs", "The free product satisfies the coproduct property because", "a map out of $G*H$ is a pair of maps $G\\to K$, $H\\to K$", ["it is abelian", "it is finite", "it is a quotient of $G\\times H$"], "Homomorphisms on reduced words."),
        mc("Common mistakes", "The forgetful functor $\\mathbf{Grp}\\to\\mathbf{Set}$", "preserves products but not coproducts", ["preserves coproducts but not products", "preserves neither", "is an equivalence"], "$\\mathbb Z/2*\\mathbb Z/3$ is infinite."),
        mc("Common mistakes", "In $\\mathbf{Ab}$ the finite coproduct and product", "coincide (a biproduct)", ["differ always", "are both empty", "are free products"], "The direct sum."),
        mc("Common mistakes", "Colimits receive maps from the diagram, so they include", "coproducts, cokernels and pushouts", ["products, kernels and pullbacks", "only limits", "monomorphisms"], "Limits map into the diagram."),
        mc("Quick reference", "$\\mathbb Z(p^\\infty)$ is the direct limit of", "$\\mathbb Z/p\\to\\mathbb Z/p^2\\to\\mathbb Z/p^3\\to\\cdots$", ["$\\mathbb Z\\to\\mathbb Z\\to\\cdots$", "$\\mathbb Z/p^n$ with projections", "$p^n\\mathbb Z$"], "The Pruefer group."),
        mc("Quick reference", "Seifert-van Kampen says $\\pi_1$ of a union is", "an amalgamated free product (a pushout of groups)", ["a direct product", "a direct sum", "always trivial"], "$\\pi_1X*_{\\pi_1(X\\cap Y)}\\pi_1Y$."),
      ],
    },
  );

  // ---- Categories: the naturality square; the two projections X^2 -> X by Yoneda. ----
  const naturalitySquare = (() => {
    const bx = [60, 200]; const by = [50, 120];
    let inner = text(240, 14, "naturality square: G(f) o eta_A = eta_B o F(f)", label("fg-ta", "middle", 12));
    inner += text(bx[0], by[0], "F(A)", label("fg-t", "middle", 14)) + text(bx[1], by[0], "F(B)", label("fg-t", "middle", 14)) + text(bx[0], by[1], "G(A)", label("fg-t", "middle", 14)) + text(bx[1], by[1], "G(B)", label("fg-t", "middle", 14));
    inner += arrow(bx[0] + 26, by[0] - 5, bx[1] - 26, by[0] - 5, "fg-a") + text((bx[0] + bx[1]) / 2, by[0] - 12, "F(f)", label("fg-ta", "middle", 10));
    inner += arrow(bx[0] + 26, by[1] - 5, bx[1] - 26, by[1] - 5, "fg-a") + text((bx[0] + bx[1]) / 2, by[1] + 14, "G(f)", label("fg-ta", "middle", 10));
    inner += arrow(bx[0], by[0] + 10, bx[0], by[1] - 18, "fg-b") + text(bx[0] - 12, 88, "eta_A", label("fg-tb", "end", 10));
    inner += arrow(bx[1], by[0] + 10, bx[1], by[1] - 18, "fg-b") + text(bx[1] + 12, 88, "eta_B", label("fg-tb", "start", 10));
    inner += text(350, 56, "both routes agree for", label("fg-t", "middle", 10)) + text(350, 70, "every morphism f: A to B", label("fg-t", "middle", 10)) + text(350, 98, "V to V** is natural;", label("fg-tc", "middle", 10)) + text(350, 112, "V to V* is not", label("fg-tc", "middle", 10)) + text(350, 138, "(needs a basis)", label("fg-tc", "middle", 10));
    return FG.svg(inner, "A commutative square with F of A and F of B on top, G of A and G of B below, horizontal arrows F of f and G of f, and vertical arrows eta A and eta B: the naturality condition of a natural transformation, which says that going right then down equals going down then right for every morphism f; the map from V to its double dual is natural, the map from V to its dual is not", { w: 480, h: 176 });
  })();
  const yonedaProjections = (() => {
    let inner = text(240, 14, "Yoneda in Set: Nat(Hom(2,-), Hom(1,-)) = Hom(1,2) = 2 elements", label("fg-ta", "middle", 12));
    inner += rect(30, 40, 130, 30, "fg-fill-a", 4) + text(95, 60, "X x X  (pairs)", label("fg-t", "middle", 12));
    inner += arrow(164, 48, 240, 48, "fg-a") + text(202, 40, "first", label("fg-ta", "middle", 10)) + arrow(164, 62, 240, 62, "fg-b") + text(202, 80, "second", label("fg-tb", "middle", 10));
    inner += rect(244, 40, 70, 30, "fg-fill-b", 4) + text(279, 60, "X", label("fg-t", "middle", 12));
    inner += text(400, 52, "the two", label("fg-t", "middle", 10)) + text(400, 66, "projections", label("fg-t", "middle", 10));
    inner += rect(30, 100, 70, 30, "fg-fill-b", 4) + text(65, 120, "X", label("fg-t", "middle", 12)) + arrow(104, 115, 180, 115, "fg-c") + text(142, 108, "diagonal", label("fg-tc", "middle", 10)) + rect(184, 100, 130, 30, "fg-fill-a", 4) + text(249, 120, "X x X", label("fg-t", "middle", 12));
    inner += text(400, 112, "only one:", label("fg-t", "middle", 10)) + text(400, 126, "|Hom(2,1)| = 1", label("fg-tc", "middle", 10));
    inner += text(240, 160, "natural maps are determined by where the identity goes", label("fg-tm", "middle", 10));
    return FG.svg(inner, "Two arrow diagrams: the cartesian square of a set X mapping to X by exactly two natural transformations, the first and second projections, as the Yoneda lemma predicts since there are two morphisms from a one-point set to a two-point set; and X mapping to X squared by exactly one natural transformation, the diagonal, since there is one morphism from a two-point set to a one-point set", { w: 480, h: 176 });
  })();
  FIGURES["categories-functors-and-natural-transformations-yoneda-lemma-equivalence-of-categories"] = [
    { section: "Key ideas", caption: "A natural transformation is a family of maps making every such square commute.", svg: naturalitySquare },
    { section: "Worked examples", caption: "Yoneda counts the natural maps: two projections out of X squared, one diagonal into it.", svg: yonedaProjections },
  ];

  // ---- Adjunctions: free and forgetful with Hom-set bijection; floor and ceiling on the real line. ----
  const freeForget = (() => {
    let inner = text(240, 14, "free group F is left adjoint to the forgetful functor U", label("fg-ta", "middle", 12));
    inner += rect(30, 40, 130, 28, "fg-fill-a", 4) + text(95, 58, "F(X) free group", label("fg-t", "middle", 11)) + arrow(164, 54, 250, 54, "fg-a") + text(207, 46, "homomorphism", label("fg-ta", "middle", 9)) + rect(254, 40, 90, 28, "fg-fill-b", 4) + text(299, 58, "H a group", label("fg-t", "middle", 11));
    inner += text(240, 92, "=  (natural bijection)", label("fg-tc", "middle", 11));
    inner += rect(30, 104, 130, 28, "fg-fill-a", 4) + text(95, 122, "X a set", label("fg-t", "middle", 11)) + arrow(164, 118, 250, 118, "fg-b") + text(207, 110, "function", label("fg-tb", "middle", 9)) + rect(254, 104, 90, 28, "fg-fill-b", 4) + text(299, 122, "U(H) a set", label("fg-t", "middle", 11));
    inner += text(410, 54, "F_2 to S_3:", label("fg-t", "middle", 10)) + text(410, 68, "6 x 6 = 36", label("fg-tc", "middle", 11)) + text(410, 112, "functions {a,b} to S_3:", label("fg-t", "middle", 9)) + text(410, 126, "also 36", label("fg-tc", "middle", 11));
    inner += text(240, 160, "a homomorphism out of a free group = a free choice of images of the generators", label("fg-tm", "middle", 10));
    return FG.svg(inner, "Two rows of arrows with a natural bijection between them: homomorphisms from the free group on X to a group H on the top row correspond exactly to functions from the set X to the underlying set of H on the bottom row; for example there are 36 homomorphisms from the free group on two generators to the symmetric group S3, matching the 36 functions from a two-element set to its six elements", { w: 480, h: 176 });
  })();
  const floorCeil = (() => {
    const ox = 40; const oy = 90; const sc = 68;
    let inner = text(240, 14, "ceiling and floor are adjoint to the inclusion of Z in R", label("fg-ta", "middle", 12));
    inner += line(ox, oy, ox + 6 * sc, oy, "fg-axis");
    for (let n = 0; n <= 5; n += 1) { inner += circle(ox + n * sc + 6, oy, 4, "fg-fill-b") + text(ox + n * sc + 6, oy + 18, String(n), label("fg-tm", "middle", 10)); }
    const x = 2.6; const px = ox + x * sc + 6;
    inner += circle(px, oy, 4, "fg-fill-c") + text(px, oy - 12, "x = 2.6", label("fg-tc", "middle", 10));
    inner += arrow(px, oy - 24, ox + 3 * sc + 6, oy - 32, "fg-a") + text(ox + 3 * sc + 6, oy - 40, "ceil(x) = 3", label("fg-ta", "middle", 10));
    inner += arrow(px, oy + 30, ox + 2 * sc + 6, oy + 38, "fg-b") + text(ox + 2 * sc + 6, oy + 50, "floor(x) = 2", label("fg-tb", "middle", 10));
    inner += text(240, 152, "ceil(x) <= n  iff  x <= n          n <= x  iff  n <= floor(x)", label("fg-t", "middle", 11));
    inner += text(240, 170, "a Galois connection = an adjunction between posets", label("fg-tm", "middle", 10));
    return FG.svg(inner, "A real number line with the integers 0 to 5 marked and the point x equal 2.6 in between, with an arrow up to its ceiling 3 and an arrow down to its floor 2; the equivalences ceiling of x at most n if and only if x at most n and n at most x if and only if n at most floor of x show ceiling and floor are the left and right adjoints of the inclusion of the integers in the reals, a Galois connection", { w: 480, h: 176 });
  })();
  FIGURES["adjunctions-free-forgetful-tensor-hom-galois-connections-unit-counit-and-preservation-of-limits"] = [
    { section: "Key ideas", caption: "Homomorphisms out of a free group are the same as functions out of its generating set.", svg: freeForget },
    { section: "Worked examples", caption: "On the real line, ceiling and floor are the two adjoints of the inclusion of the integers.", svg: floorCeil },
  ];

  // ---- Limits: the pullback in Set; the table of products and coproducts. ----
  const pullbackFigure = (() => {
    let inner = text(240, 14, "pullback in Set: pairs with the same image", label("fg-ta", "middle", 12));
    inner += rect(30, 40, 120, 30, "fg-fill-a", 4) + text(90, 60, "(1,4) (2,4) (3,5)", label("fg-t", "middle", 11)) + text(112, 90, "A x_C B: 3 pairs", label("fg-tc", "middle", 10));
    inner += rect(200, 40, 120, 30, "fg-fill-b", 4) + text(260, 60, "B = {4, 5}", label("fg-t", "middle", 11)) + rect(30, 110, 120, 30, "fg-fill-c", 4) + text(90, 130, "A = {1, 2, 3}", label("fg-t", "middle", 11)) + rect(200, 110, 120, 30, "fg-fill-d", 4) + text(260, 130, "C = {a, b}", label("fg-t", "middle", 11));
    inner += arrow(154, 55, 196, 55, "fg-a") + arrow(50, 74, 50, 106, "fg-a") + arrow(154, 125, 196, 125, "fg-b") + arrow(260, 74, 260, 106, "fg-b");
    inner += text(175, 48, "pr", label("fg-tm", "middle", 9)) + text(175, 118, "f", label("fg-tb", "middle", 10)) + text(276, 92, "g", label("fg-tb", "middle", 10));
    inner += text(410, 54, "f: 1,2 to a; 3 to b", label("fg-t", "middle", 9)) + text(410, 68, "g: 4 to a; 5 to b", label("fg-t", "middle", 9)) + text(410, 94, "size = sum over c of", label("fg-t", "middle", 9)) + text(410, 108, "|f^-1 c| |g^-1 c|", label("fg-t", "middle", 9)) + text(410, 124, "= 2*1 + 1*1 = 3", label("fg-tc", "middle", 10));
    return FG.svg(inner, "A pullback square of finite sets: A with elements 1, 2, 3 and B with elements 4 and 5 map to C with elements a and b, and the pullback consists of the three pairs 1,4 and 2,4 and 3,5 with matching images, of size 2 times 1 plus 1 times 1 equal to 3", { w: 480, h: 176 });
  })();
  const coproductTable = (() => {
    const rows = [["Set", "cartesian product", "disjoint union"], ["Top", "product topology", "disjoint union"], ["Grp", "direct product", "free product G * H"], ["Ab, Vect", "direct sum", "direct sum (biproduct)"], ["Ring (comm.)", "direct product", "tensor product A (x) B"]];
    let inner = text(240, 14, "product (limit) and coproduct (colimit) in standard categories", label("fg-ta", "middle", 12));
    ["category", "product", "coproduct"].forEach((h, i) => { inner += text([60, 190, 360][i], 36, h, label("fg-tm", "middle", 11)); });
    inner += line(20, 44, 460, 44, "fg-axis");
    rows.forEach((r, j) => r.forEach((v, i) => { inner += text([60, 190, 360][i], 62 + j * 20, v, label(i === 0 ? "fg-tb" : (j === 2 && i === 2) ? "fg-tc" : "fg-t", "middle", 10)); }));
    inner += text(240, 170, "the universal property is the same; the concrete construction differs", label("fg-tm", "middle", 9));
    return FG.svg(inner, "A table of products and coproducts: in sets the product is the cartesian product and the coproduct the disjoint union; in topological spaces the product topology and the disjoint union; in groups the direct product and the free product; in abelian groups and vector spaces the direct sum for both; in commutative rings the direct product and the tensor product", { w: 480, h: 176 });
  })();
  FIGURES["limits-and-colimits-products-coproducts-equalizers-pullbacks-pushouts-and-universal-properties"] = [
    { section: "Key ideas", caption: "A pullback keeps exactly the pairs that agree after mapping to the base.", svg: pullbackFigure },
    { section: "Worked examples", caption: "The same universal property gives different concrete products and coproducts.", svg: coproductTable },
  ];
})();
