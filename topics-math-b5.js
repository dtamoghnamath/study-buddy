// Built-in topics: factoring, rational functions, trigonometric identities, congruence and
// similarity, conditional probability, sampling and study design.
(() => {
  const { chart, text, line, arrow, circle, rect, poly, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "factoring",
      subject: "Mathematics",
      stage: "High school",
      title: "Factoring: Special Patterns, Trinomials and Grouping",
      keywords: ["factoring", "difference of squares", "perfect square trinomial", "factoring by grouping", "sum of cubes", "greatest common factor", "zero product property", "factor trinomials", "factoring techniques"],
      intro: [
        "**Factoring** means writing an expression as a product of simpler expressions, the reverse of multiplying out. For example $x^2+5x+6=(x+2)(x+3)$.",
        "Factoring is the main tool for solving polynomial equations, because of the **zero product property**: if $ab=0$ then $a=0$ or $b=0$. To solve $x^2+5x+6=0$, solve $x+2=0$ or $x+3=0$.",
        "Always start by pulling out the **greatest common factor (GCF)**: $6x^3+9x^2=3x^2(2x+3)$. Then look for a special pattern or a trinomial that splits into two binomials.",
      ],
      key: [
        "**Difference of squares:** $a^2-b^2=(a-b)(a+b)$. (A **sum** of squares $a^2+b^2$ does not factor over the real numbers.)",
        "**Perfect square trinomials:** $a^2\\pm2ab+b^2=(a\\pm b)^2$.",
        "**Trinomials $x^2+bx+c$:** find two numbers with product $c$ and sum $b$. For $ax^2+bx+c$, split the middle term using two numbers with product $ac$ and sum $b$ (the **$ac$ method**).",
        "**Grouping:** for four terms, factor pairs and look for a common binomial: $x^3+2x^2-9x-18=x^2(x+2)-9(x+2)=(x+2)(x^2-9)$.",
        "**Sum and difference of cubes:** $a^3+b^3=(a+b)(a^2-ab+b^2)$ and $a^3-b^3=(a-b)(a^2+ab+b^2)$.",
      ],
      theory: [
        "**Unique factorization.** Every polynomial factors into irreducible polynomials in an essentially unique way, much as integers factor into primes. Which factors count as irreducible depends on the number system: $x^2-2$ is irreducible over the rationals but equals $(x-\\sqrt2)(x+\\sqrt2)$ over the reals.",
        "**Factor theorem.** $x-r$ is a factor of $p(x)$ exactly when $p(r)=0$, so finding roots is the same as finding linear factors.",
        "**Rational root theorem.** A rational root $\\frac pq$ (lowest terms) of a polynomial with integer coefficients has $p$ dividing the constant term and $q$ dividing the leading coefficient, which gives a finite list of candidates.",
        "**Quadratics over the reals.** $ax^2+bx+c$ factors into real linear factors exactly when $b^2-4ac\\ge0$.",
      ],
      proofs: [
        "**Difference of squares.** Expanding, $(a-b)(a+b)=a^2+ab-ab-b^2=a^2-b^2$. Geometrically, a square of side $a$ with a smaller square of side $b$ removed can be cut and rearranged into a rectangle with sides $a-b$ and $a+b$.",
        "**A simple trinomial.** For $x^2+5x+6$ we need two numbers with product $6$ and sum $5$: $2$ and $3$. So $x^2+5x+6=(x+2)(x+3)$, and indeed $(x+2)(x+3)=x^2+3x+2x+6$.",
        "**The $ac$ method.** For $6x^2+7x-3$, $ac=-18$ and we need two numbers with product $-18$ and sum $7$: $9$ and $-2$. Then $6x^2+9x-2x-3=3x(2x+3)-1(2x+3)=(2x+3)(3x-1)$.",
        "**Sum of cubes.** $(a+b)(a^2-ab+b^2)=a^3-a^2b+ab^2+a^2b-ab^2+b^3=a^3+b^3$, since the middle terms cancel.",
        "**Zero product property.** Suppose $ab=0$ and $a\\ne0$. Multiply by $\\frac1a$: $b=\\frac1a\\cdot0=0$. So at least one of $a,b$ is zero. This is why factored equations can be solved factor by factor, and why it fails for $ab=6$.",
        "**Factoring fully.** $x^3-4x=x(x^2-4)=x(x-2)(x+2)$. The three roots are $0$, $2$ and $-2$, and the graph crosses the $x$-axis at each.",
      ],
      example: [
        "Solve $x^2-x-12=0$: the numbers with product $-12$ and sum $-1$ are $-4$ and $3$, so $(x-4)(x+3)=0$ and $x=4$ or $x=-3$.",
        "Factor $9x^2-25=(3x)^2-5^2=(3x-5)(3x+5)$.",
        "Factor $x^3-27=(x-3)(x^2+3x+9)$ using the difference of cubes.",
      ],
      mistakes: [
        "Forgetting to pull out the GCF first, which leaves a harder trinomial than necessary.",
        "Trying to factor $a^2+b^2$ over the reals. It does not factor.",
        "Setting $(x-2)(x+3)=6$ and concluding $x-2=6$ or $x+3=6$. The zero product property needs the product to equal $0$.",
      ],
      formulas: [
        "$a^2-b^2=(a-b)(a+b)$",
        "$a^2\\pm2ab+b^2=(a\\pm b)^2$",
        "$a^3\\pm b^3=(a\\pm b)(a^2\\mp ab+b^2)$",
        "$x^2+bx+c=(x+m)(x+n)$ with $mn=c$, $m+n=b$",
        "$ab=0\\Rightarrow a=0$ or $b=0$",
      ],
      deep: {
        intro: [
          "**Why factoring matters.** Factored form shows the roots and the zeros of a function at a glance, and it simplifies rational expressions.",
          "**A check you can always do.** Multiply your factors back out; you should recover the original expression.",
          "**Not everything factors.** Many polynomials, such as $x^2+x+1$, are irreducible over the reals, and then we need the quadratic formula.",
        ],
        key: [
          "**Substitution trick:** $x^4-5x^2+4$ is a quadratic in $u=x^2$: $(u-1)(u-4)=(x^2-1)(x^2-4)=(x-1)(x+1)(x-2)(x+2)$.",
          "**Higher degree:** use the rational root theorem to find one root $r$, divide by $(x-r)$, and factor what remains.",
          "**Completing the square** is a general way to factor (or show there are no real factors) of a quadratic.",
        ],
        example: [
          "**Substitution.** $x^4-13x^2+36=(x^2-4)(x^2-9)=(x-2)(x+2)(x-3)(x+3)$.",
          "**Cubic.** $2x^3-3x^2-11x+6$ has $x=3$ as a root, so it factors as $(x-3)(2x-1)(x+2)$.",
          "**No real factors.** $x^2+4x+10$ has discriminant $16-40<0$, so it is irreducible over the reals.",
        ],
        mistakes: [
          "Dividing both sides by a variable factor, which loses solutions. Factor and use the zero product property instead.",
          "Giving up on a four-term polynomial before trying grouping.",
          "Missing a repeated factor, such as $(x-1)^2$ in $x^2-2x+1$.",
        ],
        formulas: [
          "$x^4+bx^2+c$: substitute $u=x^2$",
          "rational root candidates: $\\pm\\frac{\\text{factors of constant}}{\\text{factors of leading}}$",
          "$b^2-4ac\\ge0\\iff$ real linear factors",
        ],
      },
      quiz: [
        mc("Basics", "Factoring $x^2+5x+6$ gives", "$(x+2)(x+3)$", ["$(x+1)(x+6)$", "$(x-2)(x-3)$", "$(x+5)(x+1)$"], "Product $6$, sum $5$."),
        mc("Basics", "The zero product property says that if $ab=0$ then", "$a=0$ or $b=0$", ["$a=b$", "$a+b=0$", "$a=1$"], "At least one factor is zero."),
        mc("Key ideas", "$a^2-b^2$ factors as", "$(a-b)(a+b)$", ["$(a-b)^2$", "$(a+b)^2$", "it does not factor"], "Difference of squares."),
        mc("Key ideas", "The first step in factoring should usually be to", "pull out the greatest common factor", ["use the quadratic formula", "take square roots", "graph it"], "It simplifies everything after."),
        mc("Worked examples", "Solving $x^2-x-12=0$ gives", "$x=4$ or $x=-3$", ["$x=3$ or $x=-4$", "$x=12$ or $x=-1$", "$x=6$ or $x=-2$"], "$(x-4)(x+3)=0$."),
        mc("Worked examples", "$9x^2-25$ factors as", "$(3x-5)(3x+5)$", ["$(9x-5)(x+5)$", "$(3x-5)^2$", "it does not factor"], "$(3x)^2-5^2$."),
        mc("Worked examples", "$6x^2+7x-3$ factors as", "$(2x+3)(3x-1)$", ["$(6x-1)(x+3)$", "$(2x-3)(3x+1)$", "$(3x+3)(2x-1)$"], "Split $7x$ into $9x-2x$.", true),
        mc("Theory and proofs", "By the factor theorem, $x-r$ divides $p(x)$ exactly when", "$p(r)=0$", ["$p(0)=r$", "$p(r)=1$", "$r$ is an integer"], "Roots correspond to linear factors."),
        mc("Theory and proofs", "$a^3+b^3$ equals", "$(a+b)(a^2-ab+b^2)$", ["$(a+b)^3$", "$(a+b)(a^2+ab+b^2)$", "$(a-b)(a^2+ab+b^2)$"], "Middle terms cancel when expanded."),
        mc("Theory and proofs", "Over the reals, $ax^2+bx+c$ has real linear factors exactly when", "$b^2-4ac\\ge0$", ["$b^2-4ac<0$", "$a>0$", "$c=0$"], "A nonnegative discriminant.", true),
        mc("Common mistakes", "Does $a^2+b^2$ factor over the real numbers?", "No", ["Yes, as $(a+b)^2$", "Yes, as $(a-b)(a+b)$", "Only if $a=b$"], "It is irreducible."),
        mc("Common mistakes", "From $(x-2)(x+3)=6$, you may conclude", "nothing directly; expand and move $6$ to the left first", ["$x=8$", "$x=3$", "$x=2$"], "The product must equal $0$."),
        mc("Common mistakes", "Dividing both sides of an equation by a variable factor", "can lose solutions", ["is always safe", "gains solutions", "factors the equation"], "Factor instead.", true),
        mc("Quick reference", "A perfect square trinomial has the form", "$a^2\\pm2ab+b^2$", ["$a^2+b^2$", "$a^2-b^2$", "$a^3+b^3$"], "It equals $(a\\pm b)^2$."),
        mc("Quick reference", "For $x^2+bx+c$ we look for two numbers with product $c$ and", "sum $b$", ["sum $c$", "difference $b$", "product $b$"], "These give the factors."),
      ],
    },
    {
      id: "rational-functions",
      subject: "Mathematics",
      stage: "High school",
      title: "Rational Functions and Asymptotes",
      keywords: ["rational functions", "asymptotes", "vertical asymptote", "horizontal asymptote", "slant asymptote", "oblique asymptote", "holes in graphs", "removable discontinuity", "end behavior", "rational expressions", "domain of rational function"],
      intro: [
        "A **rational function** is a ratio of two polynomials, $f(x)=\\dfrac{p(x)}{q(x)}$. Its **domain** is all real numbers except where $q(x)=0$.",
        "Where the denominator is zero the graph does something special. If the factor **cancels** with a factor in the numerator, there is a **hole**; if it does not cancel, there is a **vertical asymptote**, a line the graph approaches but never reaches.",
        "For large $|x|$, the graph approaches a **horizontal asymptote** or a **slant asymptote** that depends on the degrees of $p$ and $q$.",
      ],
      key: [
        "**Vertical asymptotes** occur at zeros of the denominator that remain after cancelling common factors.",
        "**Holes** occur at zeros of a common factor. The hole is at the height the simplified function gives.",
        "**Horizontal asymptote:** if $\\deg p<\\deg q$, then $y=0$. If $\\deg p=\\deg q$, then $y=\\frac{\\text{leading coeff of }p}{\\text{leading coeff of }q}$. If $\\deg p>\\deg q$ there is no horizontal asymptote.",
        "**Slant asymptote:** if $\\deg p=\\deg q+1$, divide the polynomials; the quotient (without remainder) is the line the graph approaches.",
        "**Intercepts:** $x$-intercepts are zeros of the numerator (not cancelled), and the $y$-intercept is $f(0)$.",
      ],
      theory: [
        "**Behavior near a vertical asymptote.** Close to $x=a$, a small denominator makes $|f(x)|$ very large, and its sign depends on the signs of the factors on each side. A vertical asymptote can approach $+\\infty$ or $-\\infty$, and the sides can differ.",
        "**End behavior.** Dividing numerator and denominator by the highest power of $x$ shows that only the leading terms matter for large $|x|$.",
        "**Graphs can cross horizontal asymptotes.** An asymptote describes far-away behavior, so the graph can cross it at finite $x$ (but never a vertical one).",
        "**Limits.** Asymptotes are described by limits: $\\lim_{x\\to a^\\pm}f(x)=\\pm\\infty$ for vertical asymptotes and $\\lim_{x\\to\\pm\\infty}f(x)=L$ for horizontal ones.",
      ],
      proofs: [
        "**A hole.** $f(x)=\\frac{x^2-1}{x-1}=\\frac{(x-1)(x+1)}{x-1}=x+1$ for $x\\ne1$. The graph is the line $y=x+1$ with a hole at $x=1$, where $y=2$, because $f$ is undefined there.",
        "**A vertical asymptote with signs.** For $f(x)=\\frac1{x-2}$: just right of $2$ the denominator is a small positive number, so $f\\to+\\infty$; just left of $2$ it is a small negative number, so $f\\to-\\infty$.",
        "**Horizontal asymptote for equal degrees.** For $f(x)=\\frac{2x^2+1}{x^2-3}$, divide top and bottom by $x^2$: $\\frac{2+1/x^2}{1-3/x^2}\\to\\frac21=2$. So $y=2$ is the horizontal asymptote, and the vertical asymptotes are at $x=\\pm\\sqrt3$.",
        "**A slant asymptote.** Divide $x^2+1$ by $x-1$: $x^2+1=(x-1)(x+1)+2$, so $f(x)=\\frac{x^2+1}{x-1}=x+1+\\frac2{x-1}$. As $|x|\\to\\infty$ the last term tends to $0$, so the graph approaches the line $y=x+1$.",
        "**General horizontal rule.** If $p$ and $q$ both have degree $n$ with leading coefficients $a$ and $b$, dividing by $x^n$ gives $\\frac{a+\\text{terms}\\to0}{b+\\text{terms}\\to0}\\to\\frac ab$. If $\\deg p<\\deg q$ the numerator terms vanish and the limit is $0$.",
        "**Finding all features at once.** For $f(x)=\\frac{x^2-4}{x^2-x-2}=\\frac{(x-2)(x+2)}{(x-2)(x+1)}$: the factor $x-2$ cancels, so there is a hole at $x=2$ (value $\\frac{2+2}{2+1}=\\frac43$), a vertical asymptote at $x=-1$, and a horizontal asymptote $y=1$.",
      ],
      example: [
        "The cost per unit of making $x$ items with a fixed cost of $\\$500$ and $\\$2$ per item is $C(x)=\\frac{500+2x}x$, which approaches the horizontal asymptote $y=2$ as production grows.",
        "$f(x)=\\frac{3x}{x+1}$ has a vertical asymptote at $x=-1$ and a horizontal asymptote $y=3$.",
        "The concentration of a drug after repeated doses can be modeled by a rational function that levels off at a horizontal asymptote.",
      ],
      mistakes: [
        "Treating every zero of the denominator as a vertical asymptote. If the factor cancels it is only a hole.",
        "Thinking a graph can never cross a horizontal asymptote. It can cross it at finite $x$.",
        "Using the leading-coefficient rule when the degrees are different. Compare the degrees first.",
      ],
      formulas: [
        "domain: $q(x)\\ne0$",
        "$\\deg p<\\deg q\\Rightarrow y=0$; equal $\\Rightarrow y=\\frac ab$",
        "$\\deg p=\\deg q+1\\Rightarrow$ slant asymptote from division",
        "cancelled factor $\\Rightarrow$ hole; remaining zero of $q\\Rightarrow$ vertical asymptote",
        "$f(x)=\\frac{x^2+1}{x-1}=x+1+\\frac2{x-1}$",
      ],
      deep: {
        intro: [
          "**Models with limits.** Rational functions describe quantities that level off, such as average cost, concentration and speed in resistive settings.",
          "**Related to fractions.** Operations on rational expressions (adding, multiplying, simplifying) work like those on numerical fractions, with the extra care of excluded values.",
          "**Connection to calculus.** Vertical and horizontal asymptotes are the first examples of infinite limits and limits at infinity.",
        ],
        key: [
          "**Sketching procedure:** factor, find the domain, intercepts, asymptotes and holes, then test points between the critical values to find the sign of $f$.",
          "**Partial fractions** rewrite a rational function as a sum of simpler ones, useful for integrating.",
          "**Reciprocal function:** $y=\\frac1x$ has both axes as asymptotes, and every rational function behaves like a transformation or combination of such pieces.",
        ],
        example: [
          "**Sign chart.** For $f(x)=\\frac{(x-1)}{(x+2)(x-3)}$, test $x=-3,0,2,4$: $f$ is negative, positive, negative, positive respectively.",
          "**Transformation.** $y=\\frac{1}{x-2}+1$ shifts $y=\\frac1x$ right $2$ and up $1$, with asymptotes $x=2$ and $y=1$.",
          "**Partial fractions.** $\\frac{1}{x(x+1)}=\\frac1x-\\frac1{x+1}$.",
        ],
        mistakes: [
          "Forgetting to state the excluded values after simplifying a rational expression.",
          "Cancelling terms instead of factors: $\\frac{x+2}{x}$ does not simplify to $2$.",
          "Skipping the sign test between asymptotes when sketching.",
        ],
        formulas: [
          "$y=\\frac1{x-h}+k$: asymptotes $x=h$, $y=k$",
          "cancel factors, never terms",
          "sign chart between critical values",
        ],
      },
      quiz: [
        mc("Basics", "The domain of a rational function excludes", "zeros of the denominator", ["zeros of the numerator", "all negative numbers", "zero only"], "Division by zero is undefined."),
        mc("Basics", "A vertical asymptote is a line the graph", "approaches but never reaches", ["crosses repeatedly", "starts from", "ignores"], "The function grows without bound near it."),
        mc("Key ideas", "If $\\deg p<\\deg q$, the horizontal asymptote is", "$y=0$", ["$y=1$", "none", "$y=$ leading coefficient"], "The denominator dominates."),
        mc("Key ideas", "A slant asymptote appears when $\\deg p$ is", "exactly one more than $\\deg q$", ["equal to $\\deg q$", "two more than $\\deg q$", "smaller than $\\deg q$"], "Divide to find the line."),
        mc("Worked examples", "$f(x)=\\frac{x^2-1}{x-1}$ has", "a hole at $x=1$", ["a vertical asymptote at $x=1$", "no restrictions", "a slant asymptote"], "The factor cancels."),
        mc("Worked examples", "The horizontal asymptote of $\\frac{2x^2+1}{x^2-3}$ is", "$y=2$", ["$y=0$", "$y=3$", "$y=\\frac12$"], "Ratio of leading coefficients."),
        mc("Worked examples", "$\\frac{x^2+1}{x-1}$ has slant asymptote", "$y=x+1$", ["$y=x$", "$y=x-1$", "$y=1$"], "$x+1+\\frac2{x-1}$.", true),
        mc("Theory and proofs", "Just to the right of $x=2$, $\\frac1{x-2}$ tends to", "$+\\infty$", ["$-\\infty$", "$0$", "$2$"], "A small positive denominator."),
        mc("Theory and proofs", "A graph can cross", "a horizontal asymptote but not a vertical one", ["neither", "a vertical one only", "both"], "Horizontal asymptotes describe far-away behavior."),
        mc("Theory and proofs", "Dividing top and bottom by the highest power shows that only", "the leading terms matter for large $|x|$", ["the constant terms matter", "the middle terms matter", "nothing matters"], "The other terms tend to $0$.", true),
        mc("Common mistakes", "A zero of the denominator that also cancels with the numerator gives", "a hole", ["a vertical asymptote", "a slant asymptote", "an intercept"], "The function is just undefined there."),
        mc("Common mistakes", "$\\frac{x+2}{x}$ simplifies to $2$", "false: you can cancel only factors, not terms", ["true", "true if $x>0$", "true for $x=1$"], "Terms are added, not multiplied."),
        mc("Common mistakes", "Using the leading-coefficient rule requires the degrees to be", "equal", ["different", "both zero", "odd"], "Compare degrees first.", true),
        mc("Quick reference", "The line $y=\\frac1{x-h}+k$ has vertical asymptote", "$x=h$", ["$x=k$", "$y=h$", "$y=k$"], "A shift of $\\frac1x$."),
        mc("Quick reference", "For $\\frac{x^2-4}{x^2-x-2}$ the horizontal asymptote is", "$y=1$", ["$y=0$", "$y=-4$", "$y=2$"], "Equal degrees, ratio of leading coefficients $1$."),
      ],
    },
    {
      id: "trig-identities",
      subject: "Mathematics",
      stage: "High school",
      title: "Trigonometric Identities",
      keywords: ["trigonometric identities", "trig identities", "angle sum formulas", "double angle formulas", "half-angle formulas", "pythagorean identity", "proving identities", "reciprocal identities", "sum and difference formulas", "solving trig equations", "sin 2x", "cos 2x"],
      intro: [
        "A **trigonometric identity** is an equation that is true for **every** angle where both sides are defined. Identities let us simplify expressions, compute exact values and solve equations.",
        "The foundation is the **Pythagorean identity**, $\\sin^2\\theta+\\cos^2\\theta=1$, together with the definitions $\\tan\\theta=\\frac{\\sin\\theta}{\\cos\\theta}$ and the reciprocal functions $\\csc,\\sec,\\cot$.",
        "From the **angle sum formulas**, $\\sin(A\\pm B)=\\sin A\\cos B\\pm\\cos A\\sin B$ and $\\cos(A\\pm B)=\\cos A\\cos B\\mp\\sin A\\sin B$, we can derive the double-angle and half-angle formulas.",
      ],
      key: [
        "**Pythagorean family:** $1+\\tan^2\\theta=\\sec^2\\theta$ and $1+\\cot^2\\theta=\\csc^2\\theta$.",
        "**Double angle:** $\\sin2\\theta=2\\sin\\theta\\cos\\theta$ and $\\cos2\\theta=\\cos^2\\theta-\\sin^2\\theta=2\\cos^2\\theta-1=1-2\\sin^2\\theta$.",
        "**Half angle (from the double angle):** $\\sin^2\\theta=\\frac{1-\\cos2\\theta}2$ and $\\cos^2\\theta=\\frac{1+\\cos2\\theta}2$.",
        "**Tangent sum:** $\\tan(A+B)=\\dfrac{\\tan A+\\tan B}{1-\\tan A\\tan B}$.",
        "**Proving an identity:** work on one side (usually the more complicated one) using known identities, or convert everything to sines and cosines, until it matches the other side.",
      ],
      theory: [
        "**Where the angle formulas come from.** They can be derived from the distance formula on the unit circle or from Euler's formula, $e^{i(A+B)}=e^{iA}e^{iB}$, which contains all of them at once.",
        "**Identities versus equations.** An identity holds for all angles, while an equation like $\\sin2x=\\sin x$ holds only for certain angles, which we find by factoring.",
        "**Product-to-sum and sum-to-product formulas** follow by adding or subtracting the angle sum formulas. They are used in calculus and in signal processing (beats).",
        "**Domain care.** Both sides of an identity must be defined; $\\tan\\theta\\cos\\theta=\\sin\\theta$ is true wherever $\\tan\\theta$ is defined.",
      ],
      proofs: [
        "**The difference formula via the unit circle.** Take points $P=(\\cos A,\\sin A)$ and $Q=(\\cos B,\\sin B)$. The squared distance is $(\\cos A-\\cos B)^2+(\\sin A-\\sin B)^2=2-2\\cos(A-B)$, because rotating so that $Q$ is at $(1,0)$ leaves the distance unchanged. Expanding the left side gives $2-2(\\cos A\\cos B+\\sin A\\sin B)$, so $\\cos(A-B)=\\cos A\\cos B+\\sin A\\sin B$.",
        "**Double angle.** Put $B=A$ in $\\sin(A+B)$ to get $\\sin2A=\\sin A\\cos A+\\cos A\\sin A=2\\sin A\\cos A$. In $\\cos(A+B)$ it gives $\\cos2A=\\cos^2A-\\sin^2A$, and substituting $\\sin^2A=1-\\cos^2A$ gives $2\\cos^2A-1$.",
        "**Proving an identity.** To show $\\frac{1-\\cos2\\theta}{\\sin2\\theta}=\\tan\\theta$: the numerator is $1-(1-2\\sin^2\\theta)=2\\sin^2\\theta$ and the denominator is $2\\sin\\theta\\cos\\theta$. The ratio is $\\frac{2\\sin^2\\theta}{2\\sin\\theta\\cos\\theta}=\\frac{\\sin\\theta}{\\cos\\theta}=\\tan\\theta$.",
        "**Exact value.** $\\sin75^\\circ=\\sin(45^\\circ+30^\\circ)=\\frac{\\sqrt2}2\\cdot\\frac{\\sqrt3}2+\\frac{\\sqrt2}2\\cdot\\frac12=\\frac{\\sqrt6+\\sqrt2}4\\approx0.966$.",
        "**Solving an equation.** $\\sin2x=\\sin x$ becomes $2\\sin x\\cos x-\\sin x=0$, so $\\sin x(2\\cos x-1)=0$. Then $\\sin x=0$ gives $x=0,\\pi$ and $\\cos x=\\frac12$ gives $x=\\frac\\pi3,\\frac{5\\pi}3$ on $[0,2\\pi)$. Dividing by $\\sin x$ instead would have lost the solutions $0$ and $\\pi$.",
        "**The Pythagorean family.** Dividing $\\sin^2\\theta+\\cos^2\\theta=1$ by $\\cos^2\\theta$ gives $\\tan^2\\theta+1=\\sec^2\\theta$, and dividing by $\\sin^2\\theta$ gives $1+\\cot^2\\theta=\\csc^2\\theta$.",
      ],
      example: [
        "Simplify $\\sin x\\cos x\\cdot2$: it is $\\sin2x$, so $\\int2\\sin x\\cos x\\,dx=-\\frac12\\cos2x+C$.",
        "$\\cos^215^\\circ=\\frac{1+\\cos30^\\circ}2=\\frac{2+\\sqrt3}4$, so $\\cos15^\\circ=\\frac{\\sqrt{2+\\sqrt3}}2$.",
        "$\\cos^4\\theta-\\sin^4\\theta=(\\cos^2\\theta-\\sin^2\\theta)(\\cos^2\\theta+\\sin^2\\theta)=\\cos2\\theta$.",
      ],
      mistakes: [
        "Treating $\\sin(A+B)$ as $\\sin A+\\sin B$. The sum formula has two product terms.",
        "Dividing both sides of an equation by $\\sin x$ and losing the solutions where $\\sin x=0$.",
        "Working on both sides of an identity at once and assuming equality. Transform one side until it equals the other.",
      ],
      formulas: [
        "$\\sin^2\\theta+\\cos^2\\theta=1$",
        "$\\sin(A\\pm B)=\\sin A\\cos B\\pm\\cos A\\sin B$",
        "$\\cos(A\\pm B)=\\cos A\\cos B\\mp\\sin A\\sin B$",
        "$\\sin2\\theta=2\\sin\\theta\\cos\\theta$; $\\cos2\\theta=2\\cos^2\\theta-1$",
        "$\\tan(A+B)=\\frac{\\tan A+\\tan B}{1-\\tan A\\tan B}$",
      ],
      deep: {
        intro: [
          "**One formula to remember.** Euler's formula $e^{i\\theta}=\\cos\\theta+i\\sin\\theta$ contains every angle formula: multiplying $e^{iA}e^{iB}$ and comparing parts gives the sum formulas.",
          "**Why they are useful.** They convert products into sums, powers into multiples of angles, and complicated expressions into simple ones, in algebra, calculus and physics.",
          "**Verification by numbers.** To check an identity you suspect, test a few angles; a single counterexample disproves it (but examples never prove it).",
        ],
        key: [
          "**Product to sum:** $\\sin A\\cos B=\\frac12\\big[\\sin(A+B)+\\sin(A-B)\\big]$.",
          "**Triple angle:** $\\sin3\\theta=3\\sin\\theta-4\\sin^3\\theta$ and $\\cos3\\theta=4\\cos^3\\theta-3\\cos\\theta$.",
          "**Strategy:** look for a Pythagorean pattern, a double-angle opportunity, or common denominators; when stuck, rewrite in terms of sine and cosine.",
        ],
        example: [
          "**Beats.** $\\sin(2\\pi\\cdot440t)+\\sin(2\\pi\\cdot444t)=2\\sin(2\\pi\\cdot442t)\\cos(2\\pi\\cdot2t)$, a tone at $442\\ \\text{Hz}$ whose loudness pulses $4$ times a second.",
          "**Tangent value.** $\\tan75^\\circ=\\frac{1+\\frac1{\\sqrt3}}{1-\\frac1{\\sqrt3}}=2+\\sqrt3$.",
          "**Triple angle check.** At $\\theta=30^\\circ$: $\\sin90^\\circ=1=3\\cdot\\frac12-4\\cdot\\frac18$ ✓.",
        ],
        mistakes: [
          "Assuming $\\sin^2\\theta$ means $\\sin(\\theta^2)$. It means $(\\sin\\theta)^2$.",
          "Trusting a numerical check at one angle as a proof.",
          "Forgetting the restrictions on angles where $\\tan$ or $\\sec$ is undefined.",
        ],
        formulas: [
          "$\\sin3\\theta=3\\sin\\theta-4\\sin^3\\theta$",
          "$\\sin A\\cos B=\\frac12[\\sin(A+B)+\\sin(A-B)]$",
          "a counterexample disproves; examples never prove",
        ],
      },
      quiz: [
        mc("Basics", "An identity is an equation that is", "true for every angle where both sides are defined", ["true for some angles", "never true", "true only for $\\theta=0$"], "Unlike an equation to solve."),
        mc("Basics", "The basic Pythagorean identity is", "$\\sin^2\\theta+\\cos^2\\theta=1$", ["$\\sin\\theta+\\cos\\theta=1$", "$\\sin^2\\theta-\\cos^2\\theta=1$", "$\\sin\\theta\\cos\\theta=1$"], "From the unit circle."),
        mc("Key ideas", "$\\sin2\\theta=$", "$2\\sin\\theta\\cos\\theta$", ["$2\\sin\\theta$", "$\\sin^2\\theta$", "$\\sin\\theta+\\cos\\theta$"], "From the sum formula with $A=B$."),
        mc("Key ideas", "$\\cos2\\theta$ can be written as", "$2\\cos^2\\theta-1$", ["$2\\cos\\theta$", "$\\cos^2\\theta+1$", "$1-2\\cos\\theta$"], "One of three equivalent forms."),
        mc("Worked examples", "$\\sin75^\\circ$ equals", "$\\frac{\\sqrt6+\\sqrt2}4$", ["$\\frac{\\sqrt3}2$", "$\\frac{\\sqrt6-\\sqrt2}4$", "$\\frac12$"], "$\\sin(45^\\circ+30^\\circ)$."),
        mc("Worked examples", "The solutions of $\\sin2x=\\sin x$ on $[0,2\\pi)$ are", "$0,\\frac\\pi3,\\pi,\\frac{5\\pi}3$", ["$\\frac\\pi3,\\frac{5\\pi}3$ only", "$0,\\pi$ only", "$\\frac\\pi2,\\frac{3\\pi}2$"], "$\\sin x(2\\cos x-1)=0$."),
        mc("Worked examples", "$\\tan75^\\circ$ equals", "$2+\\sqrt3$", ["$2-\\sqrt3$", "$\\sqrt3$", "$1+\\sqrt3$"], "$\\frac{\\tan45^\\circ+\\tan30^\\circ}{1-\\tan45^\\circ\\tan30^\\circ}$.", true),
        mc("Theory and proofs", "The formula for $\\cos(A-B)$ can be derived from", "the distance formula on the unit circle", ["the quadratic formula", "the law of large numbers", "Pascal's triangle"], "Rotation preserves distance."),
        mc("Theory and proofs", "Dividing $\\sin^2\\theta+\\cos^2\\theta=1$ by $\\cos^2\\theta$ gives", "$\\tan^2\\theta+1=\\sec^2\\theta$", ["$\\sin^2\\theta+1=\\sec\\theta$", "$1+\\cot^2\\theta=\\csc^2\\theta$", "$\\tan\\theta=1$"], "Dividing by $\\sin^2\\theta$ gives the cotangent form."),
        mc("Theory and proofs", "A single counterexample", "disproves a proposed identity", ["proves it", "is inconclusive", "proves it for that angle only and for all"], "Examples cannot prove, but one failure refutes.", true),
        mc("Common mistakes", "Is $\\sin(A+B)=\\sin A+\\sin B$?", "No, it has two product terms", ["Yes always", "Yes for acute angles", "Yes when $A=B$"], "$\\sin A\\cos B+\\cos A\\sin B$."),
        mc("Common mistakes", "Dividing an equation by $\\sin x$ can", "lose the solutions where $\\sin x=0$", ["gain solutions", "make it an identity", "change nothing"], "Factor instead."),
        mc("Common mistakes", "To prove an identity you should", "transform one side until it equals the other", ["work on both sides at once", "plug in one angle", "square both sides"], "Do not assume the result.", true),
        mc("Quick reference", "$\\sin^2\\theta=$", "$\\frac{1-\\cos2\\theta}2$", ["$\\frac{1+\\cos2\\theta}2$", "$1-\\cos2\\theta$", "$2\\sin\\theta$"], "A half-angle form."),
        mc("Quick reference", "$\\cos^4\\theta-\\sin^4\\theta=$", "$\\cos2\\theta$", ["$1$", "$\\sin2\\theta$", "$\\cos^2\\theta$"], "Factor as a difference of squares."),
      ],
    },
    {
      id: "congruence-similarity",
      subject: "Mathematics",
      stage: "High school",
      title: "Congruence and Similarity of Triangles",
      keywords: ["congruence", "similarity", "congruent triangles", "similar triangles", "sss sas asa aas", "hypotenuse leg", "aa similarity", "scale factor", "midsegment theorem", "geometric proof", "proportional sides", "corresponding parts"],
      intro: [
        "Two figures are **congruent** if they have exactly the same shape and size (one can be moved onto the other). Two figures are **similar** if they have the same shape but possibly different sizes: all angles are equal and all sides are in the same ratio, the **scale factor** $k$.",
        "To show triangles are congruent we do not need to check all six parts. The criteria **SSS**, **SAS**, **ASA**, **AAS** and (for right triangles) **HL** are enough. Matching only angles-side-side in the wrong order (**SSA**) or angles only (**AAA**) is not enough for congruence.",
        "To show triangles are similar it is enough to show **AA** (two equal angles), **SAS$\\sim$** (two sides proportional and the included angles equal) or **SSS$\\sim$** (all three sides proportional).",
      ],
      key: [
        "**Congruent triangles** have all corresponding sides and angles equal (CPCTC: corresponding parts of congruent triangles are congruent).",
        "**Similar triangles** have proportional sides: $\\frac ab=\\frac{a'}{b'}$, and corresponding angles are equal.",
        "**Scale factor $k$:** lengths scale by $k$, areas by $k^2$, and volumes by $k^3$.",
        "**Midsegment theorem:** the segment joining the midpoints of two sides of a triangle is parallel to the third side and half as long.",
        "**Indirect measurement:** similar triangles let us find heights and distances we cannot measure directly, such as a tree from its shadow.",
      ],
      theory: [
        "**Why SSA fails.** Given two sides and a non-included angle, two different triangles can sometimes fit (the ambiguous case), so SSA does not determine a triangle. The exception is right triangles (HL).",
        "**AA is enough for similarity** because the third angles are forced to be equal (angle sum $180^\\circ$), and then the shape is fixed.",
        "**Transformations.** Congruent figures are related by rigid motions (translations, rotations, reflections); similar figures by those plus dilations.",
        "**Trigonometry rests on similarity.** The ratios $\\sin$, $\\cos$ and $\\tan$ are well defined because all right triangles with the same acute angle are similar.",
      ],
      proofs: [
        "**Base angles of an isosceles triangle.** In triangle $ABC$ with $AB=AC$, draw the angle bisector from $A$ to the base at $D$. Triangles $ABD$ and $ACD$ have $AB=AC$, $\\angle BAD=\\angle CAD$ and the shared side $AD$, so they are congruent by SAS. Hence $\\angle B=\\angle C$ (CPCTC).",
        "**Pythagorean theorem via similarity.** In a right triangle with legs $a,b$ and hypotenuse $c$, the altitude to the hypotenuse splits it into segments $x$ and $y$ with $x+y=c$. The two small triangles are similar to the whole (AA), giving $\\frac ax=\\frac ca$ and $\\frac by=\\frac cb$. So $a^2=cx$ and $b^2=cy$, and adding gives $a^2+b^2=c(x+y)=c^2$.",
        "**Midsegment theorem.** Let $D,E$ be the midpoints of $AB$ and $AC$. Triangles $ADE$ and $ABC$ share angle $A$ and have $\\frac{AD}{AB}=\\frac{AE}{AC}=\\frac12$, so they are similar by SAS$\\sim$ with ratio $\\frac12$. Hence $DE=\\frac12BC$ and $\\angle ADE=\\angle ABC$, so $DE\\parallel BC$.",
        "**A shadow problem.** A $1.8\\ \\text{m}$ person casts a $2.4\\ \\text{m}$ shadow at the same moment a tree casts a $12\\ \\text{m}$ shadow. The sun's rays make equal angles, so the triangles are similar: $\\frac h{12}=\\frac{1.8}{2.4}$, giving $h=9\\ \\text{m}$.",
        "**Areas scale by $k^2$.** If a triangle's base and height are both multiplied by $k$, its area $\\frac12bh$ is multiplied by $k\\cdot k=k^2$. A triangle with sides $3$ times as long has $9$ times the area.",
        "**Why SSA is ambiguous.** With angle $A=30^\\circ$, side $b=10$ and side $a=7$, the circle of radius $7$ about the far vertex meets the base line in two points, giving two different triangles. So SSA does not guarantee congruence.",
      ],
      example: [
        "A map with scale $1:50{,}000$ shows two towns $4\\ \\text{cm}$ apart: the real distance is $4\\times50{,}000=200{,}000\\ \\text{cm}=2\\ \\text{km}$.",
        "A photograph enlarged by a factor of $3$ has $9$ times the area of the original.",
        "Triangles with sides $3,4,5$ and $6,8,10$ are similar by SSS$\\sim$ with scale factor $2$, and their areas are $6$ and $24$ (ratio $4$).",
      ],
      mistakes: [
        "Using AAA as a congruence criterion. Triangles with equal angles may be different sizes.",
        "Matching corresponding vertices in the wrong order when writing similarity statements.",
        "Scaling areas by $k$ instead of $k^2$, or volumes by $k$ instead of $k^3$.",
      ],
      formulas: [
        "congruence: SSS, SAS, ASA, AAS, HL",
        "similarity: AA, SAS$\\sim$, SSS$\\sim$",
        "length $\\times k$, area $\\times k^2$, volume $\\times k^3$",
        "midsegment $=\\frac12$ base, parallel to base",
        "right triangle altitude: $a^2=cx$, $b^2=cy$",
      ],
      deep: {
        intro: [
          "**Euclid's geometry.** Congruence and similarity are among the oldest ideas in mathematics, used by the Greeks to measure the height of pyramids and the size of the Earth.",
          "**Proof structure.** A geometric proof states what is given, what to prove, and a chain of reasons: definitions, postulates and previously proved theorems.",
          "**Everywhere.** Maps, models, blueprints, photographs and scaled drawings all use similarity.",
        ],
        key: [
          "**Parallel lines and similarity:** a line parallel to one side of a triangle cuts the other two sides proportionally (the basic proportionality theorem).",
          "**Angle bisector theorem:** an angle bisector divides the opposite side in the ratio of the adjacent sides.",
          "**Centroid:** the three medians meet at a point $\\frac23$ of the way from each vertex to the midpoint of the opposite side.",
        ],
        example: [
          "**Proportional division.** A line parallel to the base of a triangle cuts the left side $4$ and $6$ units from the top and bottom. The right side is cut in the same ratio $4:6$.",
          "**Angle bisector.** In a triangle with sides $6$ and $9$ meeting at a vertex, the bisector splits the opposite side of length $10$ into $4$ and $6$.",
          "**Scaling a model.** A model ship at scale $1:100$ has volume $\\frac1{1{,}000{,}000}$ of the real ship.",
        ],
        mistakes: [
          "Assuming a line that looks parallel is parallel without justification.",
          "Using the converse of a theorem without proving it.",
          "Forgetting that ratios of corresponding sides must be taken in the same order.",
        ],
        formulas: [
          "parallel to base $\\Rightarrow$ proportional division of sides",
          "angle bisector: $\\frac{BD}{DC}=\\frac{AB}{AC}$",
          "centroid divides medians $2:1$",
        ],
      },
      quiz: [
        mc("Basics", "Congruent figures have the same", "shape and size", ["shape only", "size only", "area only"], "One fits exactly on the other."),
        mc("Basics", "Similar triangles have", "equal angles and proportional sides", ["equal sides", "equal areas", "equal perimeters"], "Same shape, possibly different size."),
        mc("Key ideas", "If the scale factor is $k$, areas scale by", "$k^2$", ["$k$", "$k^3$", "$2k$"], "Area is two-dimensional."),
        mc("Key ideas", "The midsegment of a triangle is", "parallel to the third side and half its length", ["equal to the third side", "perpendicular to it", "twice its length"], "Joins two midpoints."),
        mc("Worked examples", "A $1.8\\ \\text{m}$ person has a $2.4\\ \\text{m}$ shadow and a tree has a $12\\ \\text{m}$ shadow. The tree is", "$9\\ \\text{m}$ tall", ["$6\\ \\text{m}$", "$12\\ \\text{m}$", "$16\\ \\text{m}$"], "$\\frac h{12}=\\frac{1.8}{2.4}$."),
        mc("Worked examples", "Triangles with sides $3,4,5$ and $6,8,10$ have area ratio", "$4$", ["$2$", "$8$", "$1$"], "$k=2$, so $k^2=4$."),
        mc("Worked examples", "A $1:50{,}000$ map shows $4\\ \\text{cm}$ between two towns. The real distance is", "$2\\ \\text{km}$", ["$200\\ \\text{m}$", "$20\\ \\text{km}$", "$4\\ \\text{km}$"], "$4\\times50{,}000\\ \\text{cm}$.", true),
        mc("Theory and proofs", "Base angles of an isosceles triangle are equal, proved with", "congruent triangles formed by the angle bisector (SAS)", ["the law of cosines", "the circle theorem", "area formulas"], "Then CPCTC."),
        mc("Theory and proofs", "The Pythagorean theorem can be proved using", "similar triangles from the altitude to the hypotenuse", ["the unit circle", "the quadratic formula", "parallel lines only"], "$a^2=cx$, $b^2=cy$."),
        mc("Theory and proofs", "SSA does not prove congruence because", "two different triangles can fit the data", ["sides cannot be measured", "angles are not equal", "it proves similarity instead"], "The ambiguous case.", true),
        mc("Common mistakes", "AAA proves", "similarity but not congruence", ["congruence", "nothing", "equal areas"], "Same shape, perhaps different size."),
        mc("Common mistakes", "If a triangle's sides are tripled, its area is multiplied by", "$9$", ["$3$", "$6$", "$27$"], "$3^2$."),
        mc("Common mistakes", "In similarity statements, you must match", "corresponding vertices in the same order", ["any vertices", "the longest sides only", "the area"], "Otherwise the ratios are wrong.", true),
        mc("Quick reference", "The congruence criterion for right triangles is", "HL (hypotenuse-leg)", ["AAA", "SSA", "AA"], "SSA works only in this special case."),
        mc("Quick reference", "Volumes scale by", "$k^3$", ["$k$", "$k^2$", "$3k$"], "Three dimensions."),
      ],
    },
    {
      id: "conditional-probability",
      subject: "Statistics",
      stage: "High school",
      title: "Conditional Probability and Independence",
      keywords: ["conditional probability", "independent events", "multiplication rule", "tree diagram", "two-way table", "monty hall", "dependent events", "bayes rule intuition", "probability without replacement", "joint probability", "p(a|b)"],
      intro: [
        "The **conditional probability** of $A$ given $B$ is the probability that $A$ happens when we already know $B$ happened: $P(A\\mid B)=\\dfrac{P(A\\cap B)}{P(B)}$ (with $P(B)>0$). Learning that $B$ occurred shrinks the sample space to $B$.",
        "Rearranging gives the **multiplication rule**: $P(A\\cap B)=P(B)\\,P(A\\mid B)$. For a sequence of events it lets us multiply probabilities along a **tree diagram**.",
        "Two events are **independent** if knowing one tells us nothing about the other: $P(A\\mid B)=P(A)$, equivalently $P(A\\cap B)=P(A)P(B)$. Otherwise they are **dependent**.",
      ],
      key: [
        "**Two-way tables:** conditional probability is a ratio within a row or column: if $120$ of $200$ students like pizza and $75$ of those $120$ also like salad, then $P(\\text{salad}\\mid\\text{pizza})=\\frac{75}{120}=0.625$.",
        "**Sampling without replacement** makes draws dependent: two aces in a row from a deck has probability $\\frac4{52}\\cdot\\frac3{51}=\\frac1{221}$. With replacement it is $\\left(\\frac1{13}\\right)^2=\\frac1{169}$.",
        "**Law of total probability:** $P(A)=P(A\\mid B)P(B)+P(A\\mid B^c)P(B^c)$.",
        "**Mutually exclusive is not independent.** If $A$ and $B$ cannot both happen and both are possible, then knowing $A$ happened makes $B$ impossible: they are dependent.",
        "**Order matters:** $P(A\\mid B)$ is generally not equal to $P(B\\mid A)$.",
      ],
      theory: [
        "**Bayes' theorem** reverses a conditional: $P(A\\mid B)=\\frac{P(B\\mid A)P(A)}{P(B)}$. It is the basis of updating beliefs in light of evidence.",
        "**Base rate neglect.** People often confuse $P(\\text{positive}\\mid\\text{disease})$ with $P(\\text{disease}\\mid\\text{positive})$, ignoring how rare the disease is.",
        "**Conditional independence.** Events can be dependent overall but independent once we condition on a third event, and vice versa.",
        "**Simpson's paradox.** A trend present in every subgroup can reverse when the groups are combined, because of different group sizes, a warning to condition carefully.",
      ],
      proofs: [
        "**The multiplication rule from the definition.** $P(A\\mid B)=\\frac{P(A\\cap B)}{P(B)}$, so multiplying by $P(B)$ gives $P(A\\cap B)=P(B)P(A\\mid B)$.",
        "**Independence and conditioning.** If $P(A\\cap B)=P(A)P(B)$ then $P(A\\mid B)=\\frac{P(A)P(B)}{P(B)}=P(A)$. Conversely, if $P(A\\mid B)=P(A)$ then multiplying by $P(B)$ gives the product rule. So the two definitions are equivalent.",
        "**Exclusive events are dependent.** If $A\\cap B=\\varnothing$ and $P(A),P(B)>0$, then $P(A\\cap B)=0\\ne P(A)P(B)$. So they cannot be independent.",
        "**Two children.** Among families with two children, assume each child is equally likely a boy or girl. Given that **at least one** is a boy, the possibilities BB, BG, GB are equally likely, so $P(\\text{both boys})=\\frac13$. Given that the **older** child is a boy, only BB and BG remain, so the probability is $\\frac12$.",
        "**The Monty Hall problem.** You pick door $1$; the host, who knows where the car is, opens a goat door. If you stay, you win only if your first pick was right: $\\frac13$. If you switch, you win whenever your first pick was wrong, probability $\\frac23$. Switching doubles your chances.",
        "**Cards without replacement.** $P(\\text{ace on 1st})=\\frac4{52}$ and, given that, $P(\\text{ace on 2nd})=\\frac3{51}$, so $P(\\text{two aces})=\\frac4{52}\\cdot\\frac3{51}=\\frac{12}{2652}=\\frac1{221}$.",
      ],
      example: [
        "In a class, $60\\%$ study French and $25\\%$ study French and Spanish. Then $P(\\text{Spanish}\\mid\\text{French})=\\frac{0.25}{0.60}\\approx0.417$.",
        "A bag has $3$ red and $2$ blue marbles. Drawing two without replacement, $P(\\text{both red})=\\frac35\\cdot\\frac24=\\frac3{10}$.",
        "A weather forecaster says that if it rains today, the chance of rain tomorrow is $70\\%$, but if not, it is $20\\%$. If $P(\\text{rain today})=0.4$, then $P(\\text{rain tomorrow})=0.7(0.4)+0.2(0.6)=0.40$.",
      ],
      mistakes: [
        "Treating mutually exclusive events as independent. They are strongly dependent.",
        "Confusing $P(A\\mid B)$ with $P(B\\mid A)$.",
        "Multiplying probabilities as if draws were independent when sampling without replacement.",
      ],
      formulas: [
        "$P(A\\mid B)=\\frac{P(A\\cap B)}{P(B)}$",
        "$P(A\\cap B)=P(B)P(A\\mid B)$",
        "independent: $P(A\\cap B)=P(A)P(B)$",
        "$P(A)=P(A\\mid B)P(B)+P(A\\mid B^c)P(B^c)$",
        "Bayes: $P(A\\mid B)=\\frac{P(B\\mid A)P(A)}{P(B)}$",
      ],
      deep: {
        intro: [
          "**Updating on information.** Conditional probability is how we reason when we learn something: it is the mathematics of evidence.",
          "**Tree diagrams** organize multi-step problems: each branch has a conditional probability, and a path's probability is the product along it.",
          "**Counterintuitive results.** Monty Hall, the two-children problem and the birthday paradox show that intuition about conditioning often fails.",
        ],
        key: [
          "**Reading a tree:** probabilities along the branches from one node sum to $1$, and the probability of a final outcome is the product along its path.",
          "**Testing independence in a table:** compare $P(A\\cap B)$ with $P(A)P(B)$, or check whether conditional rows have equal proportions.",
          "**Birthday problem:** in a group of $23$ people, the chance that two share a birthday exceeds $50\\%$.",
        ],
        example: [
          "**Tree.** A coin is flipped, then a die is rolled only if heads: $P(\\text{heads and }6)=\\frac12\\cdot\\frac16=\\frac1{12}$.",
          "**Table check.** If $P(A)=0.5$, $P(B)=0.4$ and $P(A\\cap B)=0.2$, then $A$ and $B$ are independent since $0.5\\times0.4=0.2$.",
          "**Birthday.** $P(\\text{no match among }23)=\\frac{365}{365}\\cdot\\frac{364}{365}\\cdots\\frac{343}{365}\\approx0.493$.",
        ],
        mistakes: [
          "Adding probabilities along a tree path instead of multiplying them.",
          "Concluding that events are independent from a single observed frequency without testing.",
          "Ignoring that a conditional probability depends on the information assumed.",
        ],
        formulas: [
          "tree: multiply along branches, add across paths",
          "birthday problem: $\\approx49.3\\%$ no match for $23$ people",
          "independence check: $P(A\\cap B)\\overset?=P(A)P(B)$",
        ],
      },
      quiz: [
        mc("Basics", "$P(A\\mid B)$ means the probability of $A$", "given that $B$ happened", ["and $B$", "or $B$", "instead of $B$"], "The sample space shrinks to $B$."),
        mc("Basics", "Independent events satisfy", "$P(A\\cap B)=P(A)P(B)$", ["$P(A\\cap B)=0$", "$P(A\\cup B)=1$", "$P(A)=P(B)$"], "Knowing one gives no information about the other."),
        mc("Key ideas", "Two aces in a row without replacement have probability", "$\\frac1{221}$", ["$\\frac1{169}$", "$\\frac1{13}$", "$\\frac2{52}$"], "$\\frac4{52}\\cdot\\frac3{51}$."),
        mc("Key ideas", "Mutually exclusive events with positive probability are", "dependent", ["independent", "equally likely", "certain"], "If one happens the other cannot."),
        mc("Worked examples", "If $60\\%$ study French and $25\\%$ study both, $P(\\text{Spanish}\\mid\\text{French})$ is about", "$0.417$", ["$0.25$", "$0.6$", "$0.15$"], "$\\frac{0.25}{0.60}$."),
        mc("Worked examples", "In the Monty Hall problem, switching wins with probability", "$\\frac23$", ["$\\frac13$", "$\\frac12$", "$1$"], "It wins whenever the first pick was wrong."),
        mc("Worked examples", "Given that a two-child family has at least one boy, the probability both are boys is", "$\\frac13$", ["$\\frac12$", "$\\frac14$", "$\\frac23$"], "BB, BG, GB.", true),
        mc("Theory and proofs", "$P(A\\mid B)=P(A)$ is equivalent to", "$P(A\\cap B)=P(A)P(B)$", ["$P(A)=P(B)$", "$P(A\\cap B)=0$", "$P(A)=1$"], "Multiply by $P(B)$."),
        mc("Theory and proofs", "Bayes' theorem lets us", "reverse a conditional probability", ["add independent events", "find a median", "count permutations"], "$P(A\\mid B)$ from $P(B\\mid A)$."),
        mc("Theory and proofs", "Simpson's paradox shows that a trend in every subgroup can", "reverse when the groups are combined", ["never occur", "always hold overall", "depend on the sample mean"], "Because of unequal group sizes.", true),
        mc("Common mistakes", "$P(A\\mid B)$ and $P(B\\mid A)$ are", "generally different", ["always equal", "always $0$", "always $1$"], "Order matters."),
        mc("Common mistakes", "Treating mutually exclusive events as independent is", "a mistake: they are dependent", ["correct", "correct for fair coins", "required"], "$P(A\\cap B)=0\\ne P(A)P(B)$."),
        mc("Common mistakes", "On a tree diagram, probabilities along one path are", "multiplied", ["added", "subtracted", "averaged"], "The multiplication rule.", true),
        mc("Quick reference", "The multiplication rule is", "$P(A\\cap B)=P(B)P(A\\mid B)$", ["$P(A\\cap B)=P(A)+P(B)$", "$P(A\\cap B)=P(A)/P(B)$", "$P(A\\cap B)=P(A\\mid B)$"], "From the definition."),
        mc("Quick reference", "In a group of $23$ people, the chance two share a birthday is", "just over $50\\%$", ["about $6\\%$", "about $1\\%$", "about $95\\%$"], "The birthday problem."),
      ],
    },
    {
      id: "sampling-design",
      subject: "Statistics",
      stage: "High school",
      title: "Sampling Methods and Study Design",
      keywords: ["sampling methods", "random sample", "stratified sample", "cluster sampling", "systematic sampling", "convenience sample", "sampling bias", "nonresponse bias", "observational study", "randomized experiment", "control group", "placebo", "double-blind", "confounding variable", "margin of error", "literary digest"],
      intro: [
        "Statistics uses a **sample** to learn about a **population**. The conclusions are only as good as the way the sample was chosen, which is why **sampling method** matters as much as the amount of data.",
        "A **simple random sample (SRS)** gives every possible group of $n$ individuals the same chance of being chosen. Other designs include **stratified** (random samples from each subgroup), **cluster** (randomly choose whole groups), **systematic** (every $k$th individual) and **convenience** (whoever is easy to reach, which is usually biased).",
        "**Bias** is a systematic tendency to favor some outcomes. Common sources are **selection bias** (some people are more likely to be chosen), **nonresponse bias** (selected people do not answer) and **response bias** (misleading questions or untruthful answers).",
      ],
      key: [
        "**Stratified sampling** guarantees that each subgroup is represented: with $600$ students in grades of $200,180,120,100$, a proportional sample of $60$ takes $20,18,12,10$.",
        "**Observational study:** researchers observe without assigning treatments. It can show association, but not cause, because of **confounding variables**.",
        "**Experiment:** researchers **assign** treatments. Good experiments use **random assignment**, a **control group**, and where possible **blinding** (subjects, and also experimenters in a **double-blind** study, do not know who gets what).",
        "**Placebo effect:** people may improve just from believing they are treated, which is why a placebo control is used.",
        "**Margin of error:** for a random sample of size $n$ the margin of error for a proportion is about $\\frac1{\\sqrt n}$ (at $95\\%$ confidence). A sample of $1000$ gives about $\\pm3\\%$.",
      ],
      theory: [
        "**Random selection helps generalize; random assignment helps establish cause.** Random sampling lets results apply to the population, and random assignment balances other variables across groups so differences can be attributed to the treatment.",
        "**Sample size cannot fix bias.** A larger biased sample is just a more precise wrong answer. Precision depends on $n$, accuracy on the design.",
        "**Sampling variability.** Different random samples give different results, and the spread of those results shrinks like $\\frac1{\\sqrt n}$.",
        "**Causation requires an experiment** (or very careful methods), because in observational data an unmeasured factor may explain both variables.",
      ],
      proofs: [
        "**Stratified allocation.** A school has $600$ students: $200,180,120,100$ in grades $9$ to $12$. A proportional sample of $60$ takes $\\frac{60}{600}=10\\%$ from each grade: $20,18,12,10$. Each grade is represented in proportion, which an SRS only achieves on average.",
        "**The Literary Digest failure (1936).** The magazine mailed $10$ million ballots and received about $2.4$ million, predicting that Alf Landon would beat Franklin Roosevelt. Roosevelt won by a landslide. The sample came from telephone and car owner lists, which in the Depression favored wealthier voters (selection bias), and only about $24\\%$ responded (nonresponse bias). Gallup used a much smaller, better-designed sample and predicted correctly.",
        "**Margin of error.** The standard deviation of a sample proportion is $\\sqrt{\\frac{p(1-p)}n}$, which is at most $\\frac{1}{2\\sqrt n}$. At $95\\%$ confidence we use about $2$ standard deviations, giving a margin of $\\frac1{\\sqrt n}$. For $n=1000$ that is $\\frac1{31.6}\\approx3.2\\%$, and quadrupling $n$ halves it.",
        "**Why randomization controls confounding.** Suppose a vitamin study assigns volunteers who feel healthier to the vitamin group. Health habits then differ between groups and could explain results. Random assignment makes the groups alike in health habits (and in factors nobody thought of), on average, so a difference in outcome can be attributed to the vitamin.",
        "**Blinding.** If participants know they got the real drug, expectations can change reports of pain (the placebo effect), and if doctors know, they may unconsciously treat patients differently or judge outcomes differently. A double-blind design removes both sources of bias.",
        "**Observational data and confounding.** Ice cream sales and drowning deaths are positively associated. Hot weather causes both, so the association does not mean ice cream causes drowning. Only a randomized experiment (or careful adjustment) can separate such effects.",
      ],
      example: [
        "A radio station asks listeners to call in about a new law. The sample is self-selected and unrepresentative: a voluntary response bias.",
        "A pharmaceutical company randomly assigns $200$ patients to a new drug or an identical-looking sugar pill, and neither patients nor evaluating doctors know who got which: a randomized, double-blind, placebo-controlled experiment.",
        "A city surveys residents of $20$ randomly chosen neighborhoods by interviewing every household in them: cluster sampling.",
      ],
      mistakes: [
        "Believing a very large sample is automatically good. A large biased sample is still biased.",
        "Concluding that an observational association shows that one variable causes the other.",
        "Mixing up random sampling (how people are chosen) and random assignment (how they are placed in groups).",
      ],
      formulas: [
        "SRS: every group of size $n$ equally likely",
        "stratified: sample each subgroup (proportionally)",
        "margin of error $\\approx\\frac1{\\sqrt n}$ (for a proportion, 95%)",
        "random sampling $\\to$ generalize; random assignment $\\to$ cause",
        "double-blind: neither subjects nor evaluators know the treatment",
      ],
      deep: {
        intro: [
          "**Good data first.** No analysis can rescue a badly designed study; the design determines what conclusions are possible.",
          "**Surveys today.** Modern polls use random digit dialing, online panels and statistical weighting to correct for who responds.",
          "**Ethics.** Experiments on people need informed consent and must balance the benefit of knowledge against risk.",
        ],
        key: [
          "**Blocking:** group similar subjects (by age, say) and randomize within each block to remove that variation from the comparison.",
          "**Matched pairs design:** pair similar subjects or use the same subject twice, and randomize the order of treatments.",
          "**Replication:** repeating an experiment with enough subjects reduces the chance that results are due to luck.",
        ],
        example: [
          "**Blocking.** A fertilizer test on a field with a sunny and a shady side randomizes treatments within each side.",
          "**Matched pairs.** Testing two shoe types by giving each runner one of each (left and right randomly assigned).",
          "**Replication.** An effect seen in $5$ patients may be chance; seen in $500$ randomly assigned patients it is much more convincing.",
        ],
        mistakes: [
          "Using a convenience sample and generalizing to the whole population.",
          "Forgetting that the order of treatments can matter in matched designs.",
          "Calling an experiment \"blind\" when only the subjects, not the evaluators, are blinded.",
        ],
        formulas: [
          "blocking: randomize within blocks",
          "matched pairs: randomize order or assignment within pairs",
          "replication: more subjects reduce chance effects",
        ],
      },
      quiz: [
        mc("Basics", "In a simple random sample every possible group of size $n$ has", "the same chance of being chosen", ["a chance proportional to its size", "no chance", "a better chance if volunteers"], "That is the definition."),
        mc("Basics", "Bias is", "a systematic tendency to favor some outcomes", ["random error", "a large sample", "a small margin of error"], "More data does not fix it."),
        mc("Key ideas", "A proportional stratified sample of $60$ from grades of $200,180,120,100$ takes", "$20,18,12,10$", ["$15$ from each", "$60$ from one grade", "$30,30,0,0$"], "$10\\%$ of each."),
        mc("Key ideas", "A double-blind experiment means", "neither subjects nor evaluators know who gets which treatment", ["only subjects know", "only evaluators know", "no one is treated"], "It controls expectation effects."),
        mc("Worked examples", "A radio call-in poll is an example of", "voluntary response bias", ["a stratified sample", "random assignment", "a double-blind trial"], "Self-selected respondents."),
        mc("Worked examples", "A sample of $1000$ has margin of error about", "$3\\%$", ["$0.3\\%$", "$30\\%$", "$10\\%$"], "$\\frac1{\\sqrt{1000}}$."),
        mc("Worked examples", "Surveying every household in $20$ randomly chosen neighborhoods is", "cluster sampling", ["stratified sampling", "convenience sampling", "systematic sampling"], "Whole groups are chosen.", true),
        mc("Theory and proofs", "Random assignment helps establish", "cause and effect", ["population averages", "the margin of error", "a representative sample"], "It balances other variables."),
        mc("Theory and proofs", "The Literary Digest's $1936$ poll failed because of", "selection and nonresponse bias", ["too small a sample", "random errors", "double blinding"], "Wealthier voters, only $24\\%$ responded."),
        mc("Theory and proofs", "Quadrupling the sample size changes the margin of error by a factor of", "$\\frac12$", ["$\\frac14$", "$2$", "$4$"], "It scales as $\\frac1{\\sqrt n}$.", true),
        mc("Common mistakes", "A larger biased sample is", "still biased", ["unbiased", "more accurate", "a stratified sample"], "Precision is not accuracy."),
        mc("Common mistakes", "An observational study showing that coffee drinkers live longer proves", "association only, not that coffee causes it", ["that coffee causes it", "nothing at all", "that tea is worse"], "Confounding is possible."),
        mc("Common mistakes", "Random sampling and random assignment are", "different: one picks subjects, the other places them in groups", ["the same thing", "both about causation", "both about margins of error"], "They serve different goals.", true),
        mc("Quick reference", "A placebo group helps control", "the placebo effect", ["sampling bias", "nonresponse", "the margin of error"], "People improve from believing they are treated."),
        mc("Quick reference", "Systematic sampling selects", "every $k$th individual from a list", ["a random subgroup", "volunteers", "all individuals"], "A fixed interval with a random start."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const diffSquares = (() => {
    const a = 100, b = 40, ox = 30, oy = 40;
    return FG.svg(
      text(250, 20, "a² − b² = (a − b)(a + b)", label("fg-ta", "middle", 14)) +
      rect(ox, oy, a, a, "fg-fill-a", 0) + rect(ox + a - b, oy + a - b, b, b, "fg-box", 0) + text(ox + 38, oy + 40, "a²", label("fg-t", "middle", 16)) + text(ox + a - b / 2, oy + a - b / 2 + 4, "b²", label("fg-tb", "middle", 12)) + text(ox + a / 2, oy + a + 18, "a square minus a corner square", label("fg-tm", "middle", 10)) +
      arrow(150, 100, 190, 100, "fg-ink") +
      rect(210, oy + 20, a, a - b, "fg-fill-b", 0) + rect(210 + a, oy + 20, b, a - b, "fg-fill-c", 0) + text(210 + a / 2, oy + 54, "a × (a − b)", label("fg-t", "middle", 11)) + text(210 + a + b / 2, oy + 54, "b", label("fg-t", "middle", 11)) +
      line(210, oy + 14, 210 + a + b, oy + 14, "fg-ink") + text(210 + (a + b) / 2, oy + 8, "width a + b", label("fg-tb", "middle", 11)) + text(210 + a + b + 8, oy + 54, "height a − b", label("fg-tb", "start", 11)) +
      text(300, oy + a + 18, "the L-shape (a² − b²) becomes one rectangle", label("fg-tm", "middle", 10)),
      "A square of side a with a smaller square of side b removed from a corner, rearranged into a rectangle with sides a minus b and a plus b", { w: 500, h: 180 });
  })();
  const areaModel = (() => {
    const cells = [["x²", 60, 40, "fg-fill-a"], ["3x", 60 + 86, 40, "fg-fill-b"], ["2x", 60, 40 + 66, "fg-fill-b"], ["6", 60 + 86, 40 + 66, "fg-fill-c"]];
    let inner = text(250, 20, "(x + 2)(x + 3) = x² + 5x + 6", label("fg-ta", "middle", 14));
    cells.forEach(([t, x, y, cls], i) => { const w = i % 2 === 0 ? 80 : 60, h = i < 2 ? 60 : 40; inner += rect(x, y, i % 2 === 0 ? 80 : 60, i < 2 ? 60 : 40, cls, 0) + text(x + (i % 2 === 0 ? 40 : 30), y + (i < 2 ? 36 : 26), t, label("fg-t", "middle", 14)); });
    inner += text(100, 34, "x", label("fg-tb", "middle", 12)) + text(176, 34, "3", label("fg-tb", "middle", 12)) + text(48, 74, "x", label("fg-tb", "end", 12)) + text(48, 130, "2", label("fg-tb", "end", 12));
    inner += text(300, 70, "Each region is a product:", label("fg-t", "start", 12)) + text(300, 90, "x·x, x·3, 2·x, 2·3.", label("fg-t", "start", 12)) + text(300, 120, "Add the areas to expand;", label("fg-tb", "start", 12)) + text(300, 138, "read them backwards to factor.", label("fg-tb", "start", 12));
    return FG.svg(inner, "An area model of the product x plus two times x plus three, split into regions x squared, three x, two x and six", { w: 520, h: 190 });
  })();
  FIGURES["factoring"] = [
    { section: "Key ideas", caption: "The difference of squares as a picture: cut off the corner square and rearrange.", svg: diffSquares },
    { section: "Worked examples", caption: "An area model shows why (x + 2)(x + 3) = x² + 5x + 6, and how to factor backwards.", svg: areaModel },
  ];

  const recip = (() => {
    const c = chart({ x: [-3, 7], y: [-6, 6], pad: { l: 36, r: 16, t: 24, b: 36 } });
    return c.wrap(c.axes({ xticks: [[0], [2], [4], [6]], yticks: [[-4], [-2], [2], [4]] }) + c.line(2, -6, 2, 6, "fg-b", true) + c.line(-3, 0, 7, 0, "fg-c", true) + c.curve((x) => 1 / (x - 2), "fg-a", { from: -3, to: 1.8 }) + c.curve((x) => 1 / (x - 2), "fg-a", { from: 2.2, to: 7 }) +
      c.text(2.15, 5.3, "vertical asymptote x = 2", label("fg-tb", "start", 11)) + c.text(3.5, 0.8, "horizontal asymptote y = 0", label("fg-tc", "start", 11)) + c.text(-2.8, -5.2, "f(x) = 1/(x − 2)", label("fg-ta", "start", 12)),
      "The graph of one over x minus two with the vertical asymptote at x equals two and the horizontal asymptote y equals zero");
  })();
  const slant = (() => {
    const c = chart({ x: [-4, 7], y: [-8, 10], pad: { l: 36, r: 16, t: 24, b: 36 } });
    const f = (x) => (x * x + 1) / (x - 1);
    return c.wrap(c.axes({ xticks: [[-2], [2], [4], [6]], yticks: [[-5], [5]] }) + c.line(1, -8, 1, 10, "fg-b", true) + c.line(-4, -3, 7, 8, "fg-c", true) + c.curve(f, "fg-a", { from: -4, to: 0.75 }) + c.curve(f, "fg-a", { from: 1.3, to: 7 }) +
      c.text(1.15, 9.2, "x = 1", label("fg-tb", "start", 11)) + c.text(-3.8, -5.6, "slant asymptote y = x + 1", label("fg-tc", "start", 11)) + c.text(3.2, 3, "f(x) = (x² + 1)/(x − 1)", label("fg-ta", "start", 11)),
      "The graph of x squared plus one over x minus one with the vertical asymptote x equals one and the slant asymptote y equals x plus one");
  })();
  FIGURES["rational-functions"] = [
    { section: "Key ideas", caption: "A vertical asymptote at x = 2 and a horizontal asymptote at y = 0.", svg: recip },
    { section: "Worked examples", caption: "When the numerator's degree is one more than the denominator's, the graph hugs a slant line.", svg: slant },
  ];

  const sumFormula = (() => {
    const cx = 140, cy = 130, R = 100;
    const A = (35 * Math.PI) / 180, B = (-20 * Math.PI) / 180;
    const P = [cx + R * Math.cos(A), cy - R * Math.sin(A)], Q = [cx + R * Math.cos(B), cy - R * Math.sin(B)];
    const arc = (a0, a1, r) => { const pts = []; for (let t = a0; t <= a1; t += 0.05) pts.push([cx + r * Math.cos(t), cy - r * Math.sin(t)]); return path(`M ${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L ")}`, "fg-b"); };
    return FG.svg(
      line(20, cy, 260, cy, "fg-axis") + line(cx, 20, cx, 240, "fg-axis") + circle(cx, cy, R, "fg-grid") + line(cx, cy, P[0], P[1], "fg-a") + line(cx, cy, Q[0], Q[1], "fg-a") + line(P[0], P[1], Q[0], Q[1], "fg-c") + circle(P[0], P[1], 4, "fg-dot") + circle(Q[0], Q[1], 4, "fg-dot") + arc(B, A, 34) +
      text(P[0] + 8, P[1] - 4, "P", label("fg-ta", "start", 14)) + text(Q[0] + 8, Q[1] + 14, "Q", label("fg-ta", "start", 14)) + text(cx + 38, cy - 8, "A − B", label("fg-tb", "start", 11)) +
      text(300, 40, "P = (cos A, sin A),  Q = (cos B, sin B)", label("fg-t", "start", 11)) + text(300, 66, "Distance PQ is unchanged by rotating:", label("fg-t", "start", 11)) + text(300, 80, "PQ² = 2 − 2 cos(A − B)", label("fg-tb", "start", 13)) + text(300, 110, "Expanding the coordinates:", label("fg-t", "start", 11)) + text(300, 130, "PQ² = 2 − 2(cos A cos B + sin A sin B)", label("fg-tb", "start", 11)) + text(300, 160, "So cos(A − B) =", label("fg-t", "start", 12)) + text(300, 180, "cos A cos B + sin A sin B", label("fg-tc", "start", 12)),
      "Two points on the unit circle at angles A and B with the chord between them, used to derive the cosine difference formula", { w: 600, h: 250 });
  })();
  const identityMap = (() => {
    const rows = [["Pythagorean", "sin²θ + cos²θ = 1", "fg-fill-a"], ["Double angle", "sin 2θ = 2 sin θ cos θ;  cos 2θ = 2cos²θ − 1", "fg-fill-b"], ["Sum / difference", "sin(A ± B) = sin A cos B ± cos A sin B", "fg-fill-c"], ["Half angle", "sin²θ = (1 − cos 2θ)/2;  cos²θ = (1 + cos 2θ)/2", "fg-fill-d"], ["Tangent", "tan(A + B) = (tan A + tan B)/(1 − tan A tan B)", "fg-fill-a"]];
    let inner = text(250, 20, "The identity toolkit", label("fg-ta", "middle", 14));
    rows.forEach(([n, f, cls], i) => { const y = 32 + i * 38; inner += rect(14, y, 112, 30, cls, 6) + text(70, y + 20, n, label("fg-t", "middle", 11)) + text(138, y + 20, f, label("fg-tb", "start", 11)); });
    return FG.svg(inner, "A list of key trigonometric identity families with a formula for each", { w: 520, h: 230 });
  })();
  FIGURES["trig-identities"] = [
    { section: "Key ideas", caption: "Chord distance on the unit circle gives the cosine difference formula.", svg: sumFormula },
    { section: "Worked examples", caption: "The main families of identities to know.", svg: identityMap },
  ];

  const similarTri = (() => {
    const T = (x, y, k, cls) => poly([[x, y], [x + 100 * k, y], [x + 40 * k, y - 70 * k]], cls);
    return FG.svg(
      text(270, 20, "Similar triangles: same angles, sides in ratio k", label("fg-ta", "middle", 14)) +
      T(40, 200, 1, "fg-fill-a") + T(170, 200, 2, "fg-fill-b") +
      text(90, 218, "3", label("fg-t", "middle", 12)) + text(270, 218, "6", label("fg-t", "middle", 12)) + text(46, 160, "5", label("fg-t", "middle", 11)) + text(190, 140, "10", label("fg-t", "middle", 11)) +
      text(410, 90, "k = 2", label("fg-tb", "start", 15)) + text(410, 118, "lengths × 2", label("fg-t", "start", 12)) + text(410, 138, "areas × 4", label("fg-tb", "start", 12)) + text(410, 158, "volumes × 8", label("fg-tc", "start", 12)),
      "Two similar triangles with the second twice as large as the first, with the scale factor effects on lengths, areas and volumes", { w: 540, h: 232 });
  })();
  const altitude = (() => {
    const A = [40, 170], B = [300, 170], Fx = 100, C = [Fx, 170 - Math.sqrt(60 * 200)];
    return FG.svg(
      poly([A, B, C], "fg-fill-a") + line(C[0], C[1], Fx, 170, "fg-b", true) + poly([[Fx - 8, 170], [Fx - 8, 162], [Fx, 162], [Fx, 170]], "fg-ink") + poly([[C[0] - 8, C[1] + 7], [C[0], C[1] + 15], [C[0] + 8, C[1] + 7], [C[0], C[1]]], "fg-ink") +
      text(A[0] - 8, A[1] + 6, "A", label("fg-tb", "end", 13)) + text(B[0] + 8, B[1] + 6, "B", label("fg-tb", "start", 13)) + text(C[0] - 8, C[1] - 4, "C", label("fg-tb", "end", 13)) +
      text(70, 186, "y", label("fg-ta", "middle", 12)) + text(200, 186, "x", label("fg-ta", "middle", 12)) + text(170, 204, "hypotenuse c = x + y", label("fg-tc", "middle", 12)) + text(C[0] - 4, 130, "h", label("fg-tb", "end", 12)) + text(52, 110, "b", label("fg-t", "middle", 12)) + text(212, 110, "a", label("fg-t", "middle", 12)) +
      text(335, 56, "Altitude to the hypotenuse", label("fg-t", "start", 11)) + text(335, 72, "makes three similar triangles.", label("fg-t", "start", 11)) + text(335, 100, "a² = c·x,  b² = c·y", label("fg-tb", "start", 13)) + text(335, 124, "Add: a² + b² = c(x + y) = c²", label("fg-tc", "start", 12)),
      "A right triangle with the right angle at C and the altitude drawn to the hypotenuse, splitting it into segments x and y and creating three similar triangles used to prove the Pythagorean theorem", { w: 580, h: 216 });
  })();
  FIGURES["congruence-similarity"] = [
    { section: "Key ideas", caption: "Scale by k: lengths × k, areas × k², volumes × k³.", svg: similarTri },
    { section: "Worked examples", caption: "Similar triangles inside a right triangle prove the Pythagorean theorem.", svg: altitude },
  ];

  const treeDraw = (() => {
    const node = (x, y, t, cls) => rect(x - 26, y - 14, 52, 28, cls, 8) + text(x, y + 5, t, label("fg-t", "middle", 12));
    return FG.svg(
      text(260, 18, "Two cards without replacement", label("fg-ta", "middle", 14)) +
      node(40, 110, "start", "fg-fill-d") + line(66, 100, 168, 56, "fg-ink") + line(66, 120, 168, 164, "fg-ink") + text(98, 70, "4/52", label("fg-tb", "middle", 11)) + text(98, 160, "48/52", label("fg-tb", "middle", 11)) +
      node(194, 56, "Ace", "fg-fill-a") + node(194, 164, "Not ace", "fg-fill-b") + line(220, 48, 330, 30, "fg-ink") + line(220, 64, 330, 84, "fg-ink") + text(270, 34, "3/51", label("fg-tb", "middle", 11)) + text(270, 90, "48/51", label("fg-tb", "middle", 11)) +
      node(356, 30, "Ace", "fg-fill-c") + node(356, 84, "Not ace", "fg-fill-b") + text(420, 34, "4/52 · 3/51 = 1/221", label("fg-tc", "start", 11)) + text(420, 88, "4/52 · 48/51", label("fg-tm", "start", 10)) +
      text(260, 210, "Multiply along a path; the second probability is conditional on the first card.", label("fg-t", "middle", 11)),
      "A tree diagram for drawing two cards without replacement, with branch probabilities four fifty-seconds and three fifty-firsts for two aces", { w: 560, h: 226 });
  })();
  const montyHall = (() => {
    const row = (y, t, a, b, cls) => rect(20, y, 130, 40, cls, 8) + text(85, y + 25, t, label("fg-t", "middle", 12)) + text(162, y + 17, a, label("fg-tb", "start", 11)) + text(162, y + 33, b, label("fg-tm", "start", 10));
    return FG.svg(
      text(260, 18, "Monty Hall: why switching wins 2/3 of the time", label("fg-ta", "middle", 13)) +
      row(32, "You pick the car", "probability 1/3", "switching loses, staying wins", "fg-fill-b") + row(84, "You pick a goat", "probability 2/3", "host must reveal the other goat, so switching wins", "fg-fill-c") +
      text(260, 160, "Stay: win 1/3.   Switch: win 2/3.", label("fg-tb", "middle", 14)) + text(260, 184, "The host's choice adds information: he never reveals the car.", label("fg-t", "middle", 11)),
      "Two cases for the Monty Hall problem: the first pick is the car with probability one third, or a goat with probability two thirds, and switching wins in the second case", { w: 560, h: 200 });
  })();
  FIGURES["conditional-probability"] = [
    { section: "Key ideas", caption: "A tree diagram for dependent draws: the second branch uses a conditional probability.", svg: treeDraw },
    { section: "Worked examples", caption: "Switching wins whenever your first pick was wrong, which has probability 2/3.", svg: montyHall },
  ];

  const sampleTypes = (() => {
    const dots = (x0, y0, picked, cls) => { let s = ""; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) s += circle(x0 + j * 16, y0 + i * 16, 4.5, picked(i, j) ? "fg-dot" : "fg-grid"); return s; };
    return FG.svg(
      text(260, 18, "Four ways to sample from a population of 16", label("fg-ta", "middle", 14)) +
      dots(40, 50, (i, j) => (i * 4 + j) % 5 === 0 || (i === 2 && j === 3), "") + text(64, 130, "Simple random", label("fg-t", "middle", 11)) +
      dots(160, 50, (i, j) => j === (i % 4) || false, "") + text(184, 130, "Stratified (each row)", label("fg-t", "middle", 11)) +
      dots(280, 50, (i, j) => i === 1 || i === 3, "") + text(304, 130, "Cluster (whole rows)", label("fg-t", "middle", 11)) +
      dots(400, 50, (i, j) => (i * 4 + j) % 4 === 0, "") + text(424, 130, "Systematic (every 4th)", label("fg-t", "middle", 11)) +
      text(260, 170, "Orange dots are the people chosen.", label("fg-tb", "middle", 11)) + text(260, 192, "Convenience samples (whoever is easy to reach) are usually biased.", label("fg-tm", "middle", 11)),
      "Four 4 by 4 grids of dots showing which individuals are chosen in simple random, stratified, cluster and systematic sampling", { w: 520, h: 206 });
  })();
  const experimentFlow = (() => {
    const box = (x, y, w, t, cls) => rect(x, y, w, 34, cls, 8) + text(x + w / 2, y + 21, t, label("fg-t", "middle", 11));
    return FG.svg(
      text(260, 18, "A randomized controlled experiment", label("fg-ta", "middle", 14)) +
      box(190, 30, 140, "Volunteers", "fg-fill-d") + arrow(260, 64, 140, 88, "fg-ink") + arrow(260, 64, 380, 88, "fg-ink") + text(260, 82, "random assignment", label("fg-tb", "middle", 10)) +
      box(60, 90, 160, "Treatment group", "fg-fill-a") + box(300, 90, 160, "Control group (placebo)", "fg-fill-b") + arrow(140, 124, 140, 150, "fg-ink") + arrow(380, 124, 380, 150, "fg-ink") +
      box(60, 152, 160, "Measure outcome", "fg-fill-c") + box(300, 152, 160, "Measure outcome", "fg-fill-c") +
      text(260, 214, "Compare the groups: any difference can be attributed to the treatment.", label("fg-t", "middle", 11)),
      "A flow chart of a randomized controlled experiment in which volunteers are randomly assigned to treatment or control groups and outcomes are compared", { w: 520, h: 228 });
  })();
  FIGURES["sampling-design"] = [
    { section: "Key ideas", caption: "Different ways of choosing a sample; each aims to be representative.", svg: sampleTypes },
    { section: "Worked examples", caption: "Random assignment to treatment and control lets us attribute differences to the treatment.", svg: experimentFlow },
  ];
})();
