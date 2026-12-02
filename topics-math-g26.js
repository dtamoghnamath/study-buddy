// Built-in topics (Mathematics, graduate, Algebraic geometry, part 4): algebraic curves and Riemann-Roch.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "algebraic-curves-genus-canonical-divisor-the-riemann-roch-theorem-hyperelliptic-curves-and-point-counts-over-finite-fields",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Algebraic Curves: Genus, the Canonical Divisor, the Riemann-Roch Theorem, Hyperelliptic Curves and Point Counts over Finite Fields",
      keywords: ["algebraic curve of genus g smooth projective curve", "riemann roch theorem l(d) minus l(k minus d) equals deg d plus 1 minus g", "canonical divisor of degree 2g minus 2", "degree of a plane curve and its genus (d-1)(d-2)/2", "hyperelliptic curve y^2 = f(x) genus", "riemann hurwitz formula for a finite map of curves", "clifford theorem on special divisors", "weil bound and hasse weil for curves over a finite field", "rational functions on a curve and function field", "goppa codes from riemann roch spaces", "weierstrass points and gap sequence", "curves of genus zero are the projective line"],
      intro: [
        "A **smooth projective algebraic curve** $C$ over an algebraically closed field is a one-dimensional smooth projective variety. Over $\\mathbb C$ it is a compact Riemann surface; the topological **genus** $g$ (the number of holes) is its first and most important invariant. Everything about $C$ is controlled by its **function field** $k(C)$, a field of transcendence degree $1$ over $k$.",
        "The central question: given a finite formal sum of points $D=\\sum n_PP$ (a **divisor**), how many independent rational functions have poles no worse than $D$? The dimension $\\ell(D)$ of this space is computed by the **Riemann-Roch theorem**, the first great numerical theorem of the subject:",
        "$$\\ell(D)-\\ell(K-D)=\\deg D+1-g.$$",
        "It lets you find functions with prescribed poles, prove that low-genus curves are rational or elliptic, embed curves in projective space, and bound point counts over finite fields.",
      ],
      key: [
        "**Genus.** For a smooth plane curve of degree $d$: $g=\\frac{(d-1)(d-2)}{2}$. Values: $d=1,2$: $0$; $d=3$: $1$; $d=4$: $3$; $d=5$: $6$; $d=6$: $10$. A smooth curve of genus $0$ is $\\mathbb P^1$; genus $1$ is an elliptic curve (with a chosen point).",
        "**Canonical divisor.** $K$ is the divisor of a nonzero meromorphic differential. $\\deg K=2g-2$ and $\\ell(K)=g$. For a plane curve of degree $d$, $K=(d-3)H$ with $H$ a line section, so $\\deg K=d(d-3)$ (check $d=4$: $4=2\\cdot3-2$ ✓). On $\\mathbb P^1$: $\\deg K=-2$.",
        "**Riemann-Roch.** $\\ell(D)-\\ell(K-D)=\\deg D+1-g$. If $\\deg D>2g-2$ then $\\ell(K-D)=0$ and $\\ell(D)=\\deg D+1-g$. On genus $0$: $\\ell(D)=\\deg D+1$ for $\\deg D\\ge0$; on an elliptic curve: $\\ell(D)=\\deg D$ for $\\deg D>0$.",
        "**Hyperelliptic curves.** $y^2=f(x)$ with $f$ squarefree of degree $2g+1$ or $2g+2$ is a double cover of $\\mathbb P^1$ branched at $2g+2$ points and has genus $g$. For $g=1$, $y^2=x^3+ax+b$ with discriminant $\\Delta=-16(4a^3+27b^2)\\ne0$ is an elliptic curve; $y^2=x^3+x+1$ has $\\Delta=-496$.",
        "**Riemann-Hurwitz.** For a separable finite map $f:C\\to D$ of degree $n$ with ramification indices $e_P$: $2g_C-2=n(2g_D-2)+\\sum_P(e_P-1)$. For a hyperelliptic curve ($n=2$, $g_D=0$): $2g-2=-4+(2g+2)$ ✓.",
        "**Elliptic curves.** The points of $E$ form a group (chord-tangent law, with the point at infinity $O$ as identity): $P+Q+R=O$ for collinear points, and $E\\cong\\operatorname{Pic}^0(E)$. Over $\\mathbb C$, $E=\\mathbb C/\\Lambda$. Over $\\mathbb F_p$, $\\#E(\\mathbb F_p)=p+1-a_p$ with the **Hasse bound** $|a_p|\\le2\\sqrt p$.",
        "**Point counts.** For $E:y^2=x^3+x+1$: $\\#E(\\mathbb F_5)=9$ ($a_5=-3$), $\\#E(\\mathbb F_7)=5$ ($a_7=3$), $\\#E(\\mathbb F_{11})=14$, $\\#E(\\mathbb F_{13})=18$; each satisfies $|a_p|\\le2\\sqrt p$ ($3\\le4.47$, $3\\le5.29$, $2\\le6.63$, $4\\le7.21$). The Weil bound for genus $g$ is $|\\#C(\\mathbb F_q)-(q+1)|\\le2g\\sqrt q$.",
        "**Maps to projective space.** If $\\deg D\\ge2g+1$ then $|D|$ embeds $C$ in $\\mathbb P^{\\deg D-g}$. For $g=0$, $D=3P$: twisted cubic in $\\mathbb P^3$. For $g=1$: degree $3$ gives a plane cubic, degree $4$ a quartic in $\\mathbb P^3$. The canonical map $C\\to\\mathbb P^{g-1}$ is an embedding unless $C$ is hyperelliptic.",
        "**Special divisors and Clifford.** If $D$ and $K-D$ are both effective (special), then $\\ell(D)-1\\le\\frac12\\deg D$ (Clifford). Equality for $0<\\deg D<2g-2$ occurs only for hyperelliptic curves; this limits the dimension of linear systems of small degree.",
      ],
      theory: [
        "**Riemann-Roch from sheaf cohomology.** For a divisor $D$, $\\mathcal O(D)$ is a line bundle and $H^0(\\mathcal O(D))=L(D)$. The Euler characteristic $\\chi(\\mathcal O(D))=\\deg D+\\chi(\\mathcal O)=\\deg D+1-g$ follows by adding one point at a time via $0\\to\\mathcal O(D-P)\\to\\mathcal O(D)\\to k_P\\to0$ (each step changes $\\chi$ by $1$). Serre duality $H^1(\\mathcal O(D))\\cong H^0(\\mathcal O(K-D))^\\vee$ gives the classical form.",
        "**Consequences.** (1) $D=0$: $\\ell(0)-\\ell(K)=1-g$, so $\\ell(K)=g$. (2) $D=K$: $g-1=\\deg K+1-g$, so $\\deg K=2g-2$. (3) Gap theorem: for any point $P$ there are exactly $g$ integers $n\\ge1$ (gaps) with $\\ell(nP)=\\ell((n-1)P)$; all $n\\ge2g$ are non-gaps.",
        "**Genus-zero curves.** If $g=0$ and $P\\in C$: $\\ell(P)=2$, giving a nonconstant rational function $x$ with a simple pole at $P$ and no other pole; $x:C\\to\\mathbb P^1$ has degree $1$, so $C\\cong\\mathbb P^1$.",
        "**Genus-one curves.** If $g=1$: $\\ell(D)=\\deg D$ for $\\deg D>0$, so $\\ell(2O)=2$ and $\\ell(3O)=3$ give functions $x,y$ with poles of order $2,3$ at $O$ and the relation $y^2=x^3+ax+b$ (Weierstrass form); this shows every genus-one curve with a point is a plane cubic.",
        "**Riemann-Hurwitz via differentials.** If $\\omega$ is a differential on $D$, its pullback $f^\\ast\\omega$ has divisor $f^\\ast(\\operatorname{div}\\omega)+R$ with $R=\\sum(e_P-1)P$ (tame case), so $\\deg K_C=n\\deg K_D+\\deg R$.",
        "**Weil bound idea.** The zeta function $Z(C,T)=\\exp(\\sum N_mT^m/m)=\\frac{L(T)}{(1-T)(1-qT)}$ with $L$ a polynomial of degree $2g$ whose reciprocal roots $\\alpha_j$ satisfy $|\\alpha_j|=\\sqrt q$ (Riemann hypothesis for curves, Weil 1948). So $N_1=q+1-\\sum\\alpha_j$ and $|N_1-q-1|\\le2g\\sqrt q$.",
      ],
      proofs: [
        "**Genus of a plane quartic.** $d=4$: $g=\\frac{3\\cdot2}2=3$, $K=H$ (line sections), $\\deg K=4=2g-2$ ✓, and $\\ell(K)=3$ (the three coordinates of the plane). The canonical embedding is the original plane quartic: non-hyperelliptic.",
        "**Riemann-Roch on a quintic.** $d=5$, $g=6$, $\\deg K=10$. For $D=H$ (a line section, degree $5$): $\\ell(H)-\\ell(K-H)=5+1-6=0$; since $K=2H$, $K-H=H$, consistent with $\\ell(H)=3=\\ell(K-H)$ ✓.",
        "**Point count over $\\mathbb F_5$.** $y^2=x^3+x+1$: the affine points are $(0,\\pm1),(2,\\pm1),(3,\\pm1),(4,\\pm2)$: $8$ points plus $O$ gives $9=5+1-(-3)$ ✓; $x=1$ gives $3$ (non-square mod $5$) and no points. The group of order $9$ is $\\mathbb Z/9$ or $(\\mathbb Z/3)^2$.",
        "**Riemann-Hurwitz for $y^2=f(x)$ of degree $8$.** $2g-2=2(-2)+8=4$, $g=3$ ($f$ squarefree, ramified at $8$ roots). The branch divisor has degree $2g+2=8$.",
        "**Genus of $y^2=x^3+x+1$.** $\\deg f=3=2g+1$ gives $g=1$; the branch points are the three roots of $f$ and $\\infty$, so $2g-2=2(-2)+4=0$ ✓ and $\\Delta=-16(4+27)=-496\\ne0$ confirms smoothness. Since $496=16\\cdot31$, the discriminant vanishes mod $2$ and mod $31$, so those are the bad primes; the counts at $p=5,7,11,13$ are for good reduction.",
      ],
      example: [
        "**Cryptography.** Elliptic-curve Diffie-Hellman and ECDSA use the group $E(\\mathbb F_p)$ of size $\\approx p$ (the Hasse bound guarantees the size); hyperelliptic curves of genus $2$ give Jacobian groups of size $\\approx p^2$.",
        "**Coding theory.** Goppa codes take evaluations of functions in $L(D)$ at rational points of a curve over $\\mathbb F_q$; Riemann-Roch gives the dimension $\\ell(D)\\ge\\deg D+1-g$ and the minimum distance bound $n-\\deg D$, beating the Gilbert-Varshamov bound (Tsfasman-Vladut-Zink).",
        "**Number theory.** Fermat's equation $x^n+y^n=z^n$ is a plane curve of genus $\\frac{(n-1)(n-2)}2$; Faltings proved a curve of genus $\\ge2$ has only finitely many rational points (Mordell conjecture).",
      ],
      mistakes: [
        "Using $g=\\frac{(d-1)(d-2)}2$ for singular plane curves: each node lowers the genus by one ($g=\\frac{(d-1)(d-2)}2-\\delta$).",
        "Dropping the correction term $\\ell(K-D)$ in Riemann-Roch when $\\deg D\\le2g-2$.",
        "Confusing the degree of a divisor with the number of its points (multiplicities count) and with the degree of the plane curve.",
        "Assuming the Hasse bound is $|a_p|\\le\\sqrt p$ rather than $2\\sqrt p$.",
        "Applying Riemann-Hurwitz in characteristic $p$ with wild ramification, where the contribution of $P$ exceeds $e_P-1$.",
      ],
      formulas: [
        "$\\ell(D)-\\ell(K-D)=\\deg D+1-g$; $\\deg K=2g-2$; $\\ell(K)=g$",
        "plane curve degree $d$: $g=\\frac{(d-1)(d-2)}2$, $K=(d-3)H$",
        "Riemann-Hurwitz: $2g_C-2=n(2g_D-2)+\\sum(e_P-1)$",
        "Hasse-Weil: $|\\#C(\\mathbb F_q)-(q+1)|\\le2g\\sqrt q$; elliptic: $y^2=x^3+ax+b$, $\\Delta=-16(4a^3+27b^2)$",
      ],
      deep: {
        intro: [
          "**Jacobians and moduli.** The Jacobian $J(C)=\\operatorname{Pic}^0(C)$ is a $g$-dimensional abelian variety ($H^0(K)^\\vee/H_1(C,\\mathbb Z)$ over $\\mathbb C$); the Abel-Jacobi map $C\\to J(C)$ embeds $C$ and Torelli's theorem says $C$ is determined by $J(C)$ with its polarization. The moduli space $\\mathcal M_g$ has dimension $3g-3$ for $g\\ge2$.",
          "**Modularity and Fermat.** Elliptic curves over $\\mathbb Q$ are modular (Wiles-Taylor): their L-functions come from modular forms; this implies Fermat's Last Theorem via the Frey curve $y^2=x(x-a^p)(x+b^p)$.",
        ],
        key: [
          "**Torelli:** a curve is determined by its Jacobian with polarization.",
          "**Moduli:** $\\dim\\mathcal M_g=3g-3$ ($g\\ge2$), $1$ for $g=1$ (the $j$-invariant), $0$ for $g=0$.",
          "**Modularity** links elliptic curves to modular forms and gives Fermat's Last Theorem.",
        ],
        example: [
          "**Count of moduli.** Genus $3$: $6$ parameters; plane quartics: $\\binom{6}{2}-1=14$ coefficients minus $\\dim PGL_3=8$ gives $6$ ✓.",
          "**j-invariant.** $j=1728\\cdot\\frac{4a^3}{4a^3+27b^2}$ classifies elliptic curves over $\\bar k$.",
          "**Frey curve.** A solution of $a^p+b^p=c^p$ would give a non-modular semistable elliptic curve.",
        ],
        mistakes: [
          "Thinking Torelli says the Jacobian alone, without the polarization, determines the curve.",
          "Using the moduli dimension $3g-3$ for $g=1$ (it is $1$).",
          "Forgetting that isomorphic Jacobians need not give isomorphic curves for non-principally-polarized data.",
        ],
        formulas: [
          "$J(C)=H^0(K)^\\vee/H_1(C,\\mathbb Z)$",
          "$\\dim\\mathcal M_g=3g-3$",
          "$j=1728\\frac{4a^3}{4a^3+27b^2}$",
        ],
      },
      quiz: [
        mc("Basics", "A smooth plane cubic has genus", "$1$", ["$0$", "$2$", "$3$"], "$\\frac{(3-1)(3-2)}2=1$."),
        mc("Basics", "The canonical divisor of a genus-$g$ curve has degree", "$2g-2$", ["$g$", "$g-1$", "$2g$"], "From Riemann-Roch with $D=K$."),
        mc("Key ideas", "The Riemann-Roch theorem states", "$\\ell(D)-\\ell(K-D)=\\deg D+1-g$", ["$\\ell(D)=\\deg D$", "$\\ell(D)=g$", "$\\ell(D)+\\ell(K-D)=g$"], "The correction term is $\\ell(K-D)$."),
        mc("Key ideas", "A hyperelliptic curve $y^2=f(x)$ with $\\deg f=2g+2$ is branched over", "$2g+2$ points of $\\mathbb P^1$", ["$g$ points", "$2g$ points", "no points"], "Riemann-Hurwitz."),
        mc("Worked examples", "For a smooth plane quartic the genus is", "$3$", ["$6$", "$4$", "$2$"], "$\\frac{3\\cdot2}2=3$."),
        mc("Worked examples", "$y^2=x^3+x+1$ over $\\mathbb F_5$ has how many points (including $\\infty$)?", "$9$", ["$8$", "$5$", "$7$"], "$8$ affine points plus $O$."),
        mc("Worked examples", "On a genus-$1$ curve, $\\ell(D)$ for $\\deg D=3$ is", "$3$", ["$2$", "$4$", "$1$"], "$\\deg D+1-g=3$."),
        mc("Theory and proofs", "Riemann-Roch follows from Serre duality and", "$\\chi(\\mathcal O(D))=\\deg D+1-g$", ["$\\chi=0$", "Bezout", "Hurwitz bound"], "Add one point at a time."),
        mc("Theory and proofs", "A genus-zero curve with a rational point is", "isomorphic to $\\mathbb P^1$", ["an elliptic curve", "a plane cubic", "hyperelliptic of genus 2"], "$\\ell(P)=2$ gives a degree-$1$ map to $\\mathbb P^1$."),
        mc("Theory and proofs", "Riemann-Hurwitz for $f:C\\to\\mathbb P^1$ of degree $n$ reads", "$2g-2=-2n+\\sum(e_P-1)$", ["$2g-2=n$", "$g=n-1$", "$2g=\\sum e_P$"], "$n(2\\cdot0-2)+\\text{ramification}$."),
        mc("Common mistakes", "A plane cubic with a node has genus", "$0$", ["$1$", "$2$", "$3$"], "Each node lowers the genus by $1$."),
        mc("Common mistakes", "The Hasse bound for an elliptic curve over $\\mathbb F_p$ is", "$|a_p|\\le2\\sqrt p$", ["$|a_p|\\le\\sqrt p$", "$|a_p|\\le p$", "$a_p=0$"], "$\\#E=p+1-a_p$."),
        mc("Common mistakes", "For $\\deg D>2g-2$ one has", "$\\ell(D)=\\deg D+1-g$", ["$\\ell(D)=0$", "$\\ell(D)=g$", "$\\ell(K-D)=1$"], "The correction term vanishes.", true),
        mc("Quick reference", "The Weil bound for a genus-$g$ curve over $\\mathbb F_q$ is", "$|N-(q+1)|\\le2g\\sqrt q$", ["$|N-q|\\le g$", "$N\\le q$", "$N=q+1$"], "Riemann hypothesis for curves."),
        mc("Quick reference", "The discriminant of $y^2=x^3+ax+b$ is", "$-16(4a^3+27b^2)$", ["$a^2-4b$", "$4a^3+27b^2$ up to sign only", "$a+b$"], "Nonzero iff the curve is smooth."),
      ],
    },
  );

  // ---- Figures: genus table; points of y^2 = x^3 + x + 1 over F_5 and the Hasse band. ----
  const genusTable = (() => {
    let inner = text(240, 14, "Plane curve of degree d: genus and canonical degree", label("fg-ta", "middle", 12));
    const heads = ["d", "genus (d-1)(d-2)/2", "deg K = d(d-3)", "2g - 2"];
    const xs = [60, 170, 300, 410];
    heads.forEach((h, i) => { inner += text(xs[i], 40, h, label("fg-tb", "middle", 10)); });
    inner += line(30, 46, 450, 46, "fg-axis");
    for (let d = 1; d <= 6; d += 1) {
      const g = ((d - 1) * (d - 2)) / 2; const row = [String(d), String(g), String(d * (d - 3)), String(2 * g - 2)];
      row.forEach((v, i) => { inner += text(xs[i], 62 + (d - 1) * 17, v, label("fg-t", "middle", 10)); });
    }
    inner += text(240, 170, "deg K = 2g - 2 holds for every degree d >= 1 (checks d = 3: 0 = 0)", label("fg-tc", "middle", 9));
    return FG.svg(inner, "Table for plane curves of degrees 1 to 6 listing the genus 0, 0, 1, 3, 6, 10, the degree of the canonical divisor d times d minus 3 equal to minus 2, minus 2, 0, 4, 10, 18, and 2g minus 2 equal to minus 2, minus 2, 0, 4, 10, 18, so the last two columns agree", { w: 480, h: 176 });
  })();
  const hasseFig = (() => {
    let inner = text(240, 14, "Hasse bound: a_p stays inside +-2 sqrt(p) for y^2 = x^3 + x + 1", label("fg-ta", "middle", 12));
    const ox = 50; const oy = 95; const sx = 24; const sy = 9;
    inner += line(ox, oy, ox + 15 * sx, oy, "fg-axis") + line(ox, 30, ox, 160, "fg-axis");
    let up = ""; let dn = "";
    for (let i = 0; i <= 28; i += 1) { const p = 2 + (13 * i) / 28; const x = ox + p * sx * 0.95; up += `${i === 0 ? "M" : "L"}${FG.n(x)},${FG.n(oy - 2 * Math.sqrt(p) * sy)} `; dn += `${i === 0 ? "M" : "L"}${FG.n(x)},${FG.n(oy + 2 * Math.sqrt(p) * sy)} `; }
    inner += path(up, "fg-b") + path(dn, "fg-b");
    [[5, -3], [7, 3], [11, -2], [13, -4]].forEach(([p, a]) => { const x = ox + p * sx * 0.95; inner += circle(x, oy - a * sy, 4, "fg-fill-c") + text(x, oy + 76 + 0, `p=${p}`, label("fg-tm", "middle", 9)) + text(x + 8, oy - a * sy - 6, `${a}`, label("fg-tc", "start", 10)); });
    inner += text(400, 50, "a_p = p + 1 - #E(F_p)", label("fg-t", "middle", 10)) + text(400, 64, "boundary: 2 sqrt(p)", label("fg-tb", "middle", 10));
    return FG.svg(inner, "A plot of the trace a sub p of the curve y squared equals x cubed plus x plus 1 against the prime p, with points at p equal 5 value minus 3, p equal 7 value 3, p equal 11 value minus 2, p equal 13 value minus 4, all lying between the upper and lower blue curves plus and minus two square root of p", { w: 480, h: 176 });
  })();
  FIGURES["algebraic-curves-genus-canonical-divisor-the-riemann-roch-theorem-hyperelliptic-curves-and-point-counts-over-finite-fields"] = [
    { section: "Key ideas", caption: "For every plane curve, deg K = d(d-3) equals 2g - 2.", svg: genusTable },
    { section: "Worked examples", caption: "Point counts of one elliptic curve stay inside the Hasse band.", svg: hasseFig },
  ];
})();
