// Built-in topics (Mathematics, undergraduate, Single-variable calculus, part 1): improper integrals.
(() => {
  const { text, arrow, poly } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "improper-integrals-infinite-limits-singularities-p-test-comparison",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Improper Integrals: Infinite Limits, Singularities, the p-Test and Comparison",
      keywords: ["improper integral convergence and divergence", "integral from one to infinity of one over x squared", "p-test for improper integrals", "integral of one over square root of x from zero to one", "direct comparison test for integrals", "limit comparison test for improper integrals", "gamma function and factorial integral", "gaussian integral square root of pi", "gabriel's horn paradox", "cauchy principal value", "type one and type two improper integrals"],
      intro: [
        "An ordinary definite integral $\\int_a^b f(x)\\,dx$ needs a bounded function on a bounded interval. An **improper integral** breaks one of those rules: either the interval runs off to infinity (a **Type 1** integral such as $\\int_1^\\infty\\frac{dx}{x^2}$) or the function blows up at a point of the interval (a **Type 2** integral such as $\\int_0^1\\frac{dx}{\\sqrt x}$).",
        "The idea is to replace the trouble spot by a variable limit of integration, compute an ordinary integral, and then take a limit. If the limit is a finite number the integral **converges** to that number; if the limit is infinite or does not exist it **diverges**. Surprisingly, an infinitely long region can have a finite area.",
        "Improper integrals are everywhere in later courses: probability densities integrate to $1$ over the whole line, the gamma function extends the factorial, and Laplace and Fourier transforms are improper integrals. This guide gives the definitions, the **p-test**, the comparison tests, and worked examples.",
      ],
      key: [
        "**Definitions.** $\\int_a^\\infty f\\,dx=\\lim_{b\\to\\infty}\\int_a^b f\\,dx$. If $f$ blows up at $a$, $\\int_a^b f\\,dx=\\lim_{c\\to a^+}\\int_c^b f\\,dx$. The integral converges when the limit is finite.",
        "**The p-test.** $\\int_1^\\infty\\frac{dx}{x^p}$ converges exactly when $p>1$, with value $\\frac1{p-1}$. $\\int_0^1\\frac{dx}{x^p}$ converges exactly when $p<1$, with value $\\frac1{1-p}$. So $\\int_1^\\infty\\frac{dx}{x}$ diverges but $\\int_1^\\infty\\frac{dx}{x^2}=1$.",
        "**Four standard values.** $\\int_1^\\infty\\frac{dx}{x^2}=1$; $\\int_0^1\\frac{dx}{\\sqrt x}=2$; $\\int_0^1\\ln x\\,dx=-1$; $\\int_0^\\infty e^{-x}\\,dx=1$. Also $\\int_{-\\infty}^\\infty\\frac{dx}{1+x^2}=\\pi$.",
        "**Comparison test.** If $0\\le f\\le g$: when $\\int g$ converges then $\\int f$ converges; when $\\int f$ diverges then $\\int g$ diverges. **Limit comparison:** if $\\frac fg\\to L$ with $0<L<\\infty$, the two integrals converge or diverge together.",
        "**Split at trouble spots.** If the integrand blows up inside $[a,b]$ at $c$, write $\\int_a^c+\\int_c^b$; if either piece diverges the whole integral diverges. For $\\int_{-\\infty}^\\infty$ split at any point and test both halves.",
        "**Gamma and Gauss.** $\\int_0^\\infty x^ne^{-x}\\,dx=n!$ for whole numbers $n$, and $\\int_0^\\infty e^{-x^2}\\,dx=\\frac{\\sqrt\\pi}2\\approx0.8862$.",
      ],
      theory: [
        "**Why we use limits.** The Riemann sum definition of the integral needs a finite interval and a bounded function. For an unbounded situation we **define** the integral as the limit of ordinary integrals over larger and larger regions that avoid the trouble. This is a definition, not a theorem, so the fundamental theorem of calculus may be used only on each ordinary piece. Applying it straight across a break gives nonsense: $\\int_{-1}^1\\frac{dx}{x^2}$ is **not** $\\left[-\\frac1x\\right]_{-1}^1=-2$, because the integrand is positive and the integral actually diverges. For $\\int_{-\\infty}^\\infty$ both ends must converge separately, so $\\int_{-\\infty}^\\infty x\\,dx$ diverges even though the symmetric limit $\\lim_{R\\to\\infty}\\int_{-R}^R x\\,dx$ equals $0$.",
        "**Why the p-test works.** For $p\\neq1$, $\\int_1^b x^{-p}\\,dx=\\frac{b^{1-p}-1}{1-p}$. If $p>1$ then $b^{1-p}\\to0$ and the limit is $\\frac1{p-1}$; if $p<1$ then $b^{1-p}\\to\\infty$ and the integral diverges. For $p=1$ the antiderivative is $\\ln x$, which grows without bound. Near $0$ the roles flip: $\\int_c^1 x^{-p}\\,dx=\\frac{1-c^{1-p}}{1-p}$, which has a finite limit as $c\\to0^+$ exactly when $p<1$. The borderline $p=1$ diverges at both ends: the tail $\\frac1x$ is just too heavy, while any faster decay such as $\\frac1{x^{1.01}}$ converges.",
        "**Why comparison works.** Suppose $0\\le f\\le g$ on $[a,\\infty)$. The partial integrals $F(b)=\\int_a^b f$ never decrease, because $f\\ge0$. If $\\int_a^\\infty g=G$ is finite, then $F(b)\\le\\int_a^b g\\le G$ for every $b$. A nondecreasing function bounded above has a limit, so $F(b)$ converges. Contrapositively, if $\\int f$ diverges then so must $\\int g$. Limit comparison follows because $\\frac fg\\to L$ forces $\\frac L2g\\le f\\le2Lg$ for large $x$. The comparison functions you should keep in mind are $\\frac1{x^p}$ for the p-test and $e^{-x}$ for fast decay.",
        "**Absolute convergence and what is not enough.** If $\\int|f|$ converges then $\\int f$ converges, and $f$ is called absolutely convergent. For example $\\int_1^\\infty\\frac{\\sin x}{x^2}\\,dx$ converges because $\\left|\\frac{\\sin x}{x^2}\\right|\\le\\frac1{x^2}$. A function tending to $0$ is **not** enough: $\\frac1x\\to0$ yet $\\int_1^\\infty\\frac{dx}x$ diverges. Some integrals converge only conditionally, such as $\\int_0^\\infty\\frac{\\sin x}x\\,dx=\\frac\\pi2$, which converges even though $\\int\\left|\\frac{\\sin x}x\\right|$ diverges.",
      ],
      proofs: [
        "**A convergent integral.** $\\int_1^\\infty\\frac{dx}{x^2}=\\lim_{b\\to\\infty}\\left[-\\frac1x\\right]_1^b=\\lim_{b\\to\\infty}\\left(1-\\frac1b\\right)=1$. Likewise $\\int_1^\\infty x^{-3/2}\\,dx=\\lim\\left[-2x^{-1/2}\\right]_1^b=2$.",
        "**A divergent integral.** $\\int_1^\\infty\\frac{dx}x=\\lim_{b\\to\\infty}\\ln b=\\infty$. The region under $\\frac1x$ has infinite area even though the curve approaches the axis.",
        "**A Type 2 integral.** $\\int_0^1\\frac{dx}{\\sqrt x}=\\lim_{c\\to0^+}\\left[2\\sqrt x\\right]_c^1=\\lim_{c\\to0^+}(2-2\\sqrt c)=2$. For the logarithm, an antiderivative is $x\\ln x-x$, so $\\int_0^1\\ln x\\,dx=(0-1)-\\lim_{c\\to0^+}(c\\ln c-c)=-1$, since $c\\ln c\\to0$.",
        "**Both ends infinite.** $\\int_{-\\infty}^\\infty\\frac{dx}{1+x^2}=\\lim_{a\\to-\\infty,\\,b\\to\\infty}[\\arctan x]_a^b=\\frac\\pi2-\\left(-\\frac\\pi2\\right)=\\pi$, and each half separately gives $\\frac\\pi2$.",
        "**The gamma integral.** Let $I_n=\\int_0^\\infty x^ne^{-x}\\,dx$. Integrating by parts, $I_n=\\left[-x^ne^{-x}\\right]_0^\\infty+n\\int_0^\\infty x^{n-1}e^{-x}\\,dx=nI_{n-1}$, since the boundary term is $0$. With $I_0=1$ this gives $I_1=1$, $I_2=2$, $I_3=6$, $I_n=n!$.",
        "**Comparison in action.** Convergence: for $x\\ge1$, $\\frac1{x^2+1}\\le\\frac1{x^2}$, so $\\int_1^\\infty\\frac{dx}{x^2+1}$ converges (its value is $\\frac\\pi4\\approx0.785$, below $1$). Divergence: for $x\\ge2$, $\\ln x<x$ gives $\\frac1{\\ln x}>\\frac1x$, so $\\int_2^\\infty\\frac{dx}{\\ln x}$ diverges.",
      ],
      example: [
        "**Probability.** An exponential waiting time with density $\\lambda e^{-\\lambda x}$ must have total probability $\\int_0^\\infty\\lambda e^{-\\lambda x}\\,dx=1$, and the normal density depends on $\\int_{-\\infty}^\\infty e^{-x^2}\\,dx=\\sqrt\\pi$.",
        "**Physics.** The work to lift a mass $m$ completely away from a planet of mass $M$ and radius $R$ is $\\int_R^\\infty\\frac{GMm}{r^2}\\,dr=\\frac{GMm}R$, which is finite because the force falls like $\\frac1{r^2}$. This is why an escape speed exists.",
        "**Gabriel's horn.** Rotate $y=\\frac1x$, $x\\ge1$, about the $x$-axis. The volume $\\pi\\int_1^\\infty\\frac{dx}{x^2}=\\pi$ is finite, but the surface area $2\\pi\\int_1^\\infty\\frac1x\\sqrt{1+\\frac1{x^4}}\\,dx$ is at least $2\\pi\\int_1^\\infty\\frac{dx}x$ and diverges.",
      ],
      mistakes: [
        "Using the fundamental theorem across a break, as in $\\int_{-1}^1\\frac{dx}{x^2}=-2$; split at the break and test each piece.",
        "Treating $\\int_{-\\infty}^\\infty x\\,dx$ as $0$ by symmetry; each half diverges, so the integral diverges.",
        "Believing that an integrand tending to $0$ guarantees convergence ($\\frac1x$ does not).",
        "Using comparison the wrong way around: a smaller function with a convergent integral, or a larger one with a divergent integral, proves nothing.",
        "Mixing up the two p-tests: $\\int_1^\\infty\\frac{dx}{x^p}$ needs $p>1$ but $\\int_0^1\\frac{dx}{x^p}$ needs $p<1$.",
      ],
      formulas: [
        "$\\int_a^\\infty f=\\lim_{b\\to\\infty}\\int_a^b f$; $\\int_a^b f=\\lim_{c\\to a^+}\\int_c^b f$ if $f$ blows up at $a$",
        "$\\int_1^\\infty x^{-p}dx=\\frac1{p-1}$ for $p>1$ (diverges for $p\\le1$); $\\int_0^1x^{-p}dx=\\frac1{1-p}$ for $p<1$",
        "$0\\le f\\le g$: $\\int g$ converges $\\Rightarrow$ $\\int f$ converges",
        "$\\int_0^\\infty x^ne^{-x}dx=n!$; $\\int_{-\\infty}^\\infty e^{-x^2}dx=\\sqrt\\pi$",
        "$\\int_{-\\infty}^\\infty\\frac{dx}{1+x^2}=\\pi$; $\\int_0^1\\ln x\\,dx=-1$",
      ],
      deep: {
        intro: [
          "**The gamma function.** The integral $\\Gamma(s)=\\int_0^\\infty t^{s-1}e^{-t}\\,dt$ converges for every $s>0$ and satisfies $\\Gamma(n)=(n-1)!$ and $\\Gamma(s+1)=s\\Gamma(s)$. It extends the factorial to non-integers; for instance $\\Gamma\\left(\\frac12\\right)=\\sqrt\\pi$, so $\\left(-\\frac12\\right)!$ makes sense.",
          "**The integral test for series.** If $f$ is positive and decreasing, $\\int_1^\\infty f(x)\\,dx$ and $\\sum_{n=1}^\\infty f(n)$ converge or diverge together. For $f=\\frac1{x^2}$ the sandwich $1\\le\\sum\\frac1{n^2}\\le2$ holds, and the exact sum is $\\frac{\\pi^2}6\\approx1.645$. This is how the p-test becomes the p-series test: $\\sum\\frac1{n^p}$ converges exactly when $p>1$.",
          "**Principal values.** The symmetric limit $\\lim_{\\varepsilon\\to0^+}\\left(\\int_{-1}^{-\\varepsilon}+\\int_\\varepsilon^1\\right)\\frac{dx}x=0$ is called the Cauchy principal value of $\\int_{-1}^1\\frac{dx}x$. The integral itself diverges, but the principal value is a useful finite quantity in physics and complex analysis.",
        ],
        key: [
          "**Gamma function:** $\\Gamma(s)=\\int_0^\\infty t^{s-1}e^{-t}\\,dt$, with $\\Gamma(n)=(n-1)!$.",
          "**Integral test:** $\\sum f(n)$ and $\\int_1^\\infty f$ converge together for positive decreasing $f$.",
          "**Principal value:** a symmetric limit that can exist when the integral diverges.",
        ],
        example: [
          "**A factorial from an integral.** $\\int_0^\\infty x^4e^{-x}\\,dx=4!=24$.",
          "**A series by the integral test.** $\\sum\\frac1{n^{1.5}}$ converges since $\\int_1^\\infty x^{-1.5}\\,dx=2$ is finite.",
          "**A principal value.** $\\text{P.V.}\\int_{-1}^1\\frac{dx}x=0$ although $\\int_{-1}^1\\frac{dx}x$ diverges.",
        ],
        mistakes: [
          "Using the integral test for a function that is not positive and decreasing.",
          "Thinking the integral and the sum have the same value; the test only says whether both converge.",
          "Presenting a principal value as if the integral itself converged.",
        ],
        formulas: [
          "$\\Gamma(s+1)=s\\Gamma(s)$, $\\Gamma\\left(\\frac12\\right)=\\sqrt\\pi$",
          "$\\int_1^\\infty f\\le\\sum_{n\\ge1}f(n)\\le f(1)+\\int_1^\\infty f$ for positive decreasing $f$",
          "$\\sum\\frac1{n^p}$ converges $\\Leftrightarrow$ $p>1$",
        ],
      },
      quiz: [
        mc("Basics", "An integral over an infinite interval is called", "an improper integral", ["a definite integral of the first kind only", "an indefinite integral", "a Riemann sum"], "It is defined as a limit of ordinary integrals."),
        mc("Basics", "$\\int_1^\\infty\\frac{dx}{x^2}$ equals", "$1$", ["$0$", "$\\infty$", "$2$"], "$\\left[-\\frac1x\\right]_1^\\infty=1$."),
        mc("Key ideas", "$\\int_1^\\infty\\frac{dx}{x}$", "diverges", ["equals $1$", "equals $0$", "equals $\\ln 2$"], "$\\ln b\\to\\infty$."),
        mc("Key ideas", "$\\int_0^1\\frac{dx}{x^p}$ converges exactly when", "$p<1$", ["$p>1$", "$p\\ge1$", "$p=1$"], "Near $0$ the roles of the p-test flip."),
        mc("Worked examples", "$\\int_0^1\\frac{dx}{\\sqrt x}$ equals", "$2$", ["$1$", "$\\infty$", "$\\frac12$"], "$[2\\sqrt x]_0^1$."),
        mc("Worked examples", "$\\int_0^1\\ln x\\,dx$ equals", "$-1$", ["$0$", "$1$", "it diverges"], "The antiderivative is $x\\ln x-x$."),
        mc("Worked examples", "$\\int_0^\\infty x^3e^{-x}\\,dx$ equals", "$6$", ["$3$", "$1$", "$24$"], "$3!=6$.", true),
        mc("Theory and proofs", "If $0\\le f\\le g$ and $\\int g$ converges, then", "$\\int f$ converges", ["$\\int f$ diverges", "$\\int f=\\int g$", "nothing can be said"], "Bounded nondecreasing partial integrals have a limit."),
        mc("Theory and proofs", "The limit comparison test applies when $\\frac fg\\to L$ with", "$0<L<\\infty$", ["$L=0$ only", "$L=\\infty$ only", "$L=1$ only"], "Then both integrals behave alike."),
        mc("Theory and proofs", "$\\int_2^\\infty\\frac{dx}{\\ln x}$ diverges because", "$\\frac1{\\ln x}>\\frac1x$ and $\\int\\frac{dx}x$ diverges", ["$\\ln x$ is increasing", "$\\frac1{\\ln x}\\to0$", "$\\frac1{\\ln x}<\\frac1{x^2}$"], "Comparison with a divergent integral.", true),
        mc("Common mistakes", "Why is $\\int_{-1}^1\\frac{dx}{x^2}=-2$ wrong?", "the integrand is not bounded on $[-1,1]$, so the integral diverges", ["the antiderivative is wrong", "the limits are reversed", "the answer should be $2$"], "A positive integrand cannot give a negative integral."),
        mc("Common mistakes", "A function that tends to $0$ at infinity", "may still have a divergent integral", ["always has a convergent integral", "always has a divergent integral", "must be positive"], "$\\frac1x$ is the standard example."),
        mc("Common mistakes", "If $g\\ge f\\ge0$ and $\\int g$ diverges, then $\\int f$", "could converge or diverge", ["must diverge", "must converge", "equals $0$"], "Comparison with a larger divergent function proves nothing.", true),
        mc("Quick reference", "$\\int_{-\\infty}^\\infty\\frac{dx}{1+x^2}$ equals", "$\\pi$", ["$\\frac\\pi2$", "$2\\pi$", "$1$"], "$\\arctan$ goes from $-\\frac\\pi2$ to $\\frac\\pi2$."),
        mc("Quick reference", "$\\Gamma(n)$ for a whole number $n$ equals", "$(n-1)!$", ["$n!$", "$n^2$", "$2^n$"], "$\\Gamma(s+1)=s\\Gamma(s)$."),
      ],
    },
  );

  const curve = (f, a, b, P, steps = 60) => {
    let d = "";
    for (let i = 0; i <= steps; i++) {
      const x = a + ((b - a) * i) / steps;
      const [px, py] = P(x, f(x));
      d += (d ? " L" : "M") + px.toFixed(1) + "," + py.toFixed(1);
    }
    return d;
  };
  const points = (f, a, b, P, steps = 40) => {
    const out = [];
    for (let i = 0; i <= steps; i++) {
      const x = a + ((b - a) * i) / steps;
      out.push(P(x, f(x)));
    }
    return out;
  };

  // ---- Improper integrals: two tails of different weight; the singular integrand near zero. ----
  const tails = (() => {
    const ox = 50; const oy = 150; const sx = 48; const sy = 110;
    const P = (x, y) => [ox + (x - 1) * sx, oy - y * sy];
    let inner = text(240, 14, "tails from x = 1: 1/x^2 is light, 1/x is too heavy", label("fg-ta", "middle", 12));
    inner += arrow(ox - 10, oy, ox + 270, oy, "fg-axis") + arrow(ox, oy + 8, ox, oy - 125, "fg-axis");
    inner += poly([P(1, 0), ...points((x) => 1 / (x * x), 1, 5.5, P), P(5.5, 0)], "fg-fill-a");
    inner += FG.path(curve((x) => 1 / x, 1, 5.5, P), "fg-b") + FG.path(curve((x) => 1 / (x * x), 1, 5.5, P), "fg-a");
    inner += text(...P(2.6, 0.62), "y = 1/x", label("fg-tb", "start", 12)) + text(...P(2.2, 0.3), "y = 1/x^2", label("fg-ta", "start", 12));
    inner += text(410, 56, "area under 1/x^2 = 1", label("fg-ta", "middle", 12)) + text(410, 78, "(finite: converges)", label("fg-tc", "middle", 11));
    inner += text(410, 108, "area under 1/x", label("fg-tb", "middle", 12)) + text(410, 128, "= ln b, grows forever", label("fg-tb", "middle", 11));
    return FG.svg(inner, "Graphs of y equals 1 over x squared and y equals 1 over x for x at least 1; the area under the first is finite and equal to 1, while the area under the second grows without bound like the natural log of b", { w: 480, h: 176 });
  })();
  const singular = (() => {
    const ox = 60; const oy = 156; const sx = 200; const sy = 22;
    const P = (x, y) => [ox + x * sx, oy - y * sy];
    const g = (x) => 1 / Math.sqrt(x);
    let inner = text(240, 14, "integral of 1/sqrt(x) from 0 to 1 (Type 2)", label("fg-ta", "middle", 12));
    inner += arrow(ox - 10, oy, ox + 230, oy, "fg-axis") + arrow(ox, oy + 8, ox, oy - 140, "fg-axis");
    inner += poly([P(0.04, 0), ...points(g, 0.04, 1, P), P(1, 0)], "fg-fill-a");
    inner += FG.path(curve(g, 0.04, 1, P, 80), "fg-a");
    inner += text(...P(1, -0.45), "1", label("fg-t", "middle", 11)) + text(...P(0.0, -0.45), "0", label("fg-t", "middle", 11));
    inner += text(...P(0.2, 4.4), "the height blows up at x = 0", label("fg-tm", "start", 11));
    inner += text(390, 60, "area from c to 1:", label("fg-t", "middle", 12)) + text(390, 82, "2 - 2 sqrt(c)", label("fg-t", "middle", 12)) + text(390, 110, "as c -> 0: area = 2", label("fg-tc", "middle", 13)) + text(390, 132, "p = 1/2 < 1: converges", label("fg-tm", "middle", 11));
    return FG.svg(inner, "The curve y equals 1 over the square root of x from just above 0 to 1 shooting up toward infinity at x equals 0, with the area under it shaded; the area from c to 1 is 2 minus 2 square root of c, which tends to 2 as c tends to 0", { w: 480, h: 176 });
  })();
  FIGURES["improper-integrals-infinite-limits-singularities-p-test-comparison"] = [
    { section: "Key ideas", caption: "A tail that shrinks like 1/x^2 has finite area, but the 1/x tail does not.", svg: tails },
    { section: "Worked examples", caption: "Even though the curve is unbounded near 0, the area under 1/sqrt(x) from 0 to 1 is exactly 2.", svg: singular },
  ];
})();
