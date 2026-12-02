// Built-in topics (Mathematics, undergraduate, Numerical analysis, part 2): polynomial interpolation;
// numerical integration.
(() => {
  const { text, line, arrow, circle, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const curve = (f, a, b, P, steps = 120) => {
    let d = "";
    for (let i = 0; i <= steps; i++) {
      const x = a + ((b - a) * i) / steps;
      const [px, py] = P(x, f(x));
      d += `${i ? "L" : "M"}${px.toFixed(1)},${py.toFixed(1)}`;
    }
    return d;
  };
  const lagrange = (xs, ys) => (t) => {
    let sum = 0;
    for (let i = 0; i < xs.length; i++) {
      let p = ys[i];
      for (let j = 0; j < xs.length; j++) if (j !== i) p *= (t - xs[j]) / (xs[i] - xs[j]);
      sum += p;
    }
    return sum;
  };

  TOPICS.push(
    {
      id: "polynomial-interpolation-lagrange-newton-divided-differences-runge-chebyshev-nodes-splines",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Polynomial Interpolation: Lagrange and Newton Forms, Error, Runge's Phenomenon, Chebyshev Nodes and Splines",
      keywords: ["lagrange interpolation", "lagrange interpolating polynomial", "newton divided differences", "runge phenomenon", "chebyshev nodes", "cubic splines", "interpolation error formula", "piecewise linear interpolation error", "unique polynomial through n plus 1 points", "fitting a curve through data points exactly", "equispaced nodes versus chebyshev nodes", "interpolating a function at nodes"],
      intro: [
        "Given values of an unknown function at a few points, how do you estimate it in between? The classical answer is **interpolation**: find a polynomial that passes exactly through the data. There is exactly one polynomial of degree at most $n$ through $n+1$ points with distinct $x$-coordinates, and two convenient ways to write it, the **Lagrange form** and the **Newton form** with divided differences.",
        "The surprising lesson of the subject is that more points are not always better. High-degree interpolation through equally spaced points can oscillate wildly near the ends of the interval (**Runge's phenomenon**). Two remedies are used: choose the nodes cleverly (**Chebyshev nodes**), or use many low-degree pieces joined smoothly (**splines**).",
        "This guide gives the existence and uniqueness of the interpolating polynomial, both forms, the error formula, a worked example, Runge's phenomenon with its remedy, and piecewise methods.",
      ],
      key: [
        "**Existence and uniqueness.** For distinct nodes $x_0,\\ldots,x_n$ and values $y_0,\\ldots,y_n$ there is exactly one polynomial $p$ of degree $\\le n$ with $p(x_i)=y_i$.",
        "**Lagrange form.** $p(x)=\\sum_{i=0}^ny_i\\ell_i(x)$ with $\\ell_i(x)=\\prod_{j\\ne i}\\frac{x-x_j}{x_i-x_j}$, so $\\ell_i(x_j)=1$ if $i=j$ and $0$ otherwise. Through $(0,1),(1,3),(2,7)$ it gives $p(x)=x^2+x+1$, and $p(1.5)=4.75$.",
        "**Newton form.** $p(x)=f[x_0]+f[x_0,x_1](x-x_0)+f[x_0,x_1,x_2](x-x_0)(x-x_1)+\\cdots$ with divided differences $f[x_i,x_{i+1}]=\\frac{y_{i+1}-y_i}{x_{i+1}-x_i}$ and so on. For the same data, $f[0,1]=2$, $f[1,2]=4$, $f[0,1,2]=1$, so $p=1+2x+x(x-1)=x^2+x+1$. Adding a new point only adds one term.",
        "**Error formula.** If $f$ has $n+1$ continuous derivatives, $f(x)-p(x)=\\frac{f^{(n+1)}(\\xi)}{(n+1)!}\\prod_{i=0}^n(x-x_i)$ for some $\\xi$ in the interval. The error is small where $f^{(n+1)}$ is small and the product $\\prod(x-x_i)$ is small.",
        "**Linear interpolation.** On a grid of spacing $h$, $|f(x)-p(x)|\\le\\frac{h^2}8\\max|f''|$. For $\\sin x$ on a table with $h=0.1$ the error is at most $\\frac{0.01}8=0.00125$.",
        "**Runge's phenomenon.** For $f(x)=\\frac1{1+25x^2}$ on $[-1,1]$ with equally spaced nodes, the maximum error is $0.43$ for $n=5$, $1.9$ for $n=10$ and $2.1$ for $n=15$: it grows with the degree. The interpolant oscillates wildly near the endpoints.",
        "**Chebyshev nodes.** Choosing $x_k=\\cos\\frac{(2k+1)\\pi}{2n+2}$ (clustered near the ends) makes $\\max|\\prod(x-x_i)|$ as small as possible, equal to $2^{-n}$ on $[-1,1]$. For the same function the errors drop to $0.56$, $0.109$ and $0.083$ for $n=5,10,15$, and keep falling.",
        "**Splines.** A piecewise polynomial that is smooth at the joins. Piecewise linear interpolation has error $O(h^2)$. A cubic spline uses cubic pieces matching in value, slope and curvature at the nodes, with error $O(h^4)$, and avoids oscillations.",
        "**What interpolation is not.** It is for exact data. For noisy data, fitting a polynomial of lower degree by least squares is far more sensible than passing through every point.",
      ],
      theory: [
        "**Proof of uniqueness.** If $p$ and $q$ both interpolate the data and have degree $\\le n$, then $p-q$ has degree $\\le n$ but vanishes at $n+1$ distinct points. A nonzero polynomial of degree $\\le n$ has at most $n$ roots, so $p-q=0$. Existence follows from the Lagrange formula, which writes down a solution.",
        "**Where the error formula comes from.** Fix $x$ not a node and consider $g(t)=f(t)-p(t)-K\\prod(t-x_i)$ with $K$ chosen so that $g(x)=0$. Then $g$ has $n+2$ zeros, so by repeated applications of Rolle's theorem $g^{(n+1)}$ has a zero $\\xi$, and solving gives $K=\\frac{f^{(n+1)}(\\xi)}{(n+1)!}$.",
        "**Why equally spaced nodes fail.** The product $\\prod(x-x_i)$ is much larger near the ends of the interval than in the middle (up to $\\frac{n!h^{n+1}}4$), and for functions like $\\frac1{1+25x^2}$ with singularities at $\\pm\\frac i5$ in the complex plane, the derivatives $f^{(n+1)}$ grow so fast that the error bound explodes. Chebyshev nodes equalize the oscillations of the product, minimizing the worst case.",
        "**Why splines are practical.** Each piece is a low-degree polynomial, so there is no growth in oscillation with the number of points. A cubic spline through $n+1$ points is determined by $n+1$ values plus two boundary conditions, found by solving a tridiagonal linear system in $O(n)$ operations.",
      ],
      proofs: [
        "**Lagrange for three points.** $\\ell_0=\\frac{(x-1)(x-2)}{2}$, $\\ell_1=-x(x-2)$, $\\ell_2=\\frac{x(x-1)}2$. So $p=1\\cdot\\frac{(x-1)(x-2)}2+3\\cdot(-x(x-2))+7\\cdot\\frac{x(x-1)}2=x^2+x+1$. Check: $p(0)=1$, $p(1)=3$, $p(2)=7$, and $p(1.5)=2.25+1.5+1=4.75$.",
        "**Divided differences.** Table for $(0,1),(1,3),(2,7)$: first differences $\\frac{3-1}{1}=2$ and $\\frac{7-3}1=4$; second difference $\\frac{4-2}{2-0}=1$. Newton form $1+2(x-0)+1(x-0)(x-1)=x^2+x+1$.",
        "**Linear interpolation error.** On $[x_0,x_1]$ with $h=x_1-x_0$, $|(x-x_0)(x-x_1)|\\le\\frac{h^2}4$ and the error formula with $n=1$ gives $\\frac{|f''|}2\\cdot\\frac{h^2}4=\\frac{h^2}8\\max|f''|$. For $\\sin x$, $|f''|\\le1$ and $h=0.1$: $0.00125$.",
        "**Runge numerically.** With $n=10$ equally spaced nodes on $[-1,1]$, the interpolant of $\\frac1{1+25x^2}$ overshoots by $1.92$ near $x=\\pm0.95$ (the function itself is below $0.05$ there). With $n=10$ Chebyshev nodes the maximum error is $0.109$.",
        "**Chebyshev nodes.** For $n=2$ (three nodes) the Chebyshev nodes are $\\cos\\frac\\pi6=0.866,\\cos\\frac\\pi2=0,\\cos\\frac{5\\pi}6=-0.866$. They are closer together near the ends than equally spaced nodes $-1,0,1$ would be spaced inward, and the product $\\prod(x-x_i)=x^3-0.75x$ has maximum $0.25$ on $[-1,1]$, which is the minimum possible for three nodes.",
        "**Cubic splines.** Two cubics meet at an interior node with equal value, first and second derivatives, giving $3$ matching conditions per interior node. With $n$ pieces ($4n$ unknowns) and $3(n-1)+(n+1)$ conditions plus two end conditions the system closes. The natural spline sets $S''=0$ at the endpoints.",
      ],
      example: [
        "**Computer graphics and animation.** Curves and motion paths are splines (Bezier, B-splines); smoothness of velocity and acceleration at the joins is exactly the condition on first and second derivatives.",
        "**Lookup tables.** Calculators and engines store a function on a grid and interpolate between entries; the error formula tells how fine the grid must be for a given accuracy.",
        "**Numerical analysis building block.** Quadrature rules (Simpson, Gauss) and ODE solvers are derived by integrating or differentiating interpolating polynomials.",
      ],
      mistakes: [
        "Using a high-degree polynomial through many equally spaced points and trusting the result near the ends.",
        "Interpolating noisy data exactly, which reproduces the noise.",
        "Forgetting that the error formula involves an unknown $\\xi$: it gives a bound, not the exact error.",
        "Using $n$ points for degree $n$ instead of $n+1$ points for degree $n$.",
        "Extrapolating outside the data range; the polynomial error grows rapidly there.",
      ],
      formulas: [
        "$p(x)=\\sum y_i\\ell_i(x)$, $\\ell_i=\\prod_{j\\ne i}\\frac{x-x_j}{x_i-x_j}$",
        "$p(x)=f[x_0]+f[x_0,x_1](x-x_0)+\\cdots$",
        "$f(x)-p(x)=\\frac{f^{(n+1)}(\\xi)}{(n+1)!}\\prod(x-x_i)$",
        "linear interpolation error $\\le\\frac{h^2}8\\max|f''|$",
        "Chebyshev nodes $x_k=\\cos\\frac{(2k+1)\\pi}{2n+2}$",
      ],
      deep: {
        intro: [
          "**Barycentric form.** Lagrange interpolation can be evaluated stably and in $O(n)$ operations per point as $p(x)=\\frac{\\sum w_iy_i/(x-x_i)}{\\sum w_i/(x-x_i)}$ with weights $w_i=\\frac1{\\prod_{j\\ne i}(x_i-x_j)}$. For Chebyshev nodes the weights are simply alternating $\\pm1$ (halved at the ends).",
          "**Lebesgue constants.** The sensitivity of interpolation to errors in the data is measured by the Lebesgue constant $\\Lambda_n$, which grows exponentially like $\\frac{2^{n+1}}{en\\ln n}$ for equally spaced nodes but only logarithmically (about $\\frac2\\pi\\ln n+1$) for Chebyshev nodes.",
          "**Weierstrass and Chebyshev approximation.** Interpolation at Chebyshev nodes converges uniformly for any smooth enough function, a constructive form of the Weierstrass theorem; the best uniform approximation by degree-$n$ polynomials equioscillates $n+2$ times (Chebyshev's alternation theorem).",
        ],
        key: [
          "**Barycentric form** is stable and cheap.",
          "**Lebesgue constants** explain Runge growth.",
          "**Best approximation** equioscillates $n+2$ times.",
        ],
        example: [
          "**Weights.** For three equally spaced nodes $0,1,2$ the weights are $\\frac12,-1,\\frac12$.",
          "**Lebesgue.** For $n=20$ equally spaced nodes $\\Lambda_n\\approx10^4$; for Chebyshev nodes $\\Lambda_n\\approx3$.",
          "**Equioscillation.** The best linear fit to $x^2$ on $[0,1]$ errs by $\\frac18$ with alternating signs at $3$ points.",
        ],
        mistakes: [
          "Evaluating the Lagrange form naively, which is unstable and costs $O(n^2)$.",
          "Assuming the interpolation error is controlled by the data error alone.",
          "Confusing the best approximation with interpolation (they differ).",
        ],
        formulas: [
          "$p(x)=\\frac{\\sum w_iy_i/(x-x_i)}{\\sum w_i/(x-x_i)}$",
          "$\\Lambda_n\\sim\\frac2\\pi\\ln n$ for Chebyshev nodes",
          "best approximation equioscillates $n+2$ times",
        ],
      },
      quiz: [
        mc("Basics", "Through $n+1$ points with distinct $x$-values there is exactly one polynomial of", "degree at most $n$", ["degree $n+1$", "degree exactly $n$", "any degree"], "Existence by Lagrange, uniqueness by root counting."),
        mc("Basics", "The Lagrange basis polynomial $\\ell_i(x_j)$ equals", "$1$ if $i=j$ and $0$ otherwise", ["$x_j$", "$y_i$", "$0$ always"], "It picks out one data point."),
        mc("Key ideas", "The polynomial through $(0,1),(1,3),(2,7)$ is", "$x^2+x+1$", ["$2x+1$", "$x^2+2x+1$", "$3x^2+1$"], "Check $p(2)=7$."),
        mc("Key ideas", "Linear interpolation on spacing $h$ has error at most", "$\\frac{h^2}8\\max|f''|$", ["$\\frac h2\\max|f'|$", "$h^2\\max|f|$", "$\\frac{h}{8}$"], "From $\\frac{|f''|}2\\cdot\\frac{h^2}4$."),
        mc("Worked examples", "$p(1.5)$ for the polynomial through $(0,1),(1,3),(2,7)$ is", "$4.75$", ["$5$", "$4$", "$5.5$"], "$2.25+1.5+1$."),
        mc("Worked examples", "For $\\frac1{1+25x^2}$ with equally spaced nodes, increasing $n$", "makes the maximum error larger (Runge)", ["makes it smaller", "has no effect", "makes it zero"], "$0.43,1.9,2.1$ for $n=5,10,15$."),
        mc("Worked examples", "The second divided difference $f[0,1,2]$ of $(0,1),(1,3),(2,7)$ is", "$1$", ["$2$", "$4$", "$0$"], "$\\frac{4-2}{2}$.", true),
        mc("Theory and proofs", "The error formula involves", "$\\frac{f^{(n+1)}(\\xi)}{(n+1)!}\\prod(x-x_i)$", ["$f'(\\xi)$ only", "$\\prod y_i$", "$\\frac{f(\\xi)}{n!}$"], "Proved with Rolle's theorem."),
        mc("Theory and proofs", "Chebyshev nodes are better than equally spaced ones because they", "minimize the maximum of $\\prod(x-x_i)$", ["are equally spaced", "equal the data", "are all positive"], "The product is $2^{-n}$ at its largest."),
        mc("Theory and proofs", "A cubic spline matches adjacent pieces in", "value, first derivative and second derivative", ["value only", "value and slope only", "nothing"], "$C^2$ continuity."),
        mc("Common mistakes", "To interpolate noisy data it is better to", "fit a low-degree curve by least squares", ["use a very high degree polynomial", "use equally spaced nodes", "extrapolate"], "Exact interpolation reproduces the noise."),
        mc("Common mistakes", "Extrapolating a polynomial interpolant beyond the data", "can give very large errors", ["is as accurate as inside", "is exact", "is always linear"], "The product term grows fast."),
        mc("Common mistakes", "To fit degree $n$ you need", "$n+1$ points", ["$n$ points", "$n-1$ points", "$2n$ points"], "Number of coefficients.", true),
        mc("Quick reference", "Newton's form is convenient because", "adding a point adds one term", ["it needs no data", "it is always exact", "it avoids differences"], "The earlier terms do not change."),
        mc("Quick reference", "Piecewise linear interpolation has error of order", "$O(h^2)$", ["$O(h)$", "$O(h^4)$", "$O(1)$"], "$\\frac{h^2}8\\max|f''|$."),
      ],
    },
    {
      id: "numerical-integration-trapezoid-simpson-gaussian-quadrature-error-and-extrapolation",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Numerical Integration: Trapezoid, Simpson, Gaussian Quadrature, Error Orders and Extrapolation",
      keywords: ["composite trapezoid and simpson rules error", "simpson's rule", "simpsons rule", "gauss legendre quadrature", "romberg integration richardson extrapolation", "midpoint rule error", "order of accuracy of quadrature rules", "numerical integration error doubling the number of intervals", "adaptive quadrature", "quadrature rule exact for polynomials", "approximating a definite integral numerically"],
      intro: [
        "Most integrals have no closed-form antiderivative, so we approximate them: replace the function by something easy to integrate (a straight line, a parabola, a polynomial) on each small piece and add up. This is **numerical integration** or **quadrature**.",
        "The rules differ in how quickly the error falls as the step shrinks. The **trapezoid rule** has error proportional to $h^2$, **Simpson's rule** to $h^4$, and **Gaussian quadrature** is astonishingly accurate with very few points by choosing the points optimally. **Richardson extrapolation** combines coarse and fine estimates to cancel the leading error term.",
        "This guide derives the composite trapezoid and Simpson rules with their error formulas, shows the observed error orders numerically, introduces Gauss-Legendre quadrature and Romberg extrapolation, and explains when to use which.",
      ],
      key: [
        "**Composite trapezoid rule.** With $n$ intervals and $h=\\frac{b-a}n$: $T_n=h\\left[\\frac{f(a)}2+f(x_1)+\\cdots+f(x_{n-1})+\\frac{f(b)}2\\right]$. Error $=-\\frac{(b-a)h^2}{12}f''(\\xi)$, so it is $O(h^2)$.",
        "**Composite Simpson's rule.** For even $n$: $S_n=\\frac h3\\left[f(a)+4\\sum_{\\text{odd}}f(x_i)+2\\sum_{\\text{even}}f(x_i)+f(b)\\right]$. Error $=-\\frac{(b-a)h^4}{180}f^{(4)}(\\xi)$, so it is $O(h^4)$ and exact for cubics.",
        "**An example.** $\\int_0^1e^x\\,dx=e-1=1.718282$. The trapezoid rule with $n=4,8,16$ gives errors $8.9\\times10^{-3},2.2\\times10^{-3},5.6\\times10^{-4}$: each doubling of $n$ divides the error by about $4$. Simpson's rule gives errors $3.7\\times10^{-5},2.3\\times10^{-6},1.5\\times10^{-7}$: each doubling divides by about $16$.",
        "**Another example.** $\\int_0^\\pi\\sin x\\,dx=2$. Trapezoid with $n=4$ gives $1.8961$ and Simpson with $n=4$ gives $2.00456$.",
        "**Midpoint rule.** $M_n=h\\sum f(\\text{midpoints})$ has error $\\frac{(b-a)h^2}{24}f''(\\xi)$, half the size of the trapezoid error and of opposite sign.",
        "**Degree of exactness.** A rule has degree of exactness $d$ if it integrates every polynomial of degree $\\le d$ exactly: trapezoid $1$, midpoint $1$, Simpson $3$. Quadrature rules come from integrating an interpolating polynomial.",
        "**Gaussian quadrature.** With $n$ points chosen as the roots of the Legendre polynomial $P_n$ and optimal weights, the rule integrates exactly all polynomials of degree up to $2n-1$. The $2$-point rule on $[-1,1]$ uses nodes $\\pm\\frac1{\\sqrt3}$ with weights $1$, exact for cubics ($\\int x^3=0$) but not quartics ($\\frac29$ instead of $\\frac25$). On $\\int_0^1e^x$ the $2$-point rule has error $3.9\\times10^{-4}$ and the $3$-point rule $8.2\\times10^{-7}$.",
        "**Richardson extrapolation and Romberg.** Since the trapezoid error is $c_1h^2+c_2h^4+\\cdots$, combining $T_n$ and $T_{2n}$ as $\\frac{4T_{2n}-T_n}3$ cancels the $h^2$ term. With $T_4=1.7272$ and $T_8=1.7205$, this gives $1.7182842$, which is Simpson's value with error $2.3\\times10^{-6}$. Repeating gives Romberg integration.",
        "**Practical choices.** Smooth functions: Gaussian or Romberg. Functions with kinks or singularities: adaptive quadrature (subdivide where the error estimate is large). High dimensions: Monte Carlo integration, with error $\\frac\\sigma{\\sqrt n}$ independent of dimension.",
      ],
      theory: [
        "**Deriving Simpson's rule.** Interpolate $f$ on $[a,b]$ at $a$, midpoint $m$ and $b$ with a parabola and integrate: $\\int_a^bp=\\frac{b-a}6[f(a)+4f(m)+f(b)]$. With $h=\\frac{b-a}2$ this is $\\frac h3[f(a)+4f(m)+f(b)]$. Surprisingly the rule is exact for cubics too, because the cubic term $(x-m)^3$ integrates to $0$ by symmetry.",
        "**The error of the trapezoid rule.** Integrating the interpolation error formula for the linear interpolant on one panel gives $-\\frac{h^3}{12}f''(\\xi)$ per panel; summing $n$ panels with $nh=b-a$ gives $-\\frac{(b-a)h^2}{12}f''(\\xi)$. For periodic smooth functions the trapezoid rule is far better: the Euler-Maclaurin expansion's boundary terms cancel and the error decays faster than any power of $h$.",
        "**Why Gaussian quadrature is so accurate.** Choose nodes so that the node polynomial $\\prod(x-x_i)$ is orthogonal to all polynomials of degree below $n$. Then, for a polynomial of degree $<2n$, the part divisible by the node polynomial integrates to zero and exactness for degree $<n$ handles the remainder, giving exactness up to degree $2n-1$, twice as many as for equally spaced nodes.",
        "**Why extrapolation works.** If an approximation has an error expansion in known powers of $h$, two approximations with different step sizes can be combined to eliminate the leading term. This turns a second-order method into a fourth-order one, and repeating cancels more terms at almost no extra cost.",
      ],
      proofs: [
        "**Trapezoid on $e^x$, $n=4$.** $h=0.25$: $T_4=0.25\\left[\\frac{1+e}2+e^{0.25}+e^{0.5}+e^{0.75}\\right]=0.25[1.8591+1.2840+1.6487+2.1170]=1.7272$. Error $=1.7272-1.7183=8.9\\times10^{-3}$. The bound $\\frac{(b-a)h^2}{12}\\max f''=\\frac{0.0625}{12}e=0.0142$.",
        "**Simpson on $e^x$, $n=4$.** $S_4=\\frac{0.25}3\\left[1+e+4(e^{0.25}+e^{0.75})+2e^{0.5}\\right]=1.718319$. Error $3.7\\times10^{-5}$, within the bound $\\frac{h^4}{180}e=\\frac{0.0039}{180}\\cdot2.718=5.9\\times10^{-5}$.",
        "**Observing orders.** Trapezoid errors $8.94\\times10^{-3},2.24\\times10^{-3},5.59\\times10^{-4}$ for $n=4,8,16$: ratios $4.0,4.0$, so order $2$. Simpson errors $3.70\\times10^{-5},2.33\\times10^{-6},1.46\\times10^{-7}$: ratios $15.9,16.0$, so order $4$.",
        "**Gauss on $[-1,1]$.** The $2$-point rule gives $\\int x^3=\\left(-\\frac1{\\sqrt3}\\right)^3+\\left(\\frac1{\\sqrt3}\\right)^3=0$ (exact) and $\\int x^4\\approx2\\cdot\\frac19=\\frac29$ against the true $\\frac25$ (not exact), confirming degree of exactness $3=2\\cdot2-1$.",
        "**Gauss on $\\int_0^1e^x$.** Map the nodes to $0.5\\pm\\frac{0.5}{\\sqrt3}=0.2113,0.7887$ with weights $\\frac12$ each: $\\frac12(e^{0.2113}+e^{0.7887})=1.717896$, error $3.9\\times10^{-4}$ with only two evaluations. The $3$-point rule gives $1.7182810$, error $8.2\\times10^{-7}$.",
        "**Romberg step.** $\\frac{4T_8-T_4}3=\\frac{4(1.7205186)-1.7272219}3=1.7182842$, error $2.3\\times10^{-6}$, matching $S_8$; one extrapolation took the error from $2.2\\times10^{-3}$ to $2.3\\times10^{-6}$.",
      ],
      example: [
        "**Probability and statistics.** Cumulative probabilities of non-elementary densities (the normal cdf) are computed by numerical quadrature; expected values $\\int xf(x)\\,dx$ likewise.",
        "**Physics and engineering.** Work along a measured force curve, the area under experimental data, and finite-element integrals are computed with trapezoid or Gaussian rules.",
        "**Data and simulation.** For tabulated data with equal spacing the trapezoid and Simpson rules are the standard tools; for high-dimensional integrals Monte Carlo methods dominate.",
      ],
      mistakes: [
        "Using Simpson's rule with an odd number of intervals.",
        "Expecting the high-order rule to help when the integrand is not smooth (a kink or singularity limits the order).",
        "Forgetting the end-point weights $\\frac12$ in the trapezoid rule, or the alternating $4,2$ pattern in Simpson's rule.",
        "Using the error bound as the actual error. The bound uses a maximum of a derivative and is often pessimistic.",
        "Applying fixed-step rules to integrands with sharp peaks, where adaptive subdivision is needed.",
      ],
      formulas: [
        "$T_n=h\\left[\\frac{f(a)}2+\\sum f(x_i)+\\frac{f(b)}2\\right]$; error $-\\frac{(b-a)h^2}{12}f''$",
        "$S_n=\\frac h3\\left[f(a)+4\\sum_{\\text{odd}}+2\\sum_{\\text{even}}+f(b)\\right]$; error $-\\frac{(b-a)h^4}{180}f^{(4)}$",
        "Gauss $n$ points: exact to degree $2n-1$; $2$-point nodes $\\pm\\frac1{\\sqrt3}$",
        "Richardson: $\\frac{4T_{2n}-T_n}3=S_{2n}$",
        "midpoint error $\\frac{(b-a)h^2}{24}f''$",
      ],
      deep: {
        intro: [
          "**Newton-Cotes versus Gauss.** Newton-Cotes rules use equally spaced points and have degree of exactness about $n$; high-order ones have negative weights and are unstable. Gauss rules use optimal points, always positive weights, and are stable.",
          "**Adaptive quadrature.** Compare two estimates on an interval (for example $S_1$ on the whole interval and $S_2$ on two halves); if they differ by more than the tolerance, subdivide that interval recursively. Work concentrates where the integrand is difficult.",
          "**Singularities and change of variables.** An integral such as $\\int_0^1\\frac{dx}{\\sqrt x}$ defeats ordinary rules. The substitution $x=t^2$ turns it into $\\int_0^12\\,dt$, which any rule computes exactly; removing a singularity analytically is usually better than refining the mesh.",
        ],
        key: [
          "**Gauss weights are positive and stable.**",
          "**Adaptive quadrature** subdivides where the error is large.",
          "**Change variables** to remove singularities.",
        ],
        example: [
          "**Newton-Cotes.** The $9$-point rule has weights of both signs.",
          "**Adaptive.** On $\\int_0^1\\sqrt x\\,dx$, intervals near $0$ are subdivided the most.",
          "**Substitution.** $\\int_0^1\\frac{dx}{\\sqrt x}=\\int_0^12\\,dt=2$.",
        ],
        mistakes: [
          "Using a high-order Newton-Cotes rule with many equally spaced points.",
          "Ignoring an integrable singularity and trusting the output.",
          "Setting an absolute tolerance far below roundoff.",
        ],
        formulas: [
          "adaptive: subdivide if $|S_1-S_2|>$ tolerance",
          "$x=t^2$: $\\int_0^1\\frac{dx}{\\sqrt x}=\\int_0^12\\,dt$",
          "Gauss weights $w_i>0$",
        ],
      },
      quiz: [
        mc("Basics", "The trapezoid rule approximates the integrand on each interval by", "a straight line", ["a parabola", "a constant only", "a cubic"], "The area is that of a trapezoid."),
        mc("Basics", "Simpson's rule approximates the integrand by", "parabolas", ["lines", "cubics", "constants"], "Through three points per pair of intervals."),
        mc("Key ideas", "The composite trapezoid error is of order", "$h^2$", ["$h$", "$h^4$", "$h^8$"], "$-\\frac{(b-a)h^2}{12}f''$."),
        mc("Key ideas", "Doubling $n$ in Simpson's rule divides the error by about", "$16$", ["$2$", "$4$", "$8$"], "Order $4$: $2^4$."),
        mc("Worked examples", "$\\int_0^1e^x\\,dx$ equals", "$e-1\\approx1.718282$", ["$e$", "$1$", "$\\frac e2$"], "The antiderivative is $e^x$."),
        mc("Worked examples", "The $2$-point Gauss rule on $[-1,1]$ uses nodes", "$\\pm\\frac1{\\sqrt3}$ with weights $1$", ["$\\pm1$ with weights $1$", "$0$ with weight $2$", "$\\pm\\frac12$"], "Exact for cubics."),
        mc("Worked examples", "$\\frac{4T_8-T_4}3$ equals", "Simpson's rule with $8$ intervals", ["the midpoint rule", "$T_{16}$", "the exact integral"], "Richardson extrapolation.", true),
        mc("Theory and proofs", "An $n$-point Gaussian rule is exact for polynomials up to degree", "$2n-1$", ["$n$", "$n-1$", "$n^2$"], "Twice as many as equally spaced nodes."),
        mc("Theory and proofs", "Simpson's rule is exact for cubics because", "the cubic term integrates to zero by symmetry", ["it uses four points", "cubics are linear", "$h$ cancels"], "Its degree of exactness is $3$."),
        mc("Theory and proofs", "Richardson extrapolation works because", "the error has a known expansion in powers of $h$", ["the function is linear", "roundoff cancels", "$n$ is even"], "Two step sizes eliminate the leading term.", true),
        mc("Common mistakes", "Simpson's composite rule requires", "an even number of intervals", ["an odd number of intervals", "$h=1$", "a polynomial integrand"], "Parabolas cover pairs of intervals."),
        mc("Common mistakes", "A high-order rule on an integrand with a kink", "loses its high order", ["gains accuracy", "is exact", "becomes unstable always"], "The smoothness assumption fails."),
        mc("Common mistakes", "The error bound from the formula is", "an upper bound, often pessimistic", ["the exact error", "always zero", "a lower bound"], "It uses a maximum of the derivative.", true),
        mc("Quick reference", "For high-dimensional integrals the preferred method is", "Monte Carlo", ["Simpson's rule", "the trapezoid rule", "Newton-Cotes"], "Error $\\frac\\sigma{\\sqrt n}$ independent of dimension."),
        mc("Quick reference", "The midpoint rule's error compared with the trapezoid's is", "about half the size and opposite in sign", ["the same", "twice as large", "zero"], "$\\frac1{24}$ versus $\\frac1{12}$."),
      ],
    },
  );

  // ---- Interpolation: the equispaced Runge oscillation; Chebyshev nodes. ----
  const rungePlot = (() => {
    const ox = 40; const oy = 100; const sx = 110; const sy = 26;
    const P = (x, y) => [ox + (x + 1) * sx, oy - y * sy];
    const f = (x) => 1 / (1 + 25 * x * x); const n = 10;
    const xs = Array.from({ length: n + 1 }, (_, i) => -1 + (2 * i) / n);
    const p = lagrange(xs, xs.map(f));
    let inner = text(240, 14, "Runge: degree-10 interpolant of 1/(1 + 25 x^2), equal spacing", label("fg-ta", "middle", 12));
    inner += arrow(ox - 6, oy, ox + 236, oy, "fg-axis") + arrow(ox + sx, oy + 54, ox + sx, oy - 76, "fg-axis");
    let path = ""; for (let i = 0; i <= 200; i++) { const x = -1 + (2 * i) / 200; const y = Math.max(-1.6, Math.min(2.2, p(x))); path += `${i ? "L" : "M"}${P(x, y)[0].toFixed(1)},${P(x, y)[1].toFixed(1)}`; }
    inner += FG.path(path, "fg-b") + FG.path(curve(f, -1, 1, P), "fg-a");
    xs.forEach((x) => { inner += circle(...P(x, f(x)), 2.4, "fg-solid-a"); });
    inner += text(392, 54, "blue: the function", label("fg-ta", "middle", 11)) + text(392, 74, "orange: interpolant", label("fg-tb", "middle", 11)) + text(392, 100, "max error 1.9", label("fg-tb", "middle", 12)) + text(392, 120, "near the ends;", label("fg-t", "middle", 10)) + text(392, 134, "worse as n grows", label("fg-t", "middle", 10));
    return FG.svg(inner, "The function 1 over 1 plus 25 x squared on minus 1 to 1 as a narrow bump, and its degree 10 polynomial interpolant through 11 equally spaced points, which tracks the middle but oscillates wildly near the two ends with errors up to about 1.9; this is Runge's phenomenon, and the error grows with the degree", { w: 480, h: 176 });
  })();
  const chebyshevPlot = (() => {
    const ox = 40; const oy = 100; const sx = 110; const sy = 70;
    const P = (x, y) => [ox + (x + 1) * sx, oy - y * sy];
    const f = (x) => 1 / (1 + 25 * x * x); const n = 10;
    const xs = Array.from({ length: n + 1 }, (_, k) => Math.cos(((2 * k + 1) * Math.PI) / (2 * n + 2)));
    const p = lagrange(xs, xs.map(f));
    let inner = text(240, 14, "same function and degree, Chebyshev nodes", label("fg-ta", "middle", 12));
    inner += arrow(ox - 6, oy, ox + 236, oy, "fg-axis") + arrow(ox + sx, oy + 20, ox + sx, oy - 84, "fg-axis");
    inner += FG.path(curve(p, -1, 1, P, 200), "fg-b") + FG.path(curve(f, -1, 1, P), "fg-a");
    xs.forEach((x) => { inner += circle(...P(x, f(x)), 2.4, "fg-solid-c") + line(...P(x, 0), ...P(x, -0.06), "fg-c"); });
    inner += text(392, 54, "nodes cluster", label("fg-tc", "middle", 11)) + text(392, 70, "near the ends", label("fg-tc", "middle", 11)) + text(392, 98, "max error 0.109", label("fg-tc", "middle", 12)) + text(392, 120, "and it keeps falling", label("fg-t", "middle", 10)) + text(392, 134, "as n grows", label("fg-t", "middle", 10));
    return FG.svg(inner, "The same function 1 over 1 plus 25 x squared and its degree 10 interpolant through Chebyshev nodes, which are clustered near the endpoints of the interval; the interpolant now hugs the function everywhere, with maximum error about 0.109 instead of 1.9, and the error decreases as the degree increases", { w: 480, h: 176 });
  })();
  FIGURES["polynomial-interpolation-lagrange-newton-divided-differences-runge-chebyshev-nodes-splines"] = [
    { section: "Key ideas", caption: "With equally spaced nodes, a high-degree interpolant swings wildly near the ends of the interval.", svg: rungePlot },
    { section: "Worked examples", caption: "Clustering the nodes toward the ends tames the oscillation and makes the error fall with the degree.", svg: chebyshevPlot },
  ];

  // ---- Integration: trapezoids under e^x; error orders. ----
  const trapezoidFigure = (() => {
    const ox = 40; const oy = 140; const sx = 190; const sy = 40;
    const P = (x, y) => [ox + x * sx, oy - y * sy];
    const n = 4;
    let inner = text(240, 14, "trapezoid rule for the integral of e^x on [0, 1], n = 4", label("fg-ta", "middle", 12));
    inner += arrow(ox - 6, oy, ox + 210, oy, "fg-axis") + arrow(ox, oy + 6, ox, oy - 112, "fg-axis");
    for (let i = 0; i < n; i++) { const a = i / n; const b = (i + 1) / n; inner += FG.path(`M${P(a, 0)[0]},${P(a, 0)[1]} L${P(a, Math.exp(a))[0]},${P(a, Math.exp(a))[1]} L${P(b, Math.exp(b))[0]},${P(b, Math.exp(b))[1]} L${P(b, 0)[0]},${P(b, 0)[1]} Z`, "fg-b"); }
    inner += FG.path(curve(Math.exp, 0, 1, P), "fg-a");
    inner += text(330, 56, "T4 = 1.7272", label("fg-tb", "middle", 12)) + text(330, 76, "exact e - 1 = 1.7183", label("fg-t", "middle", 11)) + text(330, 98, "error 8.9e-3", label("fg-tb", "middle", 12)) + text(330, 120, "the chords lie above a", label("fg-tm", "middle", 10)) + text(330, 134, "convex curve: overestimate", label("fg-tm", "middle", 10));
    return FG.svg(inner, "The curve e to the x on the interval 0 to 1 with four trapezoids under it, each with a chord on top; because e to the x is convex the chords lie above the curve, so the trapezoid estimate 1.7272 overestimates the exact value 1.7183 by about 0.0089", { w: 480, h: 176 });
  })();
  const errorOrders = (() => {
    const ns = [4, 8, 16]; const trap = [8.94e-3, 2.24e-3, 5.59e-4]; const simp = [3.7e-5, 2.33e-6, 1.46e-7]; const gauss = [3.85e-4, 8.2e-7];
    const ox = 60; const oy = 142; const sx = 80;
    const L = (v) => oy - (Math.log10(v) + 7.2) * 18;
    let inner = text(240, 14, "error versus n on a log scale (integral of e^x on [0, 1])", label("fg-ta", "middle", 12));
    inner += line(ox, oy, ox + 3 * sx, oy, "fg-axis") + line(ox, oy, ox, 24, "fg-axis");
    [1e-2, 1e-4, 1e-6].forEach((v) => { inner += line(ox - 3, L(v), ox + 3 * sx, L(v), "fg-axis") + text(ox - 6, L(v) + 4, `1e${Math.round(Math.log10(v))}`, label("fg-tm", "end", 9)); });
    ns.forEach((n, i) => { inner += text(ox + (i + 0.5) * sx, oy + 14, `n=${n}`, label("fg-tm", "middle", 10)); });
    const pathOf = (arr, cls) => { inner += FG.path(arr.map((v, i) => `${i ? "L" : "M"}${(ox + (i + 0.5) * sx).toFixed(1)},${L(v).toFixed(1)}`).join(""), cls); arr.forEach((v, i) => { inner += circle(ox + (i + 0.5) * sx, L(v), 3, cls === "fg-b" ? "fg-solid-b" : "fg-solid-a"); }); };
    pathOf(trap, "fg-b"); pathOf(simp, "fg-a");
    inner += text(ox + 2.5 * sx + 6, L(trap[2]) + 4, "trapezoid", label("fg-tb", "start", 10)) + text(ox + 2.5 * sx + 6, L(simp[2]) + 4, "Simpson", label("fg-ta", "start", 10));
    inner += text(392, 56, "trapezoid: error / 4", label("fg-tb", "middle", 11)) + text(392, 72, "per doubling (order 2)", label("fg-tb", "middle", 10)) + text(392, 100, "Simpson: error / 16", label("fg-ta", "middle", 11)) + text(392, 116, "per doubling (order 4)", label("fg-ta", "middle", 10)) + text(392, 142, "Gauss 3 pts: 8e-7", label("fg-tc", "middle", 11));
    return FG.svg(inner, "A log scale plot of the error of the trapezoid and Simpson rules for the integral of e to the x from 0 to 1 with n equal to 4, 8 and 16: the trapezoid errors 8.9 times 10 to the minus 3, 2.2 times 10 to the minus 3 and 5.6 times 10 to the minus 4 fall by a factor of 4 per doubling, and the Simpson errors 3.7 times 10 to the minus 5, 2.3 times 10 to the minus 6 and 1.5 times 10 to the minus 7 fall by 16; the 3-point Gauss rule already has error 8 times 10 to the minus 7", { w: 480, h: 176 });
  })();
  FIGURES["numerical-integration-trapezoid-simpson-gaussian-quadrature-error-and-extrapolation"] = [
    { section: "Key ideas", caption: "Chords over a convex curve make the trapezoid rule overestimate.", svg: trapezoidFigure },
    { section: "Worked examples", caption: "Doubling the number of intervals divides the error by 4 for the trapezoid rule and by 16 for Simpson's rule.", svg: errorOrders },
  ];
})();
