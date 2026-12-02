// Built-in topics (Mathematics, graduate, Algebraic number theory, part 6): class field theory.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "class-field-theory-artin-reciprocity-hilbert-class-field-kronecker-weber-and-the-chebotarev-density-theorem",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Class Field Theory: Artin Reciprocity, the Hilbert Class Field, Kronecker-Weber and the Chebotarev Density Theorem",
      keywords: ["kronecker weber theorem", "frobenius element", "class field theory abelian extensions of number fields", "artin reciprocity law and the artin map", "hilbert class field maximal unramified abelian extension", "ray class group and conductor of an abelian extension", "kronecker weber theorem abelian extensions of the rationals are cyclotomic", "frobenius element of a prime in a galois extension", "chebotarev density theorem", "quadratic reciprocity as a special case of artin reciprocity", "idele class group and the existence theorem", "hilbert class field of q(sqrt -5) is q(i sqrt 5)", "primes represented by a principal binary quadratic form split completely in the hilbert class field", "hilbert twelfth problem and complex multiplication"],
      intro: [
        "Class field theory is the classification of **abelian extensions** of a number field $K$ (Galois extensions with abelian Galois group) in terms of data internal to $K$ itself: groups of ideals modulo equivalences. It is the peak of nineteenth- and early twentieth-century number theory (Kronecker, Weber, Hilbert, Takagi, Artin) and answers questions that look elementary: which primes are of the form $x^2+5y^2$? when is $a$ a square mod $p$?",
        "The central object is the **Artin map**. For an abelian extension $L/K$ and an unramified prime $\\mathfrak p$ of $K$, the **Frobenius element** $\\operatorname{Frob}_{\\mathfrak p}\\in\\operatorname{Gal}(L/K)$ is characterized by $\\operatorname{Frob}_{\\mathfrak p}(x)\\equiv x^{N\\mathfrak p}\\pmod{\\mathfrak P}$. **Artin reciprocity** says that $\\mathfrak p\\mapsto\\operatorname{Frob}_{\\mathfrak p}$ factors through a quotient of the group of ideals by a congruence condition (a **ray class group**), so how a prime behaves in $L$ depends only on which class it lies in. Quadratic reciprocity is the simplest example.",
        "This guide states the reciprocity law and the existence theorem, describes the **Hilbert class field** (the class group becomes a Galois group), proves Kronecker-Weber's statement in the cyclotomic form, works the example $\\mathbb Q(\\sqrt{-5})$ completely, and ends with **Chebotarev's density theorem** for non-abelian extensions.",
      ],
      key: [
        "**Frobenius element.** Let $L/K$ be Galois and $\\mathfrak P\\mid\\mathfrak p$ unramified. $\\operatorname{Frob}_{\\mathfrak P}\\in\\operatorname{Gal}(L/K)$ is the unique element with $\\sigma(x)\\equiv x^{N\\mathfrak p}\\pmod{\\mathfrak P}$ for all $x\\in\\mathcal O_L$; changing $\\mathfrak P$ conjugates it. $\\mathfrak p$ splits completely iff $\\operatorname{Frob}=1$; $f$ is its order. In $\\mathbb Q(\\zeta_n)/\\mathbb Q$: $\\operatorname{Frob}_p=(\\zeta\\mapsto\\zeta^p)$, i.e. $p\\bmod n\\in(\\mathbb Z/n)^\\ast$.",
        "**Artin reciprocity (statement).** If $L/K$ is abelian there is a modulus $\\mathfrak m$ (supported on ramified primes, with infinite places) such that $\\mathfrak p\\mapsto\\operatorname{Frob}_{\\mathfrak p}$ on ideals prime to $\\mathfrak m$ factors through the **ray class group** $\\mathrm{Cl}_{\\mathfrak m}(K)=I^{\\mathfrak m}/P_{\\mathfrak m,1}$ and gives a **surjection** $\\mathrm{Cl}_{\\mathfrak m}(K)\\twoheadrightarrow\\operatorname{Gal}(L/K)$ with kernel the norms $N_{L/K}$ (times principal ideals) (Artin map).",
        "**Existence theorem.** Every finite-index subgroup $H$ with $P_{\\mathfrak m,1}\\subseteq H\\subseteq I^{\\mathfrak m}$ is the kernel of the Artin map of a unique abelian extension $L_H/K$. So abelian extensions of $K$ correspond bijectively (inclusion-reversing) to congruence subgroups: for each modulus $\\mathfrak m$ the **ray class field** $K_{\\mathfrak m}$ with $\\operatorname{Gal}(K_{\\mathfrak m}/K)\\cong\\mathrm{Cl}_{\\mathfrak m}(K)$.",
        "**Kronecker-Weber.** Every finite abelian extension of $\\mathbb Q$ lies in some cyclotomic field $\\mathbb Q(\\zeta_n)$. In class field theory language: the ray class field of $\\mathbb Q$ of modulus $n\\infty$ is $\\mathbb Q(\\zeta_n)$, with $\\mathrm{Cl}_{n\\infty}(\\mathbb Q)=(\\mathbb Z/n)^\\ast$. A prime $p\\nmid n$ splits completely in $\\mathbb Q(\\zeta_n)$ iff $p\\equiv1\\pmod n$.",
        "**Quadratic reciprocity.** $\\mathbb Q(\\sqrt d)\\subset\\mathbb Q(\\zeta_{|D|})$ and the Frobenius of $p$ acts on $\\sqrt d$ by $\\big(\\frac dp\\big)$; this is a character of $(\\mathbb Z/|D|)^\\ast$, so $\\big(\\frac dp\\big)$ depends only on $p\\bmod|D|$: for $d=-5$ ($|D|=20$), $-5$ is a square mod $p$ iff $p\\equiv1,3,7,9\\pmod{20}$.",
        "**Hilbert class field.** The Hilbert class field $H$ of $K$ is the maximal abelian extension unramified at all places (including infinite ones). Then $\\operatorname{Gal}(H/K)\\cong\\operatorname{Cl}(K)$, $[H:K]=h_K$, a prime $\\mathfrak p$ splits completely in $H$ iff $\\mathfrak p$ is principal, and $f(\\mathfrak p)$ is the order of $[\\mathfrak p]$ in $\\operatorname{Cl}$. Every ideal of $K$ becomes principal in $H$ (principal ideal theorem).",
        "**The example $\\mathbb Q(\\sqrt{-5})$.** $h=2$ so $H$ is a quadratic extension of $K=\\mathbb Q(\\sqrt{-5})$: $H=K(i)=\\mathbb Q(i,\\sqrt5)$ (degree $4$ over $\\mathbb Q$, Klein four-group). A prime $p$ is $x^2+5y^2$ iff it splits completely in $H$ iff it splits in both $\\mathbb Q(i)$ and $\\mathbb Q(\\sqrt5)$ iff $p\\equiv1\\pmod4$ and $p\\equiv\\pm1\\pmod5$, i.e. $p\\equiv1,9\\pmod{20}$ ✓ ($29,41,61,89,101$).",
        "**The example $\\mathbb Q(\\sqrt{-23})$.** $h=3$ and $H$ is the splitting field of $x^3-x-1$ (discriminant $-23$), a degree-$6$ extension of $\\mathbb Q$ with group $S_3$. A prime $p$ is represented by $x^2+xy+6y^2$ iff $x^3-x-1$ splits completely mod $p$ (has $3$ roots): $59,101,167,173,211,223,271,\\dots$ (and these are exactly the primes with $3$ roots; others have $0$ or $1$ root).",
        "**Chebotarev density theorem.** For a Galois extension $L/K$ with group $G$ and a conjugacy class $C\\subset G$, the set of primes $\\mathfrak p$ with $\\operatorname{Frob}_{\\mathfrak p}\\in C$ has (Dirichlet) density $\\frac{|C|}{|G|}$. For $x^3-2$ ($G=S_3$): $\\frac16$ of primes split completely ($3$ roots mod $p$), $\\frac12$ have exactly $1$ root, $\\frac13$ have $0$ roots; for primes below $3000$ the observed fractions are $0.159,0.516,0.325$ ✓.",
      ],
      theory: [
        "**Frobenius for abelian extensions.** For $L/K$ abelian, $\\operatorname{Frob}_{\\mathfrak P}$ depends only on $\\mathfrak p$ (conjugation is trivial), giving a homomorphism on the group of ideals prime to the ramified primes. Artin reciprocity identifies its kernel: ideals that are norms from $L$ times principal ideals $(\\alpha)$ with $\\alpha\\equiv1\\bmod^\\ast\\mathfrak m$ (positive at real places in $\\mathfrak m$).",
        "**Computing the index.** $[L:K]=[I^{\\mathfrak m}:P_{\\mathfrak m,1}N(I_L^{\\mathfrak m})]$ (second inequality of global class field theory). The ray class group fits in $1\\to\\mathcal O_K^\\ast/\\mathcal O_{K,\\mathfrak m,1}^\\ast\\to(\\mathcal O_K/\\mathfrak m)^\\ast\\times\\{\\pm1\\}^{\\mathfrak m_\\infty}\\to\\mathrm{Cl}_{\\mathfrak m}(K)\\to\\mathrm{Cl}(K)\\to1$, so its size is $h_K\\cdot\\frac{\\varphi(\\mathfrak m)2^{r}}{[\\mathcal O_K^\\ast:\\mathcal O^\\ast_{K,\\mathfrak m,1}]}$. For $\\mathbb Q$, $\\mathfrak m=n\\infty$: $\\frac{\\varphi(n)\\cdot2}{2}=\\varphi(n)$ ✓.",
        "**Idelic formulation.** The idele group $\\mathbb A_K^\\ast$ and idele class group $C_K=\\mathbb A_K^\\ast/K^\\ast$ give a single reciprocity map $C_K\\to\\operatorname{Gal}(K^{\\mathrm{ab}}/K)$ whose restriction to each completion $K_v^\\ast$ is the local Artin map; finite-index open subgroups of $C_K$ (modulo connected component) correspond to finite abelian extensions. The ray class groups are the finite quotients.",
        "**Local-global compatibility.** The Artin map restricted to $K_{\\mathfrak p}^\\ast$ is the local reciprocity map; for an unramified $\\mathfrak p$ the uniformizer maps to $\\operatorname{Frob}_{\\mathfrak p}$. The product formula for the Hilbert symbol $\\prod_v(a,b)_v=1$ is the statement that the Artin map kills $K^\\ast\\subset\\mathbb A_K^\\ast$ (global reciprocity).",
        "**Why the Hilbert class field has group $\\operatorname{Cl}$.** Modulus $\\mathfrak m=1$ and no infinite ramification gives $\\mathrm{Cl}_1(K)=\\mathrm{Cl}(K)$, so the corresponding extension is unramified everywhere. Existence and uniqueness follow from the existence theorem; maximality since any unramified abelian extension has conductor $1$.",
        "**Chebotarev via $L$-functions.** For a nontrivial irreducible character $\\chi$ of $G$, the Artin $L$-function $L(s,\\chi)$ is holomorphic and nonvanishing at $s=1$ (in the abelian case Hecke's $L$-functions, via the nonvanishing proof for Dirichlet's theorem on primes in progressions); Chebotarev follows from orthogonality of characters together with the simple pole of $\\zeta_L$ at $s=1$ and the nonvanishing of the Artin $L$-functions on $\\operatorname{Re}s=1$ (the same argument as Dirichlet's theorem on primes in arithmetic progressions).",
      ],
      proofs: [
        "**Splitting in $\\mathbb Q(i,\\sqrt5)$.** $p$ splits completely in a compositum iff it does in each factor: in $\\mathbb Q(i)$ iff $p\\equiv1\\pmod 4$ ($D=-4$); in $\\mathbb Q(\\sqrt5)$ iff $\\big(\\frac5p\\big)=1$ iff $p\\equiv\\pm1\\pmod5$. Combining via the Chinese remainder theorem: $p\\equiv1,9\\pmod{20}$ ($1\\equiv1\\bmod4,\\ 1\\bmod5$; $9\\equiv1\\bmod4,\\ -1\\bmod5$). Checking: $29\\equiv9$ ✓ ($29=3^2+5\\cdot2^2$), $41\\equiv1$ ✓ ($41=6^2+5$), $61\\equiv1$ ✓ ($61=4^2+5\\cdot9$).",
        "**The other primes.** $p\\equiv3,7\\pmod{20}$: $p\\equiv3\\pmod 4$ so $p$ is inert in $\\mathbb Q(i)$, and $p\\equiv\\pm2\\pmod5$ so inert in $\\mathbb Q(\\sqrt5)$; hence $p$ splits in the third quadratic subfield $K=\\mathbb Q(\\sqrt{-5})$ (the product of two inert characters is trivial) but its primes are inert in $H/K$, i.e. non-principal: $3=\\mathfrak q\\bar{\\mathfrak q}$, $7$, $23$, $43$, $47$ ($=2x^2+2xy+3y^2$). The ramified primes $2,5$ are excluded.",
        "**$x^3-x-1$ and the Hilbert class field of $\\mathbb Q(\\sqrt{-23})$.** $\\operatorname{disc}(x^3-x-1)=-4(-1)^3-27(1)=4-27=-23$ ✓, so the splitting field contains $\\mathbb Q(\\sqrt{-23})$ and has group $S_3$ with quadratic subfield $K$; being unramified over $K$ (disc is squarefree) it is the Hilbert class field ($h=3$). The prime $59=5^2+5\\cdot2+6\\cdot2^2$ is represented by the principal form, and $x^3-x-1$ has $3$ roots mod $59$ ✓; $p=23$ ramifies (double root: $x^3-x-1\\equiv(x-10)^2(x-3)\\pmod{23}$).",
        "**Quadratic reciprocity example.** Is $-5$ a square mod $29$? $29\\equiv9\\pmod{20}$ lies in $\\{1,3,7,9\\}$, so yes. Directly: $13^2=169=5\\cdot29+24\\equiv24\\equiv-5\\pmod{29}$ ✓. And $p=11\\equiv11\\pmod{20}$ is not in the set: $-5\\equiv6$ is not a square mod $11$ ✓.",
        "**Chebotarev check for $x^3-2$.** Among the $428$ primes between $5$ and $3000$: fraction with $3$ roots $0.159\\approx\\frac16$; with exactly $1$ root $0.516\\approx\\frac12$; with $0$ roots $0.325\\approx\\frac13$. These correspond to Frobenius classes: identity ($1$ element), transpositions ($3$ elements), $3$-cycles ($2$ elements) of $S_3$ ✓.",
      ],
      example: [
        "**Number theory.** Which primes are represented by a binary quadratic form is class field theory: $p=x^2+ny^2$ iff $p$ splits completely in the ring class field; $p=x^2+27y^2$ iff $p\\equiv1\\pmod 3$ and $2$ is a cubic residue; Eisenstein's and Gauss's reciprocity laws are cases of Artin's.",
        "**Cryptography and coding.** Ray class fields and class groups give the groups used in class-group cryptography; Chebotarev governs the statistics of factorization patterns of polynomials mod $p$ (used in complexity analysis of factoring algorithms); Artin reciprocity underlies the reciprocity laws used to test quadratic residuosity quickly.",
        "**Modern mathematics.** The Langlands program generalizes class field theory to non-abelian Galois groups ($GL_n$): the Taylor-Wiles proof of Fermat's Last Theorem is the case of $GL_2$ over $\\mathbb Q$; local-global compatibility and Hecke characters on idele class groups generalize in automorphic representations.",
      ],
      mistakes: [
        "Applying Artin reciprocity to non-abelian extensions: the Artin map lands in the abelianization, and in general the splitting of primes is not a congruence condition (use Chebotarev).",
        "Confusing the Hilbert class field with the ring of integers' class group: $\\operatorname{Gal}(H/K)\\cong\\operatorname{Cl}(K)$, not $\\operatorname{Gal}(H/\\mathbb Q)$.",
        "Dropping the infinite places: the narrow Hilbert class field corresponds to the narrow class group and may be larger.",
        "Assuming a prime splitting completely in $K$ is principal: it must split completely in $H$ (e.g. $3$ splits in $\\mathbb Q(\\sqrt{-5})$ but is not principal).",
        "Forgetting ramified primes: Frobenius and the density statements are for unramified primes.",
      ],
      formulas: [
        "$\\operatorname{Frob}_{\\mathfrak P}(x)\\equiv x^{N\\mathfrak p}\\pmod{\\mathfrak P}$; $\\mathrm{Cl}_{\\mathfrak m}(K)=I^{\\mathfrak m}/P_{\\mathfrak m,1}\\twoheadrightarrow\\operatorname{Gal}(L/K)$",
        "$\\operatorname{Gal}(K_{\\mathfrak m}/K)\\cong\\mathrm{Cl}_{\\mathfrak m}(K)$; $\\mathbb Q_{n\\infty}=\\mathbb Q(\\zeta_n)$, $p$ splits iff $p\\equiv1\\pmod n$",
        "$\\operatorname{Gal}(H/K)\\cong\\operatorname{Cl}(K)$; $p=x^2+5y^2\\iff p\\equiv1,9\\pmod{20}$; $H(\\mathbb Q(\\sqrt{-5}))=\\mathbb Q(i,\\sqrt5)$",
        "Chebotarev: density of $\\{\\mathfrak p:\\operatorname{Frob}_{\\mathfrak p}\\in C\\}=\\frac{|C|}{|G|}$",
      ],
      deep: {
        intro: [
          "**Hilbert's twelfth problem and complex multiplication.** For $K=\\mathbb Q(\\sqrt{-d})$ imaginary quadratic, the maximal abelian extension is generated by values of the modular $j$-function at points of $K$ (giving the Hilbert class field: $H=K(j(\\mathcal O_K))$) and by Weber functions or torsion points of elliptic curves with complex multiplication by $\\mathcal O_K$ (Kronecker's Jugendtraum). For $\\mathbb Q(\\sqrt{-5})$: $j(\\sqrt{-5})=632000+282880\\sqrt5$, so $H=K(\\sqrt5)$.",
          "**Langlands reciprocity.** Class field theory is the case $n=1$ of the Langlands correspondence between $n$-dimensional Galois representations and automorphic representations of $GL_n(\\mathbb A_K)$. For $n=2$ over $\\mathbb Q$ this includes modularity of elliptic curves. Non-abelian class field theory remains the guiding picture of modern number theory.",
        ],
        key: [
          "**Complex multiplication** gives explicit class fields of imaginary quadratic fields via $j(\\tau)$.",
          "**Langlands:** $n$-dimensional Galois representations $\\leftrightarrow$ automorphic forms on $GL_n$.",
          "**Hilbert's 12th problem** (explicit class fields) is open beyond $\\mathbb Q$ and imaginary quadratic fields.",
        ],
        example: [
          "**$j$-invariant.** $j(i)=1728$ and $\\mathbb Q(i)$ has class number $1$ (so $H=K$); $j(\\sqrt{-5})$ lies in the real quadratic field $\\mathbb Q(\\sqrt5)$, which generates $H=K(\\sqrt5)$.",
          "**Modularity.** $y^2+y=x^3-x^2$ (conductor $11$) is modular: its $a_p$ are coefficients of a weight-$2$ form of level $11$ (e.g. $a_2=-2$, $a_3=-1$, $a_5=1$).",
          "**Langlands for $GL_1$.** Hecke characters of $K$ $\\leftrightarrow$ $1$-dimensional Galois representations: this is Artin reciprocity.",
        ],
        mistakes: [
          "Believing Hilbert's twelfth problem is solved for all number fields: only $\\mathbb Q$ and imaginary quadratic fields are explicit.",
          "Treating $j(\\sqrt{-5})$ as an element of $K$: it is a real algebraic integer of degree $h=2$ over $\\mathbb Q$.",
          "Assuming non-abelian class field theory is a theorem: it is the Langlands program.",
        ],
        formulas: [
          "$H(K)=K(j(\\mathcal O_K))$ for imaginary quadratic $K$; $j(\\sqrt{-5})=632000+282880\\sqrt5$",
          "Langlands for $GL_1$: Hecke characters $\\leftrightarrow$ characters of $\\operatorname{Gal}(K^{\\mathrm{ab}}/K)$",
          "elliptic curve $y^2+y=x^3-x^2$ has level $11$",
        ],
      },
      quiz: [
        mc("Basics", "Class field theory classifies", "abelian extensions of a number field", ["all extensions", "only quadratic extensions", "rings of integers"], "In terms of ideal-class-type groups."),
        mc("Basics", "The Frobenius element at an unramified prime satisfies", "$\\sigma(x)\\equiv x^{N\\mathfrak p}\\pmod{\\mathfrak P}$", ["$\\sigma(x)=x^p$ always in $\\mathbb Q$ only", "$\\sigma(x)=0$", "$\\sigma(x)=x+p$"], "Raising to the norm of the prime."),
        mc("Key ideas", "In $\\mathbb Q(\\zeta_n)$ a prime $p\\nmid n$ splits completely iff", "$p\\equiv1\\pmod n$", ["$p$ is odd", "$p\\mid n$", "$p\\equiv-1\\pmod n$"], "Frobenius is $p\\bmod n$."),
        mc("Key ideas", "The Hilbert class field of $K$ has Galois group", "$\\operatorname{Cl}(K)$", ["the unit group", "$(\\mathcal O_K/\\mathfrak p)^\\ast$", "trivial always"], "Maximal unramified abelian extension."),
        mc("Worked examples", "The Hilbert class field of $\\mathbb Q(\\sqrt{-5})$ is", "$\\mathbb Q(i,\\sqrt5)$", ["$\\mathbb Q(\\sqrt{-5})$", "$\\mathbb Q(\\zeta_5)$", "$\\mathbb Q(\\sqrt{-5},\\sqrt2)$"], "$h=2$."),
        mc("Worked examples", "$p=x^2+5y^2$ iff", "$p=5$ or $p\\equiv1,9\\pmod{20}$", ["$p\\equiv1\\pmod 4$", "$p\\equiv\\pm1\\pmod5$", "$p\\equiv3\\pmod 5$"], "Splitting completely in $\\mathbb Q(i,\\sqrt5)$."),
        mc("Worked examples", "$x^3-x-1$ has $3$ roots mod $p$ iff", "$p=x^2+xy+6y^2$ (for $p\\ne23$)", ["$p\\equiv1\\pmod3$", "$p\\equiv1\\pmod{23}$", "$p$ is a square"], "Hilbert class field of $\\mathbb Q(\\sqrt{-23})$."),
        mc("Theory and proofs", "Artin reciprocity says the Artin map from the ray class group to $\\operatorname{Gal}(L/K)$ is", "surjective, with kernel the norms (times principal ideals)", ["injective only", "zero", "always an isomorphism for all $L$"], "Defines the reciprocity law."),
        mc("Theory and proofs", "Quadratic reciprocity is the statement that $\\big(\\frac dp\\big)$ depends only on", "$p\\bmod|D|$", ["$d\\bmod p$ only", "$p$ being odd", "nothing"], "$\\mathbb Q(\\sqrt d)\\subset\\mathbb Q(\\zeta_{|D|})$."),
        mc("Theory and proofs", "Chebotarev's theorem gives the density of primes with Frobenius in a class $C$ as", "$|C|/|G|$", ["$1/|G|$", "$|G|/|C|$", "$0$"], "Equidistribution of Frobenius."),
        mc("Common mistakes", "A prime splitting completely in $K=\\mathbb Q(\\sqrt{-5})$ is principal iff", "it splits completely in the Hilbert class field", ["$p$ is odd", "it is ramified", "always"], "$3$ splits in $K$ but is not principal."),
        mc("Common mistakes", "Artin reciprocity for a non-abelian extension", "only constrains the abelianization", ["applies fully", "is false for $\\mathbb Q$", "gives Frobenius classes"], "Use Chebotarev for the rest."),
        mc("Common mistakes", "The fraction of primes for which $x^3-2$ has exactly one root mod $p$ is", "$\\frac12$", ["$\\frac16$", "$\\frac13$", "$\\frac23$"], "Transpositions: $3$ of $6$ elements.", true),
        mc("Quick reference", "Kronecker-Weber says every abelian extension of $\\mathbb Q$ lies in", "a cyclotomic field", ["a quadratic field", "$\\mathbb R$", "$\\mathbb Q_p$"], "Ray class fields of $\\mathbb Q$ are cyclotomic."),
        mc("Quick reference", "The Hilbert class field of an imaginary quadratic $K$ is $K(\\,\\cdot\\,)$ where", "$j(\\mathcal O_K)$ is adjoined", ["$\\sqrt{-1}$", "a root of unity", "$e^{2\\pi i}$"], "Complex multiplication."),
      ],
    },
  );

  // ---- Figures: Hilbert class field of Q(sqrt(-5)); Chebotarev densities for x^3 - 2. ----
  const hcf = (() => {
    let inner = text(240, 14, "Hilbert class field of K = Q(sqrt(-5)): H = Q(i, sqrt5)", label("fg-ta", "middle", 12));
    inner += rect(190, 124, 100, 26, "fg-fill-a", 4) + text(240, 141, "Q", label("fg-ta", "middle", 12));
    inner += rect(60, 70, 100, 26, "fg-fill-b", 4) + text(110, 87, "Q(i)", label("fg-tb", "middle", 12));
    inner += rect(190, 70, 100, 26, "fg-fill-c", 4) + text(240, 87, "K = Q(sqrt-5)", label("fg-tc", "middle", 11));
    inner += rect(320, 70, 100, 26, "fg-fill-b", 4) + text(370, 87, "Q(sqrt5)", label("fg-tb", "middle", 12));
    inner += rect(190, 26, 100, 26, "fg-fill-c", 4) + text(240, 43, "H = Q(i, sqrt5)", label("fg-tc", "middle", 11));
    [[240, 124, 110, 96], [240, 124, 240, 96], [240, 124, 370, 96], [110, 70, 210, 52], [240, 70, 240, 52], [370, 70, 270, 52]].forEach(([a, b, c, d]) => { inner += line(a, b, c, d, "fg-axis"); });
    inner += text(305, 34, "Gal(H/K) = Cl(K) = Z/2", label("fg-t", "start", 10)) + text(305, 48, "p splits in H iff p = x^2 + 5y^2", label("fg-tc", "start", 10)) + text(305, 166, "iff p = 1, 9 mod 20 (and p = 5)", label("fg-tb", "start", 10));
    return FG.svg(inner, "A diamond of fields: Q at the bottom, the three quadratic fields Q of i, Q of square root of minus 5 which is the base field K, and Q of square root of 5 in the middle row, and the Hilbert class field H equal to Q of i and square root of 5 at the top, with Galois group of H over K equal to the class group Z mod 2 and the statement that a prime splits completely in H exactly when it equals x squared plus 5 y squared, that is p is 1 or 9 mod 20", { w: 480, h: 176 });
  })();
  const chebotarev = (() => {
    let inner = text(240, 14, "Chebotarev for x^3 - 2 (group S3): roots mod p over the first 428 primes", label("fg-ta", "middle", 11));
    const data = [["3 roots", 1 / 6, 0.159, "fg-fill-b", "identity"], ["1 root", 1 / 2, 0.516, "fg-fill-c", "3 transpositions"], ["0 roots", 1 / 3, 0.325, "fg-fill-a", "2 three-cycles"]];
    const ox = 60; const oy = 140; const sy = 150;
    inner += line(ox - 10, oy, 440, oy, "fg-axis");
    data.forEach(([nm, th, ob, cls, grp], i) => { const x = ox + 30 + i * 120; inner += rect(x, oy - th * sy, 36, th * sy, "fg-fill-b", 2) + rect(x + 40, oy - ob * sy, 36, ob * sy, cls, 2) + text(x + 38, oy + 14, nm, label("fg-t", "middle", 10)) + text(x + 38, oy + 28, grp, label("fg-tm", "middle", 8)) + text(x + 18, oy - th * sy - 4, th.toFixed(3), label("fg-tb", "middle", 8)) + text(x + 58, oy - ob * sy - 4, ob.toFixed(3), label("fg-t", "middle", 8)); });
    inner += text(430, 40, "left bar: |C|/|G|", label("fg-tb", "end", 10)) + text(430, 54, "right bar: observed", label("fg-t", "end", 10));
    return FG.svg(inner, "Three pairs of bars for the number of roots of x cubed minus 2 modulo a prime: three roots, one root, and zero roots, with the predicted Chebotarev fractions 1 over 6, 1 over 2 and 1 over 3 on the left of each pair and the observed fractions 0.159, 0.516 and 0.325 among primes below 3000 on the right", { w: 480, h: 176 });
  })();
  FIGURES["class-field-theory-artin-reciprocity-hilbert-class-field-kronecker-weber-and-the-chebotarev-density-theorem"] = [
    { section: "Key ideas", caption: "The Hilbert class field of Q(sqrt-5) is the compositum of Q(i) and Q(sqrt5).", svg: hcf },
    { section: "Worked examples", caption: "The fractions of primes by number of roots match the sizes of conjugacy classes of S3.", svg: chebotarev },
  ];
})();
