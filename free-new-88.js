// Free-response questions for guides added after the first library (batch 88: mathematics, undergraduate, Numerical analysis).

(() => {
  Object.assign(FREE_RESPONSE, {
    "floating-point-arithmetic-rounding-error-cancellation-conditioning-stability": [
      fr(
        "(a) Explain why $0.1+0.2\\ne0.3$ in floating point and give machine epsilon. (b) What is the unit roundoff and what does it bound? (c) How should floating-point numbers be compared?",
        "**(a)** $0.1$ and $0.2$ have no finite binary expansion, so they are stored rounded (e.g. $0.1\\to0.1000000000000000055\\ldots$) and the sum is $0.30000000000000004$. Machine epsilon is $2^{-52}\\approx2.22\\times10^{-16}$.",
        "**(b)** $u=2^{-53}\\approx1.11\\times10^{-16}$ bounds the relative error of rounding: $\\operatorname{fl}(x)=x(1+\\delta)$ with $|\\delta|\\le u$.",
        "**(c)** With a tolerance: $|a-b|\\le\\text{tol}\\cdot\\max(|a|,|b|)$ (plus an absolute tolerance near $0$), not with $==$.",
      ),
      fr(
        "(a) Explain catastrophic cancellation and give a stable form of $\\sqrt{x+1}-\\sqrt x$. (b) Compute the condition number of $f(x)=x-1$ at $x=1.0001$. (c) Distinguish conditioning from stability.",
        "**(a)** Subtracting nearly equal numbers cancels leading digits and exposes earlier rounding errors. For large $x$ use $\\frac1{\\sqrt{x+1}+\\sqrt x}$; at $x=10^{16}$ the direct form returns $0$ and the stable form gives $5\\times10^{-9}$.",
        "**(b)** $\\kappa=\\left|\\frac{xf'(x)}{f(x)}\\right|=\\frac{1.0001}{0.0001}\\approx10^4$, so about $4$ digits are lost regardless of the algorithm.",
        "**(c)** Conditioning is a property of the problem (sensitivity of the answer to the data); stability is a property of the algorithm (whether it adds errors beyond what conditioning forces). A backward stable algorithm has forward error $\\lesssim\\kappa u$.",
      ),
    ],
    "root-finding-bisection-newton-secant-fixed-point-order-of-convergence": [
      fr(
        "(a) Compute the first three Newton iterates for $x^2-2$ from $x_0=1$. (b) State the order of convergence and the error relation. (c) How many bisection steps give error below $10^{-6}$ on $[0,1]$?",
        "**(a)** $x_{n+1}=\\frac12\\left(x_n+\\frac2{x_n}\\right)$ gives $1.5$, $1.416667$, $1.414216$.",
        "**(b)** Quadratic: $e_{n+1}\\approx\\frac{f''(x^*)}{2f'(x^*)}e_n^2$ at a simple root; the number of correct digits roughly doubles.",
        "**(c)** $2^{-n}\\le10^{-6}$ gives $n\\ge19.9$, so $20$ steps.",
      ),
      fr(
        "(a) Why does Newton's method converge only linearly at a double root? (b) Show Newton fails for $f(x)=x^{1/3}$. (c) When does the fixed-point iteration $x_{n+1}=g(x_n)$ converge, and how fast?",
        "**(a)** At a double root $f'(x^*)=0$ and for $f=(x-1)^2$, $x_{n+1}-1=\\frac12(x_n-1)$, so the error is only halved each step.",
        "**(b)** $\\frac f{f'}=3x$, so $x_{n+1}=x_n-3x_n=-2x_n$ and the iterates $1,-2,4,\\ldots$ diverge from the root at $0$.",
        "**(c)** If $|g'|\\le c<1$ near the fixed point (a contraction), it converges linearly with ratio about $|g'(x^*)|$; for $g=\\cos$ the ratio is $\\sin(0.739)=0.67$.",
      ),
    ],
    "polynomial-interpolation-lagrange-newton-divided-differences-runge-chebyshev-nodes-splines": [
      fr(
        "(a) Find the polynomial through $(0,1),(1,3),(2,7)$ in Lagrange and Newton forms. (b) Evaluate it at $1.5$. (c) Prove uniqueness.",
        "**(a)** Lagrange: $1\\cdot\\frac{(x-1)(x-2)}2+3\\cdot(-x(x-2))+7\\cdot\\frac{x(x-1)}2$. Newton: $1+2x+1\\cdot x(x-1)$. Both equal $x^2+x+1$.",
        "**(b)** $p(1.5)=2.25+1.5+1=4.75$.",
        "**(c)** Two interpolants of degree $\\le n$ differ by a polynomial of degree $\\le n$ with $n+1$ roots, which must be zero.",
      ),
      fr(
        "(a) State the interpolation error formula and the error bound for linear interpolation. (b) Explain Runge's phenomenon. (c) Why do Chebyshev nodes help and what are splines?",
        "**(a)** $f(x)-p(x)=\\frac{f^{(n+1)}(\\xi)}{(n+1)!}\\prod(x-x_i)$; for linear interpolation with spacing $h$ the error is at most $\\frac{h^2}8\\max|f''|$.",
        "**(b)** For $\\frac1{1+25x^2}$ with equally spaced nodes, the interpolant oscillates near the ends and the maximum error grows with the degree ($0.43,1.9,2.1$ for $n=5,10,15$).",
        "**(c)** Chebyshev nodes cluster near the ends and minimize $\\max|\\prod(x-x_i)|$, so the error falls with $n$ ($0.11$ at $n=10$). Splines use low-degree pieces joined smoothly (cubic splines match value, slope and curvature), avoiding oscillation.",
      ),
    ],
    "numerical-integration-trapezoid-simpson-gaussian-quadrature-error-and-extrapolation": [
      fr(
        "(a) State the composite trapezoid and Simpson rules with their error orders. (b) Evaluate $\\int_0^1e^x\\,dx$ with the trapezoid rule for $n=4$ and find the error. (c) How does the error change when $n$ doubles for each rule?",
        "**(a)** $T_n=h\\left[\\frac{f(a)}2+\\sum f(x_i)+\\frac{f(b)}2\\right]$ with error $O(h^2)$; $S_n=\\frac h3[f(a)+4\\sum_{\\text{odd}}+2\\sum_{\\text{even}}+f(b)]$ with error $O(h^4)$.",
        "**(b)** $T_4=1.7272$ against $e-1=1.7183$, error $8.9\\times10^{-3}$.",
        "**(c)** The trapezoid error is divided by about $4$ and Simpson's by about $16$.",
      ),
      fr(
        "(a) What is the degree of exactness of Simpson's rule and of $n$-point Gaussian quadrature? (b) Give the $2$-point Gauss rule on $[-1,1]$ and check it on $x^3$ and $x^4$. (c) Explain Richardson extrapolation for the trapezoid rule.",
        "**(a)** Simpson: degree $3$. $n$-point Gauss: degree $2n-1$.",
        "**(b)** Nodes $\\pm\\frac1{\\sqrt3}$, weights $1$. For $x^3$ it gives $0$ (exact); for $x^4$ it gives $\\frac29\\ne\\frac25$.",
        "**(c)** The trapezoid error is $c_1h^2+c_2h^4+\\cdots$, so $\\frac{4T_{2n}-T_n}3$ cancels the $h^2$ term; with $T_4=1.7272$ and $T_8=1.7205$ this gives $1.7182842$, equal to Simpson's $S_8$.",
      ),
    ],
    "numerical-linear-algebra-lu-pivoting-condition-number-iterative-methods": [
      fr(
        "(a) Find the LU factorization of $\\begin{pmatrix}2&1\\\\4&5\\end{pmatrix}$ and solve with $\\mathbf b=(3,9)$. (b) What is the cost of LU? (c) Why is pivoting needed?",
        "**(a)** $L=\\begin{pmatrix}1&0\\\\2&1\\end{pmatrix}$, $U=\\begin{pmatrix}2&1\\\\0&3\\end{pmatrix}$. Forward: $\\mathbf y=(3,3)$; back: $x_2=1$, $x_1=1$.",
        "**(b)** About $\\frac23n^3$ operations, plus $O(n^2)$ per solve.",
        "**(c)** A tiny pivot gives huge multipliers that swamp the data in rounding; for $\\begin{pmatrix}10^{-20}&1\\\\1&1\\end{pmatrix}\\mathbf x=(1,2)$ elimination without pivoting returns $x_1=0$, but with row swapping both components are correct.",
      ),
      fr(
        "(a) Define the condition number and state the error amplification bound. (b) What does the $5\\times5$ Hilbert matrix teach? (c) When do Jacobi and Gauss-Seidel converge?",
        "**(a)** $\\kappa(A)=\\|A\\|\\|A^{-1}\\|$; $\\frac{\\|\\delta\\mathbf x\\|}{\\|\\mathbf x\\|}\\le\\kappa\\frac{\\|\\delta\\mathbf b\\|}{\\|\\mathbf b\\|}$.",
        "**(b)** $\\kappa_2(H_5)=4.77\\times10^5$, so about $5.7$ digits are lost; the condition number grows exponentially, and for $n=12$ it exceeds $10^{16}$.",
        "**(c)** They converge for every start iff the spectral radius of the iteration matrix is below $1$, which strict diagonal dominance guarantees; for $\\begin{pmatrix}4&1\\\\1&3\\end{pmatrix}$ the radii are $0.289$ (Jacobi) and $0.083$ (Gauss-Seidel).",
      ),
    ],
    "numerical-ode-solvers-euler-runge-kutta-local-global-error-stability-stiffness": [
      fr(
        "(a) Apply Euler's method with $h=0.1$ to $y'=y$, $y(0)=1$ to estimate $y(1)$ and compare with $e$. (b) What is the order, and what happens to the error when $h$ halves? (c) Distinguish local from global error.",
        "**(a)** $y_n=(1+h)^n$, so $y(1)\\approx1.1^{10}=2.5937$ against $e=2.7183$ (error $0.125$).",
        "**(b)** First order: halving $h$ halves the error ($0.125,0.065,0.033$ for $h=0.1,0.05,0.025$).",
        "**(c)** Local error is the error in one step ($O(h^2)$ for Euler); global error is the accumulation over $\\frac Th$ steps ($O(h)$).",
      ),
      fr(
        "(a) State RK4 and its order. (b) For which $h$ is Euler stable on $y'=-50y$, and what happens at $h=0.05$? (c) What is stiffness and how does backward Euler help?",
        "**(a)** $y_{n+1}=y_n+\\frac h6(k_1+2k_2+2k_3+k_4)$ with slopes sampled at the start, twice at the midpoint and at the end; order $4$ (halving $h$ divides the error by about $16$).",
        "**(b)** Stable iff $|1-50h|<1$, i.e. $h<0.04$. At $h=0.05$ the factor is $-1.5$, so the solution oscillates and grows ($1,-1.5,2.25,-3.38,\\ldots$).",
        "**(c)** Stiffness means components decay on very different time scales, so stability rather than accuracy limits explicit methods. Backward Euler's factor $\\frac1{1+50h}$ is below $1$ for every $h>0$, so it is stable for any step.",
      ),
    ],
  });
})();
