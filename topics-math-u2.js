// Built-in topics: techniques of integration, convergence tests for series.
(() => {
  const { chart, text, line, arrow, circle, rect, poly, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "techniques-of-integration",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Techniques of Integration: Substitution, Parts and Partial Fractions",
      keywords: ["techniques of integration", "u-substitution", "integration by parts", "partial fractions", "trigonometric integrals", "trig substitution", "antiderivative techniques", "liate", "integrating products", "indefinite integral methods"],
      intro: [
        "Differentiation has rules that work on every formula. Integration does not, so we learn **techniques** that turn an unfamiliar integral into a familiar one.",
        "**Substitution** reverses the chain rule: if the integrand contains a function $u(x)$ and its derivative $u'(x)$, set $u=u(x)$ and integrate in terms of $u$.",
        "**Integration by parts** reverses the product rule: $\\int u\\,dv=uv-\\int v\\,du$. **Partial fractions** break a rational function into simple pieces.",
      ],
      key: [
        "**Substitution:** $\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du$ with $u=g(x)$. For $\\int xe^{x^2}dx$ let $u=x^2$, $du=2x\\,dx$.",
        "**By parts:** choose $u$ to be something that gets simpler when differentiated and $dv$ something you can integrate. The LIATE rule (Logarithm, Inverse trig, Algebraic, Trig, Exponential) ranks which to take as $u$.",
        "**Partial fractions:** write $\\frac{P(x)}{(x-a)(x-b)}=\\frac A{x-a}+\\frac B{x-b}$ and solve for $A,B$. (First divide if the numerator's degree is not smaller.)",
        "**Trig integrals:** use identities such as $\\sin^2x=\\frac{1-\\cos2x}2$ and $\\cos^2x=\\frac{1+\\cos2x}2$, or save one factor for a substitution.",
        "**Definite integrals:** with substitution, change the limits to $u$-values, or go back to $x$ before evaluating.",
      ],
      theory: [
        "**Substitution is the chain rule backwards.** If $F'=f$, then $\\frac d{dx}F(g(x))=f(g(x))g'(x)$, so integrating both sides gives the substitution formula.",
        "**Parts is the product rule backwards.** It trades an integral for another one that is hopefully easier. Sometimes you must apply it twice, or get back the original integral and solve for it.",
        "**Not every function has an elementary antiderivative.** $\\int e^{-x^2}dx$ and $\\int\\frac{\\sin x}x\\,dx$ cannot be written with finitely many standard functions, though the definite integrals still exist.",
        "**Trig substitution.** Integrals with $\\sqrt{a^2-x^2}$, $\\sqrt{a^2+x^2}$ or $\\sqrt{x^2-a^2}$ are simplified by $x=a\\sin\\theta$, $a\\tan\\theta$ or $a\\sec\\theta$.",
      ],
      proofs: [
        "**Deriving substitution.** Let $F'=f$. By the chain rule, $\\frac d{dx}F(g(x))=f(g(x))g'(x)$. So $\\int f(g(x))g'(x)\\,dx=F(g(x))+C$, which is the same as $\\int f(u)\\,du$ evaluated at $u=g(x)$.",
        "**Deriving integration by parts.** The product rule says $(uv)'=u'v+uv'$. Integrate both sides: $uv=\\int u'v\\,dx+\\int uv'\\,dx$. Rearranging gives $\\int uv'\\,dx=uv-\\int u'v\\,dx$, that is $\\int u\\,dv=uv-\\int v\\,du$.",
        "**$\\int\\ln x\\,dx$.** Take $u=\\ln x$ and $dv=dx$, so $du=\\frac1xdx$ and $v=x$. Then $\\int\\ln x\\,dx=x\\ln x-\\int x\\cdot\\frac1xdx=x\\ln x-x+C$.",
        "**Partial fractions.** To integrate $\\frac1{x^2-1}$, write $\\frac1{(x-1)(x+1)}=\\frac A{x-1}+\\frac B{x+1}$. Then $1=A(x+1)+B(x-1)$. At $x=1$: $A=\\frac12$; at $x=-1$: $B=-\\frac12$. So the integral is $\\frac12\\ln|x-1|-\\frac12\\ln|x+1|+C=\\frac12\\ln\\left|\\frac{x-1}{x+1}\\right|+C$.",
        "**A cyclic integral.** For $I=\\int e^x\\sin x\\,dx$, parts twice (with $u=\\sin x$, then $u=\\cos x$) gives $I=e^x\\sin x-e^x\\cos x-I$. So $2I=e^x(\\sin x-\\cos x)$ and $I=\\frac{e^x(\\sin x-\\cos x)}2+C$.",
        "**A trig integral.** $\\int\\sin^2x\\,dx=\\int\\frac{1-\\cos2x}2\\,dx=\\frac x2-\\frac{\\sin2x}4+C$, and over $[0,\\pi]$ this equals $\\frac\\pi2$, so the average value of $\\sin^2x$ on that interval is $\\frac12$.",
      ],
      example: [
        "$\\int2x\\cos(x^2)\\,dx$: let $u=x^2$, $du=2x\\,dx$, giving $\\int\\cos u\\,du=\\sin(x^2)+C$.",
        "$\\int xe^x\\,dx$: take $u=x$, $dv=e^xdx$ to get $xe^x-e^x+C$.",
        "$\\int_0^1x\\sqrt{1+x^2}\\,dx$: let $u=1+x^2$, so $du=2x\\,dx$ and the limits become $1$ and $2$. The integral is $\\frac12\\int_1^2u^{1/2}du=\\frac13\\left(2^{3/2}-1\\right)\\approx0.609$.",
      ],
      mistakes: [
        "Changing the variable but forgetting to change $dx$ to $du$, or leaving some $x$ in the integral.",
        "Choosing $u$ and $dv$ badly in parts, which makes the new integral harder. Check that $\\int v\\,du$ looks simpler.",
        "Forgetting the constant $+C$ for an indefinite integral, or forgetting to change the limits in a definite substitution.",
      ],
      formulas: [
        "$\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du$",
        "$\\int u\\,dv=uv-\\int v\\,du$",
        "$\\int\\ln x\\,dx=x\\ln x-x+C$",
        "$\\sin^2x=\\frac{1-\\cos2x}2$, $\\cos^2x=\\frac{1+\\cos2x}2$",
        "partial fractions: $\\frac{P}{(x-a)(x-b)}=\\frac A{x-a}+\\frac B{x-b}$",
      ],
      deep: {
        intro: [
          "**A toolbox, not a recipe.** Most integrals require trying a technique and seeing whether it simplifies the problem. Practice builds the intuition for which to try first.",
          "**Check by differentiating.** Every antiderivative can be verified by differentiating it, which is the best way to catch errors.",
          "**Where they come from.** Each technique is a differentiation rule read backwards: chain rule, product rule, and algebra for sums of fractions.",
        ],
        key: [
          "**Repeated parts:** for $\\int x^2e^xdx$ apply parts twice, reducing the power of $x$ each time.",
          "**Repeated linear factors** in partial fractions need a term for each power: $\\frac{A}{x-a}+\\frac{B}{(x-a)^2}$. Irreducible quadratics need numerators of the form $Bx+C$.",
          "**Trig substitution example:** for $\\sqrt{1-x^2}$ use $x=\\sin\\theta$, so $\\sqrt{1-x^2}=\\cos\\theta$ and $dx=\\cos\\theta\\,d\\theta$.",
        ],
        example: [
          "**Parts twice.** $\\int x^2e^xdx=x^2e^x-2\\int xe^xdx=x^2e^x-2(xe^x-e^x)=e^x(x^2-2x+2)+C$.",
          "**Partial fractions.** $\\frac{3x+5}{(x+1)(x+2)}=\\frac2{x+1}+\\frac1{x+2}$, so the integral is $2\\ln|x+1|+\\ln|x+2|+C$.",
          "**Trig substitution.** $\\int\\sqrt{1-x^2}\\,dx$ with $x=\\sin\\theta$ becomes $\\int\\cos^2\\theta\\,d\\theta=\\frac\\theta2+\\frac{\\sin2\\theta}4+C=\\frac{\\arcsin x}2+\\frac{x\\sqrt{1-x^2}}2+C$.",
        ],
        mistakes: [
          "Applying parts in a circle: choosing $u$ and $dv$ the opposite way the second time undoes the first step.",
          "Forgetting to divide first when the numerator's degree is at least the denominator's.",
          "Dropping the absolute value inside logarithms.",
        ],
        formulas: [
          "$\\int x^2e^xdx=e^x(x^2-2x+2)+C$",
          "repeated factor: $\\frac A{x-a}+\\frac B{(x-a)^2}$",
          "$x=a\\sin\\theta$ for $\\sqrt{a^2-x^2}$",
        ],
      },
      quiz: [
        mc("Basics", "Integration by substitution reverses the", "chain rule", ["product rule", "quotient rule", "power rule"], "$\\frac d{dx}F(g(x))=f(g(x))g'(x)$."),
        mc("Basics", "Integration by parts reverses the", "product rule", ["chain rule", "quotient rule", "sum rule"], "From $(uv)'=u'v+uv'$."),
        mc("Key ideas", "$\\int2x\\cos(x^2)\\,dx$ equals", "$\\sin(x^2)+C$", ["$\\cos(x^2)+C$", "$x^2\\sin x+C$", "$-\\sin(x^2)+C$"], "$u=x^2$."),
        mc("Key ideas", "The parts formula is", "$\\int u\\,dv=uv-\\int v\\,du$", ["$\\int u\\,dv=uv+\\int v\\,du$", "$\\int u\\,dv=u\\,v'$", "$\\int u\\,dv=\\frac uv$"], "Note the minus sign."),
        mc("Worked examples", "$\\int xe^xdx$ equals", "$(x-1)e^x+C$", ["$xe^x+C$", "$(x+1)e^x+C$", "$\\frac{x^2}2e^x+C$"], "$u=x$, $dv=e^xdx$."),
        mc("Worked examples", "$\\int\\ln x\\,dx$ equals", "$x\\ln x-x+C$", ["$\\frac1x+C$", "$x\\ln x+C$", "$\\ln^2x+C$"], "Parts with $u=\\ln x$."),
        mc("Worked examples", "The partial fraction decomposition of $\\frac1{x^2-1}$ is", "$\\frac12\\left(\\frac1{x-1}-\\frac1{x+1}\\right)$", ["$\\frac1{x-1}+\\frac1{x+1}$", "$\\frac12\\left(\\frac1{x-1}+\\frac1{x+1}\\right)$", "$\\frac1{2x}$"], "$A=\\frac12$, $B=-\\frac12$.", true),
        mc("Theory and proofs", "$\\int e^{-x^2}dx$ has", "no elementary antiderivative", ["antiderivative $e^{-x^2}$", "antiderivative $-2xe^{-x^2}$", "no integral at all"], "Yet its definite integrals exist."),
        mc("Theory and proofs", "For $\\int e^x\\sin x\\,dx$, applying parts twice gives", "the original integral back, to solve for", ["a simpler integral", "zero", "a divergent integral"], "A cyclic integral: $2I=\\ldots$."),
        mc("Theory and proofs", "The average value of $\\sin^2x$ over $[0,\\pi]$ is", "$\\frac12$", ["$1$", "$\\frac1\\pi$", "$0$"], "$\\frac1\\pi\\cdot\\frac\\pi2$.", true),
        mc("Common mistakes", "After substituting $u=g(x)$ you must also change", "$dx$ to $du$ (and the limits if definite)", ["nothing else", "the integrand's constant", "the sign"], "Leave no $x$ behind."),
        mc("Common mistakes", "A good choice of $u$ in parts is something that", "gets simpler when differentiated", ["gets more complicated", "is the whole integrand", "is constant"], "LIATE helps."),
        mc("Common mistakes", "If the numerator's degree is not smaller than the denominator's, first", "do polynomial long division", ["use parts", "differentiate", "give up"], "Partial fractions need a proper fraction.", true),
        mc("Quick reference", "$\\sin^2x=$", "$\\frac{1-\\cos2x}2$", ["$\\frac{1+\\cos2x}2$", "$1-\\sin2x$", "$2\\sin x$"], "Half-angle identity."),
        mc("Quick reference", "The LIATE rule ranks first as $u$", "logarithms", ["exponentials", "trigonometric functions", "constants"], "L comes first."),
      ],
    },
    {
      id: "series-convergence-tests",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Convergence Tests for Infinite Series",
      keywords: ["convergence tests", "series convergence", "ratio test", "root test", "comparison test", "integral test", "alternating series test", "p-series", "harmonic series", "absolute convergence", "conditional convergence", "divergence test", "limit comparison test", "infinite series"],
      intro: [
        "An **infinite series** $\\sum_{n=1}^\\infty a_n$ is the limit of its partial sums $s_N=a_1+\\cdots+a_N$. If $s_N$ tends to a finite number $S$, the series **converges** to $S$. Otherwise it **diverges**.",
        "Usually we cannot find the sum exactly, but we can decide whether it converges. A set of **convergence tests** does this without computing the sum.",
        "Two series set the standard: the **geometric series** $\\sum r^n$ converges iff $|r|<1$, and the **$p$-series** $\\sum\\frac1{n^p}$ converges iff $p>1$.",
      ],
      key: [
        "**$n$th-term (divergence) test:** if $a_n\\not\\to0$ then $\\sum a_n$ diverges. (If $a_n\\to0$ the test says nothing.)",
        "**Comparison:** if $0\\le a_n\\le b_n$ and $\\sum b_n$ converges, so does $\\sum a_n$; if $\\sum a_n$ diverges, so does $\\sum b_n$. **Limit comparison:** if $\\frac{a_n}{b_n}\\to L$ with $0<L<\\infty$, both behave alike.",
        "**Ratio test:** let $L=\\lim\\left|\\frac{a_{n+1}}{a_n}\\right|$. If $L<1$ the series converges absolutely, if $L>1$ it diverges, and if $L=1$ the test is inconclusive.",
        "**Integral test:** if $f$ is positive, decreasing and $f(n)=a_n$, then $\\sum a_n$ and $\\int_1^\\infty f(x)\\,dx$ converge or diverge together.",
        "**Alternating series test:** if $b_n$ decreases to $0$, then $\\sum(-1)^nb_n$ converges.",
      ],
      theory: [
        "**Absolute versus conditional convergence.** If $\\sum|a_n|$ converges, $\\sum a_n$ converges (absolutely). A series that converges but not absolutely, like the alternating harmonic series, converges conditionally.",
        "**Riemann rearrangement theorem.** The terms of a conditionally convergent series can be rearranged to sum to any real number, but an absolutely convergent series has the same sum in every order.",
        "**Root test.** If $\\lim\\sqrt[n]{|a_n|}<1$ the series converges absolutely, and if $>1$ it diverges. It is useful when the terms are $n$th powers.",
        "**Error estimates.** For an alternating series with decreasing terms, the error after $N$ terms is at most the first omitted term $b_{N+1}$.",
      ],
      proofs: [
        "**The $n$th-term test.** If $\\sum a_n$ converges to $S$, then $a_n=s_n-s_{n-1}\\to S-S=0$. So if $a_n$ does not tend to $0$, the series diverges.",
        "**The harmonic series diverges.** Group the terms: $1+\\frac12+\\left(\\frac13+\\frac14\\right)+\\left(\\frac15+\\cdots+\\frac18\\right)+\\cdots$. Each group sums to more than $\\frac12$ (for example $\\frac13+\\frac14>\\frac14+\\frac14$), so the partial sums grow without bound, although $\\frac1n\\to0$.",
        "**$p$-series via the integral test.** $\\int_1^\\infty x^{-p}dx$ equals $\\frac1{p-1}$ for $p>1$ (convergent) and diverges for $p\\le1$. By the integral test $\\sum\\frac1{n^p}$ converges iff $p>1$.",
        "**The ratio test in use.** For $a_n=\\frac n{2^n}$, $\\frac{a_{n+1}}{a_n}=\\frac{n+1}{2n}\\to\\frac12<1$, so $\\sum\\frac n{2^n}$ converges (its sum is $2$).",
        "**Comparison in use.** $\\frac1{n^2+1}<\\frac1{n^2}$ and $\\sum\\frac1{n^2}$ converges ($p=2$), so $\\sum\\frac1{n^2+1}$ converges.",
        "**Alternating harmonic series.** $b_n=\\frac1n$ decreases to $0$, so $\\sum\\frac{(-1)^{n+1}}n$ converges (to $\\ln2$). But $\\sum\\left|\\frac{(-1)^{n+1}}n\\right|$ is the harmonic series, which diverges, so the convergence is conditional.",
      ],
      example: [
        "$\\sum\\frac{n}{n+1}$ diverges, because $\\frac n{n+1}\\to1\\ne0$ (the $n$th-term test).",
        "$\\sum\\frac1{\\sqrt n}$ diverges ($p=\\frac12\\le1$), while $\\sum\\frac1{n^{3/2}}$ converges ($p=\\frac32>1$).",
        "$\\sum\\frac{2^n}{n!}$ converges by the ratio test: $\\frac{a_{n+1}}{a_n}=\\frac2{n+1}\\to0$.",
      ],
      mistakes: [
        "Concluding that $\\sum a_n$ converges because $a_n\\to0$. The harmonic series is the counterexample.",
        "Using the ratio test when the limit is $1$ and concluding convergence or divergence. The test is inconclusive then (for instance for $p$-series).",
        "Applying the comparison test in the wrong direction: being smaller than a divergent series proves nothing.",
      ],
      formulas: [
        "$\\sum r^n$ converges iff $|r|<1$, to $\\frac1{1-r}$ (from $n=0$)",
        "$\\sum n^{-p}$ converges iff $p>1$",
        "ratio test: $L=\\lim\\left|\\frac{a_{n+1}}{a_n}\\right|$; $<1$ converge, $>1$ diverge",
        "$a_n\\not\\to0\\Rightarrow$ diverges",
        "alternating: $b_n\\downarrow0\\Rightarrow$ converges; error $\\le b_{N+1}$",
      ],
      deep: {
        intro: [
          "**Why tests.** Few series have a closed-form sum. A test tells us whether a numerical sum is meaningful.",
          "**What convergence means.** The partial sums $s_N$ settle down toward a number. It is a statement about a limit, not about adding infinitely many numbers one by one.",
          "**Strategy.** Try the $n$th-term test first, then identify the type: geometric, $p$-series, factorials or exponentials (ratio test), alternating, or comparable to a known series.",
        ],
        key: [
          "**Telescoping series:** $\\sum\\frac1{n(n+1)}=\\sum\\left(\\frac1n-\\frac1{n+1}\\right)$ has partial sums $1-\\frac1{N+1}\\to1$.",
          "**Absolute convergence is stronger:** it lets us rearrange terms and multiply series freely.",
          "**Testing endpoints:** the ratio test gives a radius of convergence for power series, but the endpoints must be tested separately with other tests.",
        ],
        example: [
          "**Telescoping.** $\\sum_{n=1}^\\infty\\frac1{n(n+1)}=1$.",
          "**Power series endpoints.** $\\sum\\frac{x^n}n$ has radius $1$ by the ratio test. At $x=1$ it is the harmonic series (diverges) and at $x=-1$ it is the alternating harmonic series (converges), so the interval is $[-1,1)$.",
          "**Limit comparison.** $\\sum\\frac{n+1}{n^3+5}$ behaves like $\\sum\\frac1{n^2}$ since the ratio tends to $1$, so it converges.",
        ],
        mistakes: [
          "Forgetting to test the endpoints of the interval of convergence.",
          "Using the alternating series test when the terms are not decreasing.",
          "Rearranging a conditionally convergent series and expecting the same sum.",
        ],
        formulas: [
          "$\\sum\\frac1{n(n+1)}=1$",
          "absolute convergence $\\Rightarrow$ convergence",
          "radius from the ratio test; test endpoints separately",
        ],
      },
      quiz: [
        mc("Basics", "A series converges when its partial sums", "approach a finite limit", ["are all positive", "alternate in sign", "equal the terms"], "That is the definition."),
        mc("Basics", "The geometric series $\\sum r^n$ converges iff", "$|r|<1$", ["$r<1$", "$r>1$", "$|r|\\le1$"], "For $r=-1$ it oscillates."),
        mc("Key ideas", "If $a_n\\not\\to0$, then $\\sum a_n$", "diverges", ["converges", "converges conditionally", "may converge"], "The $n$th-term test."),
        mc("Key ideas", "The ratio test is inconclusive when the limit is", "$1$", ["$0$", "$\\frac12$", "$2$"], "Both convergent and divergent series give $1$."),
        mc("Worked examples", "$\\sum\\frac1{n^{3/2}}$", "converges", ["diverges", "is conditionally convergent", "is undefined"], "$p=\\frac32>1$."),
        mc("Worked examples", "$\\sum\\frac{n}{n+1}$", "diverges since the terms tend to $1$", ["converges to $1$", "converges by the ratio test", "is geometric"], "Terms must tend to $0$."),
        mc("Worked examples", "For $\\sum\\frac{2^n}{n!}$ the ratio test limit is", "$0$", ["$2$", "$1$", "$\\infty$"], "$\\frac2{n+1}\\to0$.", true),
        mc("Theory and proofs", "The harmonic series diverges even though", "its terms tend to $0$", ["its terms are large", "it alternates", "it is geometric"], "Grouped terms each exceed $\\frac12$."),
        mc("Theory and proofs", "The $p$-series test follows from the", "integral test", ["root test", "alternating series test", "ratio test"], "$\\int_1^\\infty x^{-p}dx$."),
        mc("Theory and proofs", "The alternating harmonic series converges", "conditionally", ["absolutely", "not at all", "to infinity"], "The absolute series is harmonic.", true),
        mc("Common mistakes", "Does $a_n\\to0$ guarantee convergence of $\\sum a_n$?", "No, the harmonic series is a counterexample", ["Yes always", "Only for positive terms", "Only for alternating series"], "It is necessary, not sufficient."),
        mc("Common mistakes", "Being smaller than a divergent series", "proves nothing about convergence", ["proves divergence", "proves convergence", "proves absolute convergence"], "Comparison needs the right direction."),
        mc("Common mistakes", "Rearranging a conditionally convergent series can", "change its sum", ["never change its sum", "make it diverge only", "make it absolutely convergent"], "The Riemann rearrangement theorem.", true),
        mc("Quick reference", "$\\sum\\frac1{n^p}$ converges iff", "$p>1$", ["$p<1$", "$p\\ge1$", "$p>0$"], "$p=1$ is the harmonic series."),
        mc("Quick reference", "The error after $N$ terms of a decreasing alternating series is at most", "the first omitted term", ["the last term used", "twice the sum", "$N$"], "$|{\\rm error}|\\le b_{N+1}$."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const methodChart = (() => {
    const box = (x, y, w, t, cls) => rect(x, y, w, 30, cls, 8) + text(x + w / 2, y + 19, t, label("fg-t", "middle", 11));
    return FG.svg(
      text(250, 20, "Choosing an integration technique", label("fg-ta", "middle", 14)) +
      box(160, 34, 180, "Look at the integrand", "fg-fill-d") +
      line(250, 64, 80, 100, "fg-ink") + line(250, 64, 250, 100, "fg-ink") + line(250, 64, 420, 100, "fg-ink") +
      box(10, 100, 140, "f(g(x))·g′(x)?", "fg-fill-a") + box(180, 100, 140, "product of two kinds?", "fg-fill-b") + box(350, 100, 140, "rational function?", "fg-fill-c") +
      arrow(80, 130, 80, 160, "fg-ink") + arrow(250, 130, 250, 160, "fg-ink") + arrow(420, 130, 420, 160, "fg-ink") +
      box(10, 160, 140, "Substitution", "fg-fill-a") + box(180, 160, 140, "By parts (LIATE)", "fg-fill-b") + box(350, 160, 140, "Partial fractions", "fg-fill-c") +
      text(250, 224, "Trig powers: use identities. Roots like √(1 − x²): trig substitution.", label("fg-tm", "middle", 11)),
      "A flowchart for choosing among substitution, integration by parts and partial fractions", { w: 500, h: 240 });
  })();
  const sinSq = (() => {
    const c = chart({ x: [0, 3.4], y: [0, 1.2], pad: { l: 40, r: 16, t: 24, b: 40 } });
    return c.wrap(c.axes({ xlabel: "x", origin: false, xticks: [[1.5708, "π/2"], [3.1416, "π"]], yticks: [[0.5], [1]] }) + c.area((x) => Math.sin(x) ** 2, 0, Math.PI, "fg-fill-a") + c.curve((x) => Math.sin(x) ** 2, "fg-a", { from: 0, to: 3.2 }) + c.line(0, 0.5, 3.2, 0.5, "fg-b", true) +
      c.text(0.25, 1.1, "∫₀^π sin²x dx = π/2", label("fg-ta", "start", 12)) + c.text(3.35, 0.56, "average ½", label("fg-tb", "end", 11)),
      "The graph of sine squared of x on zero to pi with the area under it equal to pi over two and its average value one half");
  })();
  FIGURES["techniques-of-integration"] = [
    { section: "Key ideas", caption: "A quick way to decide which technique to try first.", svg: methodChart },
    { section: "Worked examples", caption: "sin²x oscillates between 0 and 1 with average ½, so its area over [0, π] is π/2.", svg: sinSq },
  ];

  const integralTest = (() => {
    const c = chart({ x: [0.5, 8.5], y: [0, 1.15], pad: { l: 44, r: 16, t: 24, b: 40 } });
    let bars = "";
    for (let n = 1; n <= 7; n++) bars += c.rect(n, 0, n + 1, 1 / n, "fg-fill-b");
    return c.wrap(c.axes({ xlabel: "n", origin: false, xticks: [[1], [2], [3], [4], [5], [6], [7], [8]], yticks: [[0.5], [1]] }) + bars + c.curve((x) => 1 / x, "fg-a", { from: 1, to: 8.3 }) +
      c.text(4.3, 0.95, "areas of the rectangles = 1 + ½ + ⅓ + …", label("fg-tb", "start", 11)) + c.text(4.3, 0.8, "they exceed the area under 1/x,", label("fg-tb", "start", 11)) + c.text(4.3, 0.67, "which is ∫ dx/x = ln x → ∞,", label("fg-tb", "start", 11)) + c.text(4.3, 0.54, "so the harmonic series diverges", label("fg-ta", "start", 12)),
      "Rectangles of height one over n lying above the curve y equals one over x, illustrating the integral test for the harmonic series");
  })();
  const testsTable = (() => {
    const rows = [["nth-term", "aₙ ↛ 0 ⇒ diverges", "fg-fill-a"], ["geometric / p-series", "|r| < 1 ;  p > 1", "fg-fill-b"], ["comparison", "smaller than a convergent series ⇒ converges", "fg-fill-c"], ["ratio / root", "L < 1 converges, L > 1 diverges, L = 1 ?", "fg-fill-d"], ["integral", "same as ∫ f(x) dx", "fg-fill-a"], ["alternating", "bₙ ↓ 0 ⇒ converges", "fg-fill-b"]];
    let inner = text(250, 20, "Convergence tests at a glance", label("fg-ta", "middle", 14));
    rows.forEach(([n, d, cls], i) => { const y = 32 + i * 36; inner += rect(14, y, 150, 28, cls, 6) + text(89, y + 19, n, label("fg-t", "middle", 12)) + text(176, y + 19, d, label("fg-tm", "start", 11)); });
    return FG.svg(inner, "A list of convergence tests with the condition each one uses", { w: 500, h: 252 });
  })();
  FIGURES["series-convergence-tests"] = [
    { section: "Key ideas", caption: "The standard tests and what each one concludes.", svg: testsTable },
    { section: "Worked examples", caption: "The rectangles for the harmonic series lie above 1/x, whose area is unbounded, so the series diverges.", svg: integralTest },
  ];
})();
