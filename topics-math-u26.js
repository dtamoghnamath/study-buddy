// Built-in topics (Mathematics, undergraduate, Complex analysis, part 2): Laurent series and singularities;
// the residue theorem.
(() => {
  const { text, line, arrow, circle, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const arcPath = (cx, cy, r, a0, a1, steps = 40) => {
    let d = "";
    for (let i = 0; i <= steps; i++) {
      const t = a0 + ((a1 - a0) * i) / steps;
      d += `${i ? "L" : "M"}${(cx + r * Math.cos(t)).toFixed(1)},${(cy - r * Math.sin(t)).toFixed(1)}`;
    }
    return d;
  };

  TOPICS.push(
    {
      id: "laurent-series-singularities-poles-essential-removable-annulus-expansions",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Laurent Series: Annulus Expansions and Removable, Pole and Essential Singularities",
      keywords: ["laurent series", "laurent expansion in an annulus", "principal part and residue", "classify singularities removable pole essential", "isolated singularity", "pole of order m", "essential singularity", "laurent series of 1 over z times z minus 1", "radius of convergence of a taylor series in the complex plane", "casorati weierstrass theorem", "removable singularity", "taylor series of an analytic function"],
      intro: [
        "A Taylor series expands a function in non-negative powers of $z-a$ and works where the function is analytic. Near a point where the function is **not** analytic, such as $\\frac1z$ at $0$, you need negative powers too. A **Laurent series** allows both: $f(z)=\\sum_{n=-\\infty}^\\infty c_n(z-a)^n$.",
        "The negative-power part, the **principal part**, tells you the kind of singularity: none (removable), finitely many terms (a pole), or infinitely many (essential). And the coefficient $c_{-1}$, the **residue**, is exactly what the next guide uses to evaluate integrals.",
        "This guide gives the Taylor and Laurent theorems, shows how to expand in different annuli, classifies singularities, and explains why the radius of convergence is the distance to the nearest singularity.",
      ],
      key: [
        "**Taylor's theorem.** If $f$ is analytic in $|z-a|<R$, then $f(z)=\\sum_{n\\ge0}c_n(z-a)^n$ with $c_n=\\frac{f^{(n)}(a)}{n!}$ there, and the series converges in the largest disk free of singularities. The function $\\frac1{1+z^2}=\\sum(-1)^nz^{2n}$ has radius $1$, the distance from $0$ to the singularities $\\pm i$, even though it is perfectly smooth on the real line.",
        "**Laurent's theorem.** If $f$ is analytic in the annulus $r<|z-a|<R$, then $f(z)=\\sum_{n=-\\infty}^\\infty c_n(z-a)^n$ with $c_n=\\frac1{2\\pi i}\\oint\\frac{f(z)}{(z-a)^{n+1}}\\,dz$, the integral taken around a circle in the annulus. The terms with $n<0$ form the **principal part**, and $c_{-1}$ is the **residue** of $f$ at $a$.",
        "**Different annuli, different series.** $\\frac1{z(z-1)}=\\frac1{z-1}-\\frac1z$. For $0<|z|<1$: $\\frac1{z-1}=-(1+z+z^2+\\cdots)$, so $f=-\\frac1z-1-z-z^2-\\cdots$. For $|z|>1$: $\\frac1{z-1}=\\frac1z\\cdot\\frac1{1-1/z}=\\frac1z+\\frac1{z^2}+\\cdots$, so $f=\\frac1{z^2}+\\frac1{z^3}+\\cdots$.",
        "**Removable singularity.** No negative powers; $\\lim_{z\\to a}f$ exists. Example: $\\frac{\\sin z}z=1-\\frac{z^2}6+\\frac{z^4}{120}-\\cdots$ at $0$. Defining $f(0)=1$ removes it.",
        "**Pole of order $m$.** The principal part has finitely many terms, with $c_{-m}\\ne0$, and $|f|\\to\\infty$ at $a$. Example: $\\frac{\\sin z}{z^3}=\\frac1{z^2}-\\frac16+\\frac{z^2}{120}-\\cdots$ has a pole of order $2$ at $0$ with residue $0$.",
        "**Essential singularity.** Infinitely many negative powers. Example: $e^{1/z}=\\sum_{n\\ge0}\\frac1{n!z^n}$ at $0$, with residue $c_{-1}=1$. Near an essential singularity $f$ takes values arbitrarily close to every complex number (Casorati-Weierstrass), and in fact every value except at most one infinitely often (Picard).",
        "**A pole that is not at $0$.** $\\frac1{z^2+1}$ near $a=i$: $\\frac1{(z-i)(z+i)}=\\frac1{z-i}\\cdot\\frac1{2i+(z-i)}=-\\frac i2\\cdot\\frac1{z-i}+\\frac14+\\cdots$, a simple pole with residue $-\\frac i2$.",
        "**Residues for simple poles.** If $f$ has a simple pole at $a$, $\\operatorname{Res}(f,a)=\\lim_{z\\to a}(z-a)f(z)$.",
      ],
      theory: [
        "**Why a Laurent series exists.** Apply Cauchy's integral formula to the annulus: the boundary has an outer circle and an inner circle (oriented oppositely). The outer integral gives the non-negative powers (as in Taylor's proof), the inner integral gives the negative powers.",
        "**Why the coefficient formula holds.** Integrating the series term by term over a circle in the annulus, $\\oint(z-a)^{k-n-1}\\,dz$ vanishes unless $k=n$, when it equals $2\\pi i$. So $\\oint\\frac{f}{(z-a)^{n+1}}\\,dz=2\\pi ic_n$. The same fact shows the Laurent series in a given annulus is unique.",
        "**Why the radius is the nearest singularity.** A power series converges on a disk and its sum is analytic there, so it cannot cross a singularity of the function. Conversely, the function is analytic in the largest disk free of singularities, and Taylor's theorem gives a series converging in that whole disk. For $\\frac1{1+z^2}$, the terms $(-1)^nz^{2n}$ fail to tend to $0$ at $|z|=1$.",
        "**Classifying by limits.** $a$ is removable if $\\lim(z-a)^0f$ exists finitely; a pole of order $m$ if $\\lim(z-a)^mf(z)$ exists and is nonzero; essential otherwise. For $e^{1/z}$, along the positive real axis $z\\to0^+$ it tends to $\\infty$, while along the negative real axis it tends to $0$, so no pole or limit exists.",
      ],
      proofs: [
        "**A Taylor radius.** $\\frac1{1+z^2}=1-z^2+z^4-\\cdots$ is a geometric series in $-z^2$ converging for $|z|<1$. The singularities $z=\\pm i$ lie at distance $1$ from $0$, matching the radius.",
        "**Laurent expansions of $\\frac1{z(z-1)}$.** Numerically, integrating $\\frac{1}{2\\pi i}\\oint\\frac{f}{z^{n+1}}\\,dz$ over $|z|=\\frac12$ gives $c_{-1}=c_0=c_1=c_2=-1$, and over $|z|=2$ gives $c_{-2}=c_{-3}=1$ and $c_{-1}=c_0=0$, matching the series above.",
        "**A removable singularity.** $\\frac{\\sin z}z=\\frac1z\\left(z-\\frac{z^3}6+\\cdots\\right)=1-\\frac{z^2}6+\\cdots$, with limit $1$ at $z=0$, so after setting $f(0)=1$ the function is entire.",
        "**A pole of order 2.** $\\frac{\\sin z}{z^3}=\\frac1{z^2}-\\frac16+\\frac{z^2}{120}$ has $c_{-2}=1$, $c_{-1}=0$. Then $\\operatorname{Res}=0$, even though the singularity is a genuine pole.",
        "**An essential singularity.** $e^{1/z}=1+\\frac1z+\\frac1{2z^2}+\\frac1{6z^3}+\\cdots$ has infinitely many negative powers and residue $1$. As $z\\to0$ along the positive reals, $e^{1/z}\\to\\infty$; along the negative reals it tends to $0$; along the imaginary axis it oscillates on the unit circle.",
        "**The pole at $i$.** $\\operatorname{Res}\\left(\\frac1{z^2+1},i\\right)=\\lim(z-i)\\frac1{(z-i)(z+i)}=\\frac1{2i}=-\\frac i2$, and the constant term of the expansion is $\\frac14$, as the series above shows (checked numerically).",
      ],
      example: [
        "**Signals and systems.** The $z$-transform of a sequence is a Laurent series in $z^{-1}$, and the region of convergence is an annulus; causal and non-causal sequences correspond to different annuli of the same rational function.",
        "**Computing integrals.** The residue $c_{-1}$ is the number needed to evaluate contour integrals around singularities (the residue theorem).",
        "**Physics.** Expansions in negative powers describe fields near point sources (multipole expansions) and near the singularities of scattering amplitudes.",
      ],
      mistakes: [
        "Using one Laurent series for the whole plane: the series depends on the annulus, and the same function has different expansions in different regions.",
        "Expanding $\\frac1{z-1}$ as a geometric series in $z$ when $|z|>1$ (it diverges); use $\\frac1z\\cdot\\frac1{1-1/z}$ instead.",
        "Saying a singularity is removable because the residue is $0$. $\\frac{\\sin z}{z^3}$ has residue $0$ but a pole of order $2$.",
        "Confusing the order of a pole with the number of terms in the principal part, or thinking a pole of order $m$ needs $m$ negative terms with nonzero coefficients.",
        "Expecting the radius of convergence of a Taylor series to be limited only by real singularities; complex singularities such as $\\pm i$ also count.",
      ],
      formulas: [
        "$f(z)=\\sum_{n=-\\infty}^\\infty c_n(z-a)^n$, $c_n=\\frac1{2\\pi i}\\oint\\frac{f}{(z-a)^{n+1}}dz$",
        "$\\operatorname{Res}(f,a)=c_{-1}$",
        "simple pole: $\\operatorname{Res}=\\lim(z-a)f(z)$",
        "$\\frac1{1-w}=\\sum w^n$ ($|w|<1$)",
        "radius of convergence $=$ distance to the nearest singularity",
      ],
      deep: {
        intro: [
          "**The behaviour at infinity.** To study $f$ as $z\\to\\infty$, set $w=\\frac1z$ and expand in $w$ near $0$. A polynomial of degree $n$ has a pole of order $n$ at infinity, and $e^z$ has an essential singularity there, since $e^{1/w}$ does at $w=0$.",
          "**Picard's great theorem.** In any neighbourhood of an essential singularity, $f$ takes every complex value, with at most one exception, infinitely often. The function $e^{1/z}$ never takes the value $0$, the one exception.",
          "**Residue of a quotient.** If $f=\\frac gh$ with $h(a)=0$ and $h'(a)\\ne0$, the simple pole has residue $\\frac{g(a)}{h'(a)}$. For $\\frac1{z^2+1}$ at $i$: $\\frac1{2i}$.",
        ],
        key: [
          "**At infinity:** substitute $w=1/z$.",
          "**Picard:** at most one omitted value near an essential singularity.",
          "**Quotient rule for residues:** $g(a)/h'(a)$.",
        ],
        example: [
          "**Polynomial.** $z^3$ has a pole of order $3$ at $\\infty$.",
          "**Exception.** $e^{1/z}$ omits $0$ and takes every other value infinitely often near $0$.",
          "**Quotient.** $\\operatorname{Res}\\left(\\frac1{\\sin z},0\\right)=\\frac1{\\cos0}=1$.",
        ],
        mistakes: [
          "Forgetting that $h'(a)\\ne0$ is needed for the quotient formula.",
          "Expecting an essential singularity to omit no values.",
          "Confusing the behaviour at $\\infty$ with that at $0$ after the substitution.",
        ],
        formulas: [
          "$\\operatorname{Res}\\left(\\frac gh,a\\right)=\\frac{g(a)}{h'(a)}$",
          "behaviour at $\\infty$: use $w=\\frac1z$",
          "Picard: all values but at most one, infinitely often",
        ],
      },
      quiz: [
        mc("Basics", "A Laurent series allows", "both positive and negative powers of $z-a$", ["only positive powers", "only negative powers", "only even powers"], "$\\sum_{n=-\\infty}^\\infty c_n(z-a)^n$."),
        mc("Basics", "The residue of $f$ at $a$ is", "the coefficient $c_{-1}$ of $(z-a)^{-1}$", ["$c_0$", "$f(a)$", "the sum of all coefficients"], "The coefficient used in contour integrals."),
        mc("Key ideas", "The radius of convergence of the Taylor series of $\\frac1{1+z^2}$ at $0$ is", "$1$", ["$\\infty$", "$2$", "$0$"], "The singularities $\\pm i$ are at distance $1$."),
        mc("Key ideas", "$\\frac{\\sin z}z$ at $z=0$ has", "a removable singularity", ["a simple pole", "an essential singularity", "no singularity and no limit"], "The limit is $1$."),
        mc("Worked examples", "For $0<|z|<1$, $\\frac1{z(z-1)}=$", "$-\\frac1z-1-z-z^2-\\cdots$", ["$\\frac1z+1+z+\\cdots$", "$\\frac1{z^2}+\\frac1{z^3}+\\cdots$", "$-\\frac1z+1+z+\\cdots$"], "$\\frac1{z-1}=-\\sum z^n$."),
        mc("Worked examples", "For $|z|>1$, $\\frac1{z(z-1)}=$", "$\\frac1{z^2}+\\frac1{z^3}+\\cdots$", ["$-\\frac1z-1-\\cdots$", "$\\frac1z+1+z+\\cdots$", "$z+z^2+\\cdots$"], "Expand $\\frac1{1-1/z}$."),
        mc("Worked examples", "$\\frac{\\sin z}{z^3}$ at $0$ has", "a pole of order $2$ with residue $0$", ["a simple pole with residue $1$", "a removable singularity", "an essential singularity"], "$\\frac1{z^2}-\\frac16+\\cdots$.", true),
        mc("Theory and proofs", "The Laurent coefficient formula is $c_n=$", "$\\frac1{2\\pi i}\\oint\\frac{f(z)}{(z-a)^{n+1}}\\,dz$", ["$\\oint f\\,dz$", "$\\frac{f^{(n)}(a)}{n}$", "$\\frac1{2\\pi i}\\oint f(z)(z-a)^n\\,dz$"], "Integrate the series term by term."),
        mc("Theory and proofs", "A pole of order $m$ at $a$ has $\\lim(z-a)^mf(z)$", "finite and nonzero", ["zero", "infinite", "undefined"], "$c_{-m}$."),
        mc("Theory and proofs", "Near an essential singularity, Picard's theorem says $f$", "takes every value except at most one, infinitely often", ["is bounded", "tends to $\\infty$", "has a limit"], "Wild behaviour.", true),
        mc("Common mistakes", "A function that has residue $0$ at $a$", "may still have a pole there", ["is analytic there", "has a removable singularity", "has no singularity"], "$\\frac{\\sin z}{z^3}$."),
        mc("Common mistakes", "The Laurent series of a function", "depends on the annulus chosen", ["is the same in every region", "does not exist", "is always a Taylor series"], "Different regions give different series."),
        mc("Common mistakes", "For $|z|>1$ the series $\\frac1{1-z}=\\sum z^n$", "diverges, so a different expansion is needed", ["converges", "equals $0$", "is valid for all $z$"], "Use powers of $\\frac1z$."),
        mc("Quick reference", "$e^{1/z}$ at $0$ has", "an essential singularity with residue $1$", ["a pole of order $1$", "a removable singularity", "residue $0$"], "$\\sum\\frac1{n!z^n}$."),
        mc("Quick reference", "For a simple pole, the residue is", "$\\lim_{z\\to a}(z-a)f(z)$", ["$f(a)$", "$f'(a)$", "$\\lim f(z)$"], "Multiply out the pole."),
      ],
    },
    {
      id: "residue-theorem-computing-residues-real-integrals-trigonometric-integrals-jordans-lemma",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "The Residue Theorem: Computing Residues, Real Integrals and Trigonometric Integrals",
      keywords: ["residues", "calculus of residues", "evaluate integrals using residues", "poles and singularities", "argument principle", "computing residues at poles", "residue of a simple pole g over h prime", "evaluate real integrals using residues", "integral of 1 over x squared plus 1 by contours", "trigonometric integral over 0 to 2 pi by residues", "jordan's lemma", "jordans lemma", "semicircle contour in the upper half plane", "improper integral by the residue theorem", "sum of residues inside a contour", "residue at a double pole"],
      intro: [
        "The **residue theorem** is the culmination of the first course in complex analysis. It says that the integral of a function around a closed curve equals $2\\pi i$ times the sum of the residues at the singularities inside. To integrate, you stop integrating and instead find a few coefficients.",
        "The theorem turns difficult real integrals, such as $\\int_{-\\infty}^\\infty\\frac{dx}{x^2+1}$ or $\\int_0^{2\\pi}\\frac{d\\theta}{2+\\cos\\theta}$, into residue computations. You complete the real line to a closed contour in the complex plane, show the extra part vanishes, and add up residues.",
        "This guide states the theorem, gives the methods for computing residues at simple and higher-order poles, and works the standard families of real integrals.",
      ],
      key: [
        "**The residue theorem.** If $f$ is analytic inside and on a simple closed positively oriented curve $C$ except for isolated singularities $a_1,\\ldots,a_n$ inside, then $\\oint_Cf\\,dz=2\\pi i\\sum_{k=1}^n\\operatorname{Res}(f,a_k)$.",
        "**Simple poles.** $\\operatorname{Res}(f,a)=\\lim_{z\\to a}(z-a)f(z)$; for $f=\\frac gh$ with $h(a)=0$, $h'(a)\\ne0$: $\\frac{g(a)}{h'(a)}$. For $\\frac1{z^2+1}$: $\\operatorname{Res}$ at $i$ is $\\frac1{2i}=-\\frac i2$ and at $-i$ is $\\frac i2$.",
        "**Poles of order $m$.** $\\operatorname{Res}(f,a)=\\frac1{(m-1)!}\\lim_{z\\to a}\\frac{d^{m-1}}{dz^{m-1}}\\left[(z-a)^mf(z)\\right]$. For $\\frac{e^z}{(z-1)^2}$ at $1$: $\\frac d{dz}e^z=e$. For $\\frac1{(z^2+1)^2}$ at $i$: $\\frac d{dz}(z+i)^{-2}\\Big|_i=-\\frac{2}{(2i)^3}=-\\frac i4$.",
        "**Small examples.** $\\oint_{|z|=2}\\frac{dz}{z^2+1}=2\\pi i\\left(-\\frac i2+\\frac i2\\right)=0$. $\\oint_{|z|=1/2}\\frac{dz}{z(z-1)}=2\\pi i(-1)=-2\\pi i$ (only the pole at $0$ is inside, with residue $-1$). $\\oint_{|z|=1}\\frac{e^z}{z^3}\\,dz=2\\pi i\\cdot\\frac12=\\pi i$.",
        "**Real integrals over the line.** For a rational function with the degree of the denominator at least $2$ more than the numerator, close the contour with a large semicircle in the upper half-plane; the arc contributes $0$ in the limit, so $\\int_{-\\infty}^\\infty f\\,dx=2\\pi i\\sum\\operatorname{Res}$ over the poles in the upper half-plane. Example: $\\int_{-\\infty}^\\infty\\frac{dx}{x^2+1}=2\\pi i\\cdot\\frac1{2i}=\\pi$.",
        "**More examples.** $\\int_{-\\infty}^\\infty\\frac{dx}{(x^2+1)^2}=2\\pi i\\left(-\\frac i4\\right)=\\frac\\pi2$ and $\\int_{-\\infty}^\\infty\\frac{dx}{x^4+1}=\\frac\\pi{\\sqrt2}\\approx2.2214$ (residues at $e^{i\\pi/4}$ and $e^{3i\\pi/4}$).",
        "**Oscillating integrands.** For $\\int_{-\\infty}^\\infty\\frac{\\cos x}{x^2+1}\\,dx$, integrate $\\frac{e^{iz}}{z^2+1}$ and take the real part. By Jordan's lemma the arc vanishes, and the residue at $i$ is $\\frac{e^{-1}}{2i}$, giving $\\frac\\pi e\\approx1.1557$.",
        "**Trigonometric integrals.** Substitute $z=e^{i\\theta}$, $\\cos\\theta=\\frac{z+z^{-1}}2$, $d\\theta=\\frac{dz}{iz}$ to turn $\\int_0^{2\\pi}$ into a contour integral over $|z|=1$. For $\\int_0^{2\\pi}\\frac{d\\theta}{2+\\cos\\theta}=\\frac{2\\pi}{\\sqrt3}\\approx3.6276$, and in general $\\int_0^{2\\pi}\\frac{d\\theta}{a+\\cos\\theta}=\\frac{2\\pi}{\\sqrt{a^2-1}}$ for $a>1$.",
      ],
      theory: [
        "**Why the theorem holds.** Surround each singularity by a small circle and use Cauchy's theorem on the region in between: the big integral equals the sum of the small ones. Around a single singularity, the Laurent series integrates term by term, and only the $\\frac{c_{-1}}{z-a}$ term survives, contributing $2\\pi ic_{-1}$.",
        "**Why the semicircle arc vanishes.** On $|z|=R$, if $|f|\\le\\frac C{R^2}$, then by the ML inequality the arc of length $\\pi R$ contributes at most $\\frac{\\pi C}R\\to0$. For $\\frac1{z^2+1}$ the bound is $\\frac{\\pi R}{R^2-1}$.",
        "**Jordan's lemma.** For $e^{iaz}$ with $a>0$ and $f\\to0$ uniformly, $\\int_{\\text{arc}}f(z)e^{iaz}\\,dz\\to0$. The arc estimate uses $|e^{iaz}|=e^{-ay}$, which is small in the upper half-plane, so the weaker decay $\\frac1R$ of $f$ suffices.",
        "**Choosing the contour.** Close in the half-plane where the exponential decays (upper for $e^{iz}$, lower for $e^{-iz}$). Count only the poles inside, and remember that poles on the real axis need a principal-value indentation.",
      ],
      proofs: [
        "**The simplest case.** $\\int_{-\\infty}^\\infty\\frac{dx}{x^2+1}$: take the contour $[-R,R]$ plus the upper semicircle, enclosing the pole at $i$. The residue is $\\frac1{2i}$, so the closed integral is $2\\pi i\\cdot\\frac1{2i}=\\pi$. The arc integral is at most $\\frac{\\pi R}{R^2-1}\\to0$, so the real integral is $\\pi$ (numerically $3.1406$ on a long finite range).",
        "**A double pole.** $\\frac1{(z^2+1)^2}$ at $i$: $(z-i)^2f=(z+i)^{-2}$, whose derivative is $-2(z+i)^{-3}$; at $z=i$ this is $-\\frac2{(2i)^3}=-\\frac2{-8i}=\\frac1{4i}=-\\frac i4$. So the integral over the line is $2\\pi i\\cdot\\left(-\\frac i4\\right)=\\frac\\pi2$.",
        "**The fourth power.** $\\frac1{z^4+1}$ has simple poles at $e^{i\\pi/4},e^{3i\\pi/4}$ in the upper half-plane with residues $\\frac1{4z^3}=-\\frac z4$. The sum is $-\\frac{i\\sqrt2}4$, so the integral is $2\\pi i\\cdot\\left(-\\frac{i\\sqrt2}4\\right)=\\frac{\\pi\\sqrt2}2=\\frac\\pi{\\sqrt2}$.",
        "**With a cosine.** $\\operatorname{Res}\\left(\\frac{e^{iz}}{z^2+1},i\\right)=\\frac{e^{i\\cdot i}}{2i}=\\frac{e^{-1}}{2i}$, so $\\int\\frac{e^{ix}}{x^2+1}\\,dx=2\\pi i\\cdot\\frac{e^{-1}}{2i}=\\frac\\pi e$. The imaginary part vanishes by symmetry, so $\\int\\frac{\\cos x}{x^2+1}\\,dx=\\frac\\pi e$.",
        "**A trigonometric integral.** With $z=e^{i\\theta}$: $\\int_0^{2\\pi}\\frac{d\\theta}{2+\\cos\\theta}=\\oint\\frac{2\\,dz}{i(z^2+4z+1)}$. The poles are $-2\\pm\\sqrt3$; only $z_1=-2+\\sqrt3$ is inside the unit circle, with residue $\\frac1{2z_1+4}=\\frac1{2\\sqrt3}$. So the integral is $2\\pi i\\cdot\\frac2i\\cdot\\frac1{2\\sqrt3}=\\frac{2\\pi}{\\sqrt3}\\approx3.6276$.",
        "**Several poles and the choice of contour.** $\\oint_{|z|=2}\\frac{dz}{z(z-1)}$ has both poles inside, with residues $-1$ and $1$, so the integral is $0$. For $|z|=\\frac12$ only $z=0$ counts, giving $-2\\pi i$.",
      ],
      example: [
        "**Physics and engineering.** Inverse Laplace and Fourier transforms of rational functions are residue sums; so are response calculations for circuits and filters.",
        "**Probability.** Characteristic functions of distributions with rational densities, and the density of a sum of variables, can be computed by closing contours.",
        "**Number theory and series.** Applying the theorem to $\\pi\\cot\\pi z\\cdot f(z)$, which has simple poles at the integers, evaluates sums such as $\\sum\\frac1{n^2}=\\frac{\\pi^2}6$.",
      ],
      mistakes: [
        "Including residues from poles that lie outside the contour, or forgetting the poles on the other half-plane when it is the correct side.",
        "Forgetting the factor $2\\pi i$, or the factor from $d\\theta=\\frac{dz}{iz}$ in trigonometric integrals.",
        "Using the formula for a simple pole when the pole has higher order (or vice versa).",
        "Closing the contour in the wrong half-plane for $e^{iz}$, where the arc does not vanish.",
        "Claiming the arc vanishes without checking the decay; the denominator must be at least two degrees higher for the basic estimate.",
      ],
      formulas: [
        "$\\oint_Cf\\,dz=2\\pi i\\sum\\operatorname{Res}(f,a_k)$",
        "$\\operatorname{Res}=\\lim(z-a)f$; $\\frac{g(a)}{h'(a)}$; $\\frac1{(m-1)!}\\lim\\frac{d^{m-1}}{dz^{m-1}}[(z-a)^mf]$",
        "$\\int_{-\\infty}^\\infty f\\,dx=2\\pi i\\sum_{\\operatorname{Im}a_k>0}\\operatorname{Res}(f,a_k)$",
        "$z=e^{i\\theta}$: $d\\theta=\\frac{dz}{iz}$, $\\cos\\theta=\\frac{z+z^{-1}}2$",
        "$\\int_0^{2\\pi}\\frac{d\\theta}{a+\\cos\\theta}=\\frac{2\\pi}{\\sqrt{a^2-1}}$",
      ],
      deep: {
        intro: [
          "**The argument principle.** For $f$ meromorphic inside $C$, $\\frac1{2\\pi i}\\oint_C\\frac{f'}f\\,dz=Z-P$, the number of zeros minus the number of poles inside (with multiplicity). It counts roots without finding them and leads to Rouche's theorem.",
          "**Summing series.** The function $\\pi\\cot\\pi z$ has simple poles at every integer with residue $1$. Integrating $\\frac{\\pi\\cot\\pi z}{z^2}$ around a large square tends to $0$, so the residues sum to zero: $\\sum_{n\\ne0}\\frac1{n^2}+\\operatorname{Res}_{z=0}=0$ with the residue at $0$ equal to $-\\frac{\\pi^2}3$, giving $\\sum_{n\\ge1}\\frac1{n^2}=\\frac{\\pi^2}6$.",
          "**Poles on the line.** If a pole sits on the real axis, indent the contour with a small semicircle; the principal value of the integral equals $2\\pi i$ times the residues inside plus $\\pi i$ times the residues on the line. For example $\\text{PV}\\int_{-\\infty}^\\infty\\frac{\\sin x}x\\,dx=\\pi$.",
        ],
        key: [
          "**Argument principle:** counts zeros minus poles.",
          "**$\\pi\\cot\\pi z$** turns series into residue sums.",
          "**Indentations** give half-residue contributions.",
        ],
        example: [
          "**Zeros.** For $f=z^3-1$ on $|z|=2$: $\\frac1{2\\pi i}\\oint\\frac{f'}f\\,dz=3$.",
          "**Basel.** $\\sum\\frac1{n^2}=1.6449\\ldots=\\frac{\\pi^2}6$.",
          "**Sine integral.** $\\int_{-\\infty}^\\infty\\frac{\\sin x}x\\,dx=\\pi$.",
        ],
        mistakes: [
          "Forgetting that the argument principle counts with multiplicity.",
          "Using the full residue for a pole on the contour instead of half of it (for a principal-value integral).",
          "Treating the Basel sum as a sum over $n\\ge1$ only when summing residues over all integers.",
        ],
        formulas: [
          "$\\frac1{2\\pi i}\\oint\\frac{f'}f\\,dz=Z-P$",
          "$\\sum_{n\\ge1}\\frac1{n^2}=\\frac{\\pi^2}6$",
          "$\\text{PV}\\int_{-\\infty}^\\infty\\frac{\\sin x}x\\,dx=\\pi$",
        ],
      },
      quiz: [
        mc("Basics", "The residue theorem says $\\oint_Cf\\,dz=$", "$2\\pi i$ times the sum of the residues inside $C$", ["the sum of the residues", "$2\\pi$ times the largest residue", "$0$ always"], "For isolated singularities inside."),
        mc("Basics", "The residue of $\\frac1{z^2+1}$ at $i$ is", "$\\frac1{2i}=-\\frac i2$", ["$\\frac12$", "$2i$", "$0$"], "$\\frac{g}{h'}=\\frac1{2z}$ at $i$."),
        mc("Key ideas", "$\\oint_{|z|=2}\\frac{dz}{z^2+1}$ equals", "$0$", ["$\\pi$", "$2\\pi i$", "$2\\pi$"], "The residues $-\\frac i2$ and $\\frac i2$ cancel."),
        mc("Key ideas", "$\\int_{-\\infty}^\\infty\\frac{dx}{x^2+1}$ equals", "$\\pi$", ["$2\\pi$", "$\\frac\\pi2$", "$1$"], "$2\\pi i\\cdot\\frac1{2i}$."),
        mc("Worked examples", "$\\int_{-\\infty}^\\infty\\frac{dx}{(x^2+1)^2}$ equals", "$\\frac\\pi2$", ["$\\pi$", "$\\frac\\pi4$", "$2\\pi$"], "Residue $-\\frac i4$."),
        mc("Worked examples", "$\\int_{-\\infty}^\\infty\\frac{\\cos x}{x^2+1}\\,dx$ equals", "$\\frac\\pi e$", ["$\\pi$", "$\\frac\\pi2$", "$\\pi e$"], "Residue of $\\frac{e^{iz}}{z^2+1}$ at $i$ is $\\frac{e^{-1}}{2i}$."),
        mc("Worked examples", "$\\int_0^{2\\pi}\\frac{d\\theta}{2+\\cos\\theta}$ equals", "$\\frac{2\\pi}{\\sqrt3}$", ["$2\\pi$", "$\\frac\\pi{\\sqrt3}$", "$\\pi$"], "$\\frac{2\\pi}{\\sqrt{a^2-1}}$ with $a=2$.", true),
        mc("Theory and proofs", "The large semicircle contributes $0$ for $\\frac1{z^2+1}$ because", "its integrand is $O(R^{-2})$ and the arc has length $\\pi R$", ["the integrand is zero there", "the arc has length zero", "it is symmetric"], "The ML inequality gives $\\frac{\\pi R}{R^2-1}$."),
        mc("Theory and proofs", "For $e^{iz}$ we close the contour in the", "upper half-plane", ["lower half-plane", "right half-plane", "left half-plane"], "$|e^{iz}|=e^{-y}$ decays for $y>0$."),
        mc("Theory and proofs", "At a pole of order $m$ the residue involves", "the $(m-1)$st derivative of $(z-a)^mf$", ["the $m$th derivative", "the function value only", "no derivative"], "Divided by $(m-1)!$.", true),
        mc("Common mistakes", "In the real-line integral, which poles do you count?", "Only those in the half-plane enclosed by the contour", ["All poles", "Only real poles", "Only poles at $0$"], "Residues outside do not contribute."),
        mc("Common mistakes", "For the trigonometric substitution $z=e^{i\\theta}$ one has $d\\theta=$", "$\\frac{dz}{iz}$", ["$dz$", "$iz\\,dz$", "$\\frac{dz}{z}$"], "$dz=iz\\,d\\theta$."),
        mc("Common mistakes", "The factor in front of the residue sum is", "$2\\pi i$", ["$\\pi$", "$2\\pi$", "$i$"], "Do not forget it."),
        mc("Quick reference", "For a simple pole of $\\frac{g}{h}$ at $a$, the residue is", "$\\frac{g(a)}{h'(a)}$", ["$g(a)h'(a)$", "$\\frac{g'(a)}{h(a)}$", "$g(a)$"], "Since $h(a)=0$.", true),
        mc("Quick reference", "$\\oint_{|z|=1}\\frac{e^z}{z^3}\\,dz$ equals", "$\\pi i$", ["$2\\pi i$", "$\\frac{\\pi i}3$", "$0$"], "Residue $\\frac12$."),
      ],
    },
  );

  // ---- Laurent series: the two annuli of 1/(z(z-1)); the three kinds of singularity. ----
  const annuli = (() => {
    const ox = 90; const oy = 98; const s = 46;
    let inner = text(240, 14, "f(z) = 1 / (z (z - 1)): one function, two Laurent series", label("fg-ta", "middle", 12));
    inner += circle(ox, oy, s, "fg-a") + circle(ox + s, oy, s, "fg-b");
    inner += arrow(ox - 50, oy, ox + 150, oy, "fg-axis") + arrow(ox, oy + 62, ox, oy - 74, "fg-axis");
    inner += circle(ox, oy, 4, "fg-solid-a") + circle(ox + s, oy, 4, "fg-solid-b");
    inner += text(ox - 4, oy + 18, "0", label("fg-ta", "end", 11)) + text(ox + s + 4, oy + 18, "1", label("fg-tb", "start", 11));
    inner += text(300, 44, "0 < |z| < 1:", label("fg-ta", "start", 12)) + text(300, 62, "-1/z - 1 - z - z^2 - ...", label("fg-t", "start", 11)) + text(300, 92, "|z| > 1:", label("fg-tb", "start", 12)) + text(300, 110, "1/z^2 + 1/z^3 + 1/z^4 + ...", label("fg-t", "start", 11));
    inner += text(300, 138, "different region, different series", label("fg-tc", "start", 11));
    return FG.svg(inner, "The complex plane with singularities at 0 and 1 and circles of radius 1 around each; in the punctured disk 0 less than absolute z less than 1 the function 1 over z times z minus 1 equals minus 1 over z minus 1 minus z minus z squared and so on, while for absolute z greater than 1 it equals 1 over z squared plus 1 over z cubed and so on, so the Laurent series depends on the annulus", { w: 480, h: 176 });
  })();
  const singularityKinds = (() => {
    let inner = text(240, 14, "three kinds of isolated singularity", label("fg-ta", "middle", 12));
    const cards = [["removable", "sin z / z", "1 - z^2/6 + ...", "no negative powers", "limit 1", "fg-tc", "fg-fill-c"], ["pole of order 2", "sin z / z^3", "1/z^2 - 1/6 + ...", "finitely many", "|f| goes to infinity", "fg-ta", "fg-fill-a"], ["essential", "e^(1/z)", "1 + 1/z + 1/(2 z^2) + ...", "infinitely many", "wild: every value", "fg-tb", "fg-fill-b"]];
    cards.forEach(([t, f, ser, neg, beh, c, fill], i) => {
      const x = 12 + i * 156;
      inner += rect(x, 30, 148, 130, fill, 8) + text(x + 74, 50, t, label(c, "middle", 12)) + text(x + 74, 74, f, label("fg-t", "middle", 12)) + text(x + 74, 96, ser, label("fg-t", "middle", 9)) + text(x + 74, 120, neg, label("fg-tm", "middle", 10)) + text(x + 74, 142, beh, label(c, "middle", 10));
    });
    return FG.svg(inner, "Three cards for the types of isolated singularity: removable, as for sine z over z, with no negative powers and limit 1; a pole of order 2, as for sine z over z cubed, with finitely many negative powers and the function tending to infinity; and essential, as for e to the 1 over z, with infinitely many negative powers and wild behaviour taking nearly every value", { w: 480, h: 176 });
  })();
  FIGURES["laurent-series-singularities-poles-essential-removable-annulus-expansions"] = [
    { section: "Key ideas", caption: "The same function has a different Laurent series inside the unit disk around 0 and outside it.", svg: annuli },
    { section: "Worked examples", caption: "The negative powers of a Laurent series reveal the type of singularity.", svg: singularityKinds },
  ];

  // ---- Residue theorem: poles inside a contour; the semicircle for 1/(x^2+1). ----
  const polesInside = (() => {
    const ox = 130; const oy = 98; const r = 60;
    let inner = text(240, 14, "integral = 2 pi i x (sum of residues inside)", label("fg-ta", "middle", 12));
    inner += arrow(ox - 84, oy, ox + 84, oy, "fg-axis") + arrow(ox, oy + 68, ox, oy - 76, "fg-axis");
    inner += circle(ox, oy, r, "fg-a") + arrow(ox + 6, oy - r, ox - 8, oy - r, "fg-a");
    [[-26, -10, "r1"], [20, -26, "r2"], [18, 24, "r3"]].forEach(([dx, dy, n]) => { inner += circle(ox + dx, oy + dy, 4, "fg-solid-b") + text(ox + dx + 6, oy + dy - 6, n, label("fg-tb", "start", 11)); });
    inner += circle(ox + 84, oy - 30, 4, "fg-ink") + text(ox + 62, oy - 38, "outside:", label("fg-tm", "start", 9)) + text(ox + 62, oy - 26, "no effect", label("fg-tm", "start", 9));
    inner += text(372, 54, "1/(z^2+1), |z| = 2:", label("fg-t", "middle", 11)) + text(372, 76, "poles i and -i inside", label("fg-t", "middle", 11)) + text(372, 98, "residues -i/2 and i/2", label("fg-t", "middle", 11)) + text(372, 122, "sum = 0, integral = 0", label("fg-tc", "middle", 12)) + text(372, 146, "(only the sum matters)", label("fg-tm", "middle", 10));
    return FG.svg(inner, "A circle traversed counterclockwise enclosing three poles with residues r1, r2 and r3, and one pole outside the circle that has no effect; the integral around the circle is 2 pi i times the sum of the three residues, illustrated with 1 over z squared plus 1 on the circle of radius 2 where the two residues minus i over 2 and i over 2 cancel", { w: 480, h: 176 });
  })();
  const semicircle = (() => {
    const ox = 130; const oy = 128; const R = 74;
    let inner = text(240, 14, "integral of dx/(x^2+1) over the whole line = pi", label("fg-ta", "middle", 12));
    inner += arrow(ox - 96, oy, ox + 96, oy, "fg-axis") + arrow(ox, oy + 28, ox, oy - 104, "fg-axis");
    inner += line(ox - R, oy, ox + R, oy, "fg-a");
    inner += FG.path(arcPath(ox, oy, R, 0, Math.PI), "fg-b");
    inner += arrow(ox + 20, oy, ox + 44, oy, "fg-a");
    inner += circle(ox, oy - 40, 5, "fg-solid-b") + text(ox + 8, oy - 36, "i (inside)", label("fg-tb", "start", 11));
    inner += circle(ox, oy + 22, 4, "fg-ink") + text(ox + 8, oy + 26, "-i (outside)", label("fg-tm", "start", 10));
    inner += text(ox + R + 6, oy - 8, "R", label("fg-t", "start", 11)) + text(ox - 8, oy - 98, "arc: 0 as R grows", label("fg-tb", "end", 10));
    inner += text(372, 52, "Res at i = 1/(2i)", label("fg-t", "middle", 12)) + text(372, 76, "2 pi i . 1/(2i) = pi", label("fg-tc", "middle", 14)) + text(372, 102, "arc <= pi R/(R^2 - 1)", label("fg-tb", "middle", 11)) + text(372, 118, "which goes to 0", label("fg-tb", "middle", 11)) + text(372, 144, "so the real line gives pi", label("fg-t", "middle", 11));
    return FG.svg(inner, "The closed contour made of the real segment from minus R to R and an upper semicircle of radius R, with the pole at i inside and the pole at minus i outside; the residue at i is 1 over 2 i, so the closed integral is 2 pi i times 1 over 2 i equals pi, and since the arc contributes at most pi R over R squared minus 1 which tends to 0, the integral of 1 over x squared plus 1 over the whole real line is pi", { w: 480, h: 176 });
  })();
  FIGURES["residue-theorem-computing-residues-real-integrals-trigonometric-integrals-jordans-lemma"] = [
    { section: "Key ideas", caption: "Only the singularities inside the contour matter, and each contributes 2 pi i times its residue.", svg: polesInside },
    { section: "Worked examples", caption: "Closing the real line with a large semicircle turns the real integral into a single residue.", svg: semicircle },
  ];
})();
