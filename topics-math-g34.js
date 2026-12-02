// Built-in topics (Mathematics, graduate, Algebraic number theory, part 1): number fields and rings of integers.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "number-fields-and-rings-of-integers-algebraic-integers-discriminant-dedekind-domains-and-splitting-of-primes",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Number Fields and Rings of Integers: Algebraic Integers, Discriminants, Dedekind Domains and the Splitting of Primes",
      keywords: ["number field finite extension of the rationals", "ring of integers of a number field", "algebraic integer minimal polynomial has integer coefficients", "integral basis and discriminant of a number field", "ring of integers of a quadratic field z[(1+sqrt d)/2] when d is 1 mod 4", "dedekind domain unique factorization of ideals into prime ideals", "splitting of primes in a quadratic field ramified inert split", "norm and trace of an algebraic number", "ramification index and residue degree efg equals n", "cyclotomic field ring of integers z[zeta]", "dedekind discriminant theorem ramified primes divide the discriminant", "norm of an ideal and the unit criterion for elements"],
      intro: [
        "A **number field** $K$ is a finite extension of $\\mathbb Q$. Its **ring of integers** $\\mathcal O_K$ is the set of elements of $K$ that are roots of monic polynomials with integer coefficients. It plays the role of $\\mathbb Z$ inside $K$, and the central discovery of algebraic number theory is that, although $\\mathcal O_K$ often fails unique factorization of **elements** (in $\\mathbb Z[\\sqrt{-5}]$, $6=2\\cdot3=(1+\\sqrt{-5})(1-\\sqrt{-5})$), it always has unique factorization of **ideals** into prime ideals.",
        "That makes $\\mathcal O_K$ a **Dedekind domain**: Noetherian, integrally closed, and of Krull dimension one. A rational prime $p$ then factors in $\\mathcal O_K$ as $p\\mathcal O_K=\\mathfrak P_1^{e_1}\\cdots\\mathfrak P_g^{e_g}$, with residue degrees $f_i$ satisfying $\\sum e_if_i=[K:\\mathbb Q]$. The primes with some $e_i>1$ (**ramified** primes) are exactly those dividing the discriminant.",
        "This guide determines rings of integers of quadratic fields, defines norm, trace and discriminant, proves unique factorization of ideals in the quadratic case, and works out how primes split, with $\\mathbb Q(i)$ and $\\mathbb Q(\\sqrt{-5})$ as the main examples.",
      ],
      key: [
        "**Algebraic integers.** $\\alpha$ is an algebraic integer if it satisfies a monic polynomial in $\\mathbb Z[x]$. They form a ring; $\\alpha\\in\\mathbb Q$ is an algebraic integer iff $\\alpha\\in\\mathbb Z$ (rational root theorem). $\\mathcal O_K=\\{\\alpha\\in K\\text{ integral}\\}$ is a free $\\mathbb Z$-module of rank $n=[K:\\mathbb Q]$.",
        "**Quadratic fields.** For squarefree $d\\ne0,1$: $\\mathcal O_{\\mathbb Q(\\sqrt d)}=\\mathbb Z[\\sqrt d]$ if $d\\equiv2,3\\pmod 4$ and $\\mathbb Z\\big[\\tfrac{1+\\sqrt d}2\\big]$ if $d\\equiv1\\pmod 4$. Discriminants: $D=4d$ or $d$. Examples: $\\mathbb Q(i)$: $\\mathbb Z[i]$, $D=-4$; $\\mathbb Q(\\sqrt{-5})$: $\\mathbb Z[\\sqrt{-5}]$, $D=-20$; $\\mathbb Q(\\sqrt5)$: $\\mathbb Z[\\varphi]$, $D=5$; $\\mathbb Q(\\sqrt{-23})$: $D=-23$; $\\mathbb Q(\\sqrt{10})$: $D=40$.",
        "**Norm and trace.** $N(a+b\\sqrt d)=a^2-db^2$ and $\\operatorname{Tr}=2a$; in general $N(\\alpha)=\\prod\\sigma_i(\\alpha)$ over the embeddings. $N$ is multiplicative, and $\\alpha\\in\\mathcal O_K$ is a unit iff $N(\\alpha)=\\pm1$. In $\\mathbb Z[\\sqrt{-5}]$ no element has norm $2$ or $3$ ($a^2+5b^2=2,3$ is impossible), so $2$, $3$, $1\\pm\\sqrt{-5}$ (norm $6$) are irreducible.",
        "**Discriminant.** For a $\\mathbb Z$-basis $\\omega_1,\\dots,\\omega_n$ of $\\mathcal O_K$, $d_K=\\det(\\operatorname{Tr}(\\omega_i\\omega_j))$. Examples: $\\mathbb Q(\\sqrt d)$: $d$ or $4d$; $\\mathbb Q(\\zeta_5)$: $125$; $\\mathbb Q(\\sqrt[3]2)$ with $\\mathcal O=\\mathbb Z[\\sqrt[3]2]$: $-108$ (the discriminant of $x^3-2$ is $-27\\cdot4$). If $\\mathcal O_K=\\mathbb Z[\\alpha]$ then $d_K=\\operatorname{disc}(\\text{min poly of }\\alpha)$.",
        "**Dedekind domains and ideal factorization.** $\\mathcal O_K$ is Noetherian, integrally closed, and every nonzero prime is maximal. Theorem: every nonzero ideal factors uniquely into prime ideals. In $\\mathbb Z[\\sqrt{-5}]$: $(2)=\\mathfrak p^2$, $(3)=\\mathfrak q\\bar{\\mathfrak q}$, $(1+\\sqrt{-5})=\\mathfrak p\\mathfrak q$, $(1-\\sqrt{-5})=\\mathfrak p\\bar{\\mathfrak q}$, which reconciles the two factorizations of $6$.",
        "**Splitting of primes.** $p\\mathcal O_K=\\prod\\mathfrak P_i^{e_i}$ with $\\sum e_if_i=n$. For a quadratic field with discriminant $D$ and odd $p$: $p$ **ramifies** iff $p\\mid D$; otherwise $p$ **splits** ($e=f=1$, two primes) iff $\\big(\\frac Dp\\big)=1$ and is **inert** (one prime, $f=2$) iff $\\big(\\frac Dp\\big)=-1$. For $p=2$ use $D\\bmod8$: split if $D\\equiv1\\pmod 8$, inert if $D\\equiv5\\pmod 8$, ramified if $D$ is even.",
        "**Splitting in $\\mathbb Q(\\sqrt{-5})$.** $D=-20$: $2$ and $5$ ramify; $3$ splits ($-5\\equiv1$), $7$ splits ($x^2+5\\equiv0$ has root $3$), $23$ splits; $11$, $13$, $17$ are inert; $29$ and $41$ split into **principal** primes (they equal $x^2+5y^2$: $29=3^2+5\\cdot2^2$) while $3$ and $7$ split into non-principal ones.",
        "**Ideal norm.** $N(I)=|\\mathcal O_K/I|$ is multiplicative; for principal $I=(\\alpha)$, $N(I)=|N_{K/\\mathbb Q}(\\alpha)|$. A prime of norm $p^f$ lies over $p$ with residue degree $f$; $(1+\\sqrt{-5})$ has norm $6=2\\cdot3$, matching $\\mathfrak p\\mathfrak q$ with $N(\\mathfrak p)=2$, $N(\\mathfrak q)=3$.",
        "**Cyclotomic fields.** $\\mathcal O_{\\mathbb Q(\\zeta_n)}=\\mathbb Z[\\zeta_n]$ with degree $\\varphi(n)$. A prime $p\\nmid n$ splits into $\\varphi(n)/f$ primes where $f$ is the order of $p$ modulo $n$: in $\\mathbb Q(\\zeta_5)$ ($n=5$), $11\\equiv1$ splits completely ($4$ primes), $2$ ($f=4$) is inert, $19\\equiv4$ ($f=2$) gives $2$ primes of degree $2$, and $5$ is totally ramified ($e=4$).",
      ],
      theory: [
        "**Integrality criteria.** $\\alpha$ is integral iff $\\mathbb Z[\\alpha]$ is a finitely generated $\\mathbb Z$-module iff $\\alpha$ lies in a subring that is finitely generated as a $\\mathbb Z$-module. This shows sums and products of integers are integers (they lie in $\\mathbb Z[\\alpha,\\beta]$, finitely generated). The minimal polynomial of an integral element over $\\mathbb Q$ already has integer coefficients (Gauss's lemma).",
        "**Why $\\mathcal O_K$ is free of rank $n$.** $\\mathcal O_K$ is torsion free, squeezed between two free modules: for a $\\mathbb Q$-basis $\\omega_i\\in\\mathcal O_K$ of $K$ with discriminant $\\Delta\\ne0$ (the trace form is nondegenerate), $\\bigoplus\\mathbb Z\\omega_i\\subseteq\\mathcal O_K\\subseteq\\frac1\\Delta\\bigoplus\\mathbb Z\\omega_i$; a submodule of a free $\\mathbb Z$-module of finite rank is free of the same rank.",
        "**Dedekind domain.** $\\mathcal O_K$ is integrally closed by definition. It is Noetherian as a finitely generated $\\mathbb Z$-module. Every nonzero prime $\\mathfrak p$ is maximal because $\\mathcal O_K/\\mathfrak p$ is a finite integral domain, hence a field. Over such rings Dedekind proved factorization: invertible ideals form a group, and each ideal is a product of primes in a unique way.",
        "**Proof of $\\sum e_if_i=n$.** $\\mathcal O_K/p\\mathcal O_K$ is an $\\mathbb F_p$-vector space of dimension $n$ (since $\\mathcal O_K\\cong\\mathbb Z^n$). By the Chinese remainder theorem it is $\\prod\\mathcal O_K/\\mathfrak P_i^{e_i}$ and $\\dim\\mathcal O_K/\\mathfrak P^e=ef$ by the filtration $\\mathfrak P^j/\\mathfrak P^{j+1}$ each of dimension $f$.",
        "**Dedekind's discriminant theorem.** If $\\mathcal O_K=\\mathbb Z[\\alpha]$ with minimal polynomial $f$, then the factorization $\\bar f=\\prod\\bar g_i^{e_i}$ over $\\mathbb F_p$ gives $p\\mathcal O_K=\\prod\\mathfrak P_i^{e_i}$ with $\\mathfrak P_i=(p,g_i(\\alpha))$ and $f_i=\\deg g_i$. Ramified primes are the repeated factors, which occur exactly when $p\\mid\\operatorname{disc}(f)=d_K$.",
        "**Quadratic reciprocity enters.** The splitting of $p$ in $\\mathbb Q(\\sqrt d)$ is governed by the Legendre symbol $\\big(\\frac dp\\big)$, which by reciprocity depends only on $p\\bmod|D|$. This is the first example of the phenomenon (Artin reciprocity) that the splitting of primes in an abelian extension is a congruence condition.",
      ],
      proofs: [
        "**Ring of integers of $\\mathbb Q(\\sqrt5)$.** $\\varphi=\\frac{1+\\sqrt5}2$ has minimal polynomial $x^2-x-1$, monic with integer coefficients, so $\\varphi$ is an algebraic integer not in $\\mathbb Z[\\sqrt5]$; $\\mathcal O=\\mathbb Z[\\varphi]$ with discriminant $\\operatorname{disc}(x^2-x-1)=1+4=5$. Index $[\\mathbb Z[\\varphi]:\\mathbb Z[\\sqrt5]]=2$ and $4\\cdot5=20=2^2\\cdot5$ ✓.",
        "**Factorizations of $6$ in $\\mathbb Z[\\sqrt{-5}]$.** The ideal $\\mathfrak p=(2,1+\\sqrt{-5})$ satisfies $\\mathfrak p^2=(4,2+2\\sqrt{-5},-4+2\\sqrt{-5})=(2)$ (norm $2$). The ideal $\\mathfrak q=(3,1+\\sqrt{-5})$ has $\\mathfrak q\\bar{\\mathfrak q}=(3)$ (norm $3$, since $x^2+5\\equiv(x-1)(x+1)\\pmod 3$). Then $(1+\\sqrt{-5})=\\mathfrak p\\mathfrak q$ and $(1-\\sqrt{-5})=\\mathfrak p\\bar{\\mathfrak q}$, so $(2)(3)=\\mathfrak p^2\\mathfrak q\\bar{\\mathfrak q}=(1+\\sqrt{-5})(1-\\sqrt{-5})$ ✓.",
        "**Splitting table for $\\mathbb Q(\\sqrt{-5})$.** Primes $p$ with $-5$ a square mod $p$: $3$ ($-5\\equiv1$), $7$ (roots $3,4$), $23$ ($-5\\equiv18\\equiv8^2$); not squares: $11$ (squares mod $11$: $1,3,4,5,9$; $-5\\equiv6$), $13$ ($-5\\equiv8$), $17$ ($-5\\equiv12$). So $3,7,23$ split; $11,13,17$ inert; $2,5$ ramify.",
        "**$\\mathbb Q(\\zeta_5)$.** $\\Phi_5=x^4+x^3+x^2+x+1$ has discriminant $125=5^3$; $\\mathcal O=\\mathbb Z[\\zeta_5]$; modulo $5$, $\\Phi_5\\equiv(x-1)^4$, so $5=(1-\\zeta_5)^4$ is totally ramified ($e=4$, $f=g=1$: $4\\cdot1=4$ ✓); modulo $11$, $\\Phi_5$ splits into four linear factors ($3^5=243\\equiv1$ so $3$ is a primitive fifth root), $g=4$, $e=f=1$; modulo $2$, $\\Phi_5$ is irreducible ($2$ has order $4$ mod $5$): inert with $f=4$.",
        "**Cubic field.** $K=\\mathbb Q(\\sqrt[3]2)$, $\\mathcal O_K=\\mathbb Z[\\sqrt[3]2]$, $d_K=-108=-2^2\\cdot3^3$. $x^3-2$ is Eisenstein at $2$, so $2=\\mathfrak P^3$ is totally ramified; substituting $x=y-1$ gives $y^3-3y^2+3y-3$, Eisenstein at $3$, so $3=\\mathfrak P^3$ too. Both ramified primes divide $d_K$ ✓. For $5$: $x^3-2\\equiv(x-3)(x^2+3x+4)\\pmod 5$ with the quadratic irreducible (discriminant $-7\\equiv3$ is not a square mod $5$), so $5=\\mathfrak P_1\\mathfrak P_2$ with $f=1,2$ ($1+2=3$ ✓).",
      ],
      example: [
        "**Cryptography and computation.** Number field sieves factor large integers and compute discrete logarithms by working in $\\mathcal O_K$; arithmetic in cyclotomic rings $\\mathbb Z[\\zeta_n]/(q)$ is the basis of lattice-based cryptography (Ring-LWE, NTRU) that is standardized for post-quantum security.",
        "**Solving equations.** Kummer proved Fermat's Last Theorem for regular primes by studying unique factorization of ideals in $\\mathbb Z[\\zeta_p]$; which primes are sums of two squares, or of the form $x^2+5y^2$, is decided by splitting behaviour; Diophantine equations $y^2=x^3-2$ are attacked in $\\mathbb Z[\\sqrt{-2}]$.",
        "**Number theory foundations.** Zeta and L-functions of number fields (Dedekind zeta $\\zeta_K(s)=\\prod(1-N\\mathfrak p^{-s})^{-1}$), class field theory and the Langlands program are built on this local-global structure of $\\mathcal O_K$ and its primes.",
      ],
      mistakes: [
        "Assuming $\\mathcal O_K=\\mathbb Z[\\sqrt d]$ for every $d$: when $d\\equiv1\\pmod 4$ the ring of integers is larger, containing $\\frac{1+\\sqrt d}2$.",
        "Expecting unique factorization of elements in $\\mathcal O_K$: it fails ($\\mathbb Z[\\sqrt{-5}]$); only ideals factor uniquely.",
        "Treating $\\mathbb Z[\\alpha]$ as the ring of integers without checking its index (the Dedekind factorization criterion needs $\\mathcal O_K=\\mathbb Z[\\alpha]$ at the prime).",
        "Forgetting that $p=2$ splits by $D\\bmod 8$, not by a Legendre symbol, and that ramified primes are exactly those dividing the discriminant.",
        "Concluding a prime is irreducible from its norm being prime in the wrong direction: an element of prime norm is irreducible, but a prime $p\\in\\mathbb Z$ can be reducible in $\\mathcal O_K$ (e.g. $5=(2+i)(2-i)$).",
      ],
      formulas: [
        "$\\mathcal O_{\\mathbb Q(\\sqrt d)}=\\mathbb Z[\\sqrt d]$ ($d\\equiv2,3$), $\\mathbb Z[\\frac{1+\\sqrt d}2]$ ($d\\equiv1\\bmod4$); $D=4d$ or $d$",
        "$N(a+b\\sqrt d)=a^2-db^2$; unit iff $N=\\pm1$; $d_K=\\det(\\operatorname{Tr}\\omega_i\\omega_j)$",
        "$p\\mathcal O_K=\\prod\\mathfrak P_i^{e_i}$, $\\sum e_if_i=n$; $p$ ramified iff $p\\mid d_K$",
        "quadratic: split iff $\\big(\\frac Dp\\big)=1$, inert iff $-1$; $\\mathbb Q(\\zeta_n)$: $f=\\operatorname{ord}_n(p)$, $g=\\varphi(n)/f$",
      ],
      deep: {
        intro: [
          "**Different, discriminant and wild ramification.** The different $\\mathfrak D_{K/\\mathbb Q}=\\{x:\\operatorname{Tr}(x\\mathcal O)\\subset\\mathbb Z\\}^{-1}$ has norm $|d_K|$; its $\\mathfrak P$-adic valuation is $e-1$ for tame ramification and larger when $p\\mid e$ (wild). Hilbert's formula and the Riemann-Hurwitz analogy $2g-2=\\ldots$ for number fields rest on this.",
          "**Minkowski and Hermite.** Minkowski's geometry of numbers shows $|d_K|\\ge\\big(\\frac{\\pi}4\\big)^{2r_2}\\frac{n^{2n}}{(n!)^2}>1$ for $n\\ge2$, so no number field is unramified over $\\mathbb Q$; Hermite shows there are only finitely many fields of bounded discriminant.",
        ],
        key: [
          "**Different and discriminant:** valuation of the different is $e-1$ (tame) or larger (wild).",
          "**Minkowski bound:** $|d_K|>1$ for $n\\ge2$, so $\\mathbb Q$ has no unramified extensions.",
          "**Hermite finiteness:** finitely many number fields of given discriminant.",
        ],
        example: [
          "**Tame vs wild.** In $\\mathbb Q(\\sqrt{-5})$, $5$ is tame ($e=2$, different valuation $1$) while $2$ is wild ($e=2=p$, different valuation $2$ since $D=-20=-4\\cdot5$).",
          "**Minkowski bound.** Every quadratic field has $|D|\\ge3$; the smallest is $\\mathbb Q(\\sqrt{-3})$ with $D=-3$.",
          "**Hermite.** There are exactly $6$ quadratic fields with $|D|\\le 8$: discriminants $-8,-7,-4,-3,5,8$.",
        ],
        mistakes: [
          "Using the tame formula $e-1$ for the different at wildly ramified primes.",
          "Believing some extension of $\\mathbb Q$ is unramified at all primes (including infinity) beyond $\\mathbb Q$ itself.",
          "Confusing the discriminant of a polynomial with the field discriminant: they differ by a square index factor.",
        ],
        formulas: [
          "$v_{\\mathfrak P}(\\mathfrak D)=e-1$ (tame), $\\ge e$ (wild); $|d_K|=N(\\mathfrak D)$",
          "$\\operatorname{disc}(f)=[\\mathcal O_K:\\mathbb Z[\\alpha]]^2d_K$",
          "$|d_K|>1$ for $K\\ne\\mathbb Q$",
        ],
      },
      quiz: [
        mc("Basics", "An algebraic integer is a root of", "a monic polynomial with integer coefficients", ["any polynomial", "a polynomial with rational coefficients", "a degree-one polynomial"], "The definition."),
        mc("Basics", "The ring of integers of $\\mathbb Q(i)$ is", "$\\mathbb Z[i]$", ["$\\mathbb Z[\\frac{1+i}2]$", "$\\mathbb Q[i]$", "$\\mathbb Z$"], "$d=-1\\equiv3\\pmod4$."),
        mc("Key ideas", "For $d\\equiv1\\pmod4$ the ring of integers of $\\mathbb Q(\\sqrt d)$ is", "$\\mathbb Z[\\frac{1+\\sqrt d}2]$", ["$\\mathbb Z[\\sqrt d]$", "$\\mathbb Z$", "$\\mathbb Z[2\\sqrt d]$"], "It contains the golden-ratio type element."),
        mc("Key ideas", "An element of $\\mathcal O_K$ is a unit iff its norm is", "$\\pm1$", ["$0$", "prime", "$\\ge2$"], "Norms are multiplicative."),
        mc("Worked examples", "$(2)$ in $\\mathbb Z[\\sqrt{-5}]$ equals", "$\\mathfrak p^2$ with $\\mathfrak p=(2,1+\\sqrt{-5})$", ["a prime ideal", "$\\mathfrak p\\mathfrak q$", "$(1)$"], "$2$ is ramified."),
        mc("Worked examples", "The prime $11$ in $\\mathbb Q(\\sqrt{-5})$ is", "inert", ["split", "ramified", "a unit"], "$-5$ is not a square mod $11$."),
        mc("Worked examples", "$5$ in $\\mathbb Q(\\zeta_5)$ is", "totally ramified", ["split completely", "inert", "unramified"], "$\\Phi_5\\equiv(x-1)^4$."),
        mc("Theory and proofs", "The relation $\\sum e_if_i$ equals", "the degree $n=[K:\\mathbb Q]$", ["$p$", "the discriminant", "$1$"], "From $\\dim_{\\mathbb F_p}\\mathcal O_K/p\\mathcal O_K=n$."),
        mc("Theory and proofs", "Ramified primes are exactly those dividing", "the discriminant $d_K$", ["the class number", "the regulator", "$n$"], "Dedekind's theorem."),
        mc("Theory and proofs", "In a Dedekind domain every nonzero ideal", "factors uniquely into prime ideals", ["is principal", "is prime", "is a unit"], "Unique factorization of ideals."),
        mc("Common mistakes", "Unique factorization of elements in $\\mathbb Z[\\sqrt{-5}]$", "fails: $6=2\\cdot3=(1+\\sqrt{-5})(1-\\sqrt{-5})$", ["holds", "holds for primes only", "is irrelevant"], "Four irreducibles of norms $4,9,6,6$."),
        mc("Common mistakes", "The prime $2$ splits in a quadratic field iff", "$D\\equiv1\\pmod8$", ["$D\\equiv3\\pmod8$", "$D$ is a square", "$D\\equiv0\\pmod4$"], "Use $D$ mod $8$."),
        mc("Common mistakes", "$p=5$ is reducible in $\\mathbb Z[i]$ because", "$5=(2+i)(2-i)$", ["$5$ is composite", "$5$ is a unit", "$i$ is a unit"], "It splits.", true),
        mc("Quick reference", "$d_{\\mathbb Q(\\sqrt{-5})}=$", "$-20$", ["$-5$", "$20$", "$5$"], "$d\\equiv3\\pmod4$ gives $4d$."),
        mc("Quick reference", "In $\\mathbb Q(\\zeta_p)$ the prime $p$ is", "totally ramified with $e=p-1$", ["split", "inert", "unramified"], "$p=(1-\\zeta_p)^{p-1}$."),
      ],
    },
  );

  // ---- Figures: the lattices Z[i], Z[sqrt(-5)]; splitting of primes in Q(sqrt(-5)). ----
  const lattices = (() => {
    let inner = text(240, 14, "Rings of integers are lattices: Z[i] and Z[sqrt(-5)] in the plane", label("fg-ta", "middle", 12));
    const dots = (ox, oy, sx, sy, col) => { let s = ""; for (let i = -3; i <= 3; i += 1) for (let j = -2; j <= 2; j += 1) s += circle(ox + i * sx, oy + j * sy, 2.5, col); return s; };
    inner += dots(120, 92, 30, 30, "fg-fill-a") + line(30, 92, 210, 92, "fg-axis") + line(120, 28, 120, 156, "fg-axis");
    inner += circle(150, 92, 4, "fg-fill-c") + text(150, 84, "1", label("fg-tc", "middle", 9)) + circle(120, 62, 4, "fg-fill-c") + text(130, 58, "i", label("fg-tc", "start", 9)) + text(120, 168, "Z[i]: norm a^2+b^2", label("fg-ta", "middle", 10));
    inner += dots(360, 92, 30, 36, "fg-fill-b") + line(270, 92, 450, 92, "fg-axis") + line(360, 28, 360, 156, "fg-axis");
    inner += circle(360, 56, 4, "fg-fill-c") + text(370, 52, "sqrt(-5)", label("fg-tc", "start", 9)) + text(360, 168, "Z[sqrt(-5)]: norm a^2+5b^2", label("fg-tb", "middle", 10));
    return FG.svg(inner, "Two grids of dots in the complex plane: on the left the Gaussian integers forming a square lattice with the points 1 and i marked, on the right the lattice of Z adjoin square root of minus five forming a rectangular lattice with the point square root of minus five marked, with the norm formulas a squared plus b squared and a squared plus 5 b squared", { w: 480, h: 176 });
  })();
  const splitting = (() => {
    let inner = text(240, 14, "How rational primes split in Q(sqrt(-5)) (D = -20)", label("fg-ta", "middle", 12));
    const leg = (p) => { if (p === 2 || p === 5) return 0; const r = (((-5) % p) + p) % p; for (let x = 1; x < p; x += 1) if ((x * x) % p === r) return 1; return -1; };
    const ps = [2, 3, 5, 7, 11, 13, 17, 23, 29];
    inner += line(30, 120, 450, 120, "fg-axis") + line(30, 50, 450, 50, "fg-axis");
    ps.forEach((p, k) => { const x = 50 + k * 46; const t = leg(p); inner += circle(x, 120, 4, "fg-fill-a") + text(x, 138, String(p), label("fg-ta", "middle", 10)) + arrow(x, 84, x, 114, "fg-b");
      if (t === 0) inner += circle(x, 50, 5, "fg-fill-c"); else if (t === -1) inner += circle(x, 50, 5, "fg-fill-b"); else inner += circle(x - 6, 50, 3.5, "fg-fill-a") + circle(x + 6, 50, 3.5, "fg-fill-a");
      inner += text(x, 36, t === 0 ? "ram" : t === -1 ? "inert" : "split", label(t === 0 ? "fg-tc" : t === -1 ? "fg-tb" : "fg-ta", "middle", 9)); });
    inner += text(240, 162, "split iff -5 is a square mod p; principal primes only for p = x^2 + 5y^2 (29, 41, ...)", label("fg-tm", "middle", 9));
    return FG.svg(inner, "Two rows of points: the lower row the rational primes 2, 3, 5, 7, 11, 13, 17, 23 and 29 and the upper row the primes of the quadratic field Q of square root of minus 5 above them, with arrows from top to bottom: 2 and 5 are labelled ramified with one point, 3, 7, 23 and 29 split with two points, and 11, 13 and 17 are inert with one point", { w: 480, h: 176 });
  })();
  FIGURES["number-fields-and-rings-of-integers-algebraic-integers-discriminant-dedekind-domains-and-splitting-of-primes"] = [
    { section: "Key ideas", caption: "A ring of integers is a lattice; the norm is the squared distance form.", svg: lattices },
    { section: "Worked examples", caption: "Primes above each rational prime in Q(sqrt(-5)): ramified, split or inert.", svg: splitting },
  ];
})();
