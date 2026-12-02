// Built-in topics (Mathematics, graduate, Algebraic geometry, part 3): sheaves and sheaf cohomology.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "sheaves-and-sheaf-cohomology-stalks-exact-sequences-cech-cohomology-of-line-bundles-on-projective-space-and-serre-duality",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Sheaves and Sheaf Cohomology: Stalks, Exact Sequences, Cech Cohomology of O(n) on the Projective Line and Serre Duality",
      keywords: ["presheaf versus sheaf gluing axiom", "stalk of a sheaf and sheafification", "exact sequence of sheaves and left exactness of global sections", "cech cohomology of a sheaf", "cohomology of o(n) on the projective line", "serre duality on a curve", "coherent sheaf and quasi coherent sheaf", "serre vanishing theorem and globally generated sheaves", "exponential sequence of sheaves", "euler characteristic of a sheaf", "flasque sheaf and derived functor cohomology", "euler sequence on projective space"],
      intro: [
        "Algebraic geometry organizes local information with **sheaves**: a sheaf $\\mathcal F$ assigns to each open set $U$ a set or group $\\mathcal F(U)$ of 'sections' (functions, vector fields, forms) that restrict to smaller opens and **glue** uniquely from compatible local pieces. Global sections are the global solutions to a local problem, and **sheaf cohomology** $H^i(X,\\mathcal F)$ measures the failure of local solutions to patch together.",
        "The functor of global sections $\\Gamma(X,-)$ is **left exact** but not exact: from $0\\to\\mathcal F'\\to\\mathcal F\\to\\mathcal F''\\to0$ you get $0\\to\\Gamma(\\mathcal F')\\to\\Gamma(\\mathcal F)\\to\\Gamma(\\mathcal F'')$ but the last map need not be onto. The cohomology groups $H^i$ extend this to a **long exact sequence** and quantify the obstruction.",
        "This guide defines sheaves and stalks, shows how to compute cohomology on a projective variety by a **Cech cover**, calculates $H^0$ and $H^1$ of every line bundle $\\mathcal O(n)$ on $\\mathbb P^1$, and states Serre duality and Serre's theorems, the main tools for Riemann-Roch.",
      ],
      key: [
        "**Presheaf vs sheaf.** A presheaf assigns $\\mathcal F(U)$ with restriction maps. A **sheaf** also satisfies (locality) a section vanishing on every piece of a cover is $0$, and (gluing) sections agreeing on overlaps glue to a unique section. Constant functions form a presheaf that is not a sheaf on a disconnected space until you allow locally constant functions.",
        "**Stalks.** $\\mathcal F_x=\\varinjlim_{U\\ni x}\\mathcal F(U)$, the germs at $x$. A sequence of sheaves is exact iff it is exact on every stalk. For $\\mathcal O_{\\operatorname{Spec}A}$ the stalk at $\\mathfrak p$ is $A_{\\mathfrak p}$. **Sheafification** is the universal way to turn a presheaf into a sheaf with the same stalks.",
        "**Left exactness and cohomology.** For $0\\to\\mathcal F'\\to\\mathcal F\\to\\mathcal F''\\to0$: $0\\to H^0(\\mathcal F')\\to H^0(\\mathcal F)\\to H^0(\\mathcal F'')\\xrightarrow{\\delta}H^1(\\mathcal F')\\to H^1(\\mathcal F)\\to\\cdots$. $H^i$ are the right derived functors of $\\Gamma$; they vanish for $i>\\dim X$ on a Noetherian space.",
        "**Cech cohomology.** For an open cover $\\mathfrak U=\\{U_i\\}$, build the complex $C^p=\\prod\\mathcal F(U_{i_0}\\cap\\cdots\\cap U_{i_p})$ with the alternating differential. On a separated scheme with an affine cover and quasi-coherent $\\mathcal F$, $\\check H^p(\\mathfrak U,\\mathcal F)=H^p(X,\\mathcal F)$ (Leray).",
        "**Line bundles on $\\mathbb P^1$.** With the cover $U_0,U_1$ and coordinate $z=x_1/x_0$: $H^0(\\mathcal O(n))$ has dimension $n+1$ for $n\\ge0$ and $0$ for $n<0$ (degree $n$ forms in $s,t$); $H^1(\\mathcal O(n))$ has dimension $-n-1$ for $n\\le-2$ and $0$ for $n\\ge-1$ (spanned by $z^{-1},\\dots,z^{n+1}$ in the Laurent quotient).",
        "**Euler characteristic.** $\\chi(\\mathcal F)=\\sum(-1)^i\\dim H^i(\\mathcal F)$ is additive in short exact sequences. On $\\mathbb P^1$: $\\chi(\\mathcal O(n))=n+1$ for every $n\\in\\mathbb Z$ (table: $n=-3$: $0-2=-2$; $n=2$: $3-0=3$); on $\\mathbb P^2$: $\\chi(\\mathcal O(n))=\\frac{(n+1)(n+2)}{2}$.",
        "**Serre duality.** For a smooth projective variety $X$ of dimension $n$ with canonical sheaf $\\omega_X$: $H^i(X,\\mathcal F)\\cong H^{n-i}(X,\\mathcal F^\\vee\\otimes\\omega_X)^\\vee$. For $\\mathbb P^1$, $\\omega=\\mathcal O(-2)$ and $h^1(\\mathcal O(n))=h^0(\\mathcal O(-2-n))=-n-1$ for $n\\le-2$ ✓. For a genus-$g$ curve $h^0(\\omega)=g$.",
        "**Coherent sheaves and Serre's theorems.** Coherent sheaves are the finite-type analogue of finite-dimensional vector spaces ($\\mathcal O^r$, ideal sheaves, cokernels). On projective $X$ with very ample $\\mathcal O(1)$: $H^i(\\mathcal F)$ is finite dimensional, and for $m\\gg0$ $\\mathcal F(m)$ is globally generated with $H^i(\\mathcal F(m))=0$ for $i>0$ (**Serre vanishing**).",
        "**Exponential sequence.** On a complex manifold $0\\to\\mathbb Z\\xrightarrow{2\\pi i}\\mathcal O\\xrightarrow{\\exp}\\mathcal O^\\ast\\to0$ is exact; its cohomology sequence $H^1(\\mathcal O^\\ast)=\\operatorname{Pic}X\\xrightarrow{c_1}H^2(X,\\mathbb Z)$ defines the first Chern class, and shows $\\operatorname{Pic}^0$ of a curve is $H^1(\\mathcal O)/H^1(\\mathbb Z)$, a complex torus of dimension $g$.",
      ],
      theory: [
        "**Sheafification.** $\\mathcal F^+(U)$ is the set of functions $s$ assigning to each $x\\in U$ a germ $s_x\\in\\mathcal F_x$ that is locally induced by a section of $\\mathcal F$. The constant presheaf $A$ becomes the sheaf of locally constant functions. The natural map $\\mathcal F\\to\\mathcal F^+$ is an isomorphism on stalks.",
        "**Why global sections are not exact.** On $\\mathbb P^1$: $0\\to\\mathcal O(-2)\\to\\mathcal O(-1)^{\\oplus2}\\to\\mathcal O\\to0$ is exact but $H^0(\\mathcal O)=k$ while $H^0(\\mathcal O(-1))=0$; the constant $1$ does not lift globally, and its image under $\\delta$ is the nonzero class in $H^1(\\mathcal O(-2))=k$. Every failure of surjectivity is recorded in $H^1$.",
        "**Derived functor definition.** Embed $\\mathcal F$ in an injective (or flasque) resolution $0\\to\\mathcal F\\to\\mathcal I^0\\to\\mathcal I^1\\to\\cdots$ and set $H^i=H^i(\\Gamma(\\mathcal I^\\bullet))$. Flasque sheaves (all restriction maps surjective) are acyclic, and a Noetherian space of dimension $n$ has $H^i=0$ for $i>n$ (Grothendieck).",
        "**Cohomology of $\\mathbb P^n$.** $H^i(\\mathbb P^n,\\mathcal O(d))$ is nonzero only for $i=0$ (dimension $\\binom{n+d}{n}$, $d\\ge0$) and $i=n$ (dimension $\\binom{-d-1}{n}$, $d\\le-n-1$): the intermediate cohomology of line bundles vanishes. Serre duality swaps the two cases via $\\omega=\\mathcal O(-n-1)$.",
        "**Euler sequence.** $0\\to\\Omega_{\\mathbb P^n}\\to\\mathcal O(-1)^{n+1}\\to\\mathcal O\\to0$. Taking Euler characteristics: $\\chi(\\Omega)=(n+1)\\chi(\\mathcal O(-1))-\\chi(\\mathcal O)=0-1=-1$, so $h^1(\\Omega_{\\mathbb P^n})=1$ with $h^0=0$: the class of a hyperplane in Hodge theory.",
        "**Riemann-Roch as an Euler characteristic.** For a line bundle $L$ of degree $d$ on a smooth projective curve of genus $g$, $\\chi(L)=d+1-g$; Serre duality gives $h^1(L)=h^0(\\omega\\otimes L^{-1})$, which is the Riemann-Roch theorem in cohomological form.",
      ],
      proofs: [
        "**Cech computation on $\\mathbb P^1$.** $U_0=\\operatorname{Spec}k[z]$, $U_1=\\operatorname{Spec}k[z^{-1}]$, $U_{01}=\\operatorname{Spec}k[z,z^{-1}]$. Sections of $\\mathcal O(n)$ over $U_0,U_1$ are $k[z]$ and $z^nk[z^{-1}]$; the Cech complex is $k[z]\\oplus z^nk[z^{-1}]\\to k[z,z^{-1}]$, $(f,g)\\mapsto f-g$. $H^0$ is the intersection $k[z]\\cap z^nk[z^{-1}]$ = span of $z^0,\\dots,z^n$ ($n+1$ dimensions); $H^1$ is the cokernel, spanned by monomials $z^j$ with $n<j<0$ i.e. $j=n+1,\\dots,-1$: $-n-1$ monomials.",
        "**Table check.** $n=-5$: $h^0=0$, $h^1=4$, $\\chi=-4=n+1$ ✓; $n=-2$: $h^1=1$; $n=-1$: $0,0$; $n=0$: $h^0=1$; $n=3$: $h^0=4$. In every case $\\chi=n+1$.",
        "**Serre duality for $\\mathbb P^1$.** $\\omega=\\mathcal O(-2)$; $h^1(\\mathcal O(n))=h^0(\\mathcal O(-2-n))$. For $n=-5$: $h^0(\\mathcal O(3))=4$ ✓ matches the Cech count.",
        "**Euler characteristic on $\\mathbb P^2$.** $\\chi(\\mathcal O(n))=\\binom{n+2}2$: $n=0,1,2,3,4$ give $1,3,6,10,15$ (the number of monomials of degree $n$ in three variables), and $\\chi(\\mathcal O(-3))=\\binom{-1}{2}=1=h^2(\\mathcal O(-3))$, dual to $h^0(\\mathcal O)=1$.",
        "**A surjection with no global lift.** On $\\mathbb P^1$ the Koszul sequence $0\\to\\mathcal O(-2)\\to\\mathcal O(-1)^2\\to\\mathcal O\\to0$ has $H^0(\\mathcal O)=k$ but $H^0(\\mathcal O(-1)^2)=0$. Hence $\\delta(1)\\ne0$ in $H^1(\\mathcal O(-2))=k$ (dimension $-(-2)-1=1$ ✓) and $H^1(\\mathcal O(-1)^2)=0$ makes the map $H^1(\\mathcal O(-2))\\to H^1(\\mathcal O(-1)^2)$ zero.",
      ],
      example: [
        "**Geometry of curves.** The Riemann-Roch theorem and the existence of meromorphic functions or embeddings of a curve in projective space reduce to computing $h^0$ and $h^1$ of line bundles.",
        "**Topology and complex geometry.** Hodge theory expresses $H^k(X,\\mathbb C)=\\bigoplus H^q(X,\\Omega^p)$; obstructions to deforming a variety live in $H^1(T_X)$ and $H^2(T_X)$, which gives the dimension $3g-3$ of the moduli space of curves.",
        "**Applications.** Sheaf cohomology underlies string-theory computations on Calabi-Yau manifolds (counting massless fields) and the Cech-based persistent homology and sheaf-theoretic data analysis of sensor networks.",
      ],
      mistakes: [
        "Believing global sections form an exact functor: surjections of sheaves need not be surjective on sections; the failure is measured by $H^1$.",
        "Checking exactness of sheaves on open sets instead of on stalks.",
        "Using Cech cohomology with a non-affine cover (or a non-quasi-coherent sheaf) and expecting it to equal sheaf cohomology.",
        "Mixing up $h^1(\\mathcal O(n))$ for $n\\le-2$ (it is $-n-1$) with $n\\le-1$: $\\mathcal O(-1)$ has no cohomology at all.",
        "Forgetting the twist: Serre duality uses $\\mathcal F^\\vee\\otimes\\omega_X$, with $\\omega_{\\mathbb P^1}=\\mathcal O(-2)$.",
      ],
      formulas: [
        "$H^0(\\mathbb P^1,\\mathcal O(n))=n+1$ ($n\\ge0$); $h^1(\\mathcal O(n))=-n-1$ ($n\\le-2$); $\\chi(\\mathcal O(n))=n+1$",
        "$\\chi(\\mathbb P^2,\\mathcal O(n))=\\binom{n+2}{2}$; $\\omega_{\\mathbb P^n}=\\mathcal O(-n-1)$",
        "Serre duality: $H^i(\\mathcal F)\\cong H^{n-i}(\\mathcal F^\\vee\\otimes\\omega)^\\vee$",
        "long exact sequence: $\\cdots\\to H^i(\\mathcal F')\\to H^i(\\mathcal F)\\to H^i(\\mathcal F'')\\xrightarrow{\\delta}H^{i+1}(\\mathcal F')\\to\\cdots$",
      ],
      deep: {
        intro: [
          "**Derived categories and Grothendieck duality.** Cohomology is a shadow of the derived pushforward $R\\pi_\\ast$; Serre duality generalizes to Grothendieck-Verdier duality $R\\pi_\\ast R\\mathcal Hom(\\mathcal F,\\pi^!\\mathcal G)$ and the Grothendieck-Riemann-Roch theorem $\\operatorname{ch}(\\pi_!\\mathcal F)\\operatorname{td}(Y)=\\pi_\\ast(\\operatorname{ch}(\\mathcal F)\\operatorname{td}(X))$.",
          "**GAGA and base change.** Serre's GAGA says analytic and algebraic coherent sheaves and their cohomology agree on a projective variety. Flat base change and the cohomology and base change theorem control how $h^i$ jump in families, with semicontinuity.",
        ],
        key: [
          "**Derived pushforward** packages all $H^i$ into one object and underlies Grothendieck-Riemann-Roch.",
          "**GAGA:** analytic $=$ algebraic for projective varieties.",
          "**Semicontinuity:** $h^i$ of fibres is upper semicontinuous in a flat family.",
        ],
        example: [
          "**Semicontinuity.** On a family of line bundles of degree $0$ on an elliptic curve, $h^0=1$ at the trivial bundle and $0$ elsewhere.",
          "**GRR for $\\mathbb P^1\\to pt$.** $\\chi(\\mathcal O(n))=\\int(1+nh)(1+h)=n+1$.",
          "**Kodaira vanishing.** $H^i(X,\\omega_X\\otimes L)=0$ for $i>0$ and $L$ ample, in characteristic $0$.",
        ],
        mistakes: [
          "Assuming $h^i$ is constant in a family; it only jumps up under specialization.",
          "Applying Kodaira vanishing in positive characteristic, where it can fail.",
          "Treating GAGA as valid for non-proper varieties.",
        ],
        formulas: [
          "$\\chi(X,\\mathcal F)=\\int_X\\operatorname{ch}(\\mathcal F)\\operatorname{td}(X)$ (Hirzebruch-Riemann-Roch)",
          "$H^i(X,\\omega\\otimes L)=0$, $i>0$, $L$ ample (Kodaira)",
          "$H^i(X^{an},\\mathcal F^{an})=H^i(X,\\mathcal F)$ (GAGA)",
        ],
      },
      quiz: [
        mc("Basics", "A presheaf is a sheaf if it satisfies", "locality and gluing for open covers", ["only restriction", "being constant", "exactness on global sections"], "Sections are determined by and built from local data."),
        mc("Basics", "The functor of global sections is", "left exact", ["exact", "right exact only", "neither"], "The failure of exactness is $H^1$."),
        mc("Key ideas", "A sequence of sheaves is exact iff it is exact", "on every stalk", ["on global sections", "on every open set", "at a single point"], "Exactness is local."),
        mc("Key ideas", "On $\\mathbb P^1$, $h^0(\\mathcal O(4))=$", "$5$", ["$4$", "$3$", "$1$"], "Forms of degree $4$ in two variables."),
        mc("Worked examples", "On $\\mathbb P^1$, $h^1(\\mathcal O(-5))=$", "$4$", ["$5$", "$0$", "$3$"], "$-n-1=4$."),
        mc("Worked examples", "$\\chi(\\mathbb P^1,\\mathcal O(n))=$", "$n+1$", ["$n$", "$n-1$", "$2n+1$"], "Valid for all integers $n$."),
        mc("Worked examples", "$\\chi(\\mathbb P^2,\\mathcal O(3))=$", "$10$", ["$9$", "$6$", "$12$"], "$\\binom52=10$."),
        mc("Theory and proofs", "The canonical sheaf of $\\mathbb P^1$ is", "$\\mathcal O(-2)$", ["$\\mathcal O(2)$", "$\\mathcal O$", "$\\mathcal O(-1)$"], "$\\omega_{\\mathbb P^n}=\\mathcal O(-n-1)$."),
        mc("Theory and proofs", "Serre duality on a smooth projective curve says $h^1(L)=$", "$h^0(\\omega\\otimes L^{-1})$", ["$h^0(L)$", "$h^0(L^2)$", "$0$"], "$H^1(L)\\cong H^0(\\omega\\otimes L^\\vee)^\\vee$."),
        mc("Theory and proofs", "Cech cohomology of a quasi-coherent sheaf on a separated scheme computes sheaf cohomology if the cover is", "by affine opens", ["by any opens", "by a single open", "finite only"], "Leray's theorem."),
        mc("Common mistakes", "The line bundle $\\mathcal O(-1)$ on $\\mathbb P^1$ has", "no cohomology: $h^0=h^1=0$", ["$h^1=1$", "$h^0=1$", "$h^0=-1$"], "$\\chi=0$ and both vanish."),
        mc("Common mistakes", "A surjection of sheaves gives a surjection on global sections", "not necessarily", ["always", "only on $\\mathbb P^1$", "if the sheaves are constant"], "The obstruction lies in $H^1$."),
        mc("Common mistakes", "The cohomology groups of a sheaf on a Noetherian space of dimension $n$ vanish for", "$i>n$", ["$i<n$", "$i=0$", "$i>2n$"], "Grothendieck vanishing.", true),
        mc("Quick reference", "Serre vanishing: for $m\\gg0$, $H^i(\\mathcal F(m))=$", "$0$ for $i>0$", ["$0$ for $i=0$", "infinite dimensional", "always $1$"], "Large twists have no higher cohomology."),
        mc("Quick reference", "The exponential sequence gives the first Chern class", "$\\operatorname{Pic}X\\to H^2(X,\\mathbb Z)$", ["$\\operatorname{Pic}X\\to H^0$", "$H^1\\to\\operatorname{Pic}$", "$H^2\\to H^1$"], "Via $H^1(\\mathcal O^\\ast)$."),
      ],
    },
  );

  // ---- Figures: h0 and h1 of O(n) on P^1; Cech cover of P^1. ----
  const cohomTable = (() => {
    let inner = text(240, 14, "Cohomology of O(n) on P^1: h0 and h1 for n = -5, ..., 3", label("fg-ta", "middle", 12));
    const ox = 60; const dx = 46; const oy = 100; const sy = 10;
    inner += line(ox - 10, oy, ox + 9 * dx, oy, "fg-axis");
    for (let n = -5; n <= 3; n += 1) {
      const x = ox + (n + 5) * dx + 18; const h0 = Math.max(0, n + 1); const h1 = Math.max(0, -n - 1);
      if (h0 > 0) inner += rect(x, oy - h0 * sy, 18, h0 * sy, "fg-fill-a", 1);
      if (h1 > 0) inner += rect(x, oy, 18, h1 * sy, "fg-fill-c", 1);
      inner += text(x + 9, oy + (h1 > 0 ? h1 * sy + 12 : 14), String(n), label("fg-tm", "middle", 10));
    }
    inner += text(430, 40, "h0 (up)", label("fg-ta", "end", 10)) + text(430, 54, "h1 (down)", label("fg-tc", "end", 10)) + text(240, 170, "chi = h0 - h1 = n + 1 for every n; h1(O(n)) = h0(O(-2-n)) by Serre duality", label("fg-tb", "middle", 10));
    return FG.svg(inner, "Bar chart over n from minus 5 to 3: blue bars above the axis for h0 equal to n plus 1 when n is at least zero, giving 1, 2, 3, 4, and red bars below the axis for h1 equal to minus n minus 1 when n is at most minus 2, giving 4, 3, 2, 1, with no bars at n equal minus 1", { w: 480, h: 176 });
  })();
  const cechFig = (() => {
    let inner = text(240, 14, "Cech cover of P^1: two charts with coordinate z and 1/z", label("fg-ta", "middle", 12));
    inner += circle(150, 90, 52, "fg-fill-a") + circle(250, 90, 52, "fg-fill-b");
    inner += text(120, 90, "U0", label("fg-ta", "middle", 14)) + text(280, 90, "U1", label("fg-tb", "middle", 14)) + text(200, 94, "U01", label("fg-t", "middle", 11));
    inner += text(150, 156, "k[z]", label("fg-ta", "middle", 11)) + text(250, 156, "z^n k[1/z]", label("fg-tb", "middle", 11));
    inner += text(400, 60, "H0 = kernel of", label("fg-t", "middle", 10)) + text(400, 74, "(f,g) -> f - g", label("fg-t", "middle", 10)) + text(400, 100, "H1 = cokernel:", label("fg-tc", "middle", 10)) + text(400, 114, "z^j, n < j < 0", label("fg-tc", "middle", 10));
    return FG.svg(inner, "Two overlapping discs labelled U0 and U1 with their intersection U01 in the middle, the sections k of z and z to the n times k of one over z written below, and the rule that the zeroth cohomology is the kernel of f minus g and the first cohomology is the cokernel spanned by monomials z to the j with n less than j less than 0", { w: 480, h: 176 });
  })();
  FIGURES["sheaves-and-sheaf-cohomology-stalks-exact-sequences-cech-cohomology-of-line-bundles-on-projective-space-and-serre-duality"] = [
    { section: "Key ideas", caption: "Two charts cover the projective line; gluing data lives on their overlap.", svg: cechFig },
    { section: "Worked examples", caption: "h0 grows for n >= 0, h1 grows for n <= -2, and h0 - h1 = n + 1.", svg: cohomTable },
  ];
})();
