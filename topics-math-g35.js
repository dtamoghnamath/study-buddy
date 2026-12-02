// Built-in topics (Mathematics, graduate, Algebraic number theory, part 2): the ideal class group and Dirichlet's unit theorem.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "ideal-class-group-fractional-ideals-minkowski-bound-class-number-computations-and-quadratic-forms",
      subject: "Mathematics",
      stage: "Graduate",
      title: "The Ideal Class Group: Fractional Ideals, the Minkowski Bound, Class Number Computations and Binary Quadratic Forms",
      keywords: ["ideal class group of a number field is finite", "fractional ideals form a group modulo principal ideals", "minkowski bound and geometry of numbers", "class number of imaginary quadratic fields h(-23)=3", "class number one imaginary quadratic fields heegner stark baker", "binary quadratic forms and class group correspondence", "reduced forms and counting the class number", "primes of the form x squared plus 5 y squared", "class number formula analytic h r regulator", "dirichlet class number formula for quadratic fields", "unique factorization holds iff class number is one", "gauss class number problem"],
      intro: [
        "How badly does unique factorization of elements fail in $\\mathcal O_K$? The **ideal class group** $\\operatorname{Cl}(K)$ answers: it is the group of **fractional ideals** modulo principal ones. Its order $h_K$, the **class number**, equals $1$ exactly when $\\mathcal O_K$ is a PID, hence a UFD. The groundbreaking fact is that $\\operatorname{Cl}(K)$ is always **finite**.",
        "Finiteness comes from Minkowski's geometry of numbers: every ideal class contains an integral ideal of norm at most the **Minkowski bound** $M_K=\\frac{n!}{n^n}\\big(\\frac4\\pi\\big)^{r_2}\\sqrt{|d_K|}$, and there are only finitely many ideals of bounded norm. Computing $\\operatorname{Cl}(K)$ becomes a finite search over the primes below $M_K$.",
        "This guide defines the class group, proves finiteness from the Minkowski bound, computes the class groups of several imaginary quadratic fields by hand ($\\mathbb Q(\\sqrt{-5})$, $\\mathbb Q(\\sqrt{-23})$), connects ideals to binary quadratic forms (Gauss), and states Dirichlet's class number formula and the classification of fields with $h=1$.",
      ],
      key: [
        "**Class group.** A fractional ideal is a nonzero finitely generated $\\mathcal O_K$-submodule $I\\subset K$; they form an abelian group $I_K$ (inverse $I^{-1}=\\{x:xI\\subset\\mathcal O_K\\}$). Principal ones $P_K=\\{(\\alpha)\\}$ form a subgroup; $\\operatorname{Cl}(K)=I_K/P_K$, and $\\mathcal O_K$ is a PID iff $\\operatorname{Cl}(K)=1$. The exact sequence $1\\to\\mathcal O_K^\\ast\\to K^\\ast\\to I_K\\to\\operatorname{Cl}(K)\\to1$ relates units, elements, ideals and classes.",
        "**Minkowski bound.** Every ideal class contains an integral ideal with $N(I)\\le M_K=\\frac{n!}{n^n}\\big(\\frac4\\pi\\big)^{r_2}\\sqrt{|d_K|}$. For imaginary quadratic fields ($n=2$, $r_2=1$) this is $M_K=\\frac2\\pi\\sqrt{|D|}$: $\\mathbb Q(\\sqrt{-5})$: $2.85$; $\\mathbb Q(\\sqrt{-23})$: $3.05$; $\\mathbb Q(\\sqrt{-15})$: $2.47$; $\\mathbb Q(\\sqrt{-24})$: $3.12$.",
        "**Class group of $\\mathbb Q(\\sqrt{-5})$.** $M=2.85$, so only primes above $2$ matter. $2=\\mathfrak p^2$ with $\\mathfrak p=(2,1+\\sqrt{-5})$ non-principal (no element of norm $2$), so $\\operatorname{Cl}\\supseteq\\{1,[\\mathfrak p]\\}$ and every class is $1$ or $[\\mathfrak p]$. Hence $\\operatorname{Cl}\\cong\\mathbb Z/2$, $h=2$.",
        "**Class group of $\\mathbb Q(\\sqrt{-23})$.** $D=-23$, $M=3.05$: check primes $2$ and $3$. $x^2+x+6$ ($\\mathcal O=\\mathbb Z[\\frac{1+\\sqrt{-23}}2]$): $2$ splits into $\\mathfrak p_2\\bar{\\mathfrak p}_2$ since $-23\\equiv1\\pmod8$; $3$ splits as well. The class of $\\mathfrak p_2$ has order $3$ ($\\mathfrak p_2^3=(\\frac{3+\\sqrt{-23}}2)$ of norm $\\frac{9+23}4=8$). Hence $\\operatorname{Cl}\\cong\\mathbb Z/3$, $h=3$.",
        "**Class numbers of imaginary quadratic fields.** $h(-3)=h(-4)=h(-7)=h(-8)=h(-11)=h(-19)=h(-43)=h(-67)=h(-163)=1$; $h(-15)=h(-20)=h(-24)=2$; $h(-23)=h(-31)=3$; $h(-84)=4$; $h(-71)=7$. **Heegner-Stark-Baker:** the nine discriminants $-3,-4,-7,-8,-11,-19,-43,-67,-163$ are the only imaginary quadratic fields with $h=1$.",
        "**Binary quadratic forms.** Primitive positive definite forms $ax^2+bxy+cy^2$ of discriminant $D=b^2-4ac<0$ modulo $SL_2(\\mathbb Z)$ form a group (Gauss composition) isomorphic to $\\operatorname{Cl}(\\mathbb Q(\\sqrt D))$ for fundamental $D$. Each class has a unique reduced form $|b|\\le a\\le c$. $D=-20$: reduced forms $x^2+5y^2$ and $2x^2+2xy+3y^2$, so $h=2$; $D=-23$: $x^2+xy+6y^2$, $2x^2\\pm xy+3y^2$: $h=3$.",
        "**Primes of the form $x^2+5y^2$.** A prime $p$ is represented by $x^2+5y^2$ iff $p=5$ or $p\\equiv1,9\\pmod{20}$ (e.g. $29=3^2+5\\cdot2^2$, $41=6^2+5\\cdot1^2$, $61$, $89$, $101$). Primes $p\\equiv3,7\\pmod{20}$ are instead represented by $2x^2+2xy+3y^2$ ($3,7,23,43,47,\\dots$). Which form represents $p$ depends on whether the primes above $p$ are principal.",
        "**Dirichlet's class number formula.** For an imaginary quadratic field with $w$ roots of unity: $h=\\frac{w\\sqrt{|D|}}{2\\pi}L(1,\\chi_D)$ with $\\chi_D=\\big(\\frac D\\cdot\\big)$; for a real quadratic field: $hR=\\frac{\\sqrt D}{2}L(1,\\chi_D)$ with regulator $R=\\log\\varepsilon$. The general analytic class number formula: $\\operatorname{Res}_{s=1}\\zeta_K(s)=\\frac{2^{r_1}(2\\pi)^{r_2}hR}{w\\sqrt{|d_K|}}$.",
      ],
      theory: [
        "**Group structure.** $I_K$ is a group because $\\mathcal O_K$ is Dedekind: every ideal is invertible. The quotient $\\operatorname{Cl}(K)$ is abelian, and the sequence $\\mathcal O_K^\\ast\\to K^\\ast\\to I_K\\to\\operatorname{Cl}\\to1$ shows $\\operatorname{Cl}$ measures obstruction to elements generating ideals, while $\\mathcal O_K^\\ast$ is the kernel (the content of the next guide).",
        "**Minkowski's convex body theorem.** If $C\\subset\\mathbb R^n$ is compact, convex, symmetric, and $\\operatorname{vol}(C)\\ge2^n\\operatorname{covol}(\\Lambda)$ then $C$ contains a nonzero lattice point. Embedding $I\\subset K$ as a lattice in $\\mathbb R^{r_1}\\times\\mathbb C^{r_2}$ with covolume $2^{-r_2}N(I)\\sqrt{|d_K|}$ and choosing a convex body of the right size yields $\\alpha\\in I$ with $|N(\\alpha)|\\le M_KN(I)$.",
        "**Finiteness of the class group.** Given a class, multiply by a suitable fractional ideal so the class contains an integral ideal $J$; apply Minkowski to $J^{-1}$ to find $\\alpha\\in J^{-1}$ with $|N(\\alpha)|\\le M_KN(J^{-1})$. Then $(\\alpha)J$ is an integral ideal in the same class of norm $\\le M_K$. There are finitely many ideals of bounded norm (each prime $p\\le M_K$ has finitely many ideals above it), so $h_K<\\infty$.",
        "**Computation algorithm.** Factor every rational prime $p\\le M_K$ in $\\mathcal O_K$ (Dedekind); the primes above them generate $\\operatorname{Cl}$. Find relations from norms of elements (e.g. $N(a+b\\omega)$ is a smooth integer); the resulting finite abelian group is $\\operatorname{Cl}$. For $\\mathbb Q(\\sqrt{-23})$ one relation $\\mathfrak p_2^3\\sim1$ and nonprincipality of $\\mathfrak p_2$ give $\\mathbb Z/3$.",
        "**Ideals and forms.** An ideal $I=\\mathbb Z a+\\mathbb Z\\frac{-b+\\sqrt D}2$ gives the form $\\frac{N(ax+(\\frac{b+\\sqrt D}2)y)}{N(I)}=ax^2+bxy+cy^2$; changing the $\\mathbb Z$-basis of $I$ is an $SL_2(\\mathbb Z)$-action; multiplication of ideals corresponds to Gauss composition. A form represents $n$ iff $n=N(\\alpha)/N(I)$ for some $\\alpha\\in I$.",
        "**Why the class group feeds into splitting.** A prime $\\mathfrak p$ over $p$ is principal iff $p=N(\\alpha)$ for an $\\alpha\\in\\mathcal O_K$, i.e. iff $p$ is represented by the principal form. So whether $p=x^2+5y^2$ is decided by whether the primes above $p$ lie in the trivial class; class field theory shows this is a congruence condition on $p$ (mod $20$).",
      ],
      proofs: [
        "**$h(\\mathbb Q(\\sqrt{-5}))=2$.** $M=\\frac2\\pi\\sqrt{20}=2.85<3$, so every class has an integral ideal of norm $1$ or $2$. Norm $1$: $(1)$. Norm $2$: $\\mathfrak p=(2,1+\\sqrt{-5})$ unique ($x^2+5\\equiv(x+1)^2\\pmod2$). $\\mathfrak p$ is not principal (norm $2$ would need $a^2+5b^2=2$) and $\\mathfrak p^2=(2)$ is principal. So $\\operatorname{Cl}=\\{1,[\\mathfrak p]\\}\\cong\\mathbb Z/2$ ✓, matching the reduced forms $x^2+5y^2$ and $2x^2+2xy+3y^2$ (discriminant $4-24=-20$ ✓).",
        "**Counting reduced forms for $D=-23$.** Conditions $|b|\\le a\\le c$, $b^2-4ac=-23$, $b$ odd. $a=1$: $b=\\pm1$ gives $c=6$; with $|b|=a$ only $b=+1$ counts: $(1,1,6)$. $a=2$: $b=\\pm1$, $c=\\frac{1+23}8=3$: $(2,1,3)$ and $(2,-1,3)$. $a=3$: $b=\\pm1$: $c=2<a$ no; $b=\\pm3$: $c=\\frac{9+23}{12}$ not an integer. Total $3$ forms: $h=3$ ✓ (the Minkowski bound $3.05$ confirms the search stops at $a\\le3$).",
        "**Which primes are $x^2+5y^2$?** $p=29$: $29-5\\cdot4=9=3^2$ ✓; $p=41$: $41-5=36$ ✓; $p=3$: $3-5<0$ and $3\\ne x^2$: not represented; but $3=2x^2+2xy+3y^2$ at $(0,1)$ ✓; $p=7$: $2x^2+2xy+3y^2$ at $(x,y)=(-2,1)$ gives $8-4+3=7$ ✓. These match the congruence classes $p\\equiv1,9\\pmod{20}$ for $x^2+5y^2$ and $p\\equiv3,7\\pmod{20}$ for the other form.",
        "**$h(-163)=1$ and Euler's polynomial.** $D=-163$, $M=\\frac2\\pi\\sqrt{163}=8.1$: every prime $p\\le8$ is inert in $\\mathbb Q(\\sqrt{-163})$ ($-163$ is a non-residue mod $2,3,5,7$: $-163\\equiv5\\pmod8$; mod $3$: $-163\\equiv2$ non-square; mod $5$: $\\equiv2$ non-square; mod $7$: $\\equiv5$ non-square), so no ideals of norm $\\le8$ except $(1)$ and $\\mathcal O_K$ is a PID. Equivalent to $x^2+x+41$ taking prime values for $x=0,\\dots,39$.",
        "**Class number formula check.** $D=-4$: $w=4$, $L(1,\\chi_{-4})=1-\\frac13+\\frac15-\\cdots=\\frac\\pi4$, so $h=\\frac{4\\cdot2}{2\\pi}\\cdot\\frac\\pi4=1$ ✓.",
      ],
      example: [
        "**Cryptography and factoring.** The class group of an imaginary quadratic order is the group used in class-group-based cryptography; the quadratic sieve and number field sieve exploit relations among small-norm elements exactly as in the class group computation.",
        "**Euler's prime-generating polynomial.** $n^2+n+41$ is prime for $n=0,\\dots,39$ because $\\mathbb Q(\\sqrt{-163})$ has class number one; similarly Fermat's theorem on $p=x^2+y^2$ is class number one for $\\mathbb Q(i)$, and Euler's $p=x^2+2y^2$ for $\\mathbb Q(\\sqrt{-2})$.",
        "**Fermat's Last Theorem.** Kummer's criterion: $x^p+y^p=z^p$ has no nontrivial solutions if $p$ does not divide the class number of $\\mathbb Q(\\zeta_p)$ (regular primes); the irregular primes $37,59,67,\\dots$ need more work.",
      ],
      mistakes: [
        "Believing the class group is trivial because factorization works in $\\mathbb Z$: $h=1$ is the exception, not the rule.",
        "Using the real-quadratic Minkowski bound for imaginary fields: the factor $(4/\\pi)^{r_2}$ and $r_2=1$ matter.",
        "Concluding an ideal is principal because it has small norm: non-principal ideals of norm $2$ and $3$ exist in $\\mathbb Z[\\sqrt{-5}]$.",
        "Counting reduced forms without the boundary conventions ($b\\ge0$ when $|b|=a$ or $a=c$) and double counting.",
        "Assuming a prime of the right residue type is represented by the principal form: that also needs $p$ in the right congruence class, i.e. the primes above $p$ to be principal.",
      ],
      formulas: [
        "$\\operatorname{Cl}(K)=I_K/P_K$; $h_K=1\\iff$ PID; $M_K=\\frac{n!}{n^n}(\\frac4\\pi)^{r_2}\\sqrt{|d_K|}$; imaginary quadratic: $M=\\frac2\\pi\\sqrt{|D|}$",
        "class numbers: $h(-20)=2$, $h(-23)=3$, $h(-84)=4$, $h(-71)=7$; $h=1$ for $D=-3,-4,-7,-8,-11,-19,-43,-67,-163$",
        "$p=x^2+5y^2\\iff p=5$ or $p\\equiv1,9\\pmod{20}$; $p=2x^2+2xy+3y^2\\iff p\\equiv3,7\\pmod{20}$",
        "$h=\\frac{w\\sqrt{|D|}}{2\\pi}L(1,\\chi_D)$ (imaginary quadratic); $hR=\\frac{\\sqrt D}2L(1,\\chi_D)$ (real quadratic)",
      ],
      deep: {
        intro: [
          "**Class field theory preview.** The class group is the Galois group of the **Hilbert class field**, the maximal unramified abelian extension: $\\operatorname{Gal}(H/K)\\cong\\operatorname{Cl}(K)$, and a prime splits completely in $H$ iff it is principal. For $\\mathbb Q(\\sqrt{-5})$, $H=\\mathbb Q(\\sqrt{-5},i)$, which explains $p=x^2+5y^2$.",
          "**Cohen-Lenstra heuristics and class number growth.** The Brauer-Siegel theorem says $\\log(hR)\\sim\\log\\sqrt{|d_K|}$; Cohen-Lenstra predicts the distribution of odd parts of class groups of imaginary quadratic fields (the probability that $\\operatorname{Cl}$ has trivial $p$-part is $\\prod_{k\\ge1}(1-p^{-k})$), and many cases remain conjectural.",
        ],
        key: [
          "**Hilbert class field:** unramified abelian with Galois group $\\operatorname{Cl}(K)$.",
          "**Brauer-Siegel:** $\\log(hR)\\sim\\log\\sqrt{|d_K|}$ as the discriminant grows.",
          "**Cohen-Lenstra:** conjectural distribution of class groups.",
        ],
        example: [
          "**Hilbert class field.** $H(\\mathbb Q(\\sqrt{-5}))=\\mathbb Q(\\sqrt{-5},i)$, degree $2$ over $K$.",
          "**Genus theory.** The $2$-rank of $\\operatorname{Cl}$ of $\\mathbb Q(\\sqrt D)$ is $t-1$ where $t$ is the number of prime divisors of $D$: $D=-20$: $t=2$ so $2$-rank $1$ ✓; $D=-23$: $t=1$, $2$-rank $0$ ✓.",
          "**Cohen-Lenstra.** The probability that the odd part of $\\operatorname{Cl}$ is trivial tends to about $0.755$.",
        ],
        mistakes: [
          "Confusing the Hilbert class field with the narrow Hilbert class field: the narrow one allows ramification at the infinite primes and corresponds to the narrow class group.",
          "Assuming Cohen-Lenstra has been proved: only partial results exist.",
          "Applying genus theory's $2$-rank formula to non-fundamental discriminants.",
        ],
        formulas: [
          "$\\operatorname{Gal}(H/K)\\cong\\operatorname{Cl}(K)$; $\\mathfrak p$ principal $\\iff$ $\\mathfrak p$ splits completely in $H$",
          "$2$-rank of $\\operatorname{Cl}(\\mathbb Q(\\sqrt D))=t-1$ (genus theory)",
          "$\\prod_{k\\ge1}(1-p^{-k})$: Cohen-Lenstra trivial-part probability",
        ],
      },
      quiz: [
        mc("Basics", "The ideal class group is", "fractional ideals modulo principal ideals", ["units modulo roots of unity", "prime ideals", "$\\mathcal O_K$ itself"], "$I_K/P_K$."),
        mc("Basics", "$\\mathcal O_K$ is a PID iff the class number is", "$1$", ["$0$", "prime", "infinite"], "$h=1$."),
        mc("Key ideas", "The Minkowski bound for an imaginary quadratic field is", "$\\frac2\\pi\\sqrt{|D|}$", ["$\\sqrt{|D|}$", "$|D|$", "$\\frac1{\\sqrt{|D|}}$"], "$n=2$, $r_2=1$."),
        mc("Key ideas", "The class number of $\\mathbb Q(\\sqrt{-5})$ is", "$2$", ["$1$", "$3$", "$5$"], "$\\mathfrak p=(2,1+\\sqrt{-5})$ is not principal."),
        mc("Worked examples", "The class group of $\\mathbb Q(\\sqrt{-23})$ is", "$\\mathbb Z/3$", ["trivial", "$\\mathbb Z/2$", "$\\mathbb Z/23$"], "Three reduced forms."),
        mc("Worked examples", "A prime $p$ equals $x^2+5y^2$ iff", "$p=5$ or $p\\equiv1,9\\pmod{20}$", ["$p\\equiv3\\pmod4$", "$p\\equiv1\\pmod5$", "always"], "Example: $29=9+20$."),
        mc("Worked examples", "$x^2+x+41$ is prime for $x=0,\\dots,39$ because", "$\\mathbb Q(\\sqrt{-163})$ has class number one", ["$41$ is prime", "$163$ is prime only", "it is linear"], "Heegner number $163$."),
        mc("Theory and proofs", "Finiteness of the class group follows from", "Minkowski's bound and finiteness of ideals of bounded norm", ["Zorn's lemma", "Sylow's theorems", "the Euclidean algorithm"], "Geometry of numbers."),
        mc("Theory and proofs", "Binary quadratic forms of discriminant $D$ modulo $SL_2(\\mathbb Z)$ correspond to", "the ideal classes of $\\mathbb Q(\\sqrt D)$", ["roots of unity", "units", "ramified primes"], "Gauss composition is ideal multiplication."),
        mc("Theory and proofs", "Dirichlet's class number formula expresses $h$ through", "$L(1,\\chi_D)$", ["$\\zeta(2)$", "the discriminant only", "the number of primes below $M$"], "Analytic input."),
        mc("Common mistakes", "A small-norm ideal is", "not necessarily principal", ["always principal", "always prime", "always trivial"], "$\\mathfrak p$ of norm $2$ in $\\mathbb Z[\\sqrt{-5}]$."),
        mc("Common mistakes", "The number of imaginary quadratic fields with $h=1$ is", "$9$", ["$1$", "infinitely many", "$163$"], "Heegner-Stark-Baker."),
        mc("Common mistakes", "A prime ideal over $p$ is principal iff", "$p$ is the norm of an element (up to the form)", ["$p$ is odd", "$p$ is inert", "$p\\equiv1\\pmod4$"], "Represented by the principal form.", true),
        mc("Quick reference", "The class number of $\\mathbb Q(i)$ is", "$1$", ["$2$", "$4$", "$0$"], "$\\mathbb Z[i]$ is Euclidean."),
        mc("Quick reference", "The Hilbert class field has Galois group", "$\\operatorname{Cl}(K)$", ["the unit group", "$\\mathbb Z$", "trivial"], "Maximal unramified abelian extension."),
      ],
    },
  );

  // ---- Figures: Minkowski bound vs class number; reduced forms for D = -20, -23. ----
  const bounds = (() => {
    let inner = text(240, 14, "Minkowski bound (2/pi) sqrt|D| and class number h", label("fg-ta", "middle", 12));
    const data = [[-15, 2], [-20, 2], [-23, 3], [-24, 2], [-31, 3], [-84, 4], [-163, 1]];
    const ox = 50; const oy = 140; const sx = 62;
    inner += line(ox - 10, oy, ox + 7 * sx, oy, "fg-axis");
    data.forEach(([D, h], k) => { const x = ox + k * sx + 12; const m = (2 / Math.PI) * Math.sqrt(-D);
      inner += rect(x, oy - m * 9, 18, m * 9, "fg-fill-a", 1) + rect(x + 20, oy - h * 18, 14, h * 18, "fg-fill-c", 1) + text(x + 17, oy + 14, String(D), label("fg-tm", "middle", 9)) + text(x + 9, oy - m * 9 - 4, m.toFixed(1), label("fg-ta", "middle", 8)) + text(x + 27, oy - h * 18 - 4, String(h), label("fg-tc", "middle", 9)); });
    inner += text(400, 34, "blue: Minkowski bound", label("fg-ta", "end", 10)) + text(400, 48, "green: class number h", label("fg-tc", "end", 10));
    return FG.svg(inner, "Paired bars for the discriminants minus 15, minus 20, minus 23, minus 24, minus 31, minus 84 and minus 163: a blue bar for the Minkowski bound two over pi times the square root of the absolute discriminant with values 2.5, 2.8, 3.1, 3.1, 3.5, 5.8 and 8.1 and a green bar for the class number with values 2, 2, 3, 2, 3, 4 and 1", { w: 480, h: 176 });
  })();
  const forms = (() => {
    let inner = text(240, 14, "Reduced forms = ideal classes: D = -20 and D = -23", label("fg-ta", "middle", 12));
    inner += rect(30, 34, 200, 120, "fg-fill-a", 4) + text(130, 54, "D = -20  (h = 2)", label("fg-ta", "middle", 12)) + text(130, 82, "x^2 + 5y^2", label("fg-t", "middle", 12)) + text(130, 100, "2x^2 + 2xy + 3y^2", label("fg-t", "middle", 12)) + text(130, 126, "Cl = Z/2", label("fg-tb", "middle", 11)) + text(130, 144, "p = x^2+5y^2: 29, 41, 61, ...", label("fg-tm", "middle", 9));
    inner += rect(250, 34, 200, 120, "fg-fill-c", 4) + text(350, 54, "D = -23  (h = 3)", label("fg-tc", "middle", 12)) + text(350, 76, "x^2 + xy + 6y^2", label("fg-t", "middle", 11)) + text(350, 94, "2x^2 + xy + 3y^2", label("fg-t", "middle", 11)) + text(350, 112, "2x^2 - xy + 3y^2", label("fg-t", "middle", 11)) + text(350, 134, "Cl = Z/3", label("fg-tc", "middle", 11)) + text(350, 148, "the last two are inverses", label("fg-tm", "middle", 9));
    return FG.svg(inner, "Two boxes listing the reduced binary quadratic forms: for discriminant minus 20 the two forms x squared plus 5 y squared and 2 x squared plus 2 x y plus 3 y squared giving the class group Z mod 2, and for discriminant minus 23 the three forms x squared plus x y plus 6 y squared, 2 x squared plus x y plus 3 y squared and 2 x squared minus x y plus 3 y squared giving the class group Z mod 3", { w: 480, h: 176 });
  })();
  FIGURES["ideal-class-group-fractional-ideals-minkowski-bound-class-number-computations-and-quadratic-forms"] = [
    { section: "Key ideas", caption: "The Minkowski bound tells you how few primes need checking.", svg: bounds },
    { section: "Worked examples", caption: "Reduced forms are the ideal classes: two for D = -20, three for D = -23.", svg: forms },
  ];
})();
