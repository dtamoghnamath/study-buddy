// Built-in topics (Mathematics, undergraduate, Numerical analysis, part 3): numerical linear algebra;
// numerical ODE solvers.
(() => {
  const { text, line, arrow, circle, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const curve = (f, a, b, P, steps = 100) => {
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
      id: "numerical-linear-algebra-lu-pivoting-condition-number-iterative-methods",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Numerical Linear Algebra: LU with Pivoting, Condition Numbers and Iterative Methods",
      keywords: ["lu decomposition with partial pivoting", "gaussian elimination", "jacobi method", "conjugate gradient", "gaussian elimination cost and stability", "matrix condition number and error amplification", "hilbert matrix is ill conditioned", "jacobi and gauss seidel iteration", "conjugate gradient method", "diagonally dominant matrices", "solving linear systems numerically", "why you should not compute the inverse matrix", "residual versus error in linear solves", "iterative solvers for large sparse systems"],
      intro: [
        "Solving $A\\mathbf x=\\mathbf b$ is the workhorse of scientific computing: it appears inside least squares, differential equation solvers, optimization and nearly every simulation. For small and medium problems the standard method is **Gaussian elimination**, organized as an **LU factorization**. For huge sparse problems, **iterative methods** that improve a guess step by step are used instead.",
        "Two issues matter beyond the textbook algorithm. **Pivoting** (choosing which row to eliminate with) decides whether elimination is accurate or garbage. And the **condition number** of $A$ decides how much error in the data or in rounding is amplified in the answer, no matter which algorithm is used.",
        "This guide gives LU factorization and its cost, partial pivoting with a failing example, condition numbers and the digits-lost rule of thumb, Jacobi and Gauss-Seidel iteration with convergence conditions, and the conjugate gradient method.",
      ],
      key: [
        "**LU factorization.** Gaussian elimination factors $A=LU$ with $L$ unit lower triangular (storing the multipliers) and $U$ upper triangular. For $A=\\begin{pmatrix}2&1\\\\4&5\\end{pmatrix}$: $L=\\begin{pmatrix}1&0\\\\2&1\\end{pmatrix}$, $U=\\begin{pmatrix}2&1\\\\0&3\\end{pmatrix}$. Then $A\\mathbf x=\\mathbf b$ is solved by forward substitution $L\\mathbf y=\\mathbf b$ and back substitution $U\\mathbf x=\\mathbf y$.",
        "**Cost.** The factorization costs about $\\frac23n^3$ operations, and each solve $O(n^2)$. For $n=1000$ that is about $6.7\\times10^8$ operations; once $L,U$ are known, extra right-hand sides are cheap. Never compute $A^{-1}$ to solve a system: it costs more and is less accurate.",
        "**Partial pivoting.** At each step swap rows so the pivot is the largest entry in its column: $PA=LU$. Without it, a tiny pivot gives huge multipliers. For $\\begin{pmatrix}10^{-20}&1\\\\1&1\\end{pmatrix}\\mathbf x=\\begin{pmatrix}1\\\\2\\end{pmatrix}$ (true solution $\\approx(1,1)$), elimination without pivoting returns $x_1=0$, a completely wrong value; with pivoting both components are correct.",
        "**Condition number.** $\\kappa(A)=\\|A\\|\\,\\|A^{-1}\\|$ (in the $2$-norm, $\\frac{\\sigma_{\\max}}{\\sigma_{\\min}}$). The relative error in $\\mathbf x$ from a relative perturbation of $\\mathbf b$ is at most $\\kappa(A)$ times that perturbation: $\\frac{\\|\\delta\\mathbf x\\|}{\\|\\mathbf x\\|}\\le\\kappa\\frac{\\|\\delta\\mathbf b\\|}{\\|\\mathbf b\\|}$.",
        "**Examples of ill conditioning.** The matrix $\\begin{pmatrix}1&1\\\\1&1.0001\\end{pmatrix}$ has $\\kappa\\approx4\\times10^4$. The $5\\times5$ Hilbert matrix $H_{ij}=\\frac1{i+j-1}$ has $\\kappa_2=4.77\\times10^5$, and it grows exponentially with the size.",
        "**Digits lost.** A stable solver gives about $\\log_{10}\\kappa$ fewer correct digits than the $16$ of double precision. With $\\kappa=10^6$, expect about $10$ correct digits; with $\\kappa=10^{16}$, none.",
        "**Residual versus error.** A backward stable solver produces $\\hat{\\mathbf x}$ with a tiny residual $\\mathbf r=\\mathbf b-A\\hat{\\mathbf x}$, but the error satisfies $\\frac{\\|\\hat{\\mathbf x}-\\mathbf x\\|}{\\|\\mathbf x\\|}\\le\\kappa\\frac{\\|\\mathbf r\\|}{\\|\\mathbf b\\|}$, which can be large when $\\kappa$ is large.",
        "**Jacobi and Gauss-Seidel.** Write $A=D+L+U$ (diagonal, strict lower, strict upper). Jacobi: $\\mathbf x^{(k+1)}=D^{-1}(\\mathbf b-(L+U)\\mathbf x^{(k)})$; Gauss-Seidel uses the newest values immediately. Both converge if $A$ is strictly diagonally dominant. For $\\begin{pmatrix}4&1\\\\1&3\\end{pmatrix}\\mathbf x=\\begin{pmatrix}1\\\\2\\end{pmatrix}$, the solution is $\\left(\\frac1{11},\\frac7{11}\\right)=(0.0909,0.6364)$; Jacobi from $\\mathbf 0$ gives $(0.090905,0.636333)$ after $8$ steps and Gauss-Seidel gives $(0.090917,0.636361)$ after $5$.",
        "**Conjugate gradient.** For symmetric positive definite $A$, CG finds the solution in at most $n$ steps in exact arithmetic and, in practice, reduces the error by about $\\left(\\frac{\\sqrt\\kappa-1}{\\sqrt\\kappa+1}\\right)$ per step. It needs only matrix-vector products, so it suits huge sparse systems. Power iteration (repeated multiplication by $A$) finds the dominant eigenvector at rate $\\left|\\frac{\\lambda_2}{\\lambda_1}\\right|$.",
      ],
      theory: [
        "**Why LU works.** Each elimination step subtracts a multiple $\\ell_{ij}$ of row $j$ from row $i$, which is multiplication by an elementary lower triangular matrix. The product of the inverses of these is $L$, with the multipliers below the diagonal, and what remains is $U$.",
        "**Why small pivots are dangerous.** A multiplier $\\ell=\\frac{a_{i1}}{a_{11}}$ can be enormous if $a_{11}$ is tiny. The updated entries then contain $\\ell\\cdot a_{1j}$, which swamps the original entries so that their information is lost in rounding. Partial pivoting keeps $|\\ell|\\le1$, and in practice the element growth stays modest.",
        "**Proof of the error amplification bound.** From $A\\delta\\mathbf x=\\delta\\mathbf b$ we get $\\|\\delta\\mathbf x\\|\\le\\|A^{-1}\\|\\|\\delta\\mathbf b\\|$, and from $\\mathbf b=A\\mathbf x$ we get $\\|\\mathbf b\\|\\le\\|A\\|\\|\\mathbf x\\|$. Dividing gives $\\frac{\\|\\delta\\mathbf x\\|}{\\|\\mathbf x\\|}\\le\\|A\\|\\|A^{-1}\\|\\frac{\\|\\delta\\mathbf b\\|}{\\|\\mathbf b\\|}$.",
        "**Convergence of splitting methods.** An iteration $\\mathbf x^{(k+1)}=M\\mathbf x^{(k)}+\\mathbf c$ has error $\\mathbf e^{(k)}=M^k\\mathbf e^{(0)}$, so it converges for every start iff the spectral radius $\\rho(M)<1$. Strict diagonal dominance guarantees $\\|D^{-1}(L+U)\\|_\\infty<1$, hence $\\rho<1$. For the example, $\\rho_{\\text{Jacobi}}=\\frac1{\\sqrt{12}}=0.289$ and $\\rho_{\\text{GS}}=\\frac1{12}=0.083$ (Gauss-Seidel converges twice as fast, in the exponent).",
      ],
      proofs: [
        "**LU of a $2\\times2$ matrix.** For $\\begin{pmatrix}2&1\\\\4&5\\end{pmatrix}$ the multiplier is $\\ell_{21}=\\frac42=2$. Row $2\\leftarrow$ row $2-2\\cdot$ row $1$ gives $\\begin{pmatrix}2&1\\\\0&3\\end{pmatrix}=U$. Check $LU=\\begin{pmatrix}1&0\\\\2&1\\end{pmatrix}\\begin{pmatrix}2&1\\\\0&3\\end{pmatrix}=\\begin{pmatrix}2&1\\\\4&5\\end{pmatrix}$. To solve with $\\mathbf b=(3,9)$: $L\\mathbf y=\\mathbf b$ gives $\\mathbf y=(3,3)$, then $U\\mathbf x=\\mathbf y$ gives $x_2=1$, $x_1=1$.",
        "**The tiny pivot.** Without pivoting, $\\ell=10^{20}$ and the second row becomes $1-10^{20}\\cdot1=-10^{20}$ and $2-10^{20}=-10^{20}$ in floating point, so $x_2=1$ and $x_1=\\frac{1-1}{10^{-20}}=0$: wrong. Swapping the rows first gives $\\ell=10^{-20}$ and $x_2\\approx1$, $x_1\\approx1$, correct.",
        "**A condition number.** For $A=\\begin{pmatrix}1&1\\\\1&1.0001\\end{pmatrix}$, $A^{-1}=10^4\\begin{pmatrix}1.0001&-1\\\\-1&1\\end{pmatrix}$, so $\\|A\\|_1=2.0001$ and $\\|A^{-1}\\|_1=2.0001\\times10^4$, giving $\\kappa_1\\approx4.0\\times10^4$. Changing $b_2$ by $10^{-4}$ can change $x$ by $1$.",
        "**Jacobi on the example.** $x_1^{(k+1)}=\\frac{1-x_2^{(k)}}4$, $x_2^{(k+1)}=\\frac{2-x_1^{(k)}}3$. From $\\mathbf 0$: $(0.25,0.667),(0.0833,0.5833),(0.1042,0.6389),\\ldots$ and after $8$ steps $(0.090905,0.636333)$, error $3\\times10^{-5}$, matching $\\rho^8=0.289^8=4.8\\times10^{-5}$ in size.",
        "**Operation count.** The $k$th step of elimination updates an $(n-k)\\times(n-k)$ block with $2$ operations per entry: $\\sum_{k=1}^n2(n-k)^2\\approx\\frac23n^3$. For $n=1000$: $6.7\\times10^8$, about a second on a modern core.",
        "**The Hilbert matrix.** For $H_5$ the largest and smallest singular values are about $1.57$ and $3.3\\times10^{-6}$, so $\\kappa_2=4.77\\times10^5$. Solving $H_5\\mathbf x=\\mathbf b$ in double precision loses about $5.7$ digits, leaving about $10$ correct digits; for $n=12$ the condition number exceeds $10^{16}$ and the answer is meaningless.",
      ],
      example: [
        "**Engineering simulation.** Finite-element and finite-difference models of structures, heat and fluids produce huge sparse symmetric systems solved by conjugate gradient, often with a preconditioner that reduces $\\kappa$.",
        "**Statistics and data science.** Least squares problems $A^TA\\mathbf x=A^T\\mathbf b$ square the condition number; the QR or SVD approach avoids this and is the default in software.",
        "**Web and networks.** PageRank is the dominant eigenvector of a huge sparse matrix, found by power iteration; each step is one sparse matrix-vector product.",
      ],
      mistakes: [
        "Computing $A^{-1}$ explicitly and then multiplying by $\\mathbf b$, instead of solving the system.",
        "Doing elimination without pivoting on a general matrix.",
        "Judging a solution by a small residual alone when the matrix may be ill conditioned.",
        "Applying Jacobi or Gauss-Seidel to a matrix that is not diagonally dominant or otherwise known to converge.",
        "Forming normal equations $A^TA$ for ill-conditioned least squares, which squares the condition number.",
      ],
      formulas: [
        "$PA=LU$; cost $\\approx\\frac23n^3$",
        "$\\kappa(A)=\\|A\\|\\|A^{-1}\\|=\\frac{\\sigma_{\\max}}{\\sigma_{\\min}}$",
        "$\\frac{\\|\\delta\\mathbf x\\|}{\\|\\mathbf x\\|}\\le\\kappa\\frac{\\|\\delta\\mathbf b\\|}{\\|\\mathbf b\\|}$",
        "$\\mathbf x^{(k+1)}=D^{-1}(\\mathbf b-(L+U)\\mathbf x^{(k)})$; converges iff $\\rho<1$",
        "CG rate $\\frac{\\sqrt\\kappa-1}{\\sqrt\\kappa+1}$ per step",
      ],
      deep: {
        intro: [
          "**Cholesky and structure.** A symmetric positive definite matrix factors as $A=R^TR$ with $R$ upper triangular (Cholesky) at half the cost of LU, needing no pivoting. Banded matrices have banded factors, and sparse matrices call for ordering strategies that limit fill-in.",
          "**Preconditioning.** Instead of $A\\mathbf x=\\mathbf b$, solve $M^{-1}A\\mathbf x=M^{-1}\\mathbf b$ with $M\\approx A$ easy to invert; the convergence of CG or other Krylov methods depends on $\\kappa(M^{-1}A)$, which can be far smaller than $\\kappa(A)$. Choosing a preconditioner is much of the art of large-scale computation.",
          "**Krylov methods and eigenvalues.** CG, GMRES and Lanczos all build approximations from the Krylov subspace $\\operatorname{span}\\{\\mathbf b,A\\mathbf b,A^2\\mathbf b,\\ldots\\}$. The QR algorithm, built on repeated QR factorization, computes all eigenvalues of a dense matrix in $O(n^3)$ operations.",
        ],
        key: [
          "**Cholesky** halves the cost for SPD matrices.",
          "**Preconditioning** reduces the effective condition number.",
          "**Krylov subspaces** underlie CG, GMRES and Lanczos.",
        ],
        example: [
          "**Cholesky.** $\\begin{pmatrix}4&2\\\\2&3\\end{pmatrix}=\\begin{pmatrix}2&0\\\\1&\\sqrt2\\end{pmatrix}\\begin{pmatrix}2&1\\\\0&\\sqrt2\\end{pmatrix}$.",
          "**Preconditioner.** Scaling by the diagonal turns $\\begin{pmatrix}1&0\\\\0&10^6\\end{pmatrix}$ ($\\kappa=10^6$) into the identity ($\\kappa=1$).",
          "**Krylov.** After $k$ steps CG has the best approximation in a $k$-dimensional Krylov subspace.",
        ],
        mistakes: [
          "Using Cholesky on a matrix that is not positive definite.",
          "Expecting a preconditioner to be free; it must be cheap to apply.",
          "Confusing the Krylov dimension with the matrix size.",
        ],
        formulas: [
          "$A=R^TR$ (Cholesky)",
          "$M^{-1}A\\mathbf x=M^{-1}\\mathbf b$",
          "$\\mathcal K_k=\\operatorname{span}\\{\\mathbf b,A\\mathbf b,\\ldots,A^{k-1}\\mathbf b\\}$",
        ],
      },
      quiz: [
        mc("Basics", "LU factorization writes $A$ as", "a lower triangular times an upper triangular matrix", ["a diagonal times an orthogonal matrix", "an inverse times itself", "a sum of two triangles"], "$A=LU$ from Gaussian elimination."),
        mc("Basics", "Gaussian elimination on an $n\\times n$ system costs about", "$\\frac23n^3$ operations", ["$n$ operations", "$n^2$ operations", "$2^n$ operations"], "Cubic in $n$."),
        mc("Key ideas", "Partial pivoting chooses as pivot", "the largest entry in the column (by absolute value)", ["the smallest entry", "the diagonal entry always", "a random entry"], "It keeps multipliers at most $1$."),
        mc("Key ideas", "The condition number of $A$ is", "$\\|A\\|\\|A^{-1}\\|$", ["$\\det A$", "$\\|A\\|+\\|A^{-1}\\|$", "$\\operatorname{tr}A$"], "The ratio $\\frac{\\sigma_{\\max}}{\\sigma_{\\min}}$ in the $2$-norm."),
        mc("Worked examples", "For $\\begin{pmatrix}2&1\\\\4&5\\end{pmatrix}$ the multiplier $\\ell_{21}$ is", "$2$", ["$\\frac12$", "$1$", "$4$"], "$\\frac42$."),
        mc("Worked examples", "If $\\kappa(A)=10^6$ and the solver is stable, you lose about how many digits?", "$6$", ["$16$", "$1$", "$60$"], "$\\log_{10}\\kappa$."),
        mc("Worked examples", "Gauss-Seidel for $\\begin{pmatrix}4&1\\\\1&3\\end{pmatrix}$ converges because", "the matrix is strictly diagonally dominant", ["it is symmetric only", "it is triangular", "$\\det=0$"], "$4>1$ and $3>1$.", true),
        mc("Theory and proofs", "The error bound $\\frac{\\|\\delta\\mathbf x\\|}{\\|\\mathbf x\\|}\\le\\kappa\\frac{\\|\\delta\\mathbf b\\|}{\\|\\mathbf b\\|}$ comes from", "$\\|\\delta\\mathbf x\\|\\le\\|A^{-1}\\|\\|\\delta\\mathbf b\\|$ and $\\|\\mathbf b\\|\\le\\|A\\|\\|\\mathbf x\\|$", ["Taylor's theorem", "the triangle inequality only", "LU factorization"], "Divide the two."),
        mc("Theory and proofs", "A splitting iteration converges for every start iff", "the spectral radius of the iteration matrix is less than $1$", ["its determinant is $1$", "it is symmetric", "it is triangular"], "$\\mathbf e^{(k)}=M^k\\mathbf e^{(0)}$."),
        mc("Theory and proofs", "Conjugate gradient requires $A$ to be", "symmetric positive definite", ["triangular", "any square matrix", "orthogonal"], "Its energy norm is defined for SPD.", true),
        mc("Common mistakes", "To solve $A\\mathbf x=\\mathbf b$ you should", "factor $A$ and solve, not form $A^{-1}$", ["form $A^{-1}$ and multiply", "use Cramer's rule", "use the determinant"], "Inversion costs more and is less accurate."),
        mc("Common mistakes", "A small residual $\\|\\mathbf b-A\\hat{\\mathbf x}\\|$ guarantees a small error only if", "$A$ is well conditioned", ["$A$ is symmetric", "$n$ is small", "always"], "Otherwise the error can be $\\kappa$ times larger."),
        mc("Common mistakes", "Forming the normal equations $A^TA$ for least squares", "squares the condition number", ["halves the condition number", "improves accuracy", "has no effect"], "QR or SVD avoids it.", true),
        mc("Quick reference", "Power iteration finds the dominant eigenvector at rate", "$\\left|\\frac{\\lambda_2}{\\lambda_1}\\right|$", ["$\\lambda_1$", "$\\frac1n$", "$\\kappa$"], "The ratio of the two largest eigenvalues."),
        mc("Quick reference", "For a symmetric positive definite matrix, the cheaper factorization is", "Cholesky $A=R^TR$", ["LU with pivoting", "QR", "SVD"], "Half the cost, no pivoting."),
      ],
    },
    {
      id: "numerical-ode-solvers-euler-runge-kutta-local-global-error-stability-stiffness",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Numerical ODE Solvers: Euler, Runge-Kutta, Local and Global Error, Stability and Stiffness",
      keywords: ["rk4", "stiff equations", "euler's method for differential equations", "eulers method for differential equations", "runge kutta 4 method", "local and global truncation error", "stability region of euler's method", "stiff differential equations and implicit methods", "backward euler method", "order of a numerical method", "heun's method", "step size selection for ode solvers", "solving y prime equals y numerically"],
      intro: [
        "Most differential equations $y'=f(t,y)$ cannot be solved by a formula, so we step through time: from the current value $y_n$, take a small step $h$ to estimate $y_{n+1}$. The simplest rule, **Euler's method**, follows the tangent line. Better methods sample the slope at several points per step (**Runge-Kutta**) to gain accuracy at modest cost.",
        "Two questions decide how good a solver is: **accuracy** (how fast the error falls as $h\\to0$, the **order** of the method) and **stability** (whether errors stay under control for the step sizes you can afford). The surprise is that stability can force very small steps even when accuracy would allow large ones, the phenomenon of **stiffness**, which is handled by implicit methods.",
        "This guide gives Euler, Heun and the classical fourth-order Runge-Kutta method, the notions of local and global error and order, numerical evidence on a test problem, stability analysis on $y'=-\\lambda y$, and the idea of stiffness.",
      ],
      key: [
        "**Euler's method.** $y_{n+1}=y_n+hf(t_n,y_n)$. For $y'=y$, $y(0)=1$ (exact $y(1)=e=2.71828$): with $h=0.1,0.05,0.025$ it gives $2.5937,2.6533,2.6851$, with errors $0.125,0.065,0.033$. Halving $h$ halves the error: first order.",
        "**Local versus global error.** The local truncation error is the error made in one step, $O(h^{p+1})$ for a method of order $p$. Errors accumulate over $\\frac{T}h$ steps into a global error $O(h^p)$. Euler has order $1$.",
        "**Heun's method (improved Euler, RK2).** $k_1=f(t_n,y_n)$, $k_2=f(t_n+h,y_n+hk_1)$, $y_{n+1}=y_n+\\frac h2(k_1+k_2)$. Order $2$. For $y'=y$ with $h=0.1$: $2.7141$, error $4.2\\times10^{-3}$, much better than Euler's $0.125$ with the same $h$.",
        "**Classical Runge-Kutta (RK4).** $y_{n+1}=y_n+\\frac h6(k_1+2k_2+2k_3+k_4)$ with $k_1=f(t_n,y_n)$, $k_2=f(t_n+\\frac h2,y_n+\\frac h2k_1)$, $k_3=f(t_n+\\frac h2,y_n+\\frac h2k_2)$, $k_4=f(t_n+h,y_n+hk_3)$. Order $4$: for $y'=y$, $h=0.1$ gives $2.7182797$, error $2.1\\times10^{-6}$.",
        "**Observed orders.** RK4 errors at $T=1$ for $h=0.2,0.1,0.05$ are $3.1\\times10^{-5},2.1\\times10^{-6},1.4\\times10^{-7}$: each halving divides the error by about $15$, close to $2^4=16$. Euler's ratio is about $2$.",
        "**Cost versus accuracy.** RK4 costs $4$ function evaluations per step, Euler $1$, but to reach error $10^{-6}$ RK4 needs about $h=0.1$ ($10$ steps, $40$ evaluations) while Euler would need $h\\approx10^{-6}$ (a million steps).",
        "**Stability on $y'=-\\lambda y$.** The exact solution decays. Euler gives $y_{n+1}=(1-h\\lambda)y_n$, which decays only if $|1-h\\lambda|<1$, that is $h<\\frac2\\lambda$. For $\\lambda=50$: $h<0.04$. With $h=0.05$ the factor is $-1.5$ and the numerical solution oscillates and grows: $1,-1.5,2.25,-3.38,5.06,-7.59$.",
        "**Implicit methods and stiffness.** A problem is stiff when it has components decaying on very different time scales, so stability (not accuracy) limits explicit methods. Backward Euler, $y_{n+1}=y_n+hf(t_{n+1},y_{n+1})$, gives $y_{n+1}=\\frac{y_n}{1+h\\lambda}$ for the test problem: stable for every $h>0$. For $\\lambda=50$, $h=0.05$ the factor is $\\frac1{3.5}$.",
        "**Practical solvers.** Production codes use adaptive step size: compare two methods of different order (such as RK4 and RK5) to estimate the local error and shrink or grow $h$ to keep it below a tolerance. Systems and higher-order equations are rewritten as first-order systems $\\mathbf y'=\\mathbf f(t,\\mathbf y)$ and solved by the same formulas.",
      ],
      theory: [
        "**Where Euler's local error comes from.** Taylor: $y(t+h)=y(t)+hy'(t)+\\frac{h^2}2y''(\\xi)$. Euler keeps the first two terms, so one step has error $\\frac{h^2}2y''=O(h^2)$. Over $\\frac Th$ steps the errors add to $O(h)$, assuming the equation does not amplify them too much.",
        "**Why Runge-Kutta works.** The Taylor series of the exact solution involves $f$ and its derivatives. The $k_i$ are cleverly chosen slope samples whose weighted combination matches the Taylor series through terms of order $h^4$, without ever computing derivatives of $f$ explicitly. Heun's method matches through $h^2$ by averaging the slope at the start and at the Euler-predicted end.",
        "**Why errors do not simply add.** The global error obeys a recursion $e_{n+1}\\approx(1+hL)e_n+\\tau_n$ where $L$ bounds $\\partial f/\\partial y$ and $\\tau_n$ is the local error. Solving it gives $|e_n|\\le\\frac{e^{LT}-1}L\\max\\frac{|\\tau|}h$, so a method of order $p$ converges at rate $h^p$ provided it is stable (Lax equivalence idea: consistency plus stability gives convergence).",
        "**Stiffness and A-stability.** For $y'=\\lambda y$ with $\\operatorname{Re}\\lambda<0$, a method is A-stable if the numerical solution decays for every $h>0$. Backward Euler and the trapezoid (Crank-Nicolson) rule are A-stable; explicit Runge-Kutta methods have bounded stability regions (RK4: $h|\\lambda|\\lesssim2.78$).",
      ],
      proofs: [
        "**Euler on $y'=y$.** $y_{n+1}=(1+h)y_n$, so $y_n=(1+h)^n$ and at $T=1$ with $n=\\frac1h$ steps, $(1+h)^{1/h}$: $h=0.1$ gives $1.1^{10}=2.5937$, $h=0.05$ gives $1.05^{20}=2.6533$, $h=0.025$ gives $1.025^{40}=2.6851$. These approach $e$ with errors proportional to $h$.",
        "**RK4 on $y'=y$.** Each step multiplies by $1+h+\\frac{h^2}2+\\frac{h^3}6+\\frac{h^4}{24}$, the degree-$4$ Taylor polynomial of $e^h$. For $h=0.1$ this is $1.10517083$ against $e^{0.1}=1.10517092$; after $10$ steps the result is $2.7182797$, error $2.1\\times10^{-6}$.",
        "**Heun on $y'=y$.** Each step multiplies by $1+h+\\frac{h^2}2$: for $h=0.1$ it is $1.105$, and $1.105^{10}=2.7141$, error $4.2\\times10^{-3}$. The missing $\\frac{h^3}6$ term causes the $O(h^2)$ global error.",
        "**Stability of Euler.** With $\\lambda=50$, the factor $1-h\\lambda$ is $0.5$ for $h=0.01$ (decays, monotonically), $-1.5$ for $h=0.05$ (grows with alternating signs: $-7.59$ after $5$ steps against the true $e^{-12.5}=3.7\\times10^{-6}$), and the borderline $h=0.04$ gives $-1$ (neither decays nor grows).",
        "**Backward Euler on the stiff test.** $y_{n+1}=y_n+h(-50y_{n+1})$ gives $y_{n+1}=\\frac{y_n}{1+50h}$. For $h=0.05$: $\\frac1{3.5}=0.286$, so after $5$ steps $y=0.0019$, decaying as the true solution does (though not accurately: the true value is $3.7\\times10^{-6}$). The point is stability: no blow-up, however large $h$ is.",
        "**Cost comparison.** To reach error $10^{-6}$ on $y'=y$ over $[0,1]$: Euler needs $h\\approx7\\times10^{-7}$, about $1.4$ million steps; RK4 with $h=0.1$ achieves $2\\times10^{-6}$ in $10$ steps ($40$ evaluations); halving to $h=0.05$ gives $1.4\\times10^{-7}$ in $20$ steps ($80$ evaluations).",
      ],
      example: [
        "**Orbits and engineering.** Planetary and spacecraft trajectories, circuits, chemical kinetics and population models are all integrated by Runge-Kutta or multistep methods with adaptive step control.",
        "**Stiff systems.** Chemical reactions with fast and slow rates, electrical circuits with widely different time constants and discretized heat equations are stiff; solvers such as backward differentiation formulas or implicit Runge-Kutta methods are designed for them.",
        "**Machine learning.** Neural ODEs treat a deep network as an ODE solved by a numerical integrator; the training of diffusion models integrates ODEs or stochastic equations with Euler-type steps.",
      ],
      mistakes: [
        "Choosing $h$ from accuracy alone for a stiff problem; the explicit method then blows up.",
        "Confusing the local error (one step) with the global error (accumulated).",
        "Assuming a higher-order method is always better; for non-smooth right-hand sides the order is not realized.",
        "Using a very small step to 'fix' instability; roundoff then accumulates over many steps.",
        "Forgetting to rewrite a higher-order equation as a first-order system before applying the formulas.",
      ],
      formulas: [
        "Euler: $y_{n+1}=y_n+hf(t_n,y_n)$; order $1$",
        "Heun: $y_{n+1}=y_n+\\frac h2(k_1+k_2)$; order $2$",
        "RK4: $y_{n+1}=y_n+\\frac h6(k_1+2k_2+2k_3+k_4)$; order $4$",
        "Euler stable on $y'=-\\lambda y$ iff $h<\\frac2\\lambda$",
        "backward Euler: $y_{n+1}=\\frac{y_n}{1+h\\lambda}$, stable for all $h$",
      ],
      deep: {
        intro: [
          "**Multistep methods.** Adams-Bashforth methods reuse earlier values $f_{n-1},f_{n-2},\\ldots$ to reach higher order with one new evaluation per step; Adams-Moulton and backward differentiation formulas (BDF) are implicit. They are efficient for smooth, non-stiff (Adams) and stiff (BDF) problems.",
          "**Symplectic integrators.** For Hamiltonian systems such as planetary orbits, ordinary methods slowly drift in energy. Symplectic methods like the leapfrog (Stoermer-Verlet) scheme preserve a nearby Hamiltonian, so the energy error stays bounded over very long simulations.",
          "**Error control.** Embedded Runge-Kutta pairs (such as Dormand-Prince) produce two estimates of different orders from the same stages. Their difference estimates the error, and the step is rescaled by $h_{\\text{new}}=h\\left(\\frac{\\text{tol}}{\\text{err}}\\right)^{1/(p+1)}$.",
        ],
        key: [
          "**Multistep methods** reuse past values.",
          "**Symplectic integrators** conserve energy over long times.",
          "**Embedded pairs** control the step automatically.",
        ],
        example: [
          "**Leapfrog.** For the oscillator $y''=-y$, leapfrog keeps the energy within $O(h^2)$ forever.",
          "**Step rescaling.** If the error estimate is $16$ times the tolerance with a $4$th-order method, shrink $h$ by $16^{-1/5}=0.57$.",
          "**BDF.** The backward differentiation formula of order $1$ is backward Euler.",
        ],
        mistakes: [
          "Using an explicit multistep method on a stiff problem.",
          "Using a non-symplectic method for long orbit simulations.",
          "Rescaling the step without a safety factor.",
        ],
        formulas: [
          "$h_{\\text{new}}=h\\left(\\frac{\\text{tol}}{\\text{err}}\\right)^{1/(p+1)}$",
          "leapfrog: $v_{n+1/2}=v_{n-1/2}+ha_n$",
          "BDF1 $=$ backward Euler",
        ],
      },
      quiz: [
        mc("Basics", "Euler's method updates $y_{n+1}=$", "$y_n+hf(t_n,y_n)$", ["$y_n+h$", "$y_nf(t_n)$", "$y_n-hf(t_n,y_n)$"], "Follow the tangent line."),
        mc("Basics", "Euler's method has order", "$1$", ["$2$", "$4$", "$0$"], "Global error proportional to $h$."),
        mc("Key ideas", "For Euler on $y'=y$, halving $h$", "halves the global error", ["quarters the error", "doubles the error", "does nothing"], "First order."),
        mc("Key ideas", "RK4 has order", "$4$", ["$2$", "$1$", "$8$"], "Halving $h$ divides the error by about $16$."),
        mc("Worked examples", "Euler with $h=0.1$ on $y'=y$, $y(0)=1$ gives $y(1)\\approx$", "$2.5937$", ["$2.7183$", "$2$", "$3$"], "$1.1^{10}$."),
        mc("Worked examples", "Euler is stable on $y'=-50y$ only if", "$h<0.04$", ["$h<1$", "$h<0.5$", "any $h$"], "$h<\\frac2\\lambda$."),
        mc("Worked examples", "Backward Euler on $y'=-\\lambda y$ has update factor", "$\\frac1{1+h\\lambda}$", ["$1-h\\lambda$", "$1+h\\lambda$", "$e^{h\\lambda}$"], "Stable for every $h>0$.", true),
        mc("Theory and proofs", "The local error of Euler is of order", "$h^2$", ["$h$", "$h^3$", "$h^4$"], "Truncating the Taylor series after the linear term."),
        mc("Theory and proofs", "Global error is the accumulation of local errors over", "about $\\frac Th$ steps", ["one step", "$h$ steps", "$T^2$ steps"], "That reduces the order by one."),
        mc("Theory and proofs", "A method is A-stable if", "it decays for $y'=\\lambda y$, $\\operatorname{Re}\\lambda<0$, for every step size", ["it has order $4$", "it is explicit", "it is multistep"], "Backward Euler is.", true),
        mc("Common mistakes", "A stiff problem forces explicit methods to use", "tiny steps for stability, not accuracy", ["huge steps", "no steps", "complex numbers"], "The fast decaying component limits $h$."),
        mc("Common mistakes", "Shrinking $h$ indefinitely to cure error", "eventually lets roundoff dominate", ["always works", "is free", "changes the order"], "Many steps accumulate roundoff."),
        mc("Common mistakes", "A second-order ODE should be solved by first", "rewriting it as a first-order system", ["ignoring the second derivative", "using Euler on $y''$ directly", "taking logarithms"], "$y_1=y$, $y_2=y'$.", true),
        mc("Quick reference", "RK4 costs per step", "$4$ function evaluations", ["$1$", "$2$", "$8$"], "$k_1,k_2,k_3,k_4$."),
        mc("Quick reference", "Adaptive solvers choose the step from", "an estimate of the local error", ["the final time only", "the initial value only", "a random number"], "Embedded pairs give the estimate."),
      ],
    },
  );

  // ---- Linear algebra: pivoting; Jacobi versus Gauss-Seidel convergence. ----
  const pivotCompare = (() => {
    let inner = text(240, 14, "[1e-20 1; 1 1] x = (1, 2): true solution is about (1, 1)", label("fg-ta", "middle", 12));
    inner += rect(14, 34, 214, 108, "fg-fill-b", 8) + text(121, 54, "no pivoting", label("fg-tb", "middle", 13)) + text(121, 78, "multiplier l = 1e20", label("fg-t", "middle", 11)) + text(121, 100, "computed x = (0, 1)", label("fg-tb", "middle", 13)) + text(121, 122, "x1 is completely wrong", label("fg-tb", "middle", 11));
    inner += rect(252, 34, 214, 108, "fg-fill-c", 8) + text(359, 54, "swap rows first", label("fg-tc", "middle", 13)) + text(359, 78, "multiplier l = 1e-20", label("fg-t", "middle", 11)) + text(359, 100, "computed x = (1, 1)", label("fg-tc", "middle", 13)) + text(359, 122, "both digits correct", label("fg-tc", "middle", 11));
    inner += text(240, 162, "partial pivoting keeps every multiplier at most 1 in size", label("fg-t", "middle", 11));
    return FG.svg(inner, "Two boxes solving the system with matrix 1e-20, 1; 1, 1 and right side 1, 2: without pivoting the multiplier is 1e20 and the computed solution is 0, 1, with the first component completely wrong; after swapping the rows so the pivot is the large entry, the multiplier is 1e-20 and the computed solution 1, 1 is correct", { w: 480, h: 176 });
  })();
  const iterationErrors = (() => {
    const exact = [1 / 11, 7 / 11];
    const run = (gs) => { let x = [0, 0]; const errs = [Math.hypot(...exact)]; for (let k = 0; k < 8; k++) { if (gs) { x[0] = (1 - x[1]) / 4; x[1] = (2 - x[0]) / 3; } else { x = [(1 - x[1]) / 4, (2 - x[0]) / 3]; } errs.push(Math.hypot(x[0] - exact[0], x[1] - exact[1])); } return errs; };
    const J = run(false); const G = run(true);
    const ox = 50; const oy = 144; const sx = 30;
    const L = (v) => oy - (Math.log10(Math.max(v, 1e-9)) + 8) * 16;
    let inner = text(240, 14, "error of Jacobi and Gauss-Seidel on [4 1; 1 3] x = (1, 2)", label("fg-ta", "middle", 12));
    inner += line(ox, oy, ox + 8 * sx + 10, oy, "fg-axis") + line(ox, oy, ox, 24, "fg-axis");
    [1e-1, 1e-3, 1e-5, 1e-7].forEach((v) => { inner += line(ox - 3, L(v), ox + 8 * sx + 10, L(v), "fg-axis") + text(ox - 6, L(v) + 4, `1e${Math.round(Math.log10(v))}`, label("fg-tm", "end", 9)); });
    for (let k = 0; k <= 8; k++) inner += text(ox + k * sx, oy + 14, String(k), label("fg-tm", "middle", 10));
    [[J, "fg-b"], [G, "fg-a"]].forEach(([arr, cls]) => { inner += FG.path(arr.map((v, i) => `${i ? "L" : "M"}${(ox + i * sx).toFixed(1)},${L(v).toFixed(1)}`).join(""), cls); arr.forEach((v, i) => { inner += circle(ox + i * sx, L(v), 2.8, cls === "fg-b" ? "fg-solid-b" : "fg-solid-a"); }); });
    inner += text(ox + 8 * sx + 16, L(J[8]) + 4, "Jacobi", label("fg-tb", "start", 10)) + text(ox + 8 * sx + 16, L(G[8]) + 4, "GS", label("fg-ta", "start", 10));
    inner += text(440, 70, "straight lines on", label("fg-t", "middle", 10)) + text(440, 84, "a log scale:", label("fg-t", "middle", 10)) + text(440, 100, "linear convergence", label("fg-tb", "middle", 10)) + text(440, 124, "ratios 0.289, 0.083", label("fg-ta", "middle", 10));
    return FG.svg(inner, "A log-scale plot of the error against the iteration number for Jacobi and Gauss-Seidel iteration on the 2 by 2 system with matrix 4 1; 1 3 and right side 1, 2: both are straight lines, showing linear convergence, with Gauss-Seidel falling faster because its spectral radius 1 over 12 is smaller than the Jacobi value 0.289", { w: 480, h: 176 });
  })();
  FIGURES["numerical-linear-algebra-lu-pivoting-condition-number-iterative-methods"] = [
    { section: "Key ideas", caption: "A tiny pivot makes elimination fail, and swapping rows first repairs it.", svg: pivotCompare },
    { section: "Worked examples", caption: "Iteration errors shrink by a constant factor per step; Gauss-Seidel is faster here.", svg: iterationErrors },
  ];

  // ---- ODEs: Euler's polygon; stability of Euler versus backward Euler. ----
  const eulerPolygon = (() => {
    const ox = 40; const oy = 148; const sx = 190; const sy = 36;
    const P = (t, y) => [ox + t * sx, oy - y * sy];
    let inner = text(240, 14, "Euler (h = 0.25) versus the exact solution of y' = y", label("fg-ta", "middle", 12));
    inner += arrow(ox - 6, oy, ox + 210, oy, "fg-axis") + arrow(ox, oy + 6, ox, oy - 114, "fg-axis");
    inner += FG.path(curve(Math.exp, 0, 1, P), "fg-a");
    let y = 1; const pts = [[0, 1]];
    for (let i = 1; i <= 4; i++) { y *= 1.25; pts.push([i * 0.25, y]); }
    inner += FG.path(pts.map(([t, v], i) => `${i ? "L" : "M"}${P(t, v)[0].toFixed(1)},${P(t, v)[1].toFixed(1)}`).join(""), "fg-b");
    pts.forEach(([t, v]) => { inner += circle(...P(t, v), 3.2, "fg-solid-b"); });
    inner += text(P(1, Math.E)[0] + 6, P(1, Math.E)[1] + 2, "e = 2.718", label("fg-ta", "start", 10)) + text(P(1, pts[4][1])[0] + 6, P(1, pts[4][1])[1] + 14, "Euler 2.441", label("fg-tb", "start", 10));
    inner += text(392, 62, "each step follows", label("fg-t", "middle", 11)) + text(392, 78, "the tangent line", label("fg-t", "middle", 11)) + text(392, 104, "it undershoots the", label("fg-t", "middle", 10)) + text(392, 118, "convex curve; error", label("fg-t", "middle", 10)) + text(392, 132, "shrinks like h", label("fg-tb", "middle", 11));
    return FG.svg(inner, "The exact solution e to the t in blue and the Euler approximation with step 0.25 as an orange polygon of tangent-line segments, reaching 2.441 at t equal 1 against the exact 2.718; since the solution is convex each tangent step undershoots, and the global error is proportional to the step size", { w: 480, h: 176 });
  })();
  const stabilityFigure = (() => {
    const ox = 50; const oy = 96; const sx = 42; const sy = 9.5;
    const eul = [1]; const bwd = [1];
    for (let n = 1; n <= 5; n++) { eul.push(eul[n - 1] * -1.5); bwd.push(bwd[n - 1] / 3.5); }
    let inner = text(240, 14, "y' = -50 y, step h = 0.05: explicit Euler blows up", label("fg-ta", "middle", 12));
    inner += arrow(ox - 6, oy, ox + 5 * sx + 40, oy, "fg-axis") + arrow(ox, oy + 62, ox, oy - 76, "fg-axis");
    inner += FG.path(eul.map((v, i) => `${i ? "L" : "M"}${(ox + i * sx).toFixed(1)},${(oy - v * sy).toFixed(1)}`).join(""), "fg-b") + FG.path(bwd.map((v, i) => `${i ? "L" : "M"}${(ox + i * sx).toFixed(1)},${(oy - v * sy).toFixed(1)}`).join(""), "fg-c");
    eul.forEach((v, i) => { inner += circle(ox + i * sx, oy - v * sy, 3.2, "fg-solid-b") + text(ox + i * sx + 5, oy - v * sy - 5, v.toFixed(2), label("fg-tb", "start", 8)); });
    bwd.forEach((v, i) => { inner += circle(ox + i * sx, oy - v * sy, 2.6, "fg-solid-c"); });
    inner += text(392, 64, "explicit Euler: factor -1.5", label("fg-tb", "middle", 10)) + text(392, 80, "grows and flips sign", label("fg-tb", "middle", 10)) + text(392, 106, "backward Euler: 1/3.5", label("fg-tc", "middle", 10)) + text(392, 122, "decays for any h", label("fg-tc", "middle", 10)) + text(392, 144, "stability needs h < 0.04", label("fg-t", "middle", 10));
    return FG.svg(inner, "The numerical solutions of y prime equals minus 50 y with step 0.05: explicit Euler multiplies by minus 1.5 each step and so oscillates with growing amplitude, 1, minus 1.5, 2.25, minus 3.38, 5.06, minus 7.59, while backward Euler multiplies by 1 over 3.5 and decays toward zero; explicit Euler is stable only for steps below 0.04", { w: 480, h: 176 });
  })();
  FIGURES["numerical-ode-solvers-euler-runge-kutta-local-global-error-stability-stiffness"] = [
    { section: "Key ideas", caption: "Euler's method follows tangent lines and lags behind a growing solution.", svg: eulerPolygon },
    { section: "Worked examples", caption: "A step that is too large makes explicit Euler unstable on a fast-decaying problem, while backward Euler stays stable.", svg: stabilityFigure },
  ];
})();
