// Built-in topics (Mathematics, graduate, Algebraic number theory, part 4): p-adic numbers.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "p-adic-numbers-ultrametric-absolute-value-hensels-lemma-ostrowski-product-formula-and-the-hasse-principle",
      subject: "Mathematics",
      stage: "Graduate",
      title: "The p-adic Numbers: the Ultrametric Absolute Value, Hensel's Lemma, Ostrowski's Theorem, the Product Formula and the Hasse Principle",
      keywords: ["p adic numbers q_p completion of the rationals", "p adic absolute value and valuation", "p adic integers z_p as an inverse limit", "ultrametric inequality and isosceles triangles", "hensel lemma lifting roots modulo p", "square roots in q_p and squares among p adic units", "ostrowski theorem absolute values on q", "product formula for absolute values", "hasse principle and hasse minkowski theorem", "p adic expansion of minus one", "teichmuller representatives and units of z_p", "selmer cubic fails the hasse principle"],
      intro: [
        "The real numbers complete $\\mathbb Q$ with respect to the usual distance. For each prime $p$ there is a completely different notion of size: a rational number is **$p$-adically small** if it is divisible by a high power of $p$. The completion of $\\mathbb Q$ under this distance is the field $\\mathbb Q_p$ of **$p$-adic numbers**, and its ring of integers is $\\mathbb Z_p$. These fields behave like power series in $p$ rather than like decimals, and they turn congruences modulo all powers of $p$ into single statements about convergence.",
        "$\\mathbb Q_p$ satisfies the **ultrametric inequality** $|x+y|_p\\le\\max(|x|_p,|y|_p)$, so its geometry is strange: every triangle is isosceles, every point of a ball is its centre, and a series converges iff its terms tend to $0$. In return, **Hensel's lemma** lifts roots of polynomials from $\\mathbb F_p$ to $\\mathbb Z_p$ by a Newton iteration with no analytic hypotheses.",
        "This guide constructs $\\mathbb Q_p$ and $\\mathbb Z_p$, computes $p$-adic expansions, proves Hensel's lemma and uses it to decide which numbers are squares, states **Ostrowski's theorem** and the **product formula** (every nontrivial absolute value on $\\mathbb Q$ is $|\\cdot|_\\infty$ or $|\\cdot|_p$), and explains the **local-global (Hasse) principle**.",
      ],
      key: [
        "**The $p$-adic absolute value.** For $x=p^v\\frac ab$ with $p\\nmid ab$: $v_p(x)=v$ and $|x|_p=p^{-v}$ (with $|0|_p=0$). It is multiplicative, and $|x+y|_p\\le\\max(|x|_p,|y|_p)$ (ultrametric), with equality if $|x|_p\\ne|y|_p$. Example: $12=2^2\\cdot3$: $|12|_2=\\frac14$, $|12|_3=\\frac13$, $|12|_5=1$.",
        "**$\\mathbb Q_p$ and $\\mathbb Z_p$.** $\\mathbb Q_p$ is the completion of $\\mathbb Q$ for $|\\cdot|_p$; $\\mathbb Z_p=\\{|x|_p\\le1\\}$ is a local ring with maximal ideal $p\\mathbb Z_p$ and $\\mathbb Z_p/p^n\\mathbb Z_p=\\mathbb Z/p^n$, so $\\mathbb Z_p=\\varprojlim\\mathbb Z/p^n$. Every $x\\in\\mathbb Z_p$ is uniquely $\\sum_{i\\ge0}a_ip^i$ with digits $0\\le a_i<p$; every element of $\\mathbb Q_p$ is $p^{-m}$ times such a series.",
        "**Strange identities.** $\\sum_{i\\ge0}p^i=\\frac1{1-p}$ in $\\mathbb Z_p$ (the series converges because $p^i\\to0$). So $-1=(p-1)+(p-1)p+(p-1)p^2+\\cdots$: in $\\mathbb Z_3$, $-1=2+2\\cdot3+2\\cdot9+\\cdots$. And $1+2+4+8+\\cdots=-1$ in $\\mathbb Z_2$.",
        "**Topology.** $\\mathbb Z_p$ is compact, totally disconnected, homeomorphic to the Cantor set; $\\mathbb Q_p$ is locally compact. Balls are both open and closed; $|x|_p$ takes only values $p^{\\mathbb Z}$; a sequence of integers $n_k$ converges $p$-adically to $x$ iff $n_k\\equiv x\\pmod{p^m}$ eventually for every $m$.",
        "**Hensel's lemma.** If $f\\in\\mathbb Z_p[x]$, $a\\in\\mathbb Z_p$ with $f(a)\\equiv0\\pmod p$ and $f'(a)\\not\\equiv0\\pmod p$, there is a unique $\\alpha\\in\\mathbb Z_p$ with $f(\\alpha)=0$ and $\\alpha\\equiv a\\pmod p$. The iteration $a_{k+1}=a_k-\\frac{f(a_k)}{f'(a_k)}$ doubles the number of correct digits. A simple root mod $p$ lifts to a root in $\\mathbb Z_p$.",
        "**Square roots in $\\mathbb Q_p$.** For odd $p$, a $p$-adic unit is a square iff its residue mod $p$ is a square; for $p=2$, a unit is a square iff it is $\\equiv1\\pmod8$. $\\sqrt2\\in\\mathbb Q_7$ ($3^2\\equiv2$): $\\sqrt2=3+1\\cdot7+2\\cdot7^2+6\\cdot7^3+1\\cdot7^4+2\\cdot7^5+\\cdots$; $\\sqrt{-1}\\in\\mathbb Q_5$: $2+1\\cdot5+2\\cdot5^2+1\\cdot5^3+3\\cdot5^4+\\cdots$; $\\sqrt2\\notin\\mathbb Q_5$ and $\\sqrt{-1}\\notin\\mathbb Q_3$. So $\\mathbb Q_p^\\ast/(\\mathbb Q_p^\\ast)^2$ has order $4$ ($p$ odd), $8$ ($p=2$).",
        "**Structure of units.** For odd $p$: $\\mathbb Z_p^\\ast\\cong\\mu_{p-1}\\times(1+p\\mathbb Z_p)$, where $\\mu_{p-1}$ consists of the **Teichmuller representatives** (the $(p-1)$-th roots of unity, lifted by Hensel) and $1+p\\mathbb Z_p\\cong\\mathbb Z_p$ via $\\log$ (and $\\exp$ on $p\\mathbb Z_p$). So $\\mathbb Q_p^\\ast\\cong p^{\\mathbb Z}\\times\\mu_{p-1}\\times\\mathbb Z_p$.",
        "**Ostrowski and the product formula.** Every nontrivial absolute value on $\\mathbb Q$ is equivalent to $|\\cdot|_\\infty$ or to $|\\cdot|_p$ for a prime $p$. For $x\\in\\mathbb Q^\\ast$: $|x|_\\infty\\prod_p|x|_p=1$. Check $x=12$: $12\\cdot\\frac14\\cdot\\frac13=1$ ✓. This is the first example of the global/local interplay: a number is controlled by all its absolute values at once.",
        "**Local-global (Hasse) principle.** **Hasse-Minkowski:** a quadratic form over $\\mathbb Q$ represents $0$ nontrivially iff it does over $\\mathbb R$ and over every $\\mathbb Q_p$. Example: $x^2+y^2=3z^2$ has no rational solution because $-1$ is not a square mod $3$ (no solution in $\\mathbb Q_3$). The principle fails beyond quadrics: Selmer's cubic $3x^3+4y^3+5z^3=0$ has solutions in every $\\mathbb Q_p$ and $\\mathbb R$ but none in $\\mathbb Q$.",
      ],
      theory: [
        "**Construction of $\\mathbb Q_p$.** The set of Cauchy sequences of rationals for $|\\cdot|_p$ modulo null sequences is a field; $|\\cdot|_p$ extends to it. Every Cauchy sequence is eventually congruent to a unique compatible system of residues $x_n\\in\\mathbb Z/p^n$, giving the inverse-limit description and the digit expansions: the partial sums $\\sum_{i<n}a_ip^i$ converge because $|a_ip^i|_p\\le p^{-i}\\to0$.",
        "**Ultrametric consequences.** If $|x|\\ne|y|$ then $|x+y|=\\max$ (strict case). Hence in any triangle two sides are equal and the third is no larger; every point in an open ball is a centre; two balls are disjoint or nested; $\\sum a_n$ converges iff $a_n\\to0$ (so even $\\sum_{n\\ge1}p^n/n$ converges).",
        "**Proof of Hensel's lemma.** Set $a_0=a$. Newton's step $a_{k+1}=a_k-f(a_k)/f'(a_k)$ with $|f'(a_k)|=1$ gives, by Taylor expansion, $f(a_{k+1})=f(a_k)-f(a_k)+O(f(a_k)^2)$, so $|f(a_{k+1})|\\le|f(a_k)|^2$: the valuation of $f(a_k)$ at least doubles each step. The $a_k$ form a Cauchy sequence with limit a root; uniqueness follows from $f(x)-f(y)=(x-y)\\cdot$unit.",
        "**Why squares are as stated.** For odd $p$, $u=a^2+pt$ with $a\\not\\equiv0$ is a root of $x^2-u$ with derivative $2x\\not\\equiv0\\pmod p$, so Hensel gives a root; for $p=2$, $f'(x)=2x$ is never a unit, so one uses the refined version $|f(a)|<|f'(a)|^2$, requiring $u\\equiv1\\pmod 8$.",
        "**Proof of Ostrowski (outline).** For an absolute value $|\\cdot|$ on $\\mathbb Q$ either $|n|>1$ for some integer $n$ (Archimedean case: expand integers in base $m$ and compare, obtaining $|n|=n^{s}$, $0<s\\le1$, i.e. a power of the usual one) or $|n|\\le1$ for all integers (non-Archimedean): then the set $\\{n:|n|<1\\}$ is a prime ideal $(p)$ and $|x|=|x|_p^s$.",
        "**Hasse principle and obstructions.** Hasse-Minkowski combines the local conditions through reciprocity: the Hilbert symbols satisfy $\\prod_v(a,b)_v=1$ (the product formula analogue of quadratic reciprocity), so a quadratic form that is isotropic everywhere locally is globally isotropic. For higher degree the failure is measured by the **Brauer-Manin obstruction** and the Tate-Shafarevich group.",
      ],
      proofs: [
        "**Lifting $\\sqrt2$ in $\\mathbb Z_7$.** $f=x^2-2$, $a_0=3$ ($9-2=7\\equiv0$, $f'(3)=6\\not\\equiv0$). Newton: $a_1\\equiv3-\\frac7{6}\\equiv10\\pmod{49}$ ($10^2-2=98=2\\cdot49$ ✓); $a_2\\equiv108\\pmod{343}$ ($108^2-2=11662=34\\cdot343$ ✓); next $2166\\pmod{2401}$ and $4567\\pmod{16807}$. Digits: $3,1,2,6,1,2,\\dots$ ✓ (the digit sequence is read off from $108=3+1\\cdot7+2\\cdot49$, $2166=108+6\\cdot343$, ...).",
        "**$-1$ in $\\mathbb Z_5$.** $2^2+1=5$, so $a_0=2$. $a_1=7\\pmod{25}$ ($49+1=50=2\\cdot25$ ✓), $a_2=57\\pmod{125}$ ($3250=26\\cdot125$ ✓), $a_3=182\\pmod{625}$, $a_4=2057\\pmod{3125}$ ($2057^2+1\\equiv0$ ✓). Digits $2,1,2,1,3,\\dots$; the other root is $-(\\cdot)$, with digits $3,3,2,3,1,\\dots$.",
        "**Product formula check.** $x=\\frac{18}{35}$: $|x|_\\infty=\\frac{18}{35}$; $|x|_2=\\frac12$ ($18=2\\cdot9$); $|x|_3=3^{-2}=\\frac19$; $|x|_5=5$ ($35=5\\cdot7$); $|x|_7=7$; product $\\frac{18}{35}\\cdot\\frac12\\cdot\\frac19\\cdot5\\cdot7=\\frac{18\\cdot35}{35\\cdot18}=1$ ✓.",
        "**$x^2+y^2=3z^2$ has no rational solutions.** Suppose primitive integer solution. Mod $3$: $x^2+y^2\\equiv0$ forces $x\\equiv y\\equiv0$ (since $-1$ is not a square mod $3$), then $9\\mid3z^2$ gives $3\\mid z$, contradicting primitivity. The same argument shows there is no solution in $\\mathbb Q_3$, so the local obstruction at $3$ detects the failure over $\\mathbb Q$.",
        "**$1+2+4+8+\\cdots=-1$ in $\\mathbb Z_2$.** The partial sum $2^n-1$ satisfies $(2^n-1)-(-1)=2^n\\to0$ $2$-adically ✓. Similarly $\\sum3^i=\\frac1{1-3}=-\\frac12$ in $\\mathbb Z_3$, and $-\\frac12=1+3+9+\\cdots$ checks: $2\\cdot(1+3+9+\\cdots)=2+6+18+\\cdots=-1$ ✓.",
      ],
      example: [
        "**Number theory.** Solving a congruence mod all powers of $p$ is solving an equation in $\\mathbb Z_p$; counting solutions mod $p^n$ gives local densities (Siegel's mass formula, the Hardy-Littlewood circle method); the $p$-adic valuation controls the structure of $\\mathbb Z/n$ and of elliptic curves with bad reduction.",
        "**Computing and cryptography.** Hensel lifting is used in computer algebra to factor polynomials over $\\mathbb Z$ (factor mod $p$, lift, recombine) and to compute exactly with rationals via $p$-adic expansions (Dixon's algorithm for linear systems); $p$-adic methods count points for elliptic-curve cryptography (Satoh's algorithm).",
        "**Mathematics and physics.** $p$-adic L-functions and Iwasawa theory encode arithmetic of number fields, $p$-adic Hodge theory is central to the Langlands program, and $p$-adic models appear in the study of ultrametric structure in disordered systems and string amplitudes.",
      ],
      mistakes: [
        "Thinking $p$-adically small means numerically small: $p^{100}$ is huge in the usual sense but tiny $p$-adically, while $\\frac1p$ is large ($|1/p|_p=p$).",
        "Applying real-analysis intuition: every triangle is isosceles, balls have every point as centre, and the series $\\sum p^n$ converges to $\\frac1{1-p}$.",
        "Using Hensel's lemma when $f'(a)\\equiv0\\pmod p$ (a multiple root mod $p$): the lift may fail or be non-unique; for $x^2-u$ at $p=2$ one needs the mod $8$ condition.",
        "Concluding a global statement from local ones outside the Hasse principle's range: Selmer's cubic is locally solvable everywhere but has no rational point.",
        "Forgetting the Archimedean place in the product formula: $|x|_\\infty\\prod_p|x|_p=1$, not $\\prod_p|x|_p=1$.",
      ],
      formulas: [
        "$|p^v\\frac ab|_p=p^{-v}$; $|x+y|_p\\le\\max(|x|_p,|y|_p)$; $\\mathbb Z_p=\\varprojlim\\mathbb Z/p^n=\\{\\sum a_ip^i\\}$",
        "Hensel: $f(a)\\equiv0$, $f'(a)\\not\\equiv0\\pmod p\\Rightarrow\\exists!\\alpha\\equiv a$, $f(\\alpha)=0$; Newton: $a_{k+1}=a_k-f(a_k)/f'(a_k)$",
        "$u\\in\\mathbb Z_p^\\ast$ a square iff $\\bar u$ square ($p$ odd) or $u\\equiv1\\pmod8$ ($p=2$); $\\mathbb Z_p^\\ast\\cong\\mu_{p-1}\\times\\mathbb Z_p$",
        "product formula: $|x|_\\infty\\prod_p|x|_p=1$; Hasse-Minkowski: isotropic over $\\mathbb Q$ iff over $\\mathbb R$ and all $\\mathbb Q_p$",
      ],
      deep: {
        intro: [
          "**Adeles and ideles.** The restricted product $\\mathbb A_{\\mathbb Q}=\\mathbb R\\times\\prod'_p\\mathbb Q_p$ packages all completions; $\\mathbb Q$ embeds as a discrete cocompact subgroup, and Tate's thesis rewrites the functional equation of $\\zeta$ and $L$-functions as Fourier analysis on $\\mathbb A$. The idele class group $\\mathbb A^\\ast/\\mathbb Q^\\ast$ is the object that class field theory describes.",
          "**$p$-adic analysis and Iwasawa theory.** The $p$-adic zeta function interpolates $\\zeta(1-n)$ with Kummer's congruences, and Iwasawa's main conjecture (Mazur-Wiles) relates class groups in the tower $\\mathbb Q(\\zeta_{p^\\infty})$ to the zeros of a $p$-adic $L$-function.",
        ],
        key: [
          "**Adeles** unify all completions; $\\mathbb Q$ is discrete and cocompact in $\\mathbb A$.",
          "**Tate's thesis** proves analytic continuation of $L$-functions by Fourier analysis on adeles.",
          "**Iwasawa theory** relates class groups in $p$-power towers to $p$-adic $L$-functions.",
        ],
        example: [
          "**Strong approximation.** $\\mathbb Q$ is dense in $\\prod_{p\\in S}\\mathbb Q_p$ for finite $S$ (weak approximation): given targets $x_p\\in\\mathbb Q_p$ there is a rational close to all of them.",
          "**Kummer congruence.** $\\frac{B_n}n\\equiv\\frac{B_m}m\\pmod p$ when $n\\equiv m\\pmod{p-1}$ and $p-1\\nmid n$: for $p=5$, $\\frac{B_2}2=\\frac1{12}$ and $\\frac{B_6}6=\\frac1{252}$ differ by $\\frac{20}{252}\\equiv0\\pmod5$.",
          "**Haar measure.** $\\mu(a+p^n\\mathbb Z_p)=p^{-n}$ is the translation-invariant measure on $\\mathbb Z_p$ with total mass $1$.",
        ],
        mistakes: [
          "Treating the adeles as a product rather than a restricted product (almost all coordinates lie in $\\mathbb Z_p$).",
          "Assuming strong approximation holds for $\\mathbb G_m$ (it fails; it holds for simply connected groups with a noncompact factor).",
          "Believing $p$-adic $L$-functions are $p$-adic limits of complex ones: they interpolate values but are constructed separately.",
        ],
        formulas: [
          "$\\mathbb A_{\\mathbb Q}=\\mathbb R\\times\\prod'_p\\mathbb Q_p$; $\\mathbb Q$ discrete with $\\mathbb A/\\mathbb Q$ compact",
          "Haar measure on $\\mathbb Z_p$: $\\mu(a+p^n\\mathbb Z_p)=p^{-n}$",
          "weak approximation: $\\mathbb Q$ dense in $\\prod_{p\\in S}\\mathbb Q_p$",
        ],
      },
      quiz: [
        mc("Basics", "$|12|_2$ equals", "$\\frac14$", ["$4$", "$12$", "$\\frac12$"], "$12=2^2\\cdot3$, so $v_2=2$."),
        mc("Basics", "In $\\mathbb Z_p$ the series $\\sum_{i\\ge0}p^i$ converges to", "$\\frac1{1-p}$", ["$\\infty$", "$0$", "$p$"], "Terms tend to $0$ $p$-adically."),
        mc("Key ideas", "The ultrametric inequality says", "$|x+y|_p\\le\\max(|x|_p,|y|_p)$", ["$|x+y|_p=|x|_p+|y|_p$", "$|xy|_p=|x|_p+|y|_p$", "$|x|_p\\le0$"], "Every triangle is isosceles."),
        mc("Key ideas", "$\\mathbb Z_p$ is isomorphic to", "$\\varprojlim\\mathbb Z/p^n$", ["$\\mathbb Z/p$", "$\\mathbb R$", "$\\mathbb Q$"], "Compatible residues."),
        mc("Worked examples", "$\\sqrt2$ lies in $\\mathbb Q_7$ because", "$3^2\\equiv2\\pmod7$ and Hensel's lemma applies", ["$2$ is prime", "$7$ is odd only", "$2$ is a square in $\\mathbb Z$"], "Simple root mod $7$."),
        mc("Worked examples", "$-1$ is a square in $\\mathbb Q_5$ but not in $\\mathbb Q_3$ because", "$2^2\\equiv-1\\pmod5$ while $-1$ is not a square mod $3$", ["$5>3$", "$5\\equiv1\\pmod 3$", "they are both squares"], "Check mod $p$."),
        mc("Worked examples", "The product formula for $x=12$ gives $12\\cdot|12|_2\\cdot|12|_3=$", "$1$", ["$12$", "$0$", "$36$"], "$12\\cdot\\frac14\\cdot\\frac13=1$."),
        mc("Theory and proofs", "Newton's iteration in Hensel's lemma", "at least doubles the $p$-adic precision each step", ["adds one digit per step", "does not converge", "needs $f'(a)\\equiv0$"], "$|f(a_{k+1})|\\le|f(a_k)|^2$."),
        mc("Theory and proofs", "Ostrowski's theorem says every nontrivial absolute value on $\\mathbb Q$ is", "equivalent to $|\\cdot|_\\infty$ or some $|\\cdot|_p$", ["$|\\cdot|_p$ for $p=2$ only", "trivial", "unique"], "All places of $\\mathbb Q$."),
        mc("Theory and proofs", "Hasse-Minkowski says a quadratic form is isotropic over $\\mathbb Q$ iff it is", "isotropic over $\\mathbb R$ and every $\\mathbb Q_p$", ["isotropic over $\\mathbb Q_2$ only", "positive definite", "diagonal"], "Local-global principle for quadrics."),
        mc("Common mistakes", "Is $p^{100}$ $p$-adically large?", "no, it is very small", ["yes, it is huge", "equal to $p$", "undefined"], "$|p^{100}|_p=p^{-100}$."),
        mc("Common mistakes", "A unit of $\\mathbb Z_2$ is a square iff it is", "$\\equiv1\\pmod8$", ["odd", "$\\equiv1\\pmod 4$", "$\\equiv3\\pmod8$"], "$f'=2x$ is never a unit."),
        mc("Common mistakes", "Selmer's cubic $3x^3+4y^3+5z^3=0$ shows", "the Hasse principle can fail for cubics", ["Hasse always holds", "no local solutions", "the cubic has many rational points"], "Locally solvable everywhere, no rational point.", true),
        mc("Quick reference", "$\\mathbb Z_p^\\ast$ for odd $p$ is", "$\\mu_{p-1}\\times(1+p\\mathbb Z_p)$", ["$\\mathbb Z/p$", "$\\mathbb Z$", "cyclic of order $p$"], "Teichmuller times principal units."),
        mc("Quick reference", "$1+2+4+8+\\cdots$ in $\\mathbb Z_2$ equals", "$-1$", ["$1$", "$\\infty$", "$0$"], "$\\frac1{1-2}$."),
      ],
    },
  );

  // ---- Figures: the tree of Z_2 residues; the digits of sqrt 2 in Z_7. ----
  const tree = (() => {
    let inner = text(240, 14, "Z_2 as a tree: each level is one more binary digit (residues mod 2, 4, 8)", label("fg-ta", "middle", 11));
    const levels = [[240]]; for (let k = 1; k <= 3; k += 1) levels.push(Array.from({ length: 2 ** k }, (_, i) => 40 + ((i + 0.5) * 400) / 2 ** k));
    levels.forEach((xs, k) => { xs.forEach((x, i) => { const y = 36 + k * 36; if (k > 0) { const px = levels[k - 1][Math.floor(i / 2)]; inner += line(px, y - 36 + 4, x, y - 4, i % 2 ? "fg-c" : "fg-b"); } inner += circle(x, y, k === 3 ? 4 : 5, k === 0 ? "fg-fill-c" : "fg-fill-a"); }); });
    levels[3].forEach((x, i) => { const bits = [0, 1, 2].map((b) => (i >> (2 - b)) & 1); const n = bits[0] * 1 + bits[1] * 2 + bits[2] * 4; inner += text(x, 164, String(n), label("fg-tm", "middle", 10)); });
    inner += text(60, 164, "residue:", label("fg-tm", "end", 10)) + text(470, 40, "left = digit 0, right = digit 1", label("fg-tb", "end", 9)) + text(470, 76, "mod 2", label("fg-tm", "end", 9)) + text(470, 112, "mod 4", label("fg-tm", "end", 9)) + text(470, 148, "mod 8", label("fg-tm", "end", 9));
    return FG.svg(inner, "A binary tree with the root labelled Z 2 and three levels of branching, each level adding one binary digit, with the leaves at the bottom labelled by the residues 0 to 7 modulo 8 in order of their last three binary digits; a point of the 2-adic integers is an infinite path down the tree", { w: 480, h: 176 });
  })();
  const hensel = (() => {
    let inner = text(240, 14, "Hensel lifting of sqrt 2 in Z_7: each step doubles the precision", label("fg-ta", "middle", 11));
    inner += text(70, 38, "k", label("fg-tb", "middle", 10)) + text(190, 38, "a_k (mod 7^m)", label("fg-tb", "middle", 10)) + text(360, 38, "a_k^2 - 2", label("fg-tb", "middle", 10)) + line(30, 44, 450, 44, "fg-axis");
    const rows = [["0", "3 (mod 7)", "7 = 1 x 7"], ["1", "10 (mod 49)", "98 = 2 x 49"], ["2", "108 (mod 343)", "11662 = 34 x 343"], ["3", "2166 (mod 2401)", "divisible by 2401"], ["4", "4567 (mod 16807)", "divisible by 16807"]];
    rows.forEach((r, i) => { const y = 62 + i * 17; inner += text(70, y, r[0], label("fg-t", "middle", 10)) + text(190, y, r[1], label("fg-ta", "middle", 10)) + text(360, y, r[2], label("fg-tc", "middle", 10)); });
    inner += text(240, 160, "digits of sqrt 2 = 3 + 1(7) + 2(49) + 6(343) + 1(2401) + 2(16807) + ...", label("fg-tb", "middle", 10));
    return FG.svg(inner, "A table of Newton iterations for the square root of 2 in the 7-adic integers: starting with 3 mod 7, then 10 mod 49, 108 mod 343, 2166 mod 2401 and 4567 mod 16807, with the square of each minus 2 divisible by the matching power of 7, and the resulting digits 3, 1, 2, 6, 1, 2", { w: 480, h: 176 });
  })();
  FIGURES["p-adic-numbers-ultrametric-absolute-value-hensels-lemma-ostrowski-product-formula-and-the-hasse-principle"] = [
    { section: "Key ideas", caption: "A 2-adic integer is an infinite path down the binary tree of residues.", svg: tree },
    { section: "Worked examples", caption: "Newton's method lifts the square root of 2 to higher and higher powers of 7.", svg: hensel },
  ];
})();
