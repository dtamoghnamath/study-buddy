// Built-in topics (Mathematics, high school, Algebra I completion): radicals and rational exponents;
// function notation and domain.
(() => {
  const { text, line, arrow, rect, circle } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "radicals-rational-exponents-simplifying-rationalizing",
      subject: "Mathematics",
      stage: "High school",
      title: "Radicals and Rational Exponents: Simplifying and Rationalizing",
      keywords: ["radicals and rational exponents", "simplifying square roots", "simplifying radical expressions", "rationalizing the denominator", "rational exponents and fractional powers", "nth roots", "adding and subtracting radicals", "solving radical equations", "square root of a product", "extraneous solutions of radical equations", "what does an exponent of one half mean"],
      intro: [
        "A **radical** such as $\\sqrt{x}$ asks for a number that, squared, gives $x$; more generally the **$n$th root** $\\sqrt[n]{x}$ is the number that, raised to the power $n$, gives $x$. Radicals appear whenever we undo squaring: the side of a square of area $50$ is $\\sqrt{50}$, the distance formula contains a square root, and the quadratic formula has one.",
        "A **rational exponent** is another way to write a root: $x^{1/2}=\\sqrt x$, $x^{1/3}=\\sqrt[3]x$, and more generally $x^{m/n}=\\left(\\sqrt[n]x\\right)^m$. This lets all the rules of exponents work for roots as well, so $\\sqrt x\\cdot\\sqrt x=x^{1/2}\\cdot x^{1/2}=x^1$.",
        "The practical skills are to **simplify** (pull out perfect squares: $\\sqrt{72}=6\\sqrt2$), to combine **like radicals** ($\\sqrt{50}+\\sqrt8=7\\sqrt2$), to **rationalize** denominators ($\\frac1{\\sqrt3}=\\frac{\\sqrt3}3$) and to **solve radical equations**, remembering to check every answer.",
      ],
      key: [
        "**Product and quotient rules:** for $a,b\\ge0$, $\\sqrt{ab}=\\sqrt a\\sqrt b$ and $\\sqrt{\\frac ab}=\\frac{\\sqrt a}{\\sqrt b}$ ($b>0$). There is **no** such rule for sums: $\\sqrt{a+b}\\neq\\sqrt a+\\sqrt b$.",
        "**Simplifying:** factor out the largest perfect square: $\\sqrt{72}=\\sqrt{36\\cdot2}=6\\sqrt2$. Also $\\sqrt{x^2}=|x|$, not simply $x$.",
        "**Like radicals** combine like like terms: $\\sqrt{50}+\\sqrt8=5\\sqrt2+2\\sqrt2=7\\sqrt2$.",
        "**Rationalizing:** $\\frac1{\\sqrt3}=\\frac{\\sqrt3}{3}$; for a binomial multiply by the **conjugate**: $\\frac5{2+\\sqrt3}\\cdot\\frac{2-\\sqrt3}{2-\\sqrt3}=\\frac{5(2-\\sqrt3)}{4-3}=10-5\\sqrt3$.",
        "**Rational exponents:** $x^{m/n}=\\left(\\sqrt[n]x\\right)^m$ and $x^{-p}=\\frac1{x^p}$: $8^{2/3}=(\\sqrt[3]8)^2=4$, $27^{-1/3}=\\frac13$, $16^{3/4}=8$.",
        "**Radical equations:** isolate the root, square both sides, solve, then **check** each answer in the original equation because squaring can create **extraneous** solutions.",
      ],
      theory: [
        "**Why $\\sqrt{ab}=\\sqrt a\\sqrt b$.** Both $\\sqrt{ab}$ and $\\sqrt a\\sqrt b$ are non-negative numbers whose square is $ab$: $(\\sqrt a\\sqrt b)^2=\\sqrt a^2\\sqrt b^2=ab$. A non-negative number is determined by its square, so they are equal. The same argument fails for sums since $(\\sqrt a+\\sqrt b)^2=a+2\\sqrt{ab}+b\\neq a+b$; numerically $\\sqrt9+\\sqrt{16}=7$ but $\\sqrt{25}=5$.",
        "**Why $x^{1/2}$ means the square root.** We want the exponent rule $(x^a)^b=x^{ab}$ to keep working. Then $(x^{1/2})^2=x^1=x$, so $x^{1/2}$ must be a number that squares to $x$: the square root. Likewise $(x^{1/3})^3=x$ gives the cube root, and $x^{m/n}=(x^{1/n})^m$. Negative exponents come from $x^{-p}x^p=x^0=1$.",
        "**Why we rationalize.** A denominator like $\\sqrt3$ is hard to evaluate by hand and to compare. Multiplying top and bottom by $\\sqrt3$ is multiplication by $1$ and gives $\\frac{\\sqrt3}3$. For $2+\\sqrt3$, the conjugate $2-\\sqrt3$ works because $(a+b)(a-b)=a^2-b^2$ removes the root: $(2+\\sqrt3)(2-\\sqrt3)=4-3=1$.",
        "**Why check radical equations.** Squaring is not reversible: $x=-2$ and $x=2$ both give $x^2=4$. So squaring $\\sqrt{x+3}=x-3$ gives $x+3=x^2-6x+9$, i.e. $x^2-7x+6=0$ with roots $1$ and $6$. Checking: $x=6$ gives $\\sqrt9=3$ and $6-3=3$ (true), but $x=1$ gives $\\sqrt4=2$ and $1-3=-2$ (false, since a square root is never negative). The root $x=1$ is **extraneous**.",
      ],
      proofs: [
        "**Simplifying.** $\\sqrt{72}=\\sqrt{36\\cdot2}=6\\sqrt2\\approx8.485$. $\\sqrt{50}=5\\sqrt2$ and $\\sqrt8=2\\sqrt2$, so $\\sqrt{50}+\\sqrt8=7\\sqrt2\\approx9.899$. $\\sqrt3\\cdot\\sqrt{12}=\\sqrt{36}=6$. $\\sqrt{x^2}=|x|$: $\\sqrt{(-5)^2}=5$.",
        "**Rationalizing a monomial.** $\\frac6{\\sqrt3}=\\frac{6\\sqrt3}{3}=2\\sqrt3$. And $\\frac{1}{\\sqrt2}=\\frac{\\sqrt2}2\\approx0.707$, which is easy to estimate.",
        "**Rationalizing a binomial.** $\\frac5{2+\\sqrt3}=\\frac{5(2-\\sqrt3)}{(2+\\sqrt3)(2-\\sqrt3)}=\\frac{10-5\\sqrt3}{4-3}=10-5\\sqrt3\\approx1.340$, matching $\\frac5{3.732}=1.340$. Also $(3+\\sqrt2)(3-\\sqrt2)=9-2=7$.",
        "**Rational exponents.** $8^{2/3}=(\\sqrt[3]8)^2=2^2=4$; $27^{-1/3}=\\frac1{\\sqrt[3]{27}}=\\frac13$; $16^{3/4}=(\\sqrt[4]{16})^3=2^3=8$; $x^{1/2}\\cdot x^{1/3}=x^{5/6}$; $(x^6)^{1/3}=x^2$.",
        "**A radical equation.** $\\sqrt{x+3}=x-3$: square to get $x^2-7x+6=0$, so $x=1$ or $6$; checking leaves only $x=6$. Another: $\\sqrt{2x+1}=5$ gives $2x+1=25$ and $x=12$, and $\\sqrt{25}=5$ checks.",
        "**A radical in geometry.** A square with area $50$ has side $\\sqrt{50}=5\\sqrt2$; a right triangle with legs $3$ and $4$ has hypotenuse $\\sqrt{25}=5$; a $1$ by $1$ square has diagonal $\\sqrt2\\approx1.414$.",
      ],
      example: [
        "**Carpentry and screens.** A $12$ by $9$ inch panel has diagonal $\\sqrt{144+81}=15$ inches; a square patio of $200$ square feet has side $\\sqrt{200}=10\\sqrt2\\approx14.1$ feet.",
        "**Growth.** Doubling every $3$ years means growth factor $2^{1/3}\\approx1.26$ per year: a rational exponent describes a partial period.",
        "**Falling objects.** The time to fall $h$ meters is about $\\sqrt{\\frac{2h}{9.8}}$ seconds, so $20$ m takes $\\sqrt{4.08}\\approx2.0$ s.",
      ],
      mistakes: [
        "Writing $\\sqrt{a+b}=\\sqrt a+\\sqrt b$: $\\sqrt9+\\sqrt{16}=7$, not $\\sqrt{25}=5$.",
        "Writing $\\sqrt{x^2}=x$ instead of $|x|$.",
        "Forgetting to check solutions of a radical equation and keeping an extraneous root.",
        "Reading $x^{1/2}$ as $\\frac x2$ or $x^{-1/2}$ as $-\\sqrt x$: it is $\\frac1{\\sqrt x}$.",
        "Leaving a radical in the denominator in a final answer where rationalizing was requested.",
      ],
      formulas: [
        "$\\sqrt{ab}=\\sqrt a\\sqrt b$, $\\sqrt{\\frac ab}=\\frac{\\sqrt a}{\\sqrt b}$",
        "$x^{1/n}=\\sqrt[n]x$, $x^{m/n}=(\\sqrt[n]x)^m$, $x^{-p}=\\frac1{x^p}$",
        "$\\sqrt{x^2}=|x|$",
        "$(a+b)(a-b)=a^2-b^2$ (conjugates)",
        "$x^a x^b=x^{a+b}$, $(x^a)^b=x^{ab}$",
      ],
      deep: {
        intro: [
          "**Even and odd roots.** Cube roots of negative numbers exist ($\\sqrt[3]{-8}=-2$ since $(-2)^3=-8$) but even roots of negatives do not in the real numbers ($\\sqrt{-4}$ needs complex numbers). So $\\sqrt[n]x$ is defined for all real $x$ when $n$ is odd and only for $x\\ge0$ when $n$ is even.",
          "**Conjugates and nested radicals.** Multiplying by a conjugate removes a square root because the cross terms cancel. The same idea denests some radicals: $\\sqrt{3+2\\sqrt2}=1+\\sqrt2$ since $(1+\\sqrt2)^2=1+2\\sqrt2+2$.",
          "**Irrational exponents.** Once $x^{m/n}$ is defined, $x^{\\sqrt2}$ is defined as the limit of $x^r$ for rational $r$ approaching $\\sqrt2$, so $2^{\\sqrt2}\\approx2.665$ and the graph $y=2^x$ is continuous through all real $x$.",
        ],
        key: [
          "**Odd roots** exist for negatives; even roots do not (in the reals).",
          "**Denesting:** $\\sqrt{3+2\\sqrt2}=1+\\sqrt2$.",
          "**Irrational exponents** are limits of rational ones.",
        ],
        example: [
          "**Cube root.** $\\sqrt[3]{-27}=-3$.",
          "**Denesting check.** $(1+\\sqrt2)^2=3+2\\sqrt2$.",
          "**Conjugate.** $\\frac1{\\sqrt5-\\sqrt2}=\\frac{\\sqrt5+\\sqrt2}3$.",
        ],
        mistakes: [
          "Claiming $\\sqrt[3]{-8}$ does not exist.",
          "Assuming $(-8)^{1/3}$ and $(-8)^{2/6}$ must be treated alike by a calculator.",
          "Taking $x^{\\sqrt2}$ to be undefined.",
        ],
        formulas: [
          "$\\sqrt[n]{x}$ real for all $x$ if $n$ odd",
          "$(\\sqrt a+\\sqrt b)(\\sqrt a-\\sqrt b)=a-b$",
          "$\\sqrt{a+2\\sqrt b}$ denests when $a=p+q$, $b=pq$",
        ],
      },
      quiz: [
        mc("Basics", "$\\sqrt{72}$ simplifies to", "$6\\sqrt2$", ["$36\\sqrt2$", "$2\\sqrt{18}$ is simplest", "$8\\sqrt{9}$"], "$72=36\\cdot2$."),
        mc("Basics", "$8^{2/3}$ equals", "$4$", ["$16$", "$\\frac83$", "$2$"], "$(\\sqrt[3]8)^2$."),
        mc("Key ideas", "$\\sqrt{50}+\\sqrt8$ equals", "$7\\sqrt2$", ["$\\sqrt{58}$", "$13\\sqrt2$", "$10\\sqrt2$"], "$5\\sqrt2+2\\sqrt2$."),
        mc("Key ideas", "$\\sqrt{x^2}$ equals", "$|x|$", ["$x$", "$-x$", "$x^2$"], "Roots are non-negative."),
        mc("Worked examples", "$\\frac5{2+\\sqrt3}$ rationalized is", "$10-5\\sqrt3$", ["$10+5\\sqrt3$", "$\\frac{5}{7}$", "$5-\\sqrt3$"], "Multiply by the conjugate."),
        mc("Worked examples", "$27^{-1/3}$ equals", "$\\frac13$", ["$-3$", "$-9$", "$3$"], "$1/\\sqrt[3]{27}$."),
        mc("Worked examples", "Solving $\\sqrt{x+3}=x-3$ leaves the solution", "$x=6$ only", ["$x=1$ only", "$x=1$ and $6$", "no solution"], "$x=1$ is extraneous.", true),
        mc("Theory and proofs", "$x^{1/2}$ must be the square root because", "$(x^{1/2})^2=x^1$ keeps the exponent rules working", ["it is a random convention", "$\\frac12\\cdot x$ is the root", "exponents must be integers"], "Power of a power."),
        mc("Theory and proofs", "$\\sqrt9+\\sqrt{16}$ versus $\\sqrt{25}$ shows", "$\\sqrt{a+b}\\neq\\sqrt a+\\sqrt b$", ["$\\sqrt{ab}\\neq\\sqrt a\\sqrt b$", "$7=5$", "roots are not defined"], "$7\\neq5$."),
        mc("Theory and proofs", "Extraneous solutions appear because squaring", "is not reversible ($2$ and $-2$ have the same square)", ["is illegal", "changes the equation's degree to $1$", "always doubles the answer"], "Check in the original.", true),
        mc("Common mistakes", "$x^{-1/2}$ equals", "$\\frac1{\\sqrt x}$", ["$-\\sqrt x$", "$\\sqrt{-x}$", "$-\\frac x2$"], "Negative means reciprocal."),
        mc("Common mistakes", "$\\sqrt3\\cdot\\sqrt{12}$ equals", "$6$", ["$\\sqrt{15}$", "$3\\sqrt{12}$", "$36$"], "$\\sqrt{36}$."),
        mc("Common mistakes", "Which is false?", "$\\sqrt{16+9}=4+3$", ["$\\sqrt{16\\cdot9}=12$", "$\\sqrt{\\frac{16}{9}}=\\frac43$", "$\\sqrt{(-5)^2}=5$"], "No sum rule.", true),
        mc("Quick reference", "$16^{3/4}$ equals", "$8$", ["$12$", "$4$", "$64$"], "$2^3$."),
        mc("Quick reference", "$(2+\\sqrt3)(2-\\sqrt3)$ equals", "$1$", ["$4$", "$7$", "$2$"], "$4-3$."),
      ],
    },
    {
      id: "function-notation-domain-range-composition",
      subject: "Mathematics",
      stage: "High school",
      title: "Function Notation, Domain and Range",
      keywords: ["function notation and domain", "what is a function", "domain of a function", "f of x notation", "domain and range of a function", "evaluating functions", "composition of functions", "finding the domain of a square root or fraction", "input and output of a function", "domain restrictions division by zero"],
      intro: [
        "A **function** is a rule that assigns to each input exactly one output. We name a function with a letter and write $f(x)$ (read \"$f$ of $x$\") for the output when the input is $x$. For $f(x)=2x^2-3x+1$ the notation $f(3)$ means \"put $3$ in place of every $x$\": $f(3)=2\\cdot9-9+1=10$. The notation $f(x)$ does **not** mean $f$ times $x$.",
        "The set of allowed inputs is the **domain**, and the set of outputs that actually occur is the **range**. Functions model dependence: the cost $C(n)$ of $n$ items, the height $h(t)$ of a ball at time $t$. Domain restrictions come from the situation or from arithmetic: you cannot divide by $0$ and, in the real numbers, you cannot take the square root of a negative number.",
        "The skills are to **evaluate** (substitute carefully, including expressions like $f(a+1)$), to find a **domain** from a formula, to tell whether a graph is a function with the **vertical line test**, and to **compose** functions: $(f\\circ g)(x)=f(g(x))$.",
      ],
      key: [
        "**Function:** each input has exactly one output. The relation $y^2=x$ is not a function of $x$ since $x=4$ gives both $y=2$ and $y=-2$.",
        "**Evaluating:** replace every $x$: with $f(x)=2x^2-3x+1$: $f(3)=10$, $f(-2)=8+6+1=15$ and $f(a+1)=2(a+1)^2-3(a+1)+1=2a^2+a$.",
        "**Domain from a formula:** exclude values that make a denominator $0$ or put a negative under an even root: $\\frac1{x-3}$ has domain $x\\neq3$; $\\sqrt{x-2}$ has domain $x\\ge2$; $\\frac{\\sqrt{x+1}}{x-4}$ has domain $x\\ge-1$ with $x\\neq4$.",
        "**Range:** the outputs reached: $x^2$ has range $y\\ge0$; $\\sqrt x$ has range $y\\ge0$.",
        "**Vertical line test:** a graph is a function if every vertical line meets it at most once.",
        "**Composition:** $(f\\circ g)(x)=f(g(x))$, apply $g$ first. If $f(x)=x+1$ and $g(x)=x^2$ then $f(g(2))=5$ but $g(f(2))=9$, so order matters.",
      ],
      theory: [
        "**Why $f(x)$ and not just $y$.** The letter and parentheses keep track of which function and which input: if $f(x)=2x^2-3x+1$ and $g(x)=x+4$, then $f(3)$ and $g(3)$ are different numbers, and $f(a+1)$ clearly means the same formula with $a+1$ plugged in. Writing $f(3)=10$ tells you both the input and the output in one line, which is also the point $(3,10)$ on the graph.",
        "**Why the domain matters.** A formula is only a function once its allowed inputs are decided. $\\frac1{x-3}$ has no value at $x=3$ because division by $0$ is undefined (what number times $0$ gives $1$?), so $3$ is excluded; $\\sqrt{x-2}$ has no real value for $x<2$ because a real square is never negative. Real-world domains may be smaller still: the area of a square with side $s$ is $s^2$ only for $s>0$.",
        "**Why the vertical line test works.** A vertical line at $x=a$ asks about the input $a$. If it meets the graph twice, the input $a$ has two outputs, which a function forbids. The circle $x^2+y^2=1$ fails the test, but its upper half $y=\\sqrt{1-x^2}$ passes. The **horizontal** line test is a different test (about whether a function can be inverted).",
        "**Composition is not commutative.** In $f(g(x))$ you apply $g$ first, then $f$. With $f(x)=x+1$ and $g(x)=x^2$: $f(g(x))=x^2+1$ but $g(f(x))=(x+1)^2=x^2+2x+1$. The domain of a composition needs $x$ in the domain of $g$ and $g(x)$ in the domain of $f$: for $f(x)=\\sqrt x$ and $g(x)=x-4$, $f(g(x))=\\sqrt{x-4}$ requires $x\\ge4$.",
      ],
      proofs: [
        "**Evaluating.** With $f(x)=2x^2-3x+1$: $f(3)=2(9)-9+1=10$; $f(-2)=2(4)+6+1=15$; $f(0)=1$. And $f(a+1)=2(a+1)^2-3(a+1)+1=2a^2+4a+2-3a-3+1=2a^2+a$. Note $f(a+1)\\neq f(a)+1$.",
        "**Domain of $\\frac1{x-3}$ and $\\sqrt{x-2}$.** $x-3=0$ at $x=3$, so the domain is all real numbers except $3$, written $(-\\infty,3)\\cup(3,\\infty)$. For the root we need $x-2\\ge0$, so the domain is $[2,\\infty)$ in interval notation (a square bracket means the endpoint is included).",
        "**Mixed domain.** $q(x)=\\frac{\\sqrt{x+1}}{x-4}$: the root needs $x\\ge-1$ and the fraction needs $x\\neq4$, so the domain is $[-1,4)\\cup(4,\\infty)$.",
        "**Range.** $x^2$ outputs only numbers $\\ge0$, so its range is $[0,\\infty)$. $f(x)=2x+1$ with domain all reals has range all reals; with domain $[0,3]$ its range is $[1,7]$.",
        "**Composition.** $f(x)=x+1$, $g(x)=x^2$: $f(g(2))=f(4)=5$ and $g(f(2))=g(3)=9$. As formulas $f(g(x))=x^2+1$ and $g(f(x))=(x+1)^2$. For $f(x)=\\sqrt x$, $g(x)=x-4$: $f(g(5))=\\sqrt1=1$ but $f(g(2))$ is undefined since $g(2)=-2$.",
        "**A real-world function.** A plumber charges $C(h)=50+40h$ dollars for $h$ hours; $C(3)=170$, the domain is $h\\ge0$, and $C(h)=250$ gives $40h=200$, $h=5$ hours. A piecewise rule: $p(x)=x^2$ if $x<0$ and $x+1$ if $x\\ge0$ has $p(-3)=9$ and $p(2)=3$.",
      ],
      example: [
        "**Spreadsheets and apps.** A tax rule, a shipping cost or a calorie counter is a function: one input (income, weight, serving) gives exactly one output.",
        "**Physics.** The height of a ball is $h(t)=20t-5t^2$ meters for $0\\le t\\le4$; $h(1)=15$ and $h(2)=20$, and the domain is the time the ball is in the air.",
        "**Temperature.** $F(C)=\\frac95C+32$ turns Celsius into Fahrenheit: $F(100)=212$.",
      ],
      mistakes: [
        "Reading $f(x)$ as $f\\cdot x$ or $f(a+1)$ as $f(a)+1$.",
        "Forgetting to substitute into **every** $x$, and forgetting parentheses around negative inputs: $f(-2)=2(-2)^2-3(-2)+1$.",
        "Giving the domain of a fraction as all reals, or ignoring the root condition.",
        "Mixing up the order in a composition: $f(g(x))$ applies $g$ first.",
        "Confusing the vertical line test (function) with the horizontal line test (invertible).",
      ],
      formulas: [
        "$f(x)$: one output per input",
        "domain: $x$ with denominator $\\neq0$ and radicand $\\ge0$ (even roots)",
        "$(f\\circ g)(x)=f(g(x))$",
        "interval notation: $[a,b]$ closed, $(a,b)$ open",
        "vertical line test",
      ],
      deep: {
        intro: [
          "**Functions as sets of pairs.** A function is a set of ordered pairs $(x,y)$ in which no two pairs share the same $x$ but different $y$. Tables, graphs and formulas are three ways of describing that set. Seeing the graph as the set $\\{(x,f(x))\\}$ explains why transformations like $f(x)+2$ shift the graph up.",
          "**One-to-one and onto.** A function is **one-to-one** if different inputs give different outputs (it passes the horizontal line test), and **onto** a set if every element of it is an output. $x^3$ is one-to-one on all reals; $x^2$ is not (since $(-2)^2=2^2$) until its domain is restricted to $x\\ge0$. Only one-to-one functions have inverses.",
          "**Functions in programming.** A function in code is the same idea with a type signature: inputs from a domain type and outputs in a codomain type. Pure functions return the same output for the same input, which makes them easy to test.",
        ],
        key: [
          "**A function** is a set of pairs with no repeated input.",
          "**One-to-one** functions can be inverted.",
          "**Programming functions** have domains and codomains too.",
        ],
        example: [
          "**Restricting a domain.** $x^2$ on $x\\ge0$ is one-to-one with inverse $\\sqrt x$.",
          "**Not a function.** $\\{(1,2),(1,3)\\}$ gives input $1$ two outputs.",
          "**Shift.** The graph of $f(x)+2$ is the graph of $f$ moved up $2$.",
        ],
        mistakes: [
          "Thinking every equation in $x$ and $y$ defines a function.",
          "Calling $x^2$ invertible on the whole real line.",
          "Assuming a function must have a formula.",
        ],
        formulas: [
          "one-to-one: $f(a)=f(b)\\Rightarrow a=b$",
          "inverse exists $\\iff$ one-to-one",
          "$f(g(x))$ domain: $x\\in\\text{dom}\\,g$, $g(x)\\in\\text{dom}\\,f$",
        ],
      },
      quiz: [
        mc("Basics", "If $f(x)=2x^2-3x+1$ then $f(3)$ equals", "$10$", ["$16$", "$6$", "$22$"], "$18-9+1$."),
        mc("Basics", "A function assigns to each input", "exactly one output", ["at least two outputs", "no output", "any number of outputs"], "That is the definition."),
        mc("Key ideas", "The domain of $\\frac1{x-3}$ is", "all real numbers except $3$", ["$x>3$ only", "all real numbers", "$x\\ge3$"], "Division by $0$."),
        mc("Key ideas", "The domain of $\\sqrt{x-2}$ is", "$[2,\\infty)$", ["$(2,\\infty)$ only", "$(-\\infty,2]$", "all reals"], "$x-2\\ge0$."),
        mc("Worked examples", "$f(a+1)$ for $f(x)=2x^2-3x+1$ equals", "$2a^2+a$", ["$f(a)+1$", "$2a^2-3a+2$", "$2a^2+4a$"], "Expand and simplify."),
        mc("Worked examples", "With $f(x)=x+1$ and $g(x)=x^2$, $f(g(2))$ is", "$5$", ["$9$", "$4$", "$6$"], "$g(2)=4$, then add $1$."),
        mc("Worked examples", "The domain of $\\frac{\\sqrt{x+1}}{x-4}$ is", "$[-1,4)\\cup(4,\\infty)$", ["$[-1,\\infty)$", "$(-\\infty,4)\\cup(4,\\infty)$", "$x>4$"], "Both conditions.", true),
        mc("Theory and proofs", "The vertical line test works because", "a vertical line meeting the graph twice means one input has two outputs", ["functions must be vertical", "graphs cannot be curved", "it tests the range"], "Same input, two outputs."),
        mc("Theory and proofs", "Composition is not commutative since", "$f(g(x))=x^2+1$ but $g(f(x))=(x+1)^2$ for $f=x+1$, $g=x^2$", ["$f(g(x))$ always equals $g(f(x))$", "composition is undefined", "it only works for linear functions"], "A counterexample."),
        mc("Theory and proofs", "The range of $x^2$ is", "$[0,\\infty)$", ["all reals", "$(-\\infty,0]$", "$x\\ge1$"], "Squares are non-negative.", true),
        mc("Common mistakes", "$f(a+1)$ is", "not generally $f(a)+1$", ["always $f(a)+1$", "always $f(a)f(1)$", "always $f(a)$"], "Substitute into every $x$."),
        mc("Common mistakes", "Which relation is NOT a function of $x$?", "$x^2+y^2=1$", ["$y=x^2$", "$y=\\sqrt x$", "$y=2x+1$"], "$x=0$ gives $y=\\pm1$."),
        mc("Common mistakes", "In $f(g(x))$ you apply", "$g$ first", ["$f$ first", "both at once", "neither"], "Inside out.", true),
        mc("Quick reference", "In interval notation a square bracket means the endpoint is", "included", ["excluded", "infinite", "negative"], "$[2,\\infty)$ includes $2$."),
        mc("Quick reference", "$F(C)=\\frac95C+32$ gives $F(100)=$", "$212$", ["$132$", "$180$", "$100$"], "$180+32$."),
      ],
    },
  );

  // ---- Radicals: factor out a square; rationalize with the conjugate. ----
  const simplify = (() => {
    let inner = text(240, 16, "simplify sqrt(72): pull out the biggest perfect square", label("fg-ta", "middle", 13));
    inner += rect(60, 34, 150, 46, "fg-fill-a", 6) + text(135, 62, "sqrt(72)", label("fg-t", "middle", 14));
    inner += arrow(212, 57, 258, 57, "fg-ink") + rect(260, 34, 160, 46, "fg-fill-b", 6) + text(340, 62, "sqrt(36 x 2)", label("fg-t", "middle", 14));
    inner += arrow(340, 82, 340, 106, "fg-ink") + text(340, 124, "sqrt(36) x sqrt(2) = 6 sqrt(2)", label("fg-tc", "middle", 14));
    inner += text(240, 156, "like radicals combine: sqrt(50) + sqrt(8) = 5 sqrt(2) + 2 sqrt(2) = 7 sqrt(2)", label("fg-t", "middle", 11));
    inner += text(240, 180, "no sum rule: sqrt(9) + sqrt(16) = 7, but sqrt(25) = 5", label("fg-tb", "middle", 12));
    return FG.svg(inner, "Steps for simplifying the square root of 72 as the square root of 36 times 2, which is 6 root 2, followed by combining like radicals and a warning that the root of a sum is not the sum of roots", { w: 480, h: 196 });
  })();
  const conj = (() => {
    let inner = text(240, 16, "rationalize 5 / (2 + sqrt 3) with the conjugate", label("fg-ta", "middle", 13));
    inner += text(240, 52, "5 (2 - sqrt 3)  /  (2 + sqrt 3)(2 - sqrt 3)", label("fg-t", "middle", 13));
    inner += text(240, 82, "denominator: 2^2 - (sqrt 3)^2 = 4 - 3 = 1", label("fg-tb", "middle", 13));
    inner += text(240, 112, "= 10 - 5 sqrt 3", label("fg-tc", "middle", 15));
    inner += text(240, 142, "check: 5 / 3.732 = 1.340  and  10 - 8.660 = 1.340", label("fg-t", "middle", 12));
    inner += text(240, 170, "(a + b)(a - b) = a^2 - b^2 removes the root", label("fg-tm", "middle", 11));
    return FG.svg(inner, "Rationalizing five over two plus root three by multiplying top and bottom by two minus root three, giving ten minus five root three, about 1.340", { w: 480, h: 186 });
  })();
  FIGURES["radicals-rational-exponents-simplifying-rationalizing"] = [
    { section: "Key ideas", caption: "Simplify by pulling out perfect squares.", svg: simplify },
    { section: "Worked examples", caption: "The conjugate removes the root from a denominator.", svg: conj },
  ];

  // ---- Functions: the machine; domain on a number line. ----
  const machine = (() => {
    let inner = text(240, 16, "f(x) = 2x^2 - 3x + 1", label("fg-ta", "middle", 14));
    inner += text(50, 78, "input 3", label("fg-t", "middle", 13)) + arrow(86, 74, 160, 74, "fg-ink");
    inner += rect(162, 40, 160, 66, "fg-fill-a", 8) + text(242, 68, "rule f", label("fg-ta", "middle", 14)) + text(242, 90, "2(3)^2 - 3(3) + 1", label("fg-t", "middle", 11));
    inner += arrow(324, 74, 398, 74, "fg-ink") + text(430, 78, "output 10", label("fg-tc", "middle", 13));
    inner += text(240, 138, "f(3) = 10 is the point (3, 10) on the graph", label("fg-t", "middle", 12));
    inner += text(240, 160, "f(a + 1) = 2a^2 + a   (not f(a) + 1)", label("fg-tb", "middle", 12));
    inner += text(240, 184, "each input gives exactly one output", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A function machine: the input 3 goes into the rule f of x equals 2x squared minus 3x plus 1 and the output 10 comes out, so f of 3 equals 10", { w: 480, h: 198 });
  })();
  const dom = (() => {
    const X = (v) => 240 + (v - 3) * 40;
    let inner = text(240, 14, "domains on the number line", label("fg-ta", "middle", 13));
    inner += text(10, 48, "sqrt(x - 2)", label("fg-t", "start", 12)) + line(110, 44, 470, 44, "fg-axis") + line(X(2), 44, 470, 44, "fg-a") + circle(X(2), 44, 5, "fg-fill-a") + text(X(2), 64, "2", label("fg-t", "middle", 11)) + text(400, 36, "x >= 2", label("fg-ta", "middle", 11));
    inner += text(10, 112, "1 / (x - 3)", label("fg-t", "start", 12)) + line(110, 108, 470, 108, "fg-a") + circle(X(3), 108, 5, "fg-box") + text(X(3), 128, "3 excluded", label("fg-tb", "middle", 11));
    inner += text(10, 172, "sqrt(x+1)/(x-4)", label("fg-t", "start", 11)) + line(110, 168, 470, 168, "fg-axis") + line(X(-1) < 110 ? 110 : X(-1), 168, 470, 168, "fg-a") + circle(X(4), 168, 5, "fg-box") + text(X(4), 188, "4 out", label("fg-tb", "middle", 11)) + text(125, 188, "starts at -1", label("fg-t", "start", 10));
    return FG.svg(inner, "Number lines showing the domain of the square root of x minus 2 starting at 2, the domain of one over x minus 3 excluding 3, and the domain of root x plus 1 over x minus 4 starting at minus 1 and excluding 4", { w: 480, h: 204 });
  })();
  FIGURES["function-notation-domain-range-composition"] = [
    { section: "Key ideas", caption: "A function machine: one input, exactly one output.", svg: machine },
    { section: "Worked examples", caption: "Domains: remove zeros of denominators and negative radicands.", svg: dom },
  ];
})();
