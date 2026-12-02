// Built-in topics (Mathematics, undergraduate, Numerical analysis, part 1): floating-point error and conditioning;
// root finding.
(() => {
  const { text, line, arrow, circle, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const curve = (f, a, b, P, steps = 80) => {
    let d = "";
    for (let i = 0; i <= steps; i++) {
      const x = a + ((b - a) * i) / steps;
      const [px, py] = P(x, f(x));
      d += `${i ? "L" : "M"}${px.toFixed(1)},${py.toFixed(1)}`;
    }
    return d;
  };

  TOPICS.push(
    {
      id: "floating-point-arithmetic-rounding-error-cancellation-conditioning-stability",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Floating-Point Arithmetic: Rounding Error, Cancellation, Conditioning and Stability",
      keywords: ["ieee 754 double precision format", "numerical analysis", "numerical methods", "machine epsilon", "catastrophic cancellation", "machine epsilon and unit roundoff", "catastrophic cancellation examples", "why 0.1 plus 0.2 is not 0.3", "forward and backward error", "condition number of a function", "numerical stability of algorithms", "absolute and relative error", "overflow and underflow in double precision", "kahan summation", "avoiding cancellation in the quadratic formula"],
      intro: [
        "A computer cannot store most real numbers exactly. It keeps a fixed number of binary digits, so every number is rounded and every arithmetic operation introduces a small error. For many calculations this does not matter, but sometimes tiny rounding errors are magnified into completely wrong answers. **Numerical analysis** is the study of how to compute accurately despite this.",
        "Two separate ideas organize the subject. A **problem** can be **well or badly conditioned**: its answer may be insensitive or extremely sensitive to small changes in the data, regardless of how you compute it. An **algorithm** can be **stable or unstable**: it may or may not add errors beyond what the conditioning forces. Good numerical work picks stable algorithms and understands the conditioning of the problem.",
        "This guide explains the floating-point format and machine epsilon, relative and absolute error, catastrophic cancellation and how to avoid it, condition numbers, forward and backward error, and stable summation.",
      ],
      key: [
        "**The format.** A double-precision number is $\\pm(1+f)\\,2^e$ with a $52$-bit fraction $f$ (a $53$-bit significand), stored in $64$ bits. The largest finite value is about $1.80\\times10^{308}$ and the smallest normal positive value about $2.2\\times10^{-308}$; beyond those, overflow gives infinity and underflow gives zero or a subnormal.",
        "**Machine epsilon.** $\\varepsilon_{\\text{mach}}=2^{-52}\\approx2.22\\times10^{-16}$ is the gap between $1$ and the next double; the unit roundoff $u=2^{-53}\\approx1.11\\times10^{-16}$ bounds the relative error of rounding: $\\operatorname{fl}(x)=x(1+\\delta)$ with $|\\delta|\\le u$. In doubles, $1+2^{-53}=1$ but $1+2^{-52}>1$.",
        "**Why $0.1+0.2\\ne0.3$.** $0.1$ has no finite binary expansion, so it is stored as $0.1000000000000000055511\\ldots$ (relative error $5.6\\times10^{-17}$). Adding $0.1$ and $0.2$ gives $0.30000000000000004$, which is not the double nearest $0.3$. Test floating-point equality with a tolerance, not with $==$.",
        "**Absolute and relative error.** For an approximation $\\hat x$ of $x$, the absolute error is $|\\hat x-x|$ and the relative error is $\\frac{|\\hat x-x|}{|x|}$. Floating-point arithmetic guarantees small relative error per operation: $\\operatorname{fl}(a\\circ b)=(a\\circ b)(1+\\delta)$.",
        "**Catastrophic cancellation.** Subtracting two nearly equal numbers wipes out their leading digits and exposes earlier rounding errors. For $x=10^{16}$, $\\sqrt{x+1}-\\sqrt x$ evaluates to $0$ in double precision, while the algebraically equal $\\frac1{\\sqrt{x+1}+\\sqrt x}=5\\times10^{-9}$ is accurate. Likewise $\\frac{1-\\cos x}{x^2}$ at $x=10^{-8}$ gives $0$, but $\\frac{2\\sin^2(x/2)}{x^2}=0.5$.",
        "**The quadratic formula.** For $x^2-10^8x+1=0$ the small root computed as $\\frac{10^8-\\sqrt{10^{16}-4}}2$ is $7.45\\times10^{-9}$, wrong in the first digit; computing it as $\\frac{2c}{-b+\\sqrt{b^2-4ac}}=10^{-8}$ avoids the subtraction.",
        "**Conditioning.** The relative condition number of $f$ at $x$ is $\\kappa=\\left|\\frac{xf'(x)}{f(x)}\\right|$: a relative input perturbation $\\eta$ changes the output by about $\\kappa\\eta$. Subtraction $f(x)=x-1$ at $x=1.0001$ has $\\kappa=\\frac{1.0001}{0.0001}\\approx10^4$: ill conditioned, no matter how it is computed.",
        "**Forward and backward error.** Forward error is the error in the computed answer; backward error asks what perturbation of the input would make the computed answer exact. An algorithm is **backward stable** if the backward error is of size about $u$. Then forward error $\\lesssim\\kappa\\cdot u$.",
        "**Summation.** Naive summation of $n$ numbers can accumulate errors of order $nu$. Adding $0.1$ ten times gives $0.9999999999999999$, not $1$. Pairwise or compensated (Kahan) summation, or `math.fsum`, reduces the error to about $u$.",
      ],
      theory: [
        "**Where the model comes from.** The real numbers between powers of two are spaced $2^{-52}\\cdot2^e$ apart, so rounding to the nearest changes $x$ by at most half a spacing, a relative change of at most $2^{-53}$. The standard model says each of $+,-,\\times,\\div,\\sqrt{}$ returns the correctly rounded exact result, so $\\operatorname{fl}(a\\circ b)=(a\\circ b)(1+\\delta)$.",
        "**Why cancellation is dangerous.** If $a$ and $b$ are computed with relative error $u$, then $a-b$ has an absolute error about $u(|a|+|b|)$, which can be huge compared with $|a-b|$. The subtraction itself is exact; it is the earlier errors that it magnifies. The same relative error in the inputs gives relative error $\\frac{u(|a|+|b|)}{|a-b|}$ in the output.",
        "**Conditioning is a property of the problem.** The derivation: perturbing $x$ to $x(1+\\eta)$ changes $f$ by $f'(x)x\\eta$ to first order, a relative change $\\frac{xf'(x)}{f(x)}\\eta$. Nothing the algorithm does can remove this sensitivity; it can only avoid adding more.",
        "**Stable versus unstable algorithms.** Two algorithms for the same well-conditioned problem can differ hugely. Computing $\\sqrt{x+1}-\\sqrt x$ directly is unstable for large $x$ because it introduces a cancellation; the rationalized form $\\frac1{\\sqrt{x+1}+\\sqrt x}$ is stable. The fix is usually algebra, not more precision.",
      ],
      proofs: [
        "**The size of epsilon.** $\\varepsilon_{\\text{mach}}=2^{-52}=2.220446049250313\\times10^{-16}$. In double precision $1+2^{-53}$ rounds back to $1$ (ties to even), while $1+2^{-52}$ is the next representable number.",
        "**The representation of $0.1$.** The nearest double to $0.1$ is $0.1000000000000000055511151231257827\\ldots$, so the relative representation error is $5.55\\times10^{-17}<u$. After adding $0.1+0.2$ in floating point the result is $0.3000000000000000444\\ldots$, which prints as $0.30000000000000004$.",
        "**Cancellation example.** For $x=10^8$: $\\sqrt{x+1}-\\sqrt x$ evaluates in double precision to $5.0000000556\\times10^{-5}$, with only about $8$ correct digits (true value $4.99999998750\\times10^{-5}$), while $\\frac1{\\sqrt{x+1}+\\sqrt x}=4.9999999875\\times10^{-5}$ is correct to full precision. At $x=10^{16}$ the direct formula returns exactly $0$.",
        "**Quadratic roots.** With $a=1,b=-10^8,c=1$ the larger root is $\\approx10^8$ and the smaller, by $\\frac{2c}{-b+\\sqrt{b^2-4ac}}$, is $10^{-8}$. The direct formula for the smaller root subtracts two numbers near $10^8$ and returns $7.45\\times10^{-9}$, a $25\\%$ error.",
        "**Condition number of subtraction.** For $f(x)=x-1$, $\\kappa=\\left|\\frac{x\\cdot1}{x-1}\\right|$; at $x=1.0001$ it equals $10{,}001$. A relative error of $10^{-16}$ in $x$ becomes a relative error of about $10^{-12}$ in $x-1$, so we lose $4$ of $16$ digits no matter what.",
        "**Summation.** Ten additions of $0.1$ give $0.9999999999999999$ (error $1.1\\times10^{-16}$); one million additions of $0.1$ give $100000.0000013$ with an error of about $10^{-6}$ in naive summation, which a compensated sum avoids.",
      ],
      example: [
        "**Statistics.** The textbook variance formula $E[X^2]-(E[X])^2$ suffers cancellation when the mean is large compared with the spread; the two-pass or Welford algorithm computes the sum of squared deviations from the mean and is stable.",
        "**Graphics and games.** Coordinates far from the origin lose precision, so a game world far from $(0,0)$ jitters; engines re-centre coordinates or use double precision for positions.",
        "**Finance and science.** Money is stored in integers (cents) or decimal types because binary floating point cannot represent $0.10$; large simulations use compensated sums and careful ordering of operations to keep errors under control.",
      ],
      mistakes: [
        "Testing $a==b$ for floating-point numbers instead of $|a-b|\\le$ tolerance (relative and absolute).",
        "Subtracting nearly equal quantities when a rearrangement avoids it.",
        "Blaming roundoff when the problem is actually ill conditioned; more digits or a better algorithm cannot fix sensitivity in the data.",
        "Assuming floating-point addition is associative. $(a+b)+c\\ne a+(b+c)$ in general, so summation order matters.",
        "Treating machine epsilon as the smallest positive number. It is the relative gap near $1$; the smallest positive normal number is about $2.2\\times10^{-308}$.",
      ],
      formulas: [
        "$\\operatorname{fl}(x)=x(1+\\delta)$, $|\\delta|\\le u=2^{-53}$",
        "$\\varepsilon_{\\text{mach}}=2^{-52}\\approx2.22\\times10^{-16}$",
        "relative error $=\\frac{|\\hat x-x|}{|x|}$",
        "$\\kappa_f(x)=\\left|\\frac{xf'(x)}{f(x)}\\right|$",
        "forward error $\\lesssim\\kappa\\times$ backward error",
      ],
      deep: {
        intro: [
          "**Subnormals and special values.** IEEE arithmetic includes $\\pm\\infty$, NaN (from $0/0$ or $\\infty-\\infty$) and subnormal numbers that fill the gap between $0$ and $2.2\\times10^{-308}$ with reduced precision. Comparing NaN with anything is false, so a NaN silently poisons a computation unless you check for it.",
          "**Error analysis of summation.** Naive summation of $n$ terms has error bound $(n-1)u\\sum|x_i|$; pairwise summation reduces it to $\\log_2n\\cdot u\\sum|x_i|$; Kahan's compensated algorithm keeps a running correction $c$ and achieves about $2u\\sum|x_i|$, independent of $n$.",
          "**Interval arithmetic and mixed precision.** Interval arithmetic carries a rigorous enclosure of the true value through a computation, giving guaranteed error bounds. Modern machine learning uses half and single precision for speed with double accumulation, relying on the stability of the algorithms.",
        ],
        key: [
          "**NaN and infinity** have special comparison rules.",
          "**Kahan summation** gives error independent of $n$.",
          "**Interval arithmetic** provides guaranteed bounds.",
        ],
        example: [
          "**NaN.** `float('nan') == float('nan')` is false.",
          "**Pairwise.** Summing $10^6$ terms has bound about $20u$ instead of $10^6u$.",
          "**Mixed precision.** Multiply in half precision and accumulate in single.",
        ],
        mistakes: [
          "Using `==` to detect NaN.",
          "Assuming Kahan summation survives aggressive compiler reordering.",
          "Believing lower precision is always unsafe; many algorithms tolerate it.",
        ],
        formulas: [
          "naive sum error $\\le(n-1)u\\sum|x_i|$",
          "pairwise: $\\approx\\log_2n\\cdot u\\sum|x_i|$",
          "Kahan: $\\approx2u\\sum|x_i|$",
        ],
      },
      quiz: [
        mc("Basics", "The machine epsilon of double precision is about", "$2.2\\times10^{-16}$", ["$10^{-8}$", "$10^{-308}$", "$10^{-3}$"], "$2^{-52}$."),
        mc("Basics", "In floating point, $0.1+0.2$ evaluates to", "$0.30000000000000004$", ["exactly $0.3$", "$0.2$", "$0.31$"], "Neither $0.1$ nor $0.2$ is exactly representable."),
        mc("Key ideas", "Catastrophic cancellation happens when you", "subtract two nearly equal numbers", ["add two large numbers", "multiply by zero", "divide by one"], "Leading digits cancel and earlier rounding errors dominate."),
        mc("Key ideas", "The relative condition number of $f$ at $x$ is", "$\\left|\\frac{xf'(x)}{f(x)}\\right|$", ["$|f'(x)|$", "$|f(x)/x|$", "$|f(x)f'(x)|$"], "A relative input change is magnified by this factor."),
        mc("Worked examples", "For large $x$, a stable way to compute $\\sqrt{x+1}-\\sqrt x$ is", "$\\frac1{\\sqrt{x+1}+\\sqrt x}$", ["subtract directly", "use more digits only", "$\\sqrt{x}$"], "It avoids the cancellation."),
        mc("Worked examples", "The small root of $x^2-10^8x+1$ is accurately computed by", "$\\frac{2c}{-b+\\sqrt{b^2-4ac}}$", ["$\\frac{-b-\\sqrt{b^2-4ac}}{2a}$", "$-b/a$", "$c/b$ rounded"], "The other form subtracts nearly equal numbers."),
        mc("Worked examples", "$f(x)=x-1$ at $x=1.0001$ has condition number about", "$10^4$", ["$1$", "$10^{-4}$", "$10^{16}$"], "$\\frac{1.0001}{0.0001}$.", true),
        mc("Theory and proofs", "The standard model says $\\operatorname{fl}(a+b)=$", "$(a+b)(1+\\delta)$ with $|\\delta|\\le u$", ["$a+b$ exactly", "$(a+b)+u$", "$a+b$ rounded toward zero always"], "A small relative error per operation."),
        mc("Theory and proofs", "Conditioning is a property of", "the problem, independent of the algorithm", ["the algorithm only", "the computer only", "the programming language"], "An ill-conditioned problem is sensitive whatever you do."),
        mc("Theory and proofs", "A backward stable algorithm gives the exact answer to", "a slightly perturbed input", ["the exact input", "a random problem", "a different problem entirely"], "Forward error $\\lesssim\\kappa\\times$ backward error.", true),
        mc("Common mistakes", "To test whether two computed doubles are 'equal' you should", "compare $|a-b|$ with a tolerance", ["use $==$", "compare their bit patterns only", "subtract and test for $0$"], "Rounding makes exact equality unreliable."),
        mc("Common mistakes", "Floating-point addition is", "not associative in general", ["associative", "exact", "commutative only for integers"], "Summation order changes rounding."),
        mc("Common mistakes", "Machine epsilon is", "the relative spacing of doubles near $1$, not the smallest positive number", ["the smallest positive double", "the largest double", "zero"], "The smallest normal is about $2.2\\times10^{-308}$.", true),
        mc("Quick reference", "Compensated (Kahan) summation reduces error to about", "$u$ times the sum of absolute values, independent of $n$", ["$nu$", "$n^2u$", "zero"], "It tracks the lost low-order bits."),
        mc("Quick reference", "A double has how many bits in its significand (including the implicit bit)?", "$53$", ["$52$ exactly with no implicit bit", "$64$", "$24$"], "$52$ stored plus $1$ implicit."),
      ],
    },
    {
      id: "root-finding-bisection-newton-secant-fixed-point-order-of-convergence",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Root Finding: Bisection, Newton, Secant and Fixed-Point Iteration, and Orders of Convergence",
      keywords: ["newtons method", "order of convergence", "newton's method convergence order two", "newtons method convergence order two", "secant method", "order of convergence of an iteration", "newton method failure cases", "newton's method for roots of polynomials", "linear versus quadratic convergence", "stopping criteria for iterative methods", "newton method for a double root", "solving x cubed plus x minus 1 equals 0", "brent's method hybrid root finding", "root of an equation by iteration"],
      intro: [
        "Most equations $f(x)=0$ cannot be solved in closed form, so you compute a sequence of approximations $x_0,x_1,x_2,\\ldots$ that converge to a root. Methods differ in how reliable they are, and in how fast the error shrinks. A method that gains one correct digit per step is very different from one that doubles the number of correct digits per step.",
        "The slow, safe method is **bisection**, which just halves an interval. The fast method is **Newton's method**, which uses the tangent line and converges quadratically near a simple root, but can fail. Between them lie the **secant method**, which needs no derivative, and the general idea of **fixed-point iteration**, whose convergence is governed by a derivative bound, the same contraction idea you met in metric spaces.",
        "This guide gives the methods, a precise definition of the order of convergence, the standard failure modes, and a worked comparison on one equation.",
      ],
      key: [
        "**Bisection.** If $f$ is continuous and $f(a)f(b)<0$, a root lies in $[a,b]$. Repeatedly halve the interval, keeping the half with a sign change. After $n$ steps the error is at most $\\frac{b-a}{2^n}$: about $20$ steps for an error below $10^{-6}$ on $[0,1]$. It always converges but gains only one bit per step (linear convergence).",
        "**Newton's method.** $x_{n+1}=x_n-\\frac{f(x_n)}{f'(x_n)}$ (the root of the tangent line). For $f(x)=x^2-2$ from $x_0=1$: $1,1.5,1.41667,1.414216,1.41421356,\\ldots$, with errors $0.41,0.086,0.0025,2\\times10^{-6},1.6\\times10^{-12}$. The number of correct digits roughly doubles each step.",
        "**Order of convergence.** An iteration has order $p$ if $|e_{n+1}|\\approx C|e_n|^p$, where $e_n=x_n-x^*$. Order $1$ is linear (a constant factor $C<1$ per step), order $2$ is quadratic. Newton's method is quadratic at a simple root with $f'(x^*)\\ne0$: $e_{n+1}\\approx\\frac{f''(x^*)}{2f'(x^*)}e_n^2$.",
        "**The equation $x^3+x-1=0$.** The root is $0.6823278038$. Newton from $x_0=1$ gives $1,0.75,0.686047,0.682340,0.6823278039$: five steps for ten digits. Bisection on $[0,1]$ needs about $34$ steps for that accuracy.",
        "**Secant method.** Replace $f'$ by the slope of the chord through the last two points: $x_{n+1}=x_n-f(x_n)\\frac{x_n-x_{n-1}}{f(x_n)-f(x_{n-1})}$. It needs only function values, and has order $\\frac{1+\\sqrt5}2\\approx1.618$. For $x^3+x-1$ from $0,1$: $0.5,0.6364,0.69005,0.68202,0.682326,0.6823278$.",
        "**Fixed-point iteration.** Solve $x=g(x)$ by $x_{n+1}=g(x_n)$. If $|g'|\\le c<1$ near the fixed point, the iteration converges linearly with ratio about $|g'(x^*)|$. The iteration $x_{n+1}=\\cos x_n$ converges to $0.7391$ with $|g'|=\\sin(0.7391)=0.674$. Newton's method is the fixed-point iteration $g(x)=x-\\frac f{f'}$, whose derivative vanishes at a simple root, which is why it is quadratic.",
        "**Multiple roots.** At a double root, $f'(x^*)=0$ and Newton converges only linearly, halving the error each step: for $f(x)=(x-1)^2$ from $x_0=2$ the errors are $0.5,0.25,0.125,\\ldots$. Multiplicity $m$ can be restored to quadratic by using $x_{n+1}=x_n-m\\frac f{f'}$.",
        "**How Newton fails.** If $f'(x_n)=0$ the step is undefined; a poor starting point can send the iterates off to infinity, or around a cycle. For $f(x)=\\sqrt[3]x$, $x_{n+1}=-2x_n$, so the iterates run away from the root at $0$.",
        "**Practical methods and stopping.** Robust software combines methods (Brent's method uses bisection as a safeguard with secant and inverse quadratic interpolation for speed). Stop when $|x_{n+1}-x_n|$ or $|f(x_n)|$ is small relative to the tolerance, and always cap the number of iterations.",
      ],
      theory: [
        "**Why bisection converges.** The interval length after $n$ steps is $\\frac{b-a}{2^n}$, and the root stays inside it, so the midpoint is within $\\frac{b-a}{2^{n+1}}$ of the root. The guarantee depends only on continuity and a sign change, so it never fails, but it never speeds up.",
        "**Why Newton is quadratic.** Taylor expansion about the root: $0=f(x^*)=f(x_n)+f'(x_n)(x^*-x_n)+\\frac{f''(\\xi)}2(x^*-x_n)^2$. Dividing by $f'(x_n)$ and rearranging gives $x_{n+1}-x^*=\\frac{f''(\\xi)}{2f'(x_n)}(x_n-x^*)^2$. So the new error is proportional to the square of the old error, once $f'(x^*)\\ne0$.",
        "**Why fixed-point iteration converges.** If $|g'|\\le c<1$ on an interval mapped into itself, then by the mean value theorem $|x_{n+1}-x^*|=|g(x_n)-g(x^*)|\\le c|x_n-x^*|$: a contraction, so the Banach fixed point theorem applies and the error shrinks by at least $c$ each step.",
        "**Quadratic convergence in practice.** Quadratic convergence doubles digits only after the iterates are close enough; far from the root Newton can behave erratically. This is why global strategies (line search, bracketing) are used with it. The error after convergence is eventually limited by floating-point roundoff near $10^{-16}$.",
      ],
      proofs: [
        "**Bisection steps.** To get an error of $10^{-6}$ on $[0,1]$ we need $2^{-n}\\le10^{-6}$, so $n\\ge\\log_2(10^6)=19.9$: $20$ steps. For $x^3+x-1$ on $[0,1]$, $f(0)=-1<0<1=f(1)$, and the midpoints $0.5,0.75,0.625,0.6875,0.65625,\\ldots$ trap the root $0.68233$.",
        "**Newton for $\\sqrt2$.** With $f=x^2-2$, $x_{n+1}=\\frac12\\left(x_n+\\frac2{x_n}\\right)$. $x_1=1.5$, $x_2=1.416667$, $x_3=1.4142157$, $x_4=1.41421356237$. The errors are $8.6\\times10^{-2},2.5\\times10^{-3},2.1\\times10^{-6},1.6\\times10^{-12}$: each is about $0.35\\times$ the square of the previous one, matching $\\frac{f''}{2f'}=\\frac1{2\\sqrt2}=0.354$.",
        "**Secant versus Newton on $x^3+x-1$.** Secant from $0,1$: $0.5,0.6364,0.6901,0.68202,0.682326,0.68232780$ (about $7$ evaluations for $8$ digits). Newton: $1,0.75,0.686,0.68234,0.6823278039$ ($4$ steps but each needs $f$ and $f'$). Secant uses fewer derivative evaluations, and often wins in total cost.",
        "**Fixed point of cosine.** $x_{n+1}=\\cos x_n$ from $1$: $0.5403,0.8576,0.6543,0.7935,0.7014,0.7640,\\ldots$, converging to $0.739085$. The errors shrink by about $0.67$ each step, the value of $|g'(x^*)|=\\sin(0.739)$: linear convergence.",
        "**A double root.** For $f=(x-1)^2$, $\\frac f{f'}=\\frac{x-1}2$, so $x_{n+1}-1=\\frac12(x_n-1)$. From $x_0=2$ the errors are $0.5,0.25,0.125,0.0625,0.03125$: one binary digit per step, like bisection.",
        "**A failure.** For $f(x)=x^{1/3}$, $f'=\\frac13x^{-2/3}$ and $\\frac f{f'}=3x$, so $x_{n+1}=x_n-3x_n=-2x_n$: the iterates $1,-2,4,-8,\\ldots$ diverge from the root at $0$.",
      ],
      example: [
        "**Square roots and reciprocals.** Calculators and processors compute $\\sqrt a$ and $\\frac1a$ by Newton's method (e.g. $x_{n+1}=x_n(2-ax_n)$ for $\\frac1a$), converging to full precision in a handful of steps from a table lookup.",
        "**Optimization and machine learning.** Minimizing a function means finding a root of its gradient; Newton's method (with the Hessian) and quasi-Newton methods such as BFGS are the standard fast optimizers.",
        "**Engineering design.** Solving $f(x)=0$ for the equilibrium of a nonlinear system, the operating point of a circuit, or the implicit stage equations of an ODE solver all use Newton or secant iterations, often starting from the previous solution.",
      ],
      mistakes: [
        "Starting Newton's method where $f'$ is near $0$, or without checking that the iterates stay in a region where $f$ behaves.",
        "Using bisection without verifying that $f$ is continuous and changes sign on the interval.",
        "Expecting quadratic convergence at a multiple root.",
        "Stopping when $|f(x_n)|$ is tiny without considering that a flat function can have a small $f$ far from the root.",
        "Forgetting an iteration cap; a method that does not converge will otherwise loop forever.",
      ],
      formulas: [
        "bisection: error $\\le\\frac{b-a}{2^n}$",
        "Newton: $x_{n+1}=x_n-\\frac{f(x_n)}{f'(x_n)}$; $e_{n+1}\\approx\\frac{f''}{2f'}e_n^2$",
        "secant: $x_{n+1}=x_n-f(x_n)\\frac{x_n-x_{n-1}}{f(x_n)-f(x_{n-1})}$, order $\\approx1.618$",
        "fixed point: converges if $|g'(x^*)|<1$; ratio $|g'(x^*)|$",
        "order $p$: $|e_{n+1}|\\approx C|e_n|^p$",
      ],
      deep: {
        intro: [
          "**Newton's method for systems.** For $F:\\mathbb R^n\\to\\mathbb R^n$, $x_{k+1}=x_k-J(x_k)^{-1}F(x_k)$ where $J$ is the Jacobian matrix; in practice one solves $J\\,\\Delta x=-F$ at each step. It is quadratically convergent near a root with invertible Jacobian, and is the basis of nonlinear solvers.",
          "**Newton's method in the complex plane.** Applying Newton to $z^3-1$ gives a fractal: the plane splits into three basins of attraction (one per cube root of $1$) whose boundaries have infinitely fine structure, showing how sensitive the choice of starting point can be.",
          "**Halley's method and higher order.** Halley's iteration uses $f''$ and converges cubically; the cost of extra derivatives usually outweighs the gain. In practice, quadratically convergent Newton with good starting values is hard to beat.",
        ],
        key: [
          "**Systems:** solve $J\\Delta x=-F$.",
          "**Basins of attraction** for Newton can be fractal.",
          "**Halley** is cubic but needs $f''$.",
        ],
        example: [
          "**System.** For $x^2+y^2=4$, $xy=1$, Newton from $(2,0.5)$ converges in a few steps.",
          "**Fractal.** Starting points near the boundary between basins can converge to any of the three roots.",
          "**Halley.** For $\\sqrt2$ it gives $1.4142$ after about $2$ steps.",
        ],
        mistakes: [
          "Inverting $J$ explicitly instead of solving the linear system.",
          "Expecting global convergence of Newton from any start.",
          "Using higher order methods without accounting for the cost of derivatives.",
        ],
        formulas: [
          "$x_{k+1}=x_k-J(x_k)^{-1}F(x_k)$",
          "Halley: cubic convergence using $f,f',f''$",
          "basins of attraction of $z^3-1$ under Newton",
        ],
      },
      quiz: [
        mc("Basics", "Bisection requires", "a continuous $f$ with $f(a)f(b)<0$", ["a derivative", "a convex $f$", "$f(a)=0$"], "A sign change guarantees a root."),
        mc("Basics", "Newton's method iterates", "$x_{n+1}=x_n-\\frac{f(x_n)}{f'(x_n)}$", ["$x_{n+1}=x_n-f(x_n)$", "$x_{n+1}=\\frac{x_n+x_{n-1}}2$", "$x_{n+1}=f'(x_n)$"], "The root of the tangent line."),
        mc("Key ideas", "Bisection after $n$ steps has error at most", "$\\frac{b-a}{2^n}$", ["$\\frac{b-a}n$", "$\\frac{b-a}{n^2}$", "$2^n$"], "Each step halves the interval."),
        mc("Key ideas", "Newton's method at a simple root converges", "quadratically", ["linearly", "never", "cubically"], "The error is squared each step."),
        mc("Worked examples", "Newton for $\\sqrt2$ from $x_0=1$ gives $x_1=$", "$1.5$", ["$2$", "$1.4$", "$1.25$"], "$\\frac12(1+\\frac21)$."),
        mc("Worked examples", "How many bisection steps give error below $10^{-6}$ on $[0,1]$?", "$20$", ["$6$", "$100$", "$10^6$"], "$\\log_2(10^6)=19.9$."),
        mc("Worked examples", "For $f(x)=(x-1)^2$ Newton's error each step is", "halved (linear convergence)", ["squared", "cubed", "zero"], "$f'(1)=0$: a double root.", true),
        mc("Theory and proofs", "The error relation for Newton is $e_{n+1}\\approx$", "$\\frac{f''(x^*)}{2f'(x^*)}e_n^2$", ["$e_n/2$", "$f'(x^*)e_n$", "$e_n^3$"], "From the Taylor expansion."),
        mc("Theory and proofs", "A fixed-point iteration $x_{n+1}=g(x_n)$ converges if", "$|g'|\\le c<1$ near the fixed point", ["$g'>1$", "$g$ is linear only", "$g(x)=x$ nowhere"], "It is a contraction."),
        mc("Theory and proofs", "The secant method has order about", "$1.618$", ["$1$", "$2$", "$3$"], "The golden ratio.", true),
        mc("Common mistakes", "For $f(x)=x^{1/3}$ Newton's iteration", "diverges, with $x_{n+1}=-2x_n$", ["converges quadratically", "converges linearly", "converges in one step"], "The derivative blows up at the root."),
        mc("Common mistakes", "Expecting quadratic convergence at a double root is", "wrong; convergence is linear", ["correct", "correct only with bisection", "always cubic"], "$f'(x^*)=0$."),
        mc("Common mistakes", "A robust solver should always", "cap the number of iterations", ["trust the first guess", "stop at $|f|=1$", "avoid bracketing"], "Otherwise it can loop forever.", true),
        mc("Quick reference", "$x_{n+1}=\\cos x_n$ converges to about", "$0.7391$", ["$0$", "$1$", "$\\pi/2$"], "The fixed point of cosine."),
        mc("Quick reference", "Brent's method combines", "bisection with secant and inverse quadratic interpolation", ["Newton and gradient descent", "Simpson and trapezoid", "LU and QR"], "Safe and fast."),
      ],
    },
  );

  // ---- Floating point: the cancellation; the number line near 1. ----
  const cancellationBars = (() => {
    let inner = text(240, 14, "cancellation: two correct formulas, very different accuracy", label("fg-ta", "middle", 12));
    inner += rect(14, 34, 214, 100, "fg-fill-b", 8) + text(121, 54, "sqrt(x+1) - sqrt(x)", label("fg-tb", "middle", 13)) + text(121, 78, "x = 10^16", label("fg-t", "middle", 11)) + text(121, 102, "computed: 0.0", label("fg-tb", "middle", 14)) + text(121, 122, "all digits lost", label("fg-tb", "middle", 11));
    inner += rect(252, 34, 214, 100, "fg-fill-c", 8) + text(359, 54, "1 / (sqrt(x+1) + sqrt(x))", label("fg-tc", "middle", 12)) + text(359, 78, "x = 10^16", label("fg-t", "middle", 11)) + text(359, 102, "computed: 5e-9", label("fg-tc", "middle", 14)) + text(359, 122, "correct to full precision", label("fg-tc", "middle", 11));
    inner += text(240, 156, "the subtraction exposes earlier rounding errors; algebra removes it", label("fg-t", "middle", 11));
    return FG.svg(inner, "Two boxes comparing algebraically equal formulas at x equal 10 to the 16: the direct difference of square roots evaluates to exactly 0 in double precision, losing every digit, while the rationalized form 1 over the sum of the square roots gives the correct 5 times 10 to the minus 9; cancellation of nearly equal numbers is the culprit", { w: 480, h: 176 });
  })();
  const numberLine = (() => {
    const ox = 40; const oy = 104;
    let inner = text(240, 14, "doubles near 1 are spaced 2.2e-16 apart", label("fg-ta", "middle", 12));
    inner += line(ox, oy, 440, oy, "fg-axis");
    const pts = [[80, "1"], [200, "1 + 2^-52"], [320, "1 + 2 . 2^-52"]];
    pts.forEach(([x, t]) => { inner += line(x, oy - 8, x, oy + 8, "fg-a") + circle(x, oy, 4, "fg-solid-a") + text(x, oy + 26, t, label("fg-ta", "middle", 10)); });
    inner += circle(140, oy, 4, "fg-solid-b") + text(140, oy - 30, "1 + 2^-53", label("fg-tb", "middle", 10)) + text(140, oy - 18, "tie: rounds to 1", label("fg-tb", "middle", 9));
    inner += arrow(128, oy - 8, 88, oy - 3, "fg-b");
    inner += text(240, 156, "u = 2^-53 bounds the relative rounding error of every operation", label("fg-t", "middle", 11));
    return FG.svg(inner, "A number line showing three adjacent double-precision numbers near 1: 1, 1 plus 2 to the minus 52 and 1 plus two times 2 to the minus 52; the real number 1 plus 2 to the minus 53 lies exactly halfway between 1 and the next double, and rounds to even, which is 1; so the unit roundoff u equal to 2 to the minus 53 bounds the relative error of rounding", { w: 480, h: 176 });
  })();
  FIGURES["floating-point-arithmetic-rounding-error-cancellation-conditioning-stability"] = [
    { section: "Key ideas", caption: "Doubles are discrete; every real number is rounded to a nearby one, with relative error at most u.", svg: numberLine },
    { section: "Worked examples", caption: "Rewriting the formula removes the subtraction and recovers all the digits.", svg: cancellationBars },
  ];

  // ---- Root finding: Newton's tangent step; error digits per step. ----
  const newtonTangent = (() => {
    const f = (x) => x * x - 2; const x0 = 1.8; const x1 = x0 - f(x0) / (2 * x0);
    const Q = (x, y) => [40 + (x - 0.9) * 200, 108 - y * 40];
    let inner = text(240, 14, "Newton: slide down the tangent to the axis", label("fg-ta", "middle", 12));
    inner += arrow(30, Q(0, 0)[1], 290, Q(0, 0)[1], "fg-axis");
    inner += FG.path(curve(f, 0.9, 2.0, Q, 60), "fg-a");
    inner += line(...Q(x0, f(x0)), ...Q(x1, 0), "fg-b");
    inner += line(...Q(x0, 0), ...Q(x0, f(x0)), "fg-ink", true);
    inner += circle(...Q(x0, f(x0)), 3.5, "fg-solid-a") + circle(...Q(x1, 0), 4, "fg-solid-b") + circle(...Q(Math.SQRT2, 0), 4, "fg-solid-c");
    inner += text(Q(x0, 0)[0], Q(0, 0)[1] + 16, "x0", label("fg-tm", "middle", 10)) + text(Q(x1, 0)[0] + 4, Q(0, 0)[1] + 16, "x1", label("fg-tb", "middle", 10)) + text(Q(Math.SQRT2, 0)[0] - 14, Q(0, 0)[1] - 10, "root", label("fg-tc", "middle", 10));
    inner += text(392, 56, "f(x) = x^2 - 2", label("fg-t", "middle", 11)) + text(392, 78, "x0 = 1.8: x1 = 1.4556", label("fg-t", "middle", 11)) + text(392, 100, "x1 is the tangent's", label("fg-tb", "middle", 11)) + text(392, 114, "root, closer to", label("fg-tb", "middle", 11)) + text(392, 128, "sqrt 2 = 1.41421", label("fg-tc", "middle", 11));
    return FG.svg(inner, "The parabola x squared minus 2 with a tangent line drawn at x0 equal to 1.8; the tangent crosses the horizontal axis at x1 equal to 1.4556, which is much closer to the root square root of 2, about 1.41421, than x0; repeating the step is Newton's method", { w: 480, h: 176 });
  })();
  const convergenceRates = (() => {
    const rows = [["bisection", "0.5, 0.25, 0.125, 0.0625, ...", "1 bit per step", "fg-tb", "fg-fill-b"], ["fixed pt (cos)", "x 0.67 each step", "linear, ratio |g'|", "fg-ta", "fg-fill-a"], ["secant", "order 1.618", "faster than linear", "fg-tc", "fg-fill-c"], ["Newton", "0.41, 0.086, 0.0025, 2e-6, 1.6e-12", "digits double", "fg-td", "fg-fill-d"]];
    let inner = text(240, 14, "error after each step, root finding for sqrt 2 (Newton) and friends", label("fg-ta", "middle", 11));
    rows.forEach(([n, s, d, c, f], i) => {
      const y = 28 + i * 34;
      inner += rect(10, y, 460, 28, f, 6) + text(100, y + 19, n, label(c, "end", 12)) + text(112, y + 19, s, label("fg-t", "start", 10)) + text(468, y + 19, d, label(c, "end", 10));
    });
    inner += text(240, 172, "Newton's error is roughly squared at each step: 0.086 to 0.0025 to 2e-6", label("fg-tm", "middle", 10));
    return FG.svg(inner, "A comparison of convergence rates: bisection halves the error each step, a fixed-point iteration shrinks it by a constant factor such as 0.67, the secant method has order 1.618, and Newton's method roughly squares the error each time, with errors 0.41, 0.086, 0.0025, 2 times 10 to the minus 6 and 1.6 times 10 to the minus 12, so the number of correct digits doubles", { w: 480, h: 176 });
  })();
  FIGURES["root-finding-bisection-newton-secant-fixed-point-order-of-convergence"] = [
    { section: "Key ideas", caption: "Each Newton step replaces the curve by its tangent line and jumps to where the tangent crosses the axis.", svg: newtonTangent },
    { section: "Worked examples", caption: "Methods differ enormously in how fast the error shrinks.", svg: convergenceRates },
  ];
})();
