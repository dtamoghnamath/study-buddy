// Built-in topics: functions, polynomials, complex numbers, vectors, Taylor series (with diagrams).
(() => {
  const { chart, text, line, arrow, circle, rect, poly, path } = FG;
  const PI = Math.PI;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "functions-transformations",
      subject: "Mathematics",
      stage: "High school",
      title: "Functions, Transformations and Inverses",
      keywords: ["function", "functions", "domain", "range", "transformations", "graph transformations", "inverse function", "composition", "composite functions", "one-to-one", "even and odd functions", "function notation", "vertical line test"],
      intro: [
        "A **function** assigns each input exactly one output. We write $y=f(x)$. The **domain** is the set of allowed inputs and the **range** is the set of outputs.",
        "The **vertical line test**: a graph is a function exactly when no vertical line crosses it more than once.",
        "A **transformation** changes a graph by shifting, stretching, or reflecting it. Knowing a few basic graphs and the transformation rules lets you sketch many functions quickly.",
      ],
      key: [
        "**Shifts:** $f(x)+k$ moves the graph up $k$ units, and $f(x-h)$ moves it right $h$ units.",
        "**Stretches and reflections:** $a\\,f(x)$ stretches vertically by $|a|$ (and flips over the $x$-axis if $a<0$). $f(-x)$ reflects across the $y$-axis. $f(bx)$ compresses horizontally by a factor of $b$.",
        "**Composition:** $(f\\circ g)(x)=f(g(x))$ means apply $g$ first, then $f$.",
        "**Inverse:** $f^{-1}$ undoes $f$, so $f^{-1}(f(x))=x$. Its graph is the reflection of $f$ across the line $y=x$.",
        "A function has an inverse only if it is **one-to-one** (it passes the horizontal line test).",
      ],
      theory: [
        "**Formal definition.** A function from $A$ to $B$ is a rule sending every element of $A$ to exactly one element of $B$, which can be viewed as a set of ordered pairs $(x,f(x))$.",
        "**Injective, surjective, bijective.** One-to-one means different inputs give different outputs. Onto means every element of the target is hit. A bijection is both, and exactly the bijections have inverses.",
        "**Even and odd.** $f$ is even if $f(-x)=f(x)$ (symmetric about the $y$-axis) and odd if $f(-x)=-f(x)$ (symmetric about the origin).",
        "**Composition is associative but not commutative:** $f\\circ g$ and $g\\circ f$ usually differ.",
      ],
      proofs: [
        "**The graph of an inverse is a reflection.** If $(a,b)$ is on the graph of $f$, then $f(a)=b$, so $f^{-1}(b)=a$ and $(b,a)$ is on the graph of $f^{-1}$. Swapping coordinates reflects a point across $y=x$.",
        "**Inverse of a composition.** $(f\\circ g)^{-1}=g^{-1}\\circ f^{-1}$. Check: $(f\\circ g)\\big(g^{-1}(f^{-1}(y))\\big)=f\\big(g(g^{-1}(f^{-1}(y)))\\big)=f(f^{-1}(y))=y$.",
        "**Every function splits into even and odd parts.**",
        "$$f(x)=\\underbrace{\\frac{f(x)+f(-x)}{2}}_{\\text{even}}+\\underbrace{\\frac{f(x)-f(-x)}{2}}_{\\text{odd}}$$",
        "**A strictly increasing function is one-to-one.** If $x_1<x_2$ then $f(x_1)<f(x_2)$, so $f(x_1)\\neq f(x_2)$. Hence it passes the horizontal line test and has an inverse.",
        "**Order of transformations matters.** For $y=2f(x-1)+3$, first shift right $1$, then stretch vertically by $2$, then shift up $3$. Shifting up before stretching would give $2\\big(f(x-1)+3\\big)$ instead.",
      ],
      example: [
        "The graph of $y=(x-2)^2+1$ is the parabola $y=x^2$ shifted right $2$ and up $1$, so its vertex is $(2,1)$.",
        "The domain of $f(x)=\\sqrt{x-3}$ is $x\\ge3$, because the square root needs a nonnegative input.",
        "To invert $f(x)=2x+3$, solve $y=2x+3$ for $x$: $f^{-1}(x)=\\frac{x-3}{2}$.",
      ],
      mistakes: [
        "Shifting the wrong way: $f(x-2)$ moves the graph right, not left.",
        "Thinking $f^{-1}(x)$ means $\\frac{1}{f(x)}$. It is the inverse function, not a reciprocal.",
        "Forgetting to restrict the domain: $f(x)=x^2$ has no inverse on all reals, but does on $x\\ge0$ (the square root).",
      ],
      formulas: [
        "$y=a\\,f(b(x-h))+k$",
        "$(f\\circ g)(x)=f(g(x))$",
        "$f^{-1}(f(x))=x$",
        "even: $f(-x)=f(x)$; odd: $f(-x)=-f(x)$",
        "$(f\\circ g)^{-1}=g^{-1}\\circ f^{-1}$",
      ],
      deep: {
        intro: [
          "**Function machines.** Think of $f$ as a machine: put an input in and exactly one output comes out. The same input always gives the same output.",
          "**Ways to represent a function:** a formula, a table, a graph, or a verbal description. Each shows different features.",
          "**Finding the domain:** exclude values that make a denominator zero, put a negative inside an even root, or put a nonpositive number inside a logarithm.",
        ],
        key: [
          "**Combining functions:** $(f+g)(x)=f(x)+g(x)$, $(fg)(x)=f(x)g(x)$, and $\\left(\\frac fg\\right)(x)=\\frac{f(x)}{g(x)}$ where $g(x)\\neq0$.",
          "**Piecewise functions** use different formulas on different parts of the domain, such as $|x|$.",
          "**Finding an inverse:** swap $x$ and $y$ in $y=f(x)$, then solve for $y$.",
        ],
        example: [
          "**Composition.** With $f(x)=x+1$ and $g(x)=x^2$: $f(g(x))=x^2+1$ but $g(f(x))=(x+1)^2$. The order matters.",
          "**Domain.** $f(x)=\\frac{1}{x-2}$ has domain all $x\\neq2$.",
          "**Even or odd?** $x^2$ is even, $x^3$ is odd, and $x^2+x$ is neither because it has an even part and an odd part.",
        ],
        mistakes: [
          "Writing $f(x+h)=f(x)+f(h)$. Functions are not generally additive.",
          "Confusing $f(g(x))$ with $g(f(x))$.",
          "Assuming every graph that looks like a curve is a function. A circle fails the vertical line test.",
        ],
        formulas: [
          "$(f+g)(x)=f(x)+g(x)$",
          "inverse: swap $x$ and $y$, solve for $y$",
          "$|x|=\\begin{cases}x&x\\ge0\\\\-x&x<0\\end{cases}$",
        ],
      },
      quiz: [
        mc("Basics", "A graph represents a function exactly when", "no vertical line crosses it twice", ["no horizontal line crosses it twice", "it passes through the origin", "it is a straight line"], "That is the vertical line test."),
        mc("Basics", "The domain of a function is", "the set of allowed inputs", ["the set of outputs", "the largest output", "the slope"], "Inputs, versus range for outputs."),
        mc("Key ideas", "The graph of $y=f(x-3)$ is the graph of $f$ shifted", "right $3$ units", ["left $3$ units", "up $3$ units", "down $3$ units"], "Replacing $x$ by $x-3$ moves right."),
        mc("Key ideas", "The graph of $f^{-1}$ is the reflection of $f$ across", "the line $y=x$", ["the $x$-axis", "the $y$-axis", "the origin"], "Swapping coordinates reflects across $y=x$."),
        mc("Worked examples", "The vertex of $y=(x-2)^2+1$ is", "$(2,1)$", ["$(-2,1)$", "$(2,-1)$", "$(1,2)$"], "Shifted right $2$ and up $1$ from the origin."),
        mc("Worked examples", "The inverse of $f(x)=2x+3$ is", "$\\frac{x-3}{2}$", ["$\\frac{x+3}{2}$", "$2x-3$", "$\\frac{1}{2x+3}$"], "Solve $y=2x+3$ for $x$."),
        mc("Worked examples", "If $f(x)=x+1$ and $g(x)=x^2$, then $g(f(x))=$", "$(x+1)^2$", ["$x^2+1$", "$x^2+x$", "$x+1$"], "Apply $f$ first, then square.", true),
        mc("Theory and proofs", "A function has an inverse exactly when it is", "one-to-one (and onto its range)", ["even", "increasing only", "continuous"], "Each output must come from one input."),
        mc("Theory and proofs", "$f(x)=x^3$ is", "odd", ["even", "neither", "both"], "$(-x)^3=-x^3$."),
        mc("Theory and proofs", "$(f\\circ g)^{-1}$ equals", "$g^{-1}\\circ f^{-1}$", ["$f^{-1}\\circ g^{-1}$", "$f\\circ g$", "$\\frac{1}{f\\circ g}$"], "Undo the last step first.", true),
        mc("Common mistakes", "Is $f^{-1}(x)$ the same as $\\frac{1}{f(x)}$?", "No, it is the inverse function", ["Yes, always", "Only for linear $f$", "Only for $f(x)=x$"], "The exponent $-1$ here means inverse."),
        mc("Common mistakes", "$f(x)=x^2$ has an inverse only if", "the domain is restricted to $x\\ge0$", ["the domain is all reals", "$x<0$ only", "it is shifted up"], "Otherwise it fails the horizontal line test."),
        mc("Common mistakes", "Which graph is NOT a function?", "a circle", ["a parabola opening up", "a line with slope $2$", "$y=|x|$"], "Vertical lines hit a circle twice.", true),
        mc("Quick reference", "In $y=a\\,f(x)$, if $a<0$ the graph is", "reflected over the $x$-axis", ["reflected over the $y$-axis", "shifted left", "unchanged"], "Negating outputs flips it vertically."),
        mc("Quick reference", "$(f\\circ g)(x)=$", "$f(g(x))$", ["$g(f(x))$", "$f(x)g(x)$", "$f(x)+g(x)$"], "Apply $g$ first."),
      ],
    },
    {
      id: "polynomials",
      subject: "Mathematics",
      stage: "High school",
      title: "Polynomials and the Factor Theorem",
      keywords: ["polynomial", "polynomials", "factor theorem", "remainder theorem", "synthetic division", "rational root theorem", "roots of polynomials", "end behavior", "fundamental theorem of algebra", "multiplicity", "cubic", "factoring polynomials"],
      intro: [
        "A **polynomial** is a sum of terms $a_nx^n$ with nonnegative integer exponents, such as $x^3-6x^2+11x-6$. Its **degree** is the highest exponent and its **leading coefficient** is the coefficient of that term.",
        "A **root** (or zero) of $f$ is a value $a$ with $f(a)=0$. It is where the graph meets the $x$-axis.",
        "**Factoring** rewrites a polynomial as a product, which exposes its roots.",
      ],
      key: [
        "**Remainder theorem:** dividing $f(x)$ by $x-a$ leaves remainder $f(a)$.",
        "**Factor theorem:** $x-a$ is a factor of $f(x)$ exactly when $f(a)=0$.",
        "**Rational root theorem:** a rational root $\\frac pq$ of a polynomial with integer coefficients has $p$ dividing the constant term and $q$ dividing the leading coefficient.",
        "**End behavior** is set by the leading term: even degree means both ends go the same way, odd degree means they go opposite ways.",
        "**Multiplicity:** a root repeated an even number of times touches the axis, an odd number crosses it.",
      ],
      theory: [
        "**Fundamental theorem of algebra.** A polynomial of degree $n$ has exactly $n$ complex roots when counted with multiplicity.",
        "**Conjugate roots.** If a polynomial has real coefficients and $a+bi$ is a root, then $a-bi$ is also a root.",
        "**Vieta's formulas** relate roots to coefficients: for $x^3+bx^2+cx+d$ with roots $r_1,r_2,r_3$, $r_1+r_2+r_3=-b$ and $r_1r_2r_3=-d$.",
        "**No general formula.** Roots of degree $5$ and higher polynomials cannot always be written with radicals (Abel-Ruffini).",
      ],
      proofs: [
        "**Remainder theorem.** Divide: $f(x)=q(x)(x-a)+r$ where $r$ is a constant. Substituting $x=a$ gives $f(a)=q(a)\\cdot0+r=r$.",
        "**Factor theorem.** If $f(a)=0$ then the remainder is $0$, so $f(x)=q(x)(x-a)$. Conversely, a factor $x-a$ forces $f(a)=0$.",
        "**At most $n$ real roots.** By the factor theorem each root gives a factor $x-a$ and lowers the degree by $1$, so a degree-$n$ polynomial can have at most $n$ roots.",
        "**Vieta check.** $x^3-6x^2+11x-6=(x-1)(x-2)(x-3)$. The roots $1,2,3$ sum to $6=-(-6)$ and multiply to $6=-(-6)$.",
        "**Conjugate pairs.** For real coefficients, conjugating $f(z)=0$ gives $f(\\bar z)=0$, because conjugation respects sums and products and fixes real numbers.",
        "**Rational root theorem.** If $\\frac pq$ is a root of $a_nx^n+\\cdots+a_0$ in lowest terms, multiplying by $q^n$ gives $a_np^n+\\cdots+a_0q^n=0$, so $p\\mid a_0q^n$ and hence $p\\mid a_0$, and similarly $q\\mid a_n$.",
      ],
      example: [
        "Divide $x^3-6x^2+11x-6$ by $x-1$ with synthetic division: coefficients $1,-6,11,-6$ give $1,-5,6,0$. The remainder is $0$, so $x-1$ is a factor and the quotient is $x^2-5x+6$.",
        "Since $x^2-5x+6=(x-2)(x-3)$, the roots are $1,2,3$.",
        "For $-2x^4+x$, the leading term $-2x^4$ is even degree with a negative coefficient, so both ends go down.",
      ],
      mistakes: [
        "Reading the sign wrong: $x-a$ gives root $a$, but $x+a$ gives root $-a$.",
        "Forgetting that a root's multiplicity counts: $(x-2)^2$ is two roots at $2$.",
        "Thinking a degree-$n$ polynomial must cross the axis $n$ times. Some roots are complex or repeated.",
      ],
      formulas: [
        "$f(a)=\\text{remainder of }f(x)\\div(x-a)$",
        "$f(a)=0\\iff(x-a)\\mid f(x)$",
        "degree $n$: $n$ complex roots with multiplicity",
        "sum of roots $=-\\frac{a_{n-1}}{a_n}$",
        "product of roots $=(-1)^n\\frac{a_0}{a_n}$",
      ],
      deep: {
        intro: [
          "**Names by degree.** Degree $1$ is linear, $2$ is quadratic, $3$ is cubic, $4$ is quartic, and $5$ is quintic.",
          "**Standard form** writes terms from highest to lowest power. A polynomial of degree $n$ has at most $n+1$ nonzero terms.",
          "**Why polynomials matter.** They are easy to compute and to differentiate, and many other functions are approximated by them.",
        ],
        key: [
          "**Sketching a polynomial:** find the roots, note the end behavior, then see how the graph crosses or touches at each root.",
          "**Long division** works like numerical long division, dividing term by term. Synthetic division is a shortcut for divisors $x-a$.",
          "**Sign analysis:** between consecutive roots the polynomial keeps one sign, so testing one point per interval gives the whole sign chart.",
        ],
        example: [
          "**Rational roots.** For $2x^3-3x^2-11x+6$, the candidates are $\\pm1,\\pm2,\\pm3,\\pm6,\\pm\\frac12,\\pm\\frac32$. Testing shows $x=3$ works.",
          "**Multiplicity.** $(x-1)^2(x+2)$ touches the axis at $x=1$ and crosses it at $x=-2$.",
          "**Complex roots.** $x^2+1=0$ has roots $\\pm i$, a conjugate pair, so the graph never meets the $x$-axis.",
        ],
        mistakes: [
          "Dividing by $x-a$ when the polynomial is missing terms, without writing placeholder zeros in synthetic division.",
          "Testing only positive candidates in the rational root theorem.",
          "Assuming the graph turns at every root. It only turns at even-multiplicity roots.",
        ],
        formulas: [
          "turning points $\\le$ degree $-1$",
          "synthetic division: bring down, multiply by $a$, add, repeat",
          "candidates: $\\pm\\frac{\\text{factors of }a_0}{\\text{factors of }a_n}$",
        ],
      },
      quiz: [
        mc("Basics", "The degree of $3x^4-2x+5$ is", "$4$", ["$3$", "$5$", "$2$"], "The highest exponent."),
        mc("Basics", "A root of $f$ is a value $a$ with", "$f(a)=0$", ["$f(a)=1$", "$f'(a)=0$", "$a=0$"], "It is where the graph meets the $x$-axis."),
        mc("Key ideas", "The remainder when $f(x)$ is divided by $x-2$ is", "$f(2)$", ["$f(-2)$", "$f(0)$", "$f'(2)$"], "The remainder theorem."),
        mc("Key ideas", "A root repeated an odd number of times makes the graph", "cross the axis", ["touch the axis and turn back", "miss the axis", "become vertical"], "Odd multiplicity crosses; even touches."),
        mc("Worked examples", "$x^3-6x^2+11x-6$ divided by $x-1$ gives quotient", "$x^2-5x+6$", ["$x^2+5x+6$", "$x^2-5x-6$", "$x^2-6x+11$"], "Synthetic division with $1,-6,11,-6$."),
        mc("Worked examples", "The roots of $x^2-5x+6$ are", "$2$ and $3$", ["$-2$ and $-3$", "$1$ and $6$", "$5$ and $6$"], "$(x-2)(x-3)$."),
        mc("Worked examples", "For $-2x^4+x$, the ends of the graph", "both go down", ["both go up", "go opposite ways", "level off"], "Even degree with a negative leading coefficient.", true),
        mc("Theory and proofs", "A degree-$5$ polynomial has how many complex roots counting multiplicity?", "$5$", ["$4$", "$6$", "at most $3$"], "The fundamental theorem of algebra."),
        mc("Theory and proofs", "A real-coefficient polynomial has the root $1+2i$. Another root is", "$1-2i$", ["$-1+2i$", "$2+i$", "$-1-2i$"], "Complex roots come in conjugate pairs."),
        mc("Theory and proofs", "The sum of the roots of $x^3-6x^2+11x-6$ is", "$6$", ["$-6$", "$11$", "$-11$"], "By Vieta, $-(-6)$.", true),
        mc("Common mistakes", "The factor $x+3$ corresponds to the root", "$-3$", ["$3$", "$0$", "$\\frac13$"], "Set $x+3=0$."),
        mc("Common mistakes", "The factor $(x-2)^2$ counts as", "two roots at $2$", ["one root at $2$", "a root at $4$", "no roots"], "Multiplicity counts."),
        mc("Common mistakes", "A cubic with a negative discriminant-like complex pair of roots", "still has at least one real root", ["has no real roots", "has three real roots", "is not a polynomial"], "Odd degree real polynomials always cross the axis.", true),
        mc("Quick reference", "$x-a$ is a factor of $f(x)$ exactly when", "$f(a)=0$", ["$f(0)=a$", "$f(a)=a$", "$f'(a)=0$"], "The factor theorem."),
        mc("Quick reference", "For $x^3+bx^2+cx+d$ the product of the roots is", "$-d$", ["$d$", "$b$", "$-b$"], "Vieta's formulas."),
      ],
    },
    {
      id: "complex-numbers",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Complex Numbers and Euler's Formula",
      keywords: ["complex numbers", "complex number", "imaginary", "imaginary unit", "euler's formula", "euler formula", "de moivre", "polar form", "complex plane", "roots of unity", "conjugate", "modulus"],
      intro: [
        "The **imaginary unit** $i$ satisfies $i^2=-1$. A **complex number** is $z=a+bi$ with real part $a$ and imaginary part $b$.",
        "Complex numbers live on the **complex plane**, with the real part on the horizontal axis and the imaginary part on the vertical axis.",
        "The **conjugate** of $a+bi$ is $a-bi$, and the **modulus** is $|z|=\\sqrt{a^2+b^2}$, the distance from the origin.",
      ],
      key: [
        "**Arithmetic:** add parts separately. Multiply with $i^2=-1$: $(a+bi)(c+di)=(ac-bd)+(ad+bc)i$.",
        "**Division:** multiply top and bottom by the conjugate of the denominator.",
        "**Polar form:** $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$ with $r=|z|$ and $\\theta$ the argument.",
        "**Euler's formula:**",
        "$$e^{i\\theta}=\\cos\\theta+i\\sin\\theta$$",
        "**De Moivre:** $(\\cos\\theta+i\\sin\\theta)^n=\\cos n\\theta+i\\sin n\\theta$.",
      ],
      theory: [
        "**Multiplication in polar form.** Moduli multiply and arguments add: $r_1e^{i\\theta_1}\\cdot r_2e^{i\\theta_2}=r_1r_2e^{i(\\theta_1+\\theta_2)}$, so multiplying by $i$ rotates by $90^\\circ$.",
        "**Euler's identity.** Setting $\\theta=\\pi$ gives $e^{i\\pi}+1=0$.",
        "**Roots of unity.** The $n$th roots of $1$ are $e^{2\\pi ik/n}$ for $k=0,\\dots,n-1$, equally spaced on the unit circle.",
        "**Algebraic closure.** Every polynomial equation with complex coefficients has a complex solution (fundamental theorem of algebra).",
      ],
      proofs: [
        "**Division formula.** $\\frac{a+bi}{c+di}=\\frac{(a+bi)(c-di)}{(c+di)(c-di)}=\\frac{(ac+bd)+(bc-ad)i}{c^2+d^2}$, since $(c+di)(c-di)=c^2+d^2$.",
        "**$|zw|=|z||w|$.** In polar form $z=re^{i\\alpha}$ and $w=se^{i\\beta}$, so $zw=rs\\,e^{i(\\alpha+\\beta)}$ with modulus $rs$.",
        "**Euler's formula from series.** Substituting $i\\theta$ into $e^x=\\sum\\frac{x^n}{n!}$ and separating real and imaginary parts gives the cosine series $1-\\frac{\\theta^2}{2!}+\\cdots$ and $i$ times the sine series $\\theta-\\frac{\\theta^3}{3!}+\\cdots$.",
        "**De Moivre's theorem.** $(e^{i\\theta})^n=e^{in\\theta}$, and expanding both sides with Euler's formula gives $\\cos n\\theta+i\\sin n\\theta$.",
        "**Roots of unity sum to zero.** The roots of $z^n-1=0$ sum to the negative of the $z^{n-1}$ coefficient, which is $0$ for $n\\ge2$.",
        "**Conjugate pairs from the quadratic formula.** If $b^2-4ac<0$, the roots $\\frac{-b\\pm i\\sqrt{4ac-b^2}}{2a}$ are conjugates of each other.",
      ],
      example: [
        "$(3+2i)(1-i)=3-3i+2i-2i^2=3-i+2=5-i$.",
        "$(1+i)^8$: $|1+i|=\\sqrt2$ and the argument is $\\frac\\pi4$, so the result is $(\\sqrt2)^8(\\cos2\\pi+i\\sin2\\pi)=16$.",
        "The cube roots of $1$ are $1$ and $-\\frac12\\pm\\frac{\\sqrt3}{2}i$.",
      ],
      mistakes: [
        "Treating $i^2$ as $1$. It is $-1$, so $i^3=-i$ and $i^4=1$.",
        "Writing $\\sqrt{-4}\\sqrt{-9}=\\sqrt{36}=6$. Correctly, $2i\\cdot3i=-6$.",
        "Using the wrong angle for the argument: $\\tan^{-1}\\frac ba$ needs adjusting by quadrant.",
      ],
      formulas: [
        "$i^2=-1$",
        "$|a+bi|=\\sqrt{a^2+b^2}$",
        "$e^{i\\theta}=\\cos\\theta+i\\sin\\theta$",
        "$z\\bar z=|z|^2$",
        "$(re^{i\\theta})^n=r^ne^{in\\theta}$",
      ],
      deep: {
        intro: [
          "**Why complex numbers.** They make every polynomial solvable and describe rotation, oscillation, and waves very compactly.",
          "**Powers of $i$ cycle:** $i,-1,-i,1,i,\\dots$ with period $4$.",
          "**Real numbers are inside.** The real number $a$ is the complex number $a+0i$, so complex arithmetic extends ordinary arithmetic.",
        ],
        key: [
          "**Finding the argument:** $\\theta=\\operatorname{atan2}(b,a)$ takes the quadrant into account.",
          "**$n$th roots:** the $n$th roots of $re^{i\\theta}$ are $r^{1/n}e^{i(\\theta+2\\pi k)/n}$ for $k=0,\\dots,n-1$.",
          "**Conjugate rules:** $\\overline{z+w}=\\bar z+\\bar w$, $\\overline{zw}=\\bar z\\bar w$, and $z+\\bar z=2\\operatorname{Re}z$.",
        ],
        example: [
          "**Powers of $i$.** $i^{23}=i^{20}\\cdot i^3=1\\cdot(-i)=-i$.",
          "**Rotation.** Multiplying $2+0i$ by $i$ gives $2i$, a $90^\\circ$ turn.",
          "**Modulus.** $|3+4i|=\\sqrt{9+16}=5$.",
        ],
        mistakes: [
          "Treating $z^2$ as $|z|^2$. They are equal only for real numbers.",
          "Forgetting that the argument is defined only up to adding $2\\pi$.",
          "Assuming $\\sqrt{zw}=\\sqrt z\\sqrt w$ for complex numbers. The branches may differ.",
        ],
        formulas: [
          "$\\sqrt[n]{re^{i\\theta}}=r^{1/n}e^{i(\\theta+2\\pi k)/n}$",
          "$z+\\bar z=2\\operatorname{Re}z$",
          "$i^{4k}=1$",
        ],
      },
      quiz: [
        mc("Basics", "$i^2=$", "$-1$", ["$1$", "$i$", "$0$"], "The definition of $i$."),
        mc("Basics", "The modulus of $3+4i$ is", "$5$", ["$7$", "$25$", "$\\sqrt7$"], "$\\sqrt{9+16}$."),
        mc("Key ideas", "$(2+i)(3-i)=$", "$7+i$", ["$5+i$", "$7-i$", "$6-i$"], "$6-2i+3i-i^2=6+i+1$."),
        mc("Key ideas", "Euler's formula states that $e^{i\\theta}=$", "$\\cos\\theta+i\\sin\\theta$", ["$\\cos\\theta-i\\sin\\theta$", "$\\sin\\theta+i\\cos\\theta$", "$\\cos\\theta\\sin\\theta$"], "It links exponentials and trigonometry."),
        mc("Worked examples", "$(3+2i)(1-i)=$", "$5-i$", ["$3-i$", "$5+i$", "$1+i$"], "$3-3i+2i+2$."),
        mc("Worked examples", "$(1+i)^8=$", "$16$", ["$8$", "$16i$", "$256$"], "$(\\sqrt2)^8$ with an angle of $2\\pi$."),
        mc("Worked examples", "$i^{23}=$", "$-i$", ["$i$", "$1$", "$-1$"], "$23=4\\cdot5+3$ and $i^3=-i$.", true),
        mc("Theory and proofs", "Multiplying two complex numbers in polar form", "multiplies moduli and adds arguments", ["adds moduli and multiplies arguments", "adds both", "multiplies both"], "Because $e^{ia}e^{ib}=e^{i(a+b)}$."),
        mc("Theory and proofs", "Euler's identity says", "$e^{i\\pi}+1=0$", ["$e^{i\\pi}=1$", "$e^{i\\pi}-1=0$", "$e^{2\\pi}=1$"], "Euler's formula at $\\theta=\\pi$."),
        mc("Theory and proofs", "The sum of the $n$th roots of unity (for $n\\ge2$) is", "$0$", ["$1$", "$n$", "$-1$"], "They are balanced around the circle.", true),
        mc("Common mistakes", "$\\sqrt{-4}\\cdot\\sqrt{-9}=$", "$-6$", ["$6$", "$36$", "$-36$"], "$2i\\cdot3i=6i^2=-6$."),
        mc("Common mistakes", "$i^3=$", "$-i$", ["$i$", "$1$", "$-1$"], "$i^2\\cdot i=-i$."),
        mc("Common mistakes", "The argument of a complex number is defined", "up to adding multiples of $2\\pi$", ["uniquely always", "only for real numbers", "only on the real axis"], "Angles repeat every full turn.", true),
        mc("Quick reference", "$z\\bar z=$", "$|z|^2$", ["$z^2$", "$2\\operatorname{Re}z$", "$|z|$"], "$(a+bi)(a-bi)=a^2+b^2$."),
        mc("Quick reference", "De Moivre: $(\\cos\\theta+i\\sin\\theta)^n=$", "$\\cos n\\theta+i\\sin n\\theta$", ["$\\cos^n\\theta+i\\sin^n\\theta$", "$n\\cos\\theta+in\\sin\\theta$", "$\\cos\\theta+n i\\sin\\theta$"], "Angles multiply by $n$."),
      ],
    },
    {
      id: "vectors",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Vectors: Dot and Cross Products",
      keywords: ["vector", "vectors", "dot product", "cross product", "vector projection", "unit vector", "magnitude", "scalar product", "vector addition", "linear independence", "cauchy-schwarz", "vector geometry"],
      intro: [
        "A **vector** has both magnitude and direction. In components, $\\mathbf v=(v_1,v_2,v_3)$. Its **magnitude** is $|\\mathbf v|=\\sqrt{v_1^2+v_2^2+v_3^2}$.",
        "Vectors add component by component, which is the same as placing them tip to tail. A **scalar multiple** $c\\mathbf v$ stretches or flips a vector.",
        "A **unit vector** has length $1$. Dividing any nonzero vector by its length gives a unit vector in the same direction.",
      ],
      key: [
        "**Dot product:** $\\mathbf u\\cdot\\mathbf v=u_1v_1+u_2v_2+u_3v_3=|\\mathbf u||\\mathbf v|\\cos\\theta$. It is $0$ exactly when the vectors are perpendicular.",
        "**Projection** of $\\mathbf u$ onto $\\mathbf v$:",
        "$$\\operatorname{proj}_{\\mathbf v}\\mathbf u=\\frac{\\mathbf u\\cdot\\mathbf v}{|\\mathbf v|^2}\\,\\mathbf v$$",
        "**Cross product** (in 3D) gives a vector perpendicular to both, with $|\\mathbf u\\times\\mathbf v|=|\\mathbf u||\\mathbf v|\\sin\\theta$, the area of the parallelogram they span.",
        "**Physics uses:** work is $W=\\mathbf F\\cdot\\mathbf d$, and torque is $\\boldsymbol\\tau=\\mathbf r\\times\\mathbf F$.",
      ],
      theory: [
        "**Cauchy-Schwarz inequality:** $|\\mathbf u\\cdot\\mathbf v|\\le|\\mathbf u||\\mathbf v|$, with equality when the vectors are parallel.",
        "**Triangle inequality:** $|\\mathbf u+\\mathbf v|\\le|\\mathbf u|+|\\mathbf v|$.",
        "**Properties:** the dot product is commutative and distributes over addition. The cross product is anticommutative, $\\mathbf u\\times\\mathbf v=-\\mathbf v\\times\\mathbf u$.",
        "**Scalar triple product:** $\\mathbf u\\cdot(\\mathbf v\\times\\mathbf w)$ is the (signed) volume of the parallelepiped spanned by the three vectors.",
      ],
      proofs: [
        "**Dot product and angle.** The law of cosines for the triangle with sides $\\mathbf u$, $\\mathbf v$, $\\mathbf u-\\mathbf v$ gives $|\\mathbf u-\\mathbf v|^2=|\\mathbf u|^2+|\\mathbf v|^2-2|\\mathbf u||\\mathbf v|\\cos\\theta$. Expanding the left side as $|\\mathbf u|^2+|\\mathbf v|^2-2\\mathbf u\\cdot\\mathbf v$ gives the formula.",
        "**Cauchy-Schwarz.** Since $|\\cos\\theta|\\le1$, we get $|\\mathbf u\\cdot\\mathbf v|=|\\mathbf u||\\mathbf v||\\cos\\theta|\\le|\\mathbf u||\\mathbf v|$.",
        "**Triangle inequality.** $|\\mathbf u+\\mathbf v|^2=|\\mathbf u|^2+2\\mathbf u\\cdot\\mathbf v+|\\mathbf v|^2\\le|\\mathbf u|^2+2|\\mathbf u||\\mathbf v|+|\\mathbf v|^2=(|\\mathbf u|+|\\mathbf v|)^2$.",
        "**Projection formula.** The projection is $c\\mathbf v$ with $\\mathbf u-c\\mathbf v\\perp\\mathbf v$. Setting $(\\mathbf u-c\\mathbf v)\\cdot\\mathbf v=0$ gives $c=\\frac{\\mathbf u\\cdot\\mathbf v}{\\mathbf v\\cdot\\mathbf v}$.",
        "**Cross product is perpendicular.** For $\\mathbf u=(1,2,3)$ and $\\mathbf v=(4,-5,6)$, $\\mathbf u\\times\\mathbf v=(27,6,-13)$. Checking: $27+12-39=0$ and $108-30-78=0$.",
        "**Area of a parallelogram.** The parallelogram with sides $\\mathbf u$ and $\\mathbf v$ has base $|\\mathbf u|$ and height $|\\mathbf v|\\sin\\theta$, so its area is $|\\mathbf u\\times\\mathbf v|$.",
      ],
      example: [
        "For $\\mathbf u=(1,2,3)$ and $\\mathbf v=(4,-5,6)$: $\\mathbf u\\cdot\\mathbf v=4-10+18=12$.",
        "The cross product is $\\mathbf u\\times\\mathbf v=(2\\cdot6-3(-5),\\ 3\\cdot4-1\\cdot6,\\ 1(-5)-2\\cdot4)=(27,6,-13)$.",
        "The angle between $(1,0)$ and $(1,1)$ satisfies $\\cos\\theta=\\frac{1}{1\\cdot\\sqrt2}$, so $\\theta=45^\\circ$.",
      ],
      mistakes: [
        "Treating the dot product as a vector. It is a scalar.",
        "Using the cross product in $2$D. It is defined for $3$D vectors.",
        "Forgetting that the cross product is anticommutative: swapping the order flips the sign.",
      ],
      formulas: [
        "$\\mathbf u\\cdot\\mathbf v=|\\mathbf u||\\mathbf v|\\cos\\theta$",
        "$|\\mathbf v|=\\sqrt{\\mathbf v\\cdot\\mathbf v}$",
        "$\\operatorname{proj}_{\\mathbf v}\\mathbf u=\\frac{\\mathbf u\\cdot\\mathbf v}{\\mathbf v\\cdot\\mathbf v}\\mathbf v$",
        "$|\\mathbf u\\times\\mathbf v|=|\\mathbf u||\\mathbf v|\\sin\\theta$",
        "$\\mathbf u\\times\\mathbf v=-\\mathbf v\\times\\mathbf u$",
      ],
      deep: {
        intro: [
          "**Everyday vectors.** Velocity, force, and displacement are vectors, while temperature and mass are scalars.",
          "**Notation.** We write vectors in bold or with an arrow, and the standard basis vectors are $\\mathbf i,\\mathbf j,\\mathbf k$, so $(a,b,c)=a\\mathbf i+b\\mathbf j+c\\mathbf k$.",
          "**Subtraction.** $\\mathbf u-\\mathbf v$ is the vector from the tip of $\\mathbf v$ to the tip of $\\mathbf u$.",
        ],
        key: [
          "**Direction angle:** the angle of $(a,b)$ with the $x$-axis is $\\tan^{-1}\\frac ba$ (adjusted for the quadrant).",
          "**Cross product by determinant:** $\\mathbf u\\times\\mathbf v=\\begin{vmatrix}\\mathbf i&\\mathbf j&\\mathbf k\\\\u_1&u_2&u_3\\\\v_1&v_2&v_3\\end{vmatrix}$.",
          "**Lines and planes:** a line is $\\mathbf r_0+t\\mathbf d$, and a plane with normal $\\mathbf n$ through $\\mathbf r_0$ is $\\mathbf n\\cdot(\\mathbf r-\\mathbf r_0)=0$.",
        ],
        example: [
          "**Unit vector.** For $(3,4)$, the length is $5$, so the unit vector is $\\left(\\frac35,\\frac45\\right)$.",
          "**Work.** A force $(10,0)$ N moving an object $(3,4)$ m does $10\\cdot3+0\\cdot4=30$ J of work.",
          "**Projection.** The projection of $(3,4)$ onto $(1,0)$ is $(3,0)$.",
        ],
        mistakes: [
          "Forgetting to divide by $|\\mathbf v|^2$ (not $|\\mathbf v|$) in the vector projection formula.",
          "Mixing up the scalar projection (a number) with the vector projection (a vector).",
          "Assuming $\\mathbf u\\cdot\\mathbf v=0$ means one of them is zero. They may just be perpendicular.",
        ],
        formulas: [
          "plane: $\\mathbf n\\cdot(\\mathbf r-\\mathbf r_0)=0$",
          "scalar projection $=\\frac{\\mathbf u\\cdot\\mathbf v}{|\\mathbf v|}$",
          "$\\hat{\\mathbf v}=\\frac{\\mathbf v}{|\\mathbf v|}$",
        ],
      },
      quiz: [
        mc("Basics", "A vector has", "magnitude and direction", ["magnitude only", "direction only", "no length"], "A scalar has magnitude only."),
        mc("Basics", "The magnitude of $(3,4)$ is", "$5$", ["$7$", "$\\sqrt7$", "$12$"], "$\\sqrt{9+16}$."),
        mc("Key ideas", "Two nonzero vectors are perpendicular exactly when their dot product is", "$0$", ["$1$", "$-1$", "equal to their lengths"], "$\\cos90^\\circ=0$."),
        mc("Key ideas", "The magnitude of $\\mathbf u\\times\\mathbf v$ equals", "the area of the parallelogram they span", ["the dot product", "the volume of a box", "the angle between them"], "$|\\mathbf u||\\mathbf v|\\sin\\theta$."),
        mc("Worked examples", "$(1,2,3)\\cdot(4,-5,6)=$", "$12$", ["$-12$", "$32$", "$0$"], "$4-10+18$."),
        mc("Worked examples", "The angle between $(1,0)$ and $(1,1)$ is", "$45^\\circ$", ["$30^\\circ$", "$60^\\circ$", "$90^\\circ$"], "$\\cos\\theta=\\frac1{\\sqrt2}$."),
        mc("Worked examples", "A force $(10,0)$ N moves an object $(3,4)$ m. The work done is", "$30$ J", ["$40$ J", "$50$ J", "$70$ J"], "$\\mathbf F\\cdot\\mathbf d=30$.", true),
        mc("Theory and proofs", "The Cauchy-Schwarz inequality says", "$|\\mathbf u\\cdot\\mathbf v|\\le|\\mathbf u||\\mathbf v|$", ["$|\\mathbf u\\cdot\\mathbf v|\\ge|\\mathbf u||\\mathbf v|$", "$\\mathbf u\\cdot\\mathbf v=|\\mathbf u|+|\\mathbf v|$", "$\\mathbf u\\cdot\\mathbf v\\le0$"], "Since $|\\cos\\theta|\\le1$."),
        mc("Theory and proofs", "$\\mathbf u\\times\\mathbf v$ and $\\mathbf v\\times\\mathbf u$ are", "negatives of each other", ["equal", "perpendicular to each other", "both zero"], "The cross product is anticommutative."),
        mc("Theory and proofs", "The scalar triple product $\\mathbf u\\cdot(\\mathbf v\\times\\mathbf w)$ gives", "the volume of the parallelepiped", ["an area", "an angle", "a vector"], "A signed volume.", true),
        mc("Common mistakes", "The dot product of two vectors is", "a scalar", ["a vector", "an angle", "a matrix"], "A single number."),
        mc("Common mistakes", "The cross product is defined for vectors in", "three dimensions", ["any dimension", "one dimension", "the plane only"], "It gives a vector perpendicular to both."),
        mc("Common mistakes", "In $\\operatorname{proj}_{\\mathbf v}\\mathbf u$ you divide by", "$\\mathbf v\\cdot\\mathbf v$", ["$|\\mathbf v|$", "$\\mathbf u\\cdot\\mathbf u$", "$|\\mathbf u|$"], "That is $|\\mathbf v|^2$.", true),
        mc("Quick reference", "$\\mathbf u\\cdot\\mathbf v=$", "$|\\mathbf u||\\mathbf v|\\cos\\theta$", ["$|\\mathbf u||\\mathbf v|\\sin\\theta$", "$|\\mathbf u|+|\\mathbf v|$", "$\\mathbf u\\times\\mathbf v$"], "The geometric definition."),
        mc("Quick reference", "A unit vector in the direction of $\\mathbf v$ is", "$\\frac{\\mathbf v}{|\\mathbf v|}$", ["$\\mathbf v|\\mathbf v|$", "$\\frac{|\\mathbf v|}{\\mathbf v}$", "$\\mathbf v^2$"], "Divide by the length."),
      ],
    },
    {
      id: "taylor-series",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Taylor Series and Approximation",
      keywords: ["taylor series", "taylor polynomial", "maclaurin series", "series expansion", "power series", "radius of convergence", "approximation", "taylor's theorem", "lagrange remainder", "linearization", "small angle approximation"],
      intro: [
        "A **Taylor polynomial** approximates a smooth function near a point $a$ using its derivatives there:",
        "$$f(x)\\approx f(a)+f'(a)(x-a)+\\frac{f''(a)}{2!}(x-a)^2+\\cdots+\\frac{f^{(n)}(a)}{n!}(x-a)^n$$",
        "When $a=0$ it is called a **Maclaurin** polynomial. Letting $n\\to\\infty$ gives the **Taylor series**.",
      ],
      key: [
        "**Common Maclaurin series:**",
        "$$e^x=\\sum_{n=0}^{\\infty}\\frac{x^n}{n!},\\quad \\sin x=\\sum_{n=0}^{\\infty}\\frac{(-1)^nx^{2n+1}}{(2n+1)!},\\quad \\cos x=\\sum_{n=0}^{\\infty}\\frac{(-1)^nx^{2n}}{(2n)!}$$",
        "$\\frac{1}{1-x}=\\sum x^n$ for $|x|<1$, and $\\ln(1+x)=x-\\frac{x^2}{2}+\\frac{x^3}{3}-\\cdots$ for $-1<x\\le1$.",
        "**Radius of convergence** $R$: the series converges for $|x-a|<R$ and diverges for $|x-a|>R$.",
        "**Error:** the Lagrange remainder bounds the error after the degree-$n$ polynomial by $\\frac{M|x-a|^{n+1}}{(n+1)!}$, where $M$ bounds $|f^{(n+1)}|$.",
      ],
      theory: [
        "**Why the coefficients.** Matching the first $n$ derivatives of $f$ at $a$ forces the coefficients to be $\\frac{f^{(k)}(a)}{k!}$.",
        "**Ratio test.** If $\\left|\\frac{c_{n+1}}{c_n}\\right|\\to L$, the radius of convergence is $\\frac1L$.",
        "**Term-by-term calculus.** Inside the radius of convergence, a power series can be differentiated and integrated term by term.",
        "**Analytic functions** equal their Taylor series near each point. Not every smooth function does: $e^{-1/x^2}$ has all derivatives $0$ at $0$ but is not zero.",
      ],
      proofs: [
        "**The coefficient formula.** Suppose $f(x)=\\sum c_k(x-a)^k$. Differentiating $n$ times and setting $x=a$ kills every term except $c_n n!$, so $c_n=\\frac{f^{(n)}(a)}{n!}$.",
        "**$e^x$ converges everywhere.** For $c_n=\\frac1{n!}$, $\\left|\\frac{c_{n+1}}{c_n}\\right|=\\frac1{n+1}\\to0$, so $R=\\infty$.",
        "**Differentiating the sine series.** $\\frac{d}{dx}\\left(x-\\frac{x^3}{3!}+\\frac{x^5}{5!}-\\cdots\\right)=1-\\frac{x^2}{2!}+\\frac{x^4}{4!}-\\cdots$, which is the cosine series.",
        "**The geometric series.** $(1-x)(1+x+x^2+\\cdots+x^n)=1-x^{n+1}$, so for $|x|<1$ the sum tends to $\\frac{1}{1-x}$.",
        "**A numerical error check.** $e\\approx1+1+\\frac12+\\frac16+\\frac1{24}+\\frac1{120}=2.71667$. The remainder is at most $\\frac{e}{6!}\\approx0.0038$, and the true error is $2.71828-2.71667=0.0016$.",
        "**Euler's formula.** Substituting $i\\theta$ into the series for $e^x$ and sorting even and odd powers gives the cosine and sine series, so $e^{i\\theta}=\\cos\\theta+i\\sin\\theta$.",
      ],
      example: [
        "For small $x$, $\\sin x\\approx x$. More precisely $\\sin0.1\\approx0.1-\\frac{0.001}{6}=0.099833$.",
        "$e^{0.1}\\approx1+0.1+\\frac{0.01}{2}+\\frac{0.001}{6}=1.10517$.",
        "$\\ln1.1\\approx0.1-\\frac{0.01}{2}+\\frac{0.001}{3}=0.09533$, close to the true value $0.09531$.",
      ],
      mistakes: [
        "Forgetting the factorial in each coefficient.",
        "Using a series outside its radius of convergence: $\\ln(1+x)$ with $x=3$ diverges.",
        "Expanding about the wrong point: the series for $\\frac1x$ about $x=0$ does not exist, but it does about $x=1$.",
      ],
      formulas: [
        "$f(x)=\\sum\\frac{f^{(n)}(a)}{n!}(x-a)^n$",
        "$e^x=\\sum\\frac{x^n}{n!}$",
        "$\\frac1{1-x}=\\sum x^n$ for $|x|<1$",
        "$R=\\lim\\left|\\frac{c_n}{c_{n+1}}\\right|$",
        "error $\\le\\frac{M|x-a|^{n+1}}{(n+1)!}$",
      ],
      deep: {
        intro: [
          "**Why approximate.** Polynomials are easy to compute, so computers and calculators use series like these to evaluate $\\sin$, $\\cos$, $e^x$, and $\\ln$.",
          "**Linear approximation.** The degree-$1$ polynomial is the tangent line, $f(x)\\approx f(a)+f'(a)(x-a)$.",
          "**Better with more terms.** Each extra term improves the approximation near $a$, though not necessarily far from it.",
        ],
        key: [
          "**Building new series:** substitute into known ones. Replacing $x$ by $-x^2$ in $\\frac1{1-x}$ gives $\\frac1{1+x^2}=1-x^2+x^4-\\cdots$.",
          "**Integrating a series:** integrating $\\frac1{1+x^2}$ term by term gives $\\arctan x=x-\\frac{x^3}{3}+\\frac{x^5}{5}-\\cdots$.",
          "**Limits with series:** $\\frac{\\sin x}{x}=1-\\frac{x^2}{6}+\\cdots\\to1$ as $x\\to0$.",
        ],
        example: [
          "**New series.** $e^{-x^2}=1-x^2+\\frac{x^4}{2}-\\cdots$ by substituting $-x^2$ into the $e^x$ series.",
          "**A limit.** $\\lim_{x\\to0}\\frac{e^x-1-x}{x^2}=\\frac12$, since $e^x-1-x=\\frac{x^2}{2}+\\cdots$.",
          "**Small angles.** For $\\theta=0.05$ radians, $\\sin\\theta\\approx\\theta$ is off by about $2\\times10^{-5}$.",
        ],
        mistakes: [
          "Differentiating a series without checking it is inside its radius of convergence.",
          "Using degrees instead of radians in the series for $\\sin x$.",
          "Assuming a convergent Taylor series always converges to the original function.",
        ],
        formulas: [
          "$\\arctan x=x-\\frac{x^3}{3}+\\frac{x^5}{5}-\\cdots$",
          "$\\frac{1}{1+x}=1-x+x^2-\\cdots$",
          "$\\sin x\\approx x-\\frac{x^3}{6}$",
        ],
      },
      quiz: [
        mc("Basics", "A Maclaurin series is a Taylor series centered at", "$0$", ["$1$", "$\\infty$", "$e$"], "Taylor series about $a=0$."),
        mc("Basics", "The degree-$1$ Taylor polynomial of $f$ at $a$ is", "the tangent line", ["a parabola", "the secant line", "a constant only"], "$f(a)+f'(a)(x-a)$."),
        mc("Key ideas", "The Maclaurin series of $e^x$ is", "$\\sum\\frac{x^n}{n!}$", ["$\\sum x^n$", "$\\sum\\frac{x^n}{n}$", "$\\sum n!x^n$"], "Each derivative of $e^x$ at $0$ is $1$."),
        mc("Key ideas", "$\\frac{1}{1-x}=\\sum x^n$ converges for", "$|x|<1$", ["all $x$", "$x>0$", "$|x|<2$"], "A geometric series with ratio $x$."),
        mc("Worked examples", "$\\sin0.1\\approx$ (two terms)", "$0.099833$", ["$0.1$ exactly", "$0.0998$ exactly", "$0.101$"], "$0.1-\\frac{0.001}{6}$."),
        mc("Worked examples", "$e^{0.1}\\approx$ (to three terms plus the cubic)", "$1.10517$", ["$1.1$", "$1.2$", "$1.05$"], "$1+0.1+0.005+0.000167$."),
        mc("Worked examples", "$\\lim_{x\\to0}\\frac{e^x-1-x}{x^2}=$", "$\\frac12$", ["$0$", "$1$", "$\\infty$"], "Since $e^x-1-x=\\frac{x^2}{2}+\\cdots$.", true),
        mc("Theory and proofs", "The coefficient of $(x-a)^n$ in a Taylor series is", "$\\frac{f^{(n)}(a)}{n!}$", ["$f^{(n)}(a)$", "$\\frac{f^{(n)}(a)}{n}$", "$n!f(a)$"], "Differentiating $n$ times gives $c_nn!$."),
        mc("Theory and proofs", "The radius of convergence of the series for $e^x$ is", "infinite", ["$1$", "$e$", "$0$"], "The ratio test gives limit $0$."),
        mc("Theory and proofs", "Differentiating the sine series term by term gives", "the cosine series", ["the sine series again", "the exponential series", "zero"], "The derivative of $\\sin$ is $\\cos$.", true),
        mc("Common mistakes", "Using a series outside its radius of convergence", "gives meaningless or divergent results", ["is always fine", "gives exact values", "speeds up convergence"], "Divergence."),
        mc("Common mistakes", "In the series for $\\sin x$, the angle must be in", "radians", ["degrees", "gradians only", "any unit"], "The derivative rules assume radians."),
        mc("Common mistakes", "A function whose Taylor series converges", "does not always equal its series", ["always equals its series", "is always constant", "is always a polynomial"], "Example: $e^{-1/x^2}$.", true),
        mc("Quick reference", "$\\cos x=$", "$1-\\frac{x^2}{2!}+\\frac{x^4}{4!}-\\cdots$", ["$x-\\frac{x^3}{3!}+\\cdots$", "$1+x+\\frac{x^2}{2!}+\\cdots$", "$1-x+x^2-\\cdots$"], "Only even powers."),
        mc("Quick reference", "$\\ln(1+x)=$", "$x-\\frac{x^2}{2}+\\frac{x^3}{3}-\\cdots$", ["$1+x+x^2+\\cdots$", "$x+\\frac{x^2}{2}+\\cdots$", "$1-x+\\frac{x^2}{2}-\\cdots$"], "Alternating signs."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const transformFig = (() => {
    const c = chart({ x: [-3, 6], y: [-1.5, 8], pad: { l: 36, r: 16, t: 16, b: 30 } });
    return c.wrap(c.axes({ xlabel: "x", ylabel: "y" }) + c.curve((v) => v * v, "fg-a", { from: -2.8, to: 2.8 }) + c.curve((v) => (v - 2) ** 2 + 1, "fg-b", { from: -0.6, to: 4.7 }) +
      c.arrow(0, 0.2, 2, 1, "fg-ink") + c.point(0, 0) + c.point(2, 1) +
      c.text(-2.9, 7.4, "y = x²", label("fg-ta", "start", 13)) + c.text(5.9, 7.4, "y = (x − 2)² + 1", label("fg-tb", "end", 13)) +
      c.text(2.15, 0.4, "right 2, up 1", label("fg-tm", "start", 11)),
      "The parabola y = x squared and its copy shifted right 2 and up 1");
  })();
  const inverseFig = (() => {
    const c = chart({ x: [-0.5, 6], y: [-0.5, 6] });
    return c.wrap(c.axes({ xlabel: "x", ylabel: "y" }) + c.line(-0.3, -0.3, 5.8, 5.8, "fg-grid", true) + c.curve((v) => v * v, "fg-a", { from: 0, to: 2.4 }) + c.curve(Math.sqrt, "fg-b", { from: 0, to: 6 }) +
      c.point(2, 4) + c.point(4, 2) + c.line(2, 4, 4, 2, "fg-grid", true) +
      c.text(2.1, 4.3, "(2, 4)", label("fg-tm", "start", 11)) + c.text(4.1, 2.35, "(4, 2)", label("fg-tm", "start", 11)) +
      c.text(0.2, 5.6, "f(x) = x² (x ≥ 0)", label("fg-ta", "start", 12)) + c.text(5.9, 3.2, "f⁻¹(x) = √x", label("fg-tb", "end", 12)) + c.text(5.8, 5.9, "mirror y = x", label("fg-tm", "end", 11)),
      "The graph of x squared for x at least zero and its inverse, the square root, reflected across the line y equals x");
  })();
  FIGURES["functions-transformations"] = [
    { section: "Key ideas", caption: "Replacing x by x − 2 and adding 1 shifts the whole graph right 2 and up 1.", svg: transformFig },
    { section: "Worked examples", caption: "An inverse function swaps inputs and outputs, so its graph mirrors the original across y = x.", svg: inverseFig },
  ];

  const cubicFig = (() => {
    const c = chart({ x: [-0.3, 4.3], y: [-1.8, 2.4], pad: { l: 36, r: 16, t: 16, b: 30 } });
    const f = (v) => (v - 1) * (v - 2) * (v - 3);
    return c.wrap(c.axes({ xlabel: "x", xticks: [[1], [2], [3]] }) + c.curve(f, "fg-a") + c.point(1, 0) + c.point(2, 0) + c.point(3, 0) +
      c.text(0.3, 1.7, "f(x) = x³ − 6x² + 11x − 6", label("fg-ta", "start", 12)) + c.text(1.0, -0.35, "root 1", label("fg-tm", "middle", 11)) + c.text(2, 0.4, "root 2", label("fg-tm", "middle", 11)) + c.text(3, -0.35, "root 3", label("fg-tm", "middle", 11)) +
      c.text(4.2, -1.5, "odd degree: ends go opposite ways", label("fg-tm", "end", 11)),
      "The cubic x cubed minus 6x squared plus 11x minus 6 crossing the x-axis at 1, 2 and 3");
  })();
  const endBehavior = (() => {
    const specs = [
      { f: (v) => v * v, t: "even, positive", n: "both ends up" },
      { f: (v) => -v * v, t: "even, negative", n: "both ends down" },
      { f: (v) => v ** 3 / 3, t: "odd, positive", n: "down left, up right" },
      { f: (v) => -(v ** 3) / 3, t: "odd, negative", n: "up left, down right" },
    ];
    let inner = "";
    specs.forEach((s, i) => {
      const c = chart({ w: 112, h: 200, x: [-2, 2], y: [-2.6, 2.6], pad: { l: 6, r: 6, t: 30, b: 34 } });
      inner += `<g transform="translate(${i * 120},0)">` + c.axes() + c.curve(s.f, "fg-a") + FG.text(56, 18, s.t, { cls: "fg-ta", size: 11 }) + FG.text(56, 192, s.n, { cls: "fg-tm", size: 10 }) + "</g>";
    });
    return FG.svg(inner, "Four small graphs showing end behavior for even and odd degree polynomials with positive and negative leading coefficients", { w: 480, h: 204 });
  })();
  FIGURES.polynomials = [
    { section: "Key ideas", caption: "Each root of a polynomial is an x-intercept; this cubic has roots 1, 2 and 3.", svg: cubicFig },
    { section: "Worked examples", caption: "The degree's parity and the sign of the leading coefficient fix the ends of the graph.", svg: endBehavior },
  ];

  const complexPlane = (() => {
    const cx = 200, cy = 130, s = 36, a = 3, b = 2;
    const px = cx + a * s, py = cy - b * s;
    return FG.svg(
      line(cx - 150, cy, cx + 175, cy, "fg-axis") + line(cx, cy + 105, cx, cy - 115, "fg-axis") + text(cx + 172, cy + 18, "Re", label("fg-tm", "end", 12)) + text(cx + 12, cy - 108, "Im", label("fg-tm", "start", 12)) +
      arrow(cx, cy, px, py, "fg-a") + circle(px, py, 4.5, "fg-dot") + circle(px, cy + b * s, 4.5, "fg-dot") + line(px, cy + b * s, px, py, "fg-grid", true) + arrow(cx, cy, px, cy + b * s, "fg-b") +
      text(px + 8, py - 6, "z = 3 + 2i", label("fg-ta", "start", 13)) + text(px + 8, cy + b * s + 16, "z̄ = 3 − 2i", label("fg-tb", "start", 13)) +
      path(`M${cx + 34},${cy} A34,34 0 0 0 ${cx + 34 * Math.cos(Math.atan2(b, a))},${cy - 34 * Math.sin(Math.atan2(b, a))}`, "fg-ink") + text(cx + 46, cy - 8, "θ", label("fg-t", "middle", 13)) +
      text(cx + 60, cy - 50, "|z| = √13", label("fg-t", "middle", 12)) +
      text(60, 40, "z = r(cos θ + i sin θ) = re^{iθ}", label("fg-ta", "start", 13)) + text(60, 60, "r = |z|, θ = argument", label("fg-tm", "start", 12)),
      "The complex plane showing the number 3 plus 2i, its conjugate, its modulus and its argument");
  })();
  const unityRoots = (() => {
    const cx = 170, cy = 125, r = 95;
    let inner = line(cx - 120, cy, cx + 120, cy, "fg-axis") + line(cx, cy + 110, cx, cy - 110, "fg-axis") + circle(cx, cy, r, "fg-ink");
    const pts = [0, 1, 2].map((k) => [cx + r * Math.cos((2 * PI * k) / 3), cy - r * Math.sin((2 * PI * k) / 3)]);
    inner += poly(pts, "fg-fill-a");
    pts.forEach(([x, y]) => { inner += line(cx, cy, x, y, "fg-grid", true) + circle(x, y, 5, "fg-dot"); });
    inner += text(pts[0][0] + 10, pts[0][1] + 4, "1", label("fg-t", "start", 13)) + text(pts[1][0] - 8, pts[1][1] - 8, "−½ + (√3/2)i", label("fg-t", "end", 12)) + text(pts[2][0] - 8, pts[2][1] + 16, "−½ − (√3/2)i", label("fg-t", "end", 12)) +
      text(350, 80, "Cube roots of 1", label("fg-ta", "start", 14)) + text(350, 104, "z³ = 1", label("fg-t", "start", 13)) + text(350, 128, "equally spaced, 120° apart", label("fg-tm", "start", 12)) + text(350, 152, "sum to 0", label("fg-tm", "start", 12));
    return FG.svg(inner, "The three cube roots of one drawn as equally spaced points on the unit circle", { w: 480, h: 250 });
  })();
  FIGURES["complex-numbers"] = [
    { section: "Key ideas", caption: "A complex number is a point (or arrow) in the plane: real part across, imaginary part up.", svg: complexPlane },
    { section: "Worked examples", caption: "The n-th roots of 1 sit evenly around the unit circle; for n = 3 they are 120° apart.", svg: unityRoots },
  ];

  const vecAdd = (() => {
    const o = [90, 190], u = [150, -40], v = [80, -90];
    const tip = [o[0] + u[0] + v[0], o[1] + u[1] + v[1]];
    return FG.svg(
      arrow(o[0], o[1], o[0] + u[0], o[1] + u[1], "fg-a") + arrow(o[0] + u[0], o[1] + u[1], tip[0], tip[1], "fg-b") + arrow(o[0], o[1], tip[0], tip[1], "fg-c") +
      line(o[0], o[1], o[0] + v[0], o[1] + v[1], "fg-b", true) + line(o[0] + v[0], o[1] + v[1], tip[0], tip[1], "fg-a", true) +
      text(o[0] + 70, o[1] + 8 - 26, "u", label("fg-ta", "middle", 15)) + text(o[0] + u[0] + 52, o[1] + u[1] - 36, "v", label("fg-tb", "middle", 15)) + text(o[0] + 90, o[1] - 92, "u + v", label("fg-tc", "middle", 15)) +
      text(300, 70, "Tip to tail: place v at the tip of u.", label("fg-t", "start", 12)) + text(300, 90, "Or complete the parallelogram.", label("fg-tm", "start", 12)) +
      text(300, 126, "components add:", label("fg-tm", "start", 12)) + text(300, 146, "(u₁ + v₁, u₂ + v₂)", label("fg-ta", "start", 13)),
      "Two vectors added tip to tail, with the sum as the diagonal of the parallelogram");
  })();
  const projFig = (() => {
    const o = [60, 190], v = [250, 0], u = [170, -110];
    const k = (u[0] * v[0] + u[1] * v[1]) / (v[0] * v[0] + v[1] * v[1]);
    const p = [o[0] + k * v[0], o[1] + k * v[1]];
    return FG.svg(
      arrow(o[0], o[1], o[0] + v[0], o[1] + v[1], "fg-b") + arrow(o[0], o[1], o[0] + u[0], o[1] + u[1], "fg-a") + line(o[0] + u[0], o[1] + u[1], p[0], p[1], "fg-grid", true) +
      arrow(o[0], o[1] + 12, p[0], p[1] + 12, "fg-c") + rect(p[0] - 10, p[1] - 10, 10, 10, "fg-ink") +
      path(`M${o[0] + 40},${o[1]} A40,40 0 0 0 ${o[0] + 40 * Math.cos(Math.atan2(110, 170))},${o[1] - 40 * Math.sin(Math.atan2(110, 170))}`, "fg-ink") + text(o[0] + 56, o[1] - 10, "θ", label("fg-t", "middle", 14)) +
      text(o[0] + 85, o[1] - 70, "u", label("fg-ta", "middle", 15)) + text(o[0] + 260, o[1] - 6, "v", label("fg-tb", "middle", 15)) + text((o[0] + p[0]) / 2, o[1] + 32, "proj_v u", label("fg-tc", "middle", 13)) +
      text(370, 70, "u · v = |u||v| cos θ", label("fg-ta", "end", 13)) + text(370, 92, "proj = (u·v / v·v) v", label("fg-t", "end", 12)) + text(370, 114, "u · v = 0 means perpendicular", label("fg-tm", "end", 11)),
      "The projection of vector u onto vector v, with the angle between them and the perpendicular drop");
  })();
  FIGURES.vectors = [
    { section: "Key ideas", caption: "Vector addition: tip to tail, or the diagonal of the parallelogram.", svg: vecAdd },
    { section: "Worked examples", caption: "The dot product measures how much one vector points along another; the projection is that shadow.", svg: projFig },
  ];

  const taylorSin = (() => {
    const c = chart({ x: [-4.2, 4.2], y: [-2.4, 2.4], pad: { l: 30, r: 16, t: 16, b: 30 } });
    const t1 = (x) => x, t3 = (x) => x - x ** 3 / 6, t5 = (x) => x - x ** 3 / 6 + x ** 5 / 120;
    return c.wrap(c.axes({ xlabel: "x" }) + c.curve(Math.sin, "fg-ink") + c.curve(t1, "fg-b") + c.curve(t3, "fg-c") + c.curve(t5, "fg-d") +
      c.text(-4.1, 2.2, "sin x (black)", label("fg-t", "start", 12)) + c.text(-4.1, 1.85, "degree 1 (orange)", label("fg-tb", "start", 12)) + c.text(-4.1, 1.5, "degree 3 (green)", label("fg-tc", "start", 12)) + c.text(-4.1, 1.15, "degree 5 (purple)", label("fg-tm", "start", 12)),
      "The sine curve and its Taylor polynomials of degree 1, 3 and 5, which hug the curve near zero and drift away farther out");
  })();
  const taylorExp = (() => {
    const c = chart({ x: [-2.2, 2.2], y: [-0.5, 8], pad: { l: 30, r: 16, t: 16, b: 30 } });
    return c.wrap(c.axes({ xlabel: "x" }) + c.curve(Math.exp, "fg-ink") + c.curve((x) => 1 + x, "fg-b") + c.curve((x) => 1 + x + x * x / 2, "fg-c") + c.curve((x) => 1 + x + x * x / 2 + x ** 3 / 6, "fg-d") +
      c.text(-2.1, 7.4, "eˣ (black)", label("fg-t", "start", 12)) + c.text(-2.1, 6.6, "1 + x (orange)", label("fg-tb", "start", 12)) + c.text(-2.1, 5.8, "+ x²/2 (green)", label("fg-tc", "start", 12)) + c.text(-2.1, 5.0, "+ x³/6 (purple)", label("fg-tm", "start", 12)) +
      c.point(0, 1) + c.text(0.12, 0.55, "all match at x = 0", label("fg-tm", "start", 11)),
      "The exponential function and its first three Taylor polynomials, all agreeing at x equals zero");
  })();
  FIGURES["taylor-series"] = [
    { section: "Key ideas", caption: "Each added term lets the polynomial follow the sine curve farther from zero.", svg: taylorSin },
    { section: "Worked examples", caption: "Taylor polynomials of eˣ match the function and its slopes at 0, and improve nearby.", svg: taylorExp },
  ];
})();
