// Built-in topics (Mathematics, graduate, Algebraic number theory, part 3): Dirichlet's unit theorem.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "dirichlet-unit-theorem-logarithmic-embedding-fundamental-units-pell-equations-and-the-regulator",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Dirichlet's Unit Theorem: the Logarithmic Embedding, Fundamental Units, Pell Equations and the Regulator",
      keywords: ["units of a number field", "dirichlet unit theorem rank r1 plus r2 minus 1", "unit group of a number field is a finitely generated abelian group", "logarithmic embedding of units into euclidean space", "fundamental unit of a real quadratic field", "pell equation x squared minus d y squared equals 1", "regulator of a number field", "signature r1 r2 of a number field", "units in the ring of integers of q(sqrt 2) and the golden ratio", "cyclotomic units and kummer", "s unit theorem", "roots of unity in a number field", "unit of q cube root of 2"],
      intro: [
        "The units $\\mathcal O_K^\\ast$ of a ring of integers are the elements with multiplicative inverses in $\\mathcal O_K$, equivalently those of norm $\\pm1$. In $\\mathbb Z$ they are just $\\pm1$, but in general rings of integers can have infinitely many: in $\\mathbb Z[\\sqrt2]$, $(1+\\sqrt2)^n$ is a unit for every integer $n$, since $(1+\\sqrt2)(\\sqrt2-1)=1$.",
        "**Dirichlet's unit theorem** describes them completely: $\\mathcal O_K^\\ast\\cong\\mu(K)\\times\\mathbb Z^{r}$ with $\\mu(K)$ the finite cyclic group of roots of unity in $K$ and rank $r=r_1+r_2-1$, where $K$ has $r_1$ real and $r_2$ pairs of complex embeddings. Imaginary quadratic fields have finite unit groups; real quadratic fields have one **fundamental unit** $\\varepsilon$ and units $\\pm\\varepsilon^n$.",
        "The proof takes logarithms of absolute values of the embeddings, converting the multiplicative group into a lattice in a hyperplane of $\\mathbb R^{r_1+r_2}$. This guide proves the theorem in outline, computes fundamental units (and thereby solves **Pell's equation** $x^2-dy^2=1$), defines the **regulator** (the covolume of the unit lattice) and shows how it enters the class number formula.",
      ],
      key: [
        "**Signature.** $K$ of degree $n$ has $r_1$ real embeddings and $r_2$ conjugate pairs of complex embeddings, $r_1+2r_2=n$. $\\mathbb Q(\\sqrt d)$, $d>0$: $(2,0)$; $d<0$: $(0,1)$; $\\mathbb Q(\\sqrt[3]2)$: $(1,1)$; $\\mathbb Q(\\zeta_5)$: $(0,2)$; a totally real cubic: $(3,0)$.",
        "**Dirichlet's unit theorem.** $\\mathcal O_K^\\ast\\cong\\mu(K)\\times\\mathbb Z^{r_1+r_2-1}$. Ranks: imaginary quadratic: $0$; real quadratic: $1$; $\\mathbb Q(\\sqrt[3]2)$: $1$; $\\mathbb Q(\\zeta_p)$: $\\frac{p-3}2$ ($p=5$: $1$, $7$: $2$, $11$: $4$, $13$: $5$); totally real cubic: $2$.",
        "**Finite unit groups.** $\\mathbb Q(i)$: $\\mu_4=\\{\\pm1,\\pm i\\}$; $\\mathbb Q(\\sqrt{-3})$: $\\mu_6$; every other imaginary quadratic field: $\\{\\pm1\\}$. Roots of unity in $K$ always form a finite cyclic group; $\\mathbb Q(\\zeta_n)$ contains $\\mu_{n}$ or $\\mu_{2n}$ ($n$ odd).",
        "**Fundamental units of real quadratic fields.** $\\mathbb Q(\\sqrt2)$: $\\varepsilon=1+\\sqrt2$ ($N=-1$); $\\mathbb Q(\\sqrt5)$: $\\varphi=\\frac{1+\\sqrt5}2$ ($N=-1$); $\\mathbb Q(\\sqrt3)$: $2+\\sqrt3$ ($N=+1$); $\\mathbb Q(\\sqrt6)$: $5+2\\sqrt6$; $\\mathbb Q(\\sqrt7)$: $8+3\\sqrt7$; $\\mathbb Q(\\sqrt{10})$: $3+\\sqrt{10}$ ($N=-1$); $\\mathbb Q(\\sqrt{13})$: $\\frac{3+\\sqrt{13}}2$. All units are $\\pm\\varepsilon^n$.",
        "**Pell's equation.** $x^2-dy^2=1$ ($d>0$ non-square) has infinitely many solutions, all powers of a fundamental solution: $d=2$: $(3,2)$ ($=(1+\\sqrt2)^2$); $d=3$: $(2,1)$; $d=5$: $(9,4)$ ($=\\varphi^6$-type); $d=7$: $(8,3)$; $d=10$: $(19,6)$ ($=(3+\\sqrt{10})^2$); $d=13$: $(649,180)$; $d=61$: $(1766319049,226153980)$. Solutions are found from the continued fraction of $\\sqrt d$.",
        "**Logarithmic embedding.** $\\ell:\\mathcal O_K^\\ast\\to\\mathbb R^{r_1+r_2}$, $u\\mapsto(\\log|\\sigma_1u|,\\dots,\\log|\\sigma_{r_1}u|,2\\log|\\sigma_{r_1+1}u|,\\dots)$ is a homomorphism whose image lies in the hyperplane $\\sum x_i=0$ (since $|N(u)|=1$), with kernel $\\mu(K)$. The image is a **lattice** of rank $r_1+r_2-1$ spanning the hyperplane.",
        "**Regulator.** The regulator $R_K$ is the absolute value of any $(r_1+r_2-1)$-minor of the matrix $\\big(\\log|\\sigma_i(\\varepsilon_j)|\\big)$ (times weights). For real quadratic fields $R=\\log\\varepsilon$: $\\mathbb Q(\\sqrt2)$: $0.8814$; $\\mathbb Q(\\sqrt5)$: $0.4812$; $\\mathbb Q(\\sqrt3)$: $1.3170$; $\\mathbb Q(\\sqrt7)$: $2.7687$; $\\mathbb Q(\\sqrt{10})$: $1.8184$. $R$ measures the size of the units.",
        "**A cubic example.** $K=\\mathbb Q(\\sqrt[3]2)$ has $(r_1,r_2)=(1,1)$, rank $1$. The element $\\sqrt[3]2-1$ is a unit ($N=+1$) with inverse $1+\\sqrt[3]2+\\sqrt[3]4$; the fundamental unit is $1+\\sqrt[3]2+\\sqrt[3]4\\approx3.847$ and $\\mu(K)=\\{\\pm1\\}$, so $\\mathcal O_K^\\ast=\\pm\\varepsilon^{\\mathbb Z}$.",
        "**Cyclotomic and $S$-units.** $\\mathbb Q(\\zeta_p)$ has the **cyclotomic units** $\\frac{1-\\zeta^a}{1-\\zeta}$ of finite index in the full unit group (index $=h^+$, the class number of the real subfield, by Kummer). The $S$-unit theorem: elements invertible away from a finite set $S$ of primes form a group of rank $r_1+r_2-1+|S|$.",
      ],
      theory: [
        "**Units and norm.** $u\\in\\mathcal O_K$ is a unit iff $N(u)=\\pm1$: if $uv=1$ then $N(u)N(v)=1$ in $\\mathbb Z$; conversely $N(u)=u\\cdot\\prod_{\\sigma\\ne1}\\sigma(u)\\in\\mathbb Z$ and the product is an algebraic integer in $K$, which is the inverse up to sign.",
        "**Kernel and discreteness.** $\\ell(u)=0$ iff all conjugates have absolute value $1$; the set of integers in $K$ whose conjugates all lie in a bounded region is finite (the characteristic polynomial has bounded integer coefficients), so the kernel consists of finitely many elements, forming a finite group of roots of unity. The same finiteness shows the image of $\\ell$ is discrete in $\\mathbb R^{r_1+r_2}$.",
        "**The image spans the hyperplane (Dirichlet's pigeonhole).** For each real place $i$ Minkowski's theorem gives $\\alpha\\in\\mathcal O_K$ with prescribed sizes $|\\sigma_j(\\alpha)|<c_j$ ($j\\ne i$) and norm bounded by a constant $B$. There are finitely many ideals $(\\alpha)$ of norm $\\le B$, so two of the resulting $\\alpha$ generate the same ideal and differ by a unit $u$ with $\\log|\\sigma_ju|<0$ for $j\\ne i$. These vectors have a nonvanishing determinant, so they span the hyperplane.",
        "**Free of rank $r_1+r_2-1$.** A discrete subgroup of a real vector space is free abelian of rank at most the dimension (here $r_1+r_2-1$); spanning gives equality. Hence $\\mathcal O_K^\\ast\\cong\\mu(K)\\times\\mathbb Z^{r_1+r_2-1}$.",
        "**Pell via units.** In $\\mathbb Z[\\sqrt d]$, $x+y\\sqrt d$ is a unit of norm $+1$ iff $x^2-dy^2=1$. The unit group has rank $1$, so these solutions are $\\pm\\eta^n$ for a smallest $\\eta>1$, a power of the fundamental unit $\\varepsilon$ of $\\mathcal O_K$: $\\eta=\\varepsilon$ if $N(\\varepsilon)=+1$ and $\\varepsilon\\in\\mathbb Z[\\sqrt d]$; $\\eta=\\varepsilon^2$ if $N(\\varepsilon)=-1$ ($d=2$: $(1+\\sqrt2)^2=3+2\\sqrt2$); and for $d\\equiv1\\pmod 4$ a higher power may be needed ($d=5$: $\\varphi^3=2+\\sqrt5$ has norm $-1$, so $\\eta=\\varphi^6=9+4\\sqrt5$).",
        "**Regulator and the class number formula.** The residue of $\\zeta_K$ at $s=1$ is $\\frac{2^{r_1}(2\\pi)^{r_2}\\,h_K\\,R_K}{w_K\\sqrt{|d_K|}}$: the regulator multiplies the class number, so large units correspond to small class numbers (Brauer-Siegel: $hR\\approx\\sqrt{|d_K|}$).",
      ],
      proofs: [
        "**Units of $\\mathbb Z[\\sqrt2]$.** $N(a+b\\sqrt2)=a^2-2b^2=\\pm1$. $(1+\\sqrt2)^2=3+2\\sqrt2$ ($9-8=1$ ✓), $(1+\\sqrt2)^3=7+5\\sqrt2$ ($49-50=-1$ ✓), $(1+\\sqrt2)^{-1}=-1+\\sqrt2$. There is no smaller unit $>1$: $a+b\\sqrt2$ with $a,b\\ge1$ is already at least $1+\\sqrt2$. So $\\varepsilon=1+\\sqrt2$ and $\\mathcal O^\\ast=\\pm(1+\\sqrt2)^{\\mathbb Z}$ ✓.",
        "**Pell for $d=7$.** Try $y=1,2,3$: $7y^2+1=8,29,64$; $64=8^2$ at $y=3$, so $(8,3)$ and $\\varepsilon=8+3\\sqrt7$ with $N=+1$ (there is no unit of norm $-1$ since $x^2-7y^2=-1$ is impossible mod $7$: $-1$ is not a square mod $7$). $R=\\log(8+3\\sqrt7)=2.7687$ ✓.",
        "**The cubic unit.** $\\alpha=\\sqrt[3]2$. $(\\alpha-1)(\\alpha^2+\\alpha+1)=\\alpha^3-1=2-1=1$ ✓, so $\\alpha-1$ is a unit. Numerically $\\alpha=1.2599$: $\\alpha-1=0.2599$ and $1+\\alpha+\\alpha^2=3.8473$, product $1.0000$ ✓. The logarithmic image $\\ell(\\varepsilon)$ with $\\varepsilon=\\alpha^2+\\alpha+1$: real place $\\log3.847=1.347$, complex place $2\\log|\\sigma_2\\varepsilon|=-1.347$, sum $=0$ ✓ (the trace-zero hyperplane).",
        "**Rank of $\\mathbb Q(\\zeta_5)$.** $(r_1,r_2)=(0,2)$, rank $1$. The unit $\\varphi=-(\\zeta^2+\\zeta^3)=\\frac{1+\\sqrt5}2$ lies in the real subfield; $\\mathcal O^\\ast=\\mu_{10}\\times\\varphi^{\\mathbb Z}$ (roots of unity of order $10$). Cyclotomic unit $\\frac{1-\\zeta^2}{1-\\zeta}=1+\\zeta$ has norm $\\Phi_5(-1)=1$ ✓.",
        "**Why $x^2-7y^2=-1$ is impossible.** Modulo $7$: $x^2\\equiv-1\\equiv6$, but squares mod $7$ are $0,1,2,4$. So the fundamental unit $8+3\\sqrt7$ has norm $+1$ and the unit group's \"sign\" is $\\pm1$ only, not mixing norms.",
      ],
      example: [
        "**Diophantine equations.** Pell's equation was posed by Fermat and solved by Lagrange; unit groups solve Thue equations and Mordell equations $y^2=x^3+k$ in rings of integers, and Baker's theory gives effective bounds on integer solutions.",
        "**Cryptography and computation.** Computing $R_K$, $h_K$ and the unit group is a hard problem used (via class-group and regulator computations) in some cryptosystems, and in the number field sieve units are controlled to make sieving relations smooth.",
        "**Geometry and analysis.** The unit lattice gives the Dirichlet fundamental domain for the action on the norm-one torus; the regulator appears in $\\zeta_K(s)$ at $s=1$ and $s=0$ (the analytic class number formula) and in the Birch-Swinnerton-Dyer formula as a height regulator.",
      ],
      mistakes: [
        "Assuming units are only $\\pm1$ (true for $\\mathbb Z$ and most imaginary quadratic fields, false in general): real quadratic fields always have infinitely many.",
        "Miscounting the rank: it is $r_1+r_2-1$, not $r_1+r_2$ and not $n-1$ (for $\\mathbb Q(\\zeta_5)$: $n=4$ but the rank is $1$).",
        "Forgetting the weight $2$ for complex places in the logarithmic embedding; without it the image is not in the hyperplane $\\sum x_i=0$.",
        "Treating the smallest solution of $x^2-dy^2=1$ as the fundamental unit when a unit of norm $-1$ exists: $(1+\\sqrt2)$ has norm $-1$ and its square gives $(3,2)$.",
        "Believing every real quadratic field has a unit of norm $-1$: $\\mathbb Q(\\sqrt3)$ and $\\mathbb Q(\\sqrt7)$ do not.",
      ],
      formulas: [
        "$\\mathcal O_K^\\ast\\cong\\mu(K)\\times\\mathbb Z^{r_1+r_2-1}$; unit iff $N(u)=\\pm1$; $r_1+2r_2=n$",
        "$\\ell(u)=(\\log|\\sigma_iu|\\ \\text{or}\\ 2\\log|\\sigma_iu|)_i\\in\\{\\sum x_i=0\\}$; real quadratic: $R=\\log\\varepsilon$",
        "fundamental units: $1+\\sqrt2$, $\\frac{1+\\sqrt5}2$, $2+\\sqrt3$, $8+3\\sqrt7$, $3+\\sqrt{10}$, $\\sqrt[3]2^2+\\sqrt[3]2+1$",
        "residue of $\\zeta_K$ at $1$: $\\frac{2^{r_1}(2\\pi)^{r_2}hR}{w\\sqrt{|d_K|}}$; $S$-units rank $r_1+r_2-1+|S|$",
      ],
      deep: {
        intro: [
          "**Effective results and Baker's method.** Dirichlet's theorem is ineffective in that it does not produce generators; algorithms (Buchmann) compute fundamental units, but the regulator can be exponentially large in $\\sqrt d$ (for Pell, $\\log\\varepsilon$ can be about $\\sqrt d$ in size). Baker's theorem on linear forms in logarithms gives effective bounds for solutions of unit equations $u+v=1$.",
          "**Higher regulators and $K$-theory.** The unit group is $K_1(\\mathcal O_K)$, and Borel's theorem computes the ranks of $K_n(\\mathcal O_K)$; the regulator generalizes to Borel and Beilinson regulators, which enter Lichtenbaum-type conjectures for special values of $\\zeta_K(s)$.",
        ],
        key: [
          "**Baker's theorem:** effective bounds for $S$-unit equations.",
          "**$K_1(\\mathcal O_K)=\\mathcal O_K^\\ast$:** Dirichlet's theorem is the first case of Borel's computation of $K_n$.",
          "**Beilinson regulator** generalizes $R_K$ to higher $K$-groups.",
        ],
        example: [
          "**Unit equation.** $u+v=1$ in $S$-units has finitely many solutions (Siegel, Mahler); over $\\mathbb Z[\\frac12]$ the solutions $(u,v)$ include $(2,-1)$, $(\\frac12,\\frac12)$, $(-1,2)$.",
          "**Large regulator.** $d=61$: $\\varepsilon=\\frac{39+5\\sqrt{61}}2$ (norm $-1$), while the Pell solution $(1766319049,226153980)$ is $\\varepsilon^6$.",
          "**Borel.** $\\operatorname{rank}K_{2k-1}(\\mathcal O_K)$: $r_1+r_2$ ($k$ odd $\\ge3$) or $r_2$ ($k$ even).",
        ],
        mistakes: [
          "Believing Pell's smallest solution is small: it can have thousands of digits for moderate $d$.",
          "Ignoring that finiteness of solutions of unit equations is not effective without Baker.",
          "Mixing the unit group's rank with $\\operatorname{rank}K_1$ of other rings.",
        ],
        formulas: [
          "$K_1(\\mathcal O_K)=\\mathcal O_K^\\ast$; $\\operatorname{rank}K_{2k-1}=r_1+r_2$ ($k$ odd $\\ge3$), $r_2$ ($k$ even)",
          "$u+v=1$ in the $S$-units has finitely many solutions (Siegel, Mahler)",
          "$61$: $\\varepsilon=\\frac{39+5\\sqrt{61}}2$, Pell solution $=\\varepsilon^6$",
        ],
      },
      quiz: [
        mc("Basics", "A unit of $\\mathcal O_K$ has norm", "$\\pm1$", ["$0$", "prime", "$2$"], "Norm is multiplicative."),
        mc("Basics", "The units of $\\mathbb Z[i]$ are", "$\\pm1,\\pm i$", ["only $\\pm1$", "infinitely many", "all nonzero elements"], "Finite: imaginary quadratic."),
        mc("Key ideas", "Dirichlet's unit theorem gives rank", "$r_1+r_2-1$", ["$r_1+r_2$", "$n-1$", "$r_2$"], "Real plus complex places minus one."),
        mc("Key ideas", "A fundamental unit of $\\mathbb Q(\\sqrt2)$ is", "$1+\\sqrt2$", ["$\\sqrt2$", "$2+\\sqrt2$", "$1-\\sqrt2$ only up to sign: no unit"], "Norm $-1$."),
        mc("Worked examples", "The smallest solution of $x^2-7y^2=1$ is", "$(8,3)$", ["$(3,1)$", "$(2,1)$", "$(7,1)$"], "$64-63=1$."),
        mc("Worked examples", "The rank of the unit group of $\\mathbb Q(\\zeta_7)$ is", "$2$", ["$1$", "$6$", "$3$"], "$\\frac{p-3}2$."),
        mc("Worked examples", "$x^2-7y^2=-1$ has solutions", "none, since $-1$ is not a square mod $7$", ["infinitely many", "exactly one", "only trivial ones"], "$6$ is not a square mod $7$."),
        mc("Theory and proofs", "The logarithmic embedding sends units into", "the hyperplane $\\sum x_i=0$", ["a line", "all of $\\mathbb R^n$", "a sphere"], "Because $|N(u)|=1$."),
        mc("Theory and proofs", "The kernel of the logarithmic embedding is", "the roots of unity in $K$", ["trivial always", "all units", "the units of norm $1$"], "Absolute values all $1$."),
        mc("Theory and proofs", "The regulator of a real quadratic field is", "$\\log\\varepsilon$", ["$\\varepsilon$", "$h$", "$\\log d$"], "Covolume of the unit lattice."),
        mc("Common mistakes", "Every real quadratic field has a unit of norm $-1$", "is false ($\\mathbb Q(\\sqrt3)$)", ["is true", "holds only for $d=2$", "is unknown"], "$x^2-3y^2=-1$ is impossible mod $3$."),
        mc("Common mistakes", "The weight in the logarithmic embedding at a complex place is", "$2$", ["$1$", "$0$", "$\\frac12$"], "Needed for the hyperplane."),
        mc("Common mistakes", "The unit rank of $\\mathbb Q(\\zeta_5)$ is", "$1$ (not $3$)", ["$3$", "$4$", "$0$"], "$r_1+r_2-1=0+2-1$.", true),
        mc("Quick reference", "$\\mathbb Q(\\sqrt[3]2)$ has fundamental unit", "$1+\\sqrt[3]2+\\sqrt[3]4$", ["$\\sqrt[3]2$", "$1+\\sqrt[3]2$", "$\\sqrt[3]2-2$"], "Inverse of $\\sqrt[3]2-1$."),
        mc("Quick reference", "The $S$-unit rank is", "$r_1+r_2-1+|S|$", ["$r_1+r_2-1$", "$|S|$", "$r_1+r_2$"], "Each prime in $S$ adds a generator."),
      ],
    },
  );

  // ---- Figures: the unit lattice (Pell orbit); logarithmic image in the hyperplane. ----
  const pellOrbit = (() => {
    let inner = text(240, 14, "Powers of the fundamental unit 1 + sqrt2 of Z[sqrt2]", label("fg-ta", "middle", 12));
    const heads = ["n", "(1 + sqrt2)^n", "a^2 - 2b^2"]; const xs = [90, 240, 390];
    heads.forEach((h, k) => { inner += text(xs[k], 38, h, label("fg-tb", "middle", 11)); });
    inner += line(40, 46, 440, 46, "fg-axis");
    const rows = [["1", "1 + 1 sqrt2", -1], ["2", "3 + 2 sqrt2", 1], ["3", "7 + 5 sqrt2", -1], ["4", "17 + 12 sqrt2", 1], ["5", "41 + 29 sqrt2", -1], ["6", "99 + 70 sqrt2", 1]];
    rows.forEach(([n, u, nm], k) => { const y = 64 + k * 17; inner += text(xs[0], y, n, label("fg-t", "middle", 11)) + text(xs[1], y, u, label("fg-t", "middle", 11)) + text(xs[2], y, nm > 0 ? "+1" : "-1", label(nm > 0 ? "fg-tb" : "fg-tc", "middle", 11)); });
    inner += text(240, 172, "each row = previous row x (1 + sqrt2); norms alternate; R = log(1 + sqrt2) = 0.8814", label("fg-tm", "middle", 9));
    return FG.svg(inner, "A table of powers n equals 1 to 6 of the unit 1 plus square root of 2 in the ring Z adjoin square root 2: 1 plus sqrt 2, 3 plus 2 sqrt 2, 7 plus 5 sqrt 2, 17 plus 12 sqrt 2, 41 plus 29 sqrt 2 and 99 plus 70 sqrt 2 with norms alternating minus 1, plus 1, minus 1, plus 1, minus 1, plus 1", { w: 480, h: 176 });
  })();
  const logImage = (() => {
    let inner = text(240, 14, "Logarithmic embedding: units form a lattice in the line x1 + x2 = 0", label("fg-ta", "middle", 11));
    const ox = 240; const oy = 92; const step = 46;
    inner += line(60, oy - 50, 420, oy + 50, "fg-axis");
    for (let n = -3; n <= 3; n += 1) { const px = ox + n * step * 0.9; const py = oy + (px - ox) * 0.2778; inner += circle(px, py, 4, n === 0 ? "fg-fill-c" : n === 1 ? "fg-fill-b" : "fg-fill-a") + text(px, py - 12, n === 0 ? "1" : `eps^${n}`, label("fg-tm", "middle", 8)); }
    inner += text(240, 150, "image of eps^n = n x (0.8814, -0.8814): spacing R = log(1 + sqrt 2)", label("fg-ta", "middle", 10)) + text(240, 166, "one generator: rank r1 + r2 - 1 = 1", label("fg-tb", "middle", 10));
    return FG.svg(inner, "A straight line in the plane representing the hyperplane x1 plus x2 equal to zero with equally spaced dots on it labelled epsilon to the n for n from minus 3 to 3, the logarithmic images of the powers of the fundamental unit 1 plus square root of 2 of Q of square root of 2, with spacing the regulator 0.8814", { w: 480, h: 176 });
  })();
  FIGURES["dirichlet-unit-theorem-logarithmic-embedding-fundamental-units-pell-equations-and-the-regulator"] = [
    { section: "Key ideas", caption: "Powers of one fundamental unit give all units; their logarithms are equally spaced.", svg: logImage },
    { section: "Worked examples", caption: "The units of Z[sqrt 2] and their norms alternate between -1 and +1.", svg: pellOrbit },
  ];
})();
