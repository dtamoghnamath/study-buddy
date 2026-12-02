// Free-response questions for guides added after the first library (batch 71: mathematics, high school, Algebra II completion).

(() => {
  Object.assign(FREE_RESPONSE, {
    "conic-sections-circle-parabola-ellipse-hyperbola": [
      fr(
        "(a) Put $x^2+y^2-6x+4y-12=0$ in standard form and give its center and radius. (b) For $\\frac{x^2}{25}+\\frac{y^2}9=1$ find the foci, eccentricity and area. (c) Verify the sum-of-distances property at $(4,\\frac95)$. (d) What does the sign of $B^2-4AC$ tell you?",
        "**(a)** $(x-3)^2+(y+2)^2=25$: center $(3,-2)$, radius $5$.",
        "**(b)** $a=5$, $b=3$, $c=\\sqrt{25-9}=4$: foci $(\\pm4,0)$, $e=\\frac45=0.8$, area $\\pi ab=15\\pi$.",
        "**(c)** Distance to $(4,0)$ is $1.8$; to $(-4,0)$ is $\\sqrt{64+3.24}=8.2$; the sum is $10=2a$.",
        "**(d)** Negative: ellipse (or circle); zero: parabola; positive: hyperbola.",
      ),
      fr(
        "(a) For $\\frac{x^2}9-\\frac{y^2}{16}=1$ find the foci and asymptotes and say why the curve approaches the asymptotes. (b) For $y^2=8x$ find the focus and directrix and check a point. (c) Classify $4x^2+9y^2=36$, $x^2-y^2=4$ and $y=x^2-4x$.",
        "**(a)** $c=\\sqrt{9+16}=5$, foci $(\\pm5,0)$; asymptotes $y=\\pm\\frac43x$. For large $|x|$ the $1$ is negligible so $\\frac{y^2}{16}\\approx\\frac{x^2}9$.",
        "**(b)** $4p=8$, $p=2$: focus $(2,0)$, directrix $x=-2$. The point $(2,4)$ is $4$ from the focus and $4$ from the directrix.",
        "**(c)** Ellipse ($\\frac{x^2}9+\\frac{y^2}4=1$); hyperbola (opposite signs); parabola (only one squared term).",
      ),
    ],
    "complex-numbers-imaginary-unit-complex-plane-quadratics": [
      fr(
        "Compute: (a) $(3+2i)+(1-4i)$ and $(3+2i)(1-4i)$. (b) $\\frac{5+i}{2-i}$. (c) $|3+4i|$. (d) $i^{23}$.",
        "**(a)** $4-2i$; $3-12i+2i-8i^2=11-10i$.",
        "**(b)** $\\frac{(5+i)(2+i)}{5}=\\frac{9+7i}5$.",
        "**(c)** $\\sqrt{9+16}=5$.",
        "**(d)** $23=4\\cdot5+3$, so $i^{23}=i^3=-i$.",
      ),
      fr(
        "(a) Solve $x^2+2x+5=0$ and check one root. (b) Why do the roots of a real quadratic with negative discriminant come in conjugate pairs? (c) What does multiplying by $i$ do geometrically? (d) Why is $\\sqrt{-1}\\cdot\\sqrt{-1}\\neq1$?",
        "**(a)** Discriminant $-16$, $x=-1\\pm2i$. Check $-1+2i$: $1-4i-4-2+4i+5=0$.",
        "**(b)** $x=\\frac{-b}{2a}\\pm\\frac{\\sqrt{4ac-b^2}}{2a}i$: the two roots differ only in the sign of the imaginary part.",
        "**(c)** It rotates a point a quarter turn counterclockwise: $a+bi\\mapsto-b+ai$.",
        "**(d)** $\\sqrt{-1}\\cdot\\sqrt{-1}=i\\cdot i=-1$; the rule $\\sqrt a\\sqrt b=\\sqrt{ab}$ needs non-negative $a,b$.",
      ),
    ],
    "systems-of-nonlinear-equations-substitution-elimination-intersections": [
      fr(
        "Solve: (a) $y=x^2-1$, $y=x+1$. (b) $x^2+y^2=25$, $y=x+1$. (c) $x^2+y^2=13$, $x^2-y^2=5$. Check one solution of each.",
        "**(a)** $x^2-x-2=0$, $x=2,-1$: $(2,3)$ and $(-1,0)$.",
        "**(b)** $x^2+x-12=0$, $x=3,-4$: $(3,4)$ and $(-4,-3)$ (check $9+16=25$).",
        "**(c)** Adding: $x^2=9$; subtracting: $y^2=4$; four solutions $(\\pm3,\\pm2)$.",
      ),
      fr(
        "(a) Solve $xy=12$, $x+y=7$ and explain why $(3,-4)$ fails. (b) For which $c$ is $y=2x+c$ tangent to $x^2+y^2=5$? (c) How does the discriminant count intersections? (d) A rectangle has diagonal $5$ and area $12$: find its sides.",
        "**(a)** $x^2-7x+12=0$, $x=3,4$: $(3,4)$ and $(4,3)$. $(3,-4)$ gives $xy=-12$.",
        "**(b)** $5x^2+4cx+c^2-5=0$ has discriminant $100-4c^2=0$, so $c=\\pm5$.",
        "**(c)** Positive: two intersections; zero: one (tangent); negative: none.",
        "**(d)** $(x+y)^2=25+24=49$, so $x+y=7$ with $xy=12$: sides $3$ and $4$.",
      ),
    ],
  });
})();
