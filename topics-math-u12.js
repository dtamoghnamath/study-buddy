// Built-in topics (Mathematics, undergraduate, Single-variable calculus, part 3): power series.
(() => {
  const { text, line, arrow, circle } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "power-series-radius-interval-of-convergence-ratio-test-term-by-term",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Power Series: Radius and Interval of Convergence and Term-by-Term Calculus",
      keywords: ["radius of convergence of a power series", "interval of convergence endpoints", "ratio test for power series", "geometric series as a power series", "term by term differentiation and integration of series", "power series for arctan x", "power series for ln of one plus x", "sum of n over two to the n", "series centered at a", "power series for one over one minus x squared", "e to the x series radius infinity"],
      intro: [
        "A **power series** is an infinite polynomial $\\sum_{n=0}^\\infty c_n(x-a)^n=c_0+c_1(x-a)+c_2(x-a)^2+\\cdots$. For each value of $x$ it is an ordinary series of numbers that may converge or diverge, so the series defines a function on the set of $x$ where it converges. Inside that set we can add, differentiate and integrate it much like a polynomial.",
        "The main question is **where** it converges. The answer is always tidy: there is a number $R$, the **radius of convergence**, such that the series converges (absolutely) for $|x-a|<R$ and diverges for $|x-a|>R$. The two endpoints $x=a\\pm R$ must be checked one at a time. The set of convergence is called the **interval of convergence**.",
        "Power series are the bridge between calculus and functions we cannot write in closed form: calculators compute $e^x$, $\\sin x$ and $\\ln x$ this way, and many differential equations are solved with series. This guide finds the radius with the ratio test, checks the endpoints, and builds new series by differentiating and integrating the geometric series.",
      ],
      key: [
        "**Three possibilities.** Exactly one holds: the series converges only at $x=a$ ($R=0$); it converges for all $x$ ($R=\\infty$); or there is a finite $R>0$ with convergence for $|x-a|<R$ and divergence for $|x-a|>R$.",
        "**Ratio test for $R$.** If $\\left|\\frac{c_{n+1}}{c_n}\\right|\\to L$ then $R=\\frac1L$ (with $R=\\infty$ if $L=0$ and $R=0$ if $L=\\infty$). Examples: $\\sum x^n$ has $R=1$; $\\sum\\frac{x^n}{n!}$ has $R=\\infty$; $\\sum n!\\,x^n$ has $R=0$.",
        "**Endpoints need their own test.** For $\\sum\\frac{x^n}n$ the radius is $1$; at $x=1$ it is the divergent harmonic series and at $x=-1$ the convergent alternating harmonic series, so the interval is $[-1,1)$.",
        "**An off-center example.** $\\sum\\frac{(x-2)^n}{n\\,3^n}$ has center $2$ and radius $3$. At $x=5$ it is $\\sum\\frac1n$ (diverges) and at $x=-1$ it is $\\sum\\frac{(-1)^n}n$ (converges), so the interval is $[-1,5)$.",
        "**The geometric series.** $\\frac1{1-x}=\\sum_{n=0}^\\infty x^n$ for $|x|<1$. Differentiating gives $\\frac1{(1-x)^2}=\\sum n\\,x^{n-1}$; integrating gives $-\\ln(1-x)=\\sum\\frac{x^n}n$; replacing $x$ by $-t^2$ and integrating gives $\\arctan x=\\sum_{n=0}^\\infty\\frac{(-1)^nx^{2n+1}}{2n+1}$.",
        "**Term-by-term calculus.** Inside the interval, differentiate or integrate each term. The radius stays the same, though the endpoints may change. At $x=\\frac12$, $\\sum_{n\\ge1}\\frac n{2^n}=\\frac{1/2}{(1/2)^2}=2$.",
      ],
      theory: [
        "**Why convergence is always an interval around the center.** Suppose the series converges at some $x_0$. Then its terms tend to $0$, so $|c_n||x_0-a|^n\\le M$ for some number $M$. For any $x$ with $|x-a|<|x_0-a|$ put $r=\\frac{|x-a|}{|x_0-a|}<1$. Then $|c_n(x-a)^n|\\le Mr^n$, which is a convergent geometric series, so the power series converges absolutely at $x$. Thus convergence at $x_0$ forces convergence at every point closer to the center. Taking the largest such distance defines $R$. This is why the picture is always a symmetric interval, never a set with gaps.",
        "**Why the ratio test finds $R$.** For a fixed $x$ the ratio of consecutive terms is $\\left|\\frac{c_{n+1}(x-a)^{n+1}}{c_n(x-a)^n}\\right|=\\left|\\frac{c_{n+1}}{c_n}\\right||x-a|\\to L|x-a|$. The ratio test says the series converges absolutely when $L|x-a|<1$ and diverges when it is greater than $1$. So $R=\\frac1L$. When $L|x-a|=1$ the test is inconclusive, which is exactly why the two endpoints must be checked with other tests: the divergence test, the p-series test, comparison, or the alternating series test. Be careful to write the ratio with $c_{n+1}$ on top, or use $R=\\lim\\left|\\frac{c_n}{c_{n+1}}\\right|$.",
        "**What happens at the endpoints.** Compare $\\sum x^n$ (diverges at both ends, interval $(-1,1)$), $\\sum\\frac{x^n}n$ (interval $[-1,1)$) and $\\sum\\frac{x^n}{n^2}$ (converges at both ends, interval $[-1,1]$). All three have $R=1$, because the factors $1$, $\\frac1n$ and $\\frac1{n^2}$ do not change the limit of the ratios. Only the endpoint behaviour differs, so the ratio test alone never decides it.",
        "**Calculus on series, and the link to Taylor series.** Inside $|x-a|<R$ a power series is infinitely differentiable and we may differentiate or integrate term by term; the new series has the same $R$. At an endpoint the behaviour can change: $\\sum\\frac{x^n}n$ converges at $-1$ but its derivative $\\sum x^{n-1}$ does not. These facts let us build new series from the geometric one. Matching coefficients shows $c_n=\\frac{f^{(n)}(a)}{n!}$, so a power series is the **Taylor series** of its own sum, and a Taylor series such as that of $e^x$ is just a power series with a particular choice of coefficients.",
      ],
      proofs: [
        "**$\\sum\\frac{x^n}{n!}$.** $\\left|\\frac{x^{n+1}/(n+1)!}{x^n/n!}\\right|=\\frac{|x|}{n+1}\\to0<1$ for every $x$, so $R=\\infty$. The partial sum of the first ten terms at $x=0.5$ is $1.64872$, matching $e^{0.5}=1.64872$ to five decimals.",
        "**$\\sum n!\\,x^n$.** The ratio is $(n+1)|x|\\to\\infty$ for every $x\\neq0$, so the series diverges except at $x=0$: $R=0$.",
        "**$\\sum\\frac{x^n}n$.** The ratio $\\frac n{n+1}|x|\\to|x|$, so $R=1$. At $x=1$ it is the harmonic series (diverges); at $x=-1$ it is $\\sum\\frac{(-1)^n}n$, which converges by the alternating series test. The interval is $[-1,1)$.",
        "**$\\sum\\frac{(x-2)^n}{n\\,3^n}$.** The ratio is $\\frac n{n+1}\\cdot\\frac{|x-2|}3\\to\\frac{|x-2|}3<1$ when $|x-2|<3$, so $R=3$. At $x=5$ the series is $\\sum\\frac1n$ (diverges); at $x=-1$ it is $\\sum\\frac{(-1)^n}n$ (converges). The interval is $[-1,5)$.",
        "**Summing $\\sum\\frac n{2^n}$.** From $\\sum x^n=\\frac1{1-x}$ for $|x|<1$, differentiate: $\\sum nx^{n-1}=\\frac1{(1-x)^2}$. Multiply by $x$: $\\sum nx^n=\\frac x{(1-x)^2}$. At $x=\\frac12$ the sum is $\\frac{0.5}{0.25}=2$. Likewise at $x=\\frac13$ it is $\\frac{1/3}{4/9}=0.75$.",
        "**$\\arctan$ and $\\ln(1+x)$.** Since $\\frac1{1+t^2}=\\sum(-1)^nt^{2n}$ for $|t|<1$, integrating from $0$ to $x$ gives $\\arctan x=x-\\frac{x^3}3+\\frac{x^5}5-\\cdots$. Integrating $\\frac1{1+t}=\\sum(-1)^nt^n$ gives $\\ln(1+x)=x-\\frac{x^2}2+\\frac{x^3}3-\\cdots$; at $x=\\frac12$ the first five terms give $0.4073$ against $\\ln1.5=0.4055$. At $x=1$ the arctan series gives $\\frac\\pi4=1-\\frac13+\\frac15-\\cdots$, true but very slowly convergent.",
      ],
      example: [
        "**Calculators and computers.** Functions such as $e^x$, $\\sin x$ and $\\cos x$ are evaluated by summing the first several terms of their power series, which is why the factorials in the denominators make them converge so fast for every $x$.",
        "**Probability.** The expected number of coin flips until the first head is $\\sum_{n\\ge1}n\\left(\\frac12\\right)^n=2$, the series summed above.",
        "**Differential equations.** Substituting $y=\\sum c_nx^n$ into $y'=y$ gives $c_{n+1}=\\frac{c_n}{n+1}$, so $c_n=\\frac{c_0}{n!}$ and $y=c_0e^x$.",
      ],
      mistakes: [
        "Skipping the endpoints, or assuming that the interval is open (or closed) without testing.",
        "Inverting the ratio: the radius is the **reciprocal** of $L=\\lim\\left|\\frac{c_{n+1}}{c_n}\\right|$, not $L$ itself.",
        "Forgetting that the interval is centered at $a$: for $\\sum\\frac{(x-2)^n}{3^n}$ the interval is around $2$, not $0$.",
        "Concluding that the series diverges when the ratio limit is exactly $1$; the test is inconclusive there.",
        "Assuming the endpoint behaviour is preserved by differentiation or integration; only the radius is preserved.",
      ],
      formulas: [
        "$\\sum_{n=0}^\\infty c_n(x-a)^n$ converges for $|x-a|<R$ and diverges for $|x-a|>R$",
        "$R=\\lim_{n\\to\\infty}\\left|\\frac{c_n}{c_{n+1}}\\right|$ when the limit exists",
        "$\\frac1{1-x}=\\sum_{n=0}^\\infty x^n$ for $|x|<1$; $\\frac x{(1-x)^2}=\\sum nx^n$",
        "$\\arctan x=\\sum_{n\\ge0}\\frac{(-1)^nx^{2n+1}}{2n+1}$; $\\ln(1+x)=\\sum_{n\\ge1}\\frac{(-1)^{n+1}x^n}n$",
        "$e^x=\\sum_{n\\ge0}\\frac{x^n}{n!}$ for all $x$",
      ],
      deep: {
        intro: [
          "**The root test form.** In general $R=\\frac1{\\limsup|c_n|^{1/n}}$ (the Cauchy-Hadamard formula). It works even when the ratio $\\frac{c_{n+1}}{c_n}$ has no limit, for instance when every other coefficient is $0$ as in $\\sum x^{2n}$, which has $R=1$. For $c_n=\\frac1{2^n}$ it gives $R=2$.",
          "**Solving a differential equation with a series.** Put $y=\\sum c_nx^n$ into $y''=-y$. Comparing coefficients gives $c_{n+2}=\\frac{-c_n}{(n+1)(n+2)}$. With $y(0)=1$ and $y'(0)=0$ we get $c_0=1$, $c_2=-\\frac12$, $c_4=\\frac1{24}$, which is $\\cos x=1-\\frac{x^2}2+\\frac{x^4}{24}-\\cdots$. With the other initial conditions we get $\\sin x$.",
          "**Not every smooth function has a power series.** The function $f(x)=e^{-1/x^2}$ (with $f(0)=0$) has every derivative equal to $0$ at $0$, so its Taylor series is identically $0$ and converges to $f$ only at $x=0$. Functions that equal their series near each point are called **analytic**; most functions in a first course, such as polynomials, $e^x$, $\\sin x$ and rational functions, are analytic.",
        ],
        key: [
          "**Root test:** $R=\\frac1{\\limsup|c_n|^{1/n}}$.",
          "**Series solutions:** compare coefficients in the equation.",
          "**Analytic functions:** those equal to their Taylor series locally.",
        ],
        example: [
          "**Root test.** $\\sum\\frac{x^n}{2^n}$ has $R=2$.",
          "**Cosine.** $y''=-y$ gives $1-\\frac{x^2}2+\\frac{x^4}{24}-\\cdots$.",
          "**A non-analytic function.** $e^{-1/x^2}$ has the zero Taylor series at $0$.",
        ],
        mistakes: [
          "Using the ratio test when the ratio of coefficients does not converge (use the root test).",
          "Forgetting initial conditions when matching coefficients, which leaves constants undetermined.",
          "Assuming that a function with all derivatives at a point equals its Taylor series.",
        ],
        formulas: [
          "$R=\\frac1{\\limsup|c_n|^{1/n}}$",
          "$y''=-y\\Rightarrow c_{n+2}=\\frac{-c_n}{(n+1)(n+2)}$",
          "$\\cos x=\\sum_{n\\ge0}\\frac{(-1)^nx^{2n}}{(2n)!}$",
        ],
      },
      quiz: [
        mc("Basics", "A power series centered at $a$ has the form", "$\\sum c_n(x-a)^n$", ["$\\sum c_nx^{-n}$", "$\\sum c_n/(x-a)^n$", "$\\sum(x-a)c_n$"], "Powers of $(x-a)$."),
        mc("Basics", "The set of $x$ where a power series converges is always", "an interval centered at $a$", ["a finite set", "the whole line", "a union of separate intervals"], "Convergence is symmetric about the center, up to the endpoints."),
        mc("Key ideas", "The radius of convergence of $\\sum x^n$ is", "$1$", ["$0$", "$\\infty$", "$\\frac12$"], "Geometric with ratio $x$."),
        mc("Key ideas", "The radius of convergence of $\\sum\\frac{x^n}{n!}$ is", "$\\infty$", ["$1$", "$0$", "$e$"], "The ratio $\\frac{|x|}{n+1}\\to0$."),
        mc("Worked examples", "The interval of convergence of $\\sum\\frac{x^n}n$ is", "$[-1,1)$", ["$(-1,1)$", "$[-1,1]$", "$(-1,1]$"], "Converges at $-1$, diverges at $1$."),
        mc("Worked examples", "$\\sum_{n\\ge1}\\frac n{2^n}$ equals", "$2$", ["$1$", "$\\frac12$", "$4$"], "$\\frac{x}{(1-x)^2}$ at $x=\\frac12$."),
        mc("Worked examples", "The interval of convergence of $\\sum\\frac{(x-2)^n}{n\\,3^n}$ is", "$[-1,5)$", ["$(-1,5)$", "$[-1,5]$", "$(-3,3)$"], "Center $2$, radius $3$, converges only at the left end.", true),
        mc("Theory and proofs", "If $\\left|\\frac{c_{n+1}}{c_n}\\right|\\to L$ with $0<L<\\infty$, then $R=$", "$\\frac1L$", ["$L$", "$L^2$", "$\\frac L2$"], "Convergence needs $L|x-a|<1$."),
        mc("Theory and proofs", "When the ratio test gives exactly $1$ at an endpoint,", "another test must be used", ["the series converges", "the series diverges", "the radius is $0$"], "The ratio test is inconclusive."),
        mc("Theory and proofs", "Differentiating a power series term by term changes", "possibly the endpoint behaviour but not the radius", ["the radius", "the center", "nothing at all"], "The radius is preserved.", true),
        mc("Common mistakes", "The interval of convergence of $\\sum\\frac{(x-2)^n}{3^n}$ is centered at", "$2$", ["$0$", "$3$", "$-2$"], "The center is $a=2$."),
        mc("Common mistakes", "A series with ratio limit $L=2$ has radius", "$\\frac12$", ["$2$", "$1$", "$\\infty$"], "$R=\\frac1L$."),
        mc("Common mistakes", "The harmonic series $\\sum\\frac1n$ at an endpoint means", "divergence there", ["convergence there", "radius $1$", "the center"], "The p-series with $p=1$ diverges.", true),
        mc("Quick reference", "$\\frac1{1-x}=$", "$\\sum_{n\\ge0}x^n$ for $|x|<1$", ["$\\sum_{n\\ge1}\\frac{x^n}n$", "$\\sum\\frac{x^n}{n!}$", "$\\sum(-1)^nx^n$"], "Geometric series."),
        mc("Quick reference", "The power series of $\\arctan x$ begins", "$x-\\frac{x^3}3+\\frac{x^5}5$", ["$x+\\frac{x^3}3+\\frac{x^5}5$", "$1-x^2+x^4$", "$x-\\frac{x^2}2+\\frac{x^3}3$"], "Integrate $\\frac1{1+t^2}$."),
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

  // ---- Power series: the interval of convergence on a number line; partial sums of the geometric series. ----
  const numberLine = (() => {
    const ox = 240; const oy = 88; const sx = 36;
    const X = (x) => ox + (x - 2) * sx;
    let inner = text(240, 14, "(x - 2)^n / (n 3^n): center 2, radius 3", label("fg-ta", "middle", 12));
    inner += arrow(24, oy, 456, oy, "fg-axis");
    inner += line(X(-1), oy, X(5), oy, "fg-a") + line(X(-1), oy - 5, X(-1), oy + 5, "fg-a") + line(X(5), oy - 5, X(5), oy + 5, "fg-a");
    inner += circle(X(-1), oy, 6, "fg-solid-a") + circle(X(5), oy, 6, "fg-dot") + circle(X(2), oy, 4, "fg-solid-a");
    inner += text(X(-1), oy + 28, "x = -1", label("fg-t", "middle", 12)) + text(X(2), oy + 28, "center 2", label("fg-t", "middle", 12)) + text(X(5), oy + 28, "x = 5", label("fg-t", "middle", 12));
    inner += text(X(-1), oy - 18, "converges", label("fg-tc", "middle", 11)) + text(X(5), oy - 18, "diverges", label("fg-tb", "middle", 11));
    inner += line(X(2), oy - 44, X(5), oy - 44, "fg-b") + text(X(3.5), oy - 52, "R = 3", label("fg-tb", "middle", 12));
    inner += text(240, 150, "interval of convergence: [-1, 5)", label("fg-ta", "middle", 13));
    return FG.svg(inner, "A number line with the interval of convergence from negative 1 to 5 for the power series with center 2 and radius 3; the left endpoint is filled in because the series converges there and the right endpoint is open because it diverges there", { w: 480, h: 176 });
  })();
  const partials = (() => {
    const ox = 190; const oy = 150; const sx = 95; const sy = 22;
    const P = (x, y) => [ox + x * sx, oy - y * sy];
    const clip = (f) => (x) => Math.min(f(x), 5.5);
    let inner = text(240, 14, "partial sums of 1 + x + x^2 + ... against 1/(1 - x)", label("fg-ta", "middle", 12));
    inner += arrow(ox - 118, oy, ox + 118, oy, "fg-axis") + arrow(ox, oy + 6, ox, oy - 134, "fg-axis");
    inner += FG.path(curve(clip((x) => 1 / (1 - x)), -1.15, 0.85, P, 100), "fg-b");
    inner += FG.path(curve(clip((x) => 1 + x + x * x + x * x * x), -1.15, 0.85, P, 100), "fg-a");
    inner += FG.path(curve(clip((x) => 1 + x), -1.15, 0.85, P, 100), "fg-d");
    inner += text(...P(-1, -0.6), "-1", label("fg-t", "middle", 11)) + text(...P(1, -0.6), "1", label("fg-t", "middle", 11));
    inner += line(...P(-1, 0), ...P(-1, 5.5), "fg-ink", true) + line(...P(1, 0), ...P(1, 5.5), "fg-ink", true);
    inner += text(400, 52, "orange: 1/(1 - x)", label("fg-tb", "middle", 12)) + text(400, 74, "blue: 1 + x + x^2 + x^3", label("fg-ta", "middle", 12)) + text(400, 96, "purple: 1 + x", label("fg-tm", "middle", 12));
    inner += text(400, 126, "the more terms, the closer", label("fg-t", "middle", 11)) + text(400, 144, "inside |x| < 1 only", label("fg-tc", "middle", 11));
    return FG.svg(inner, "The curve 1 over 1 minus x in orange together with the partial sums 1 plus x in purple and 1 plus x plus x squared plus x cubed in blue; the partial sums hug the curve between x equals negative 1 and 1 and drift away outside, showing the radius of convergence is 1", { w: 480, h: 176 });
  })();
  FIGURES["power-series-radius-interval-of-convergence-ratio-test-term-by-term"] = [
    { section: "Key ideas", caption: "The radius is measured from the center, and each endpoint is tested on its own.", svg: numberLine },
    { section: "Worked examples", caption: "Partial sums of the geometric series track 1/(1 - x) only inside the radius.", svg: partials },
  ];
})();
