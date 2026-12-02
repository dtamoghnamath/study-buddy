// Free-response questions for guides added after the first library (batch 70: mathematics, high school, Algebra I completion).

(() => {
  Object.assign(FREE_RESPONSE, {
    "radicals-rational-exponents-simplifying-rationalizing": [
      fr(
        "(a) Simplify $\\sqrt{72}$ and $\\sqrt{50}+\\sqrt8$. (b) Evaluate $8^{2/3}$, $27^{-1/3}$ and $16^{3/4}$. (c) Rationalize $\\frac5{2+\\sqrt3}$. (d) Why is $\\sqrt9+\\sqrt{16}\\neq\\sqrt{25}$ a warning?",
        "**(a)** $\\sqrt{72}=\\sqrt{36\\cdot2}=6\\sqrt2$; $\\sqrt{50}+\\sqrt8=5\\sqrt2+2\\sqrt2=7\\sqrt2$.",
        "**(b)** $(\\sqrt[3]8)^2=4$; $\\frac1{\\sqrt[3]{27}}=\\frac13$; $(\\sqrt[4]{16})^3=8$.",
        "**(c)** Multiply by the conjugate: $\\frac{5(2-\\sqrt3)}{4-3}=10-5\\sqrt3\\approx1.340$.",
        "**(d)** $3+4=7$ but $\\sqrt{25}=5$: there is no rule $\\sqrt{a+b}=\\sqrt a+\\sqrt b$ (only for products and quotients).",
      ),
      fr(
        "(a) Solve $\\sqrt{x+3}=x-3$ and explain any extraneous solution. (b) Why must $x^{1/2}$ mean the square root? (c) What is $\\sqrt{x^2}$? (d) Evaluate $\\sqrt3\\cdot\\sqrt{12}$.",
        "**(a)** Squaring gives $x^2-7x+6=0$, so $x=1$ or $6$. Checking: $x=6$ gives $3=3$; $x=1$ gives $2=-2$, false. So $x=1$ is extraneous (squaring does not distinguish $2$ from $-2$); the solution is $x=6$.",
        "**(b)** The power rule $(x^a)^b=x^{ab}$ requires $(x^{1/2})^2=x^1=x$, so $x^{1/2}$ is a number whose square is $x$: the (non-negative) square root.",
        "**(c)** $\\sqrt{x^2}=|x|$, since a square root is never negative.",
        "**(d)** $\\sqrt{36}=6$.",
      ),
    ],
    "function-notation-domain-range-composition": [
      fr(
        "For $f(x)=2x^2-3x+1$: (a) find $f(3)$, $f(-2)$ and $f(a+1)$. (b) Is $f(a+1)=f(a)+1$? (c) What does $f(3)=10$ say about the graph?",
        "**(a)** $f(3)=18-9+1=10$; $f(-2)=8+6+1=15$; $f(a+1)=2(a+1)^2-3(a+1)+1=2a^2+a$.",
        "**(b)** No: $f(a)+1=2a^2-3a+2$, which differs from $2a^2+a$.",
        "**(c)** The point $(3,10)$ lies on the graph: input $3$, output $10$.",
      ),
      fr(
        "(a) Find the domains of $\\frac1{x-3}$, $\\sqrt{x-2}$ and $\\frac{\\sqrt{x+1}}{x-4}$. (b) With $f(x)=x+1$ and $g(x)=x^2$ compute $f(g(2))$, $g(f(2))$ and the formulas for both compositions. (c) Why does the vertical line test detect functions? (d) What is the range of $x^2$?",
        "**(a)** All reals except $3$; $[2,\\infty)$; $[-1,4)\\cup(4,\\infty)$.",
        "**(b)** $f(g(2))=5$, $g(f(2))=9$; $f(g(x))=x^2+1$, $g(f(x))=(x+1)^2$: composition is not commutative.",
        "**(c)** A vertical line at $x=a$ meeting the graph twice means the input $a$ has two outputs, which a function does not allow.",
        "**(d)** $[0,\\infty)$, since squares are never negative.",
      ),
    ],
  });
})();
