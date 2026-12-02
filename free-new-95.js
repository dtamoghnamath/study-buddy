// Free-response questions for guides added after the first library (batch 95: mathematics, graduate, Functional analysis, part 2).

(() => {
  Object.assign(FREE_RESPONSE, {
    "spectral-theorem-spectrum-compact-self-adjoint-operators-functional-calculus-and-multiplication-operators": [
      fr(
        "(a) Write $A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$ as $\\sum\\lambda_kP_k$ and compute $e^A$. (b) What is the spectrum of the right shift on $\\ell^2$ and what are its eigenvalues? (c) What is the spectrum of multiplication by $t$ on $L^2[0,1]$?",
        "**(a)** Eigenvalues $3$ and $1$ with unit eigenvectors $\\frac1{\\sqrt2}(1,\\pm1)$, so $A=3P_1+P_2$ with $P_1=\\frac12\\begin{pmatrix}1&1\\\\1&1\\end{pmatrix}$. Then $e^A=e^3P_1+eP_2$ with diagonal entries $\\frac{e^3+e}2=11.402$ and off-diagonal entries $\\frac{e^3-e}2=8.684$.",
        "**(b)** $\\sigma(S)$ is the closed unit disc, and $S$ has no eigenvalues (if $Sx=\\lambda x$ then $x=0$). The left shift $S^*$ has every $|\\lambda|<1$ as an eigenvalue with eigenvector $(1,\\lambda,\\lambda^2,\\dots)$.",
        "**(c)** $\\sigma(M_t)=[0,1]$ with no eigenvalues: $(t-\\lambda)f=0$ a.e. forces $f=0$, and for $\\lambda\\in[0,1]$ the inverse multiplier $\\frac1{t-\\lambda}$ is unbounded.",
      ),
      fr(
        "(a) State the spectral theorem for compact self-adjoint operators. (b) Give the eigen-decomposition of $Kf=\\int_0^1\\min(x,y)f(y)dy$. (c) Why is the spectrum of a self-adjoint operator real?",
        "**(a)** If $K$ is compact and self-adjoint there is an orthonormal set of eigenvectors $e_n$ with real eigenvalues $\\lambda_n\\to0$ such that $Kx=\\sum\\lambda_n\\langle x,e_n\\rangle e_n$; together with $\\ker K$ they span the space.",
        "**(b)** Eigenfunctions $\\sqrt2\\sin((n-\\frac12)\\pi x)$ with eigenvalues $\\frac1{(n-1/2)^2\\pi^2}$, so $\\min(x,y)=\\sum\\frac{2\\sin((n-\\frac12)\\pi x)\\sin((n-\\frac12)\\pi y)}{(n-1/2)^2\\pi^2}$. The norm of $K$ is the top eigenvalue $\\frac4{\\pi^2}$.",
        "**(c)** For $\\lambda=a+ib$ with $b\\ne0$, $\\|(T-\\lambda)x\\|^2=\\|(T-a)x\\|^2+b^2\\|x\\|^2\\ge b^2\\|x\\|^2$, so $T-\\lambda$ is bounded below and, by the same argument for its adjoint, has dense range, hence is invertible.",
      ),
    ],
    "weak-topologies-weak-and-weak-star-convergence-banach-alaoglu-mazur-and-the-direct-method": [
      fr(
        "(a) Show $e_n\\rightharpoonup0$ in $\\ell^2$ but not in norm. (b) Show that $\\frac1N\\sum_{k\\le N}e_k\\to0$ in norm and name the theorem. (c) Show $\\delta_{1/n}\\to\\delta_0$ weak-star in $C[0,1]^*$ but not in norm.",
        "**(a)** $\\langle e_n,y\\rangle=y_n\\to0$ for every $y\\in\\ell^2$, but $\\|e_n\\|=1$.",
        "**(b)** $\\left\\|\\frac1N\\sum e_k\\right\\|=\\frac1{\\sqrt N}\\to0$ (it is $0.1$ for $N=100$). This is Mazur's theorem: some convex combinations of a weakly convergent sequence converge in norm to the weak limit.",
        "**(c)** For $f\\in C[0,1]$, $f(1/n)\\to f(0)$, so weak-star convergence holds; but $\\|\\delta_{1/n}-\\delta_0\\|=2$ (take $f$ continuous with $f(1/n)=1$, $f(0)=-1$), so there is no norm convergence.",
      ),
      fr(
        "(a) State Banach-Alaoglu. (b) Outline the direct method for minimizing a functional $J$. (c) Why does a bounded sequence in $L^1$ not always have a weakly convergent subsequence?",
        "**(a)** The closed unit ball of the dual $X^*$ is compact in the weak-star topology (a consequence of Tychonoff's theorem).",
        "**(b)** Take a minimizing sequence; coercivity makes it bounded; in a reflexive space a subsequence converges weakly to some $x$; if $J$ is convex and continuous it is weakly lower semicontinuous, so $J(x)\\le\\liminf J(x_n)=\\inf J$ and $x$ is a minimizer.",
        "**(c)** $L^1$ is not reflexive. The functions $n\\mathbf 1_{(0,1/n)}$ are bounded in $L^1$ (norm $1$) but concentrate at a point, and no subsequence converges weakly in $L^1$ (the limit would have to be a Dirac mass, which is not in $L^1$).",
      ),
    ],
    "distributions-test-functions-weak-derivatives-fundamental-solutions-fourier-transform-and-sobolev-spaces": [
      fr(
        "(a) Compute the distributional derivative of the Heaviside function $H$. (b) Compute $|x|''$ and use it to find a fundamental solution of $\\frac{d^2}{dx^2}$. (c) Is $H\\in H^1(-1,1)$?",
        "**(a)** $\\langle H',\\varphi\\rangle=-\\int_0^\\infty\\varphi'=\\varphi(0)$, so $H'=\\delta$.",
        "**(b)** $\\langle|x|'',\\varphi\\rangle=\\int|x|\\varphi''=\\varphi(0)+\\varphi(0)=2\\varphi(0)$, so $|x|''=2\\delta$ and $E=\\frac{|x|}2$ satisfies $E''=\\delta$.",
        "**(c)** No. Its weak derivative is $\\delta$, which is not in $L^2$ (equivalently, $H^1$ functions in one dimension are continuous and $H$ is not).",
      ),
      fr(
        "(a) Define a distribution and give three examples. (b) Verify that $E=\\frac12e^{-|x|}$ is a fundamental solution of $-u''+u$. (c) What is the Fourier transform of $\\delta$ and of the constant $1$?",
        "**(a)** A continuous linear functional on $C_c^\\infty$. Examples: $T_f$ for locally integrable $f$, the Dirac delta $\\varphi\\mapsto\\varphi(0)$, and the principal value $\\mathrm{PV}\\frac1x$.",
        "**(b)** Away from $0$, $E''=E$. At $0$, $E'$ jumps from $+\\frac12$ to $-\\frac12$ (a jump of $-1$), so $E''=E-\\delta$ in the sense of distributions, i.e. $-E''+E=\\delta$. Then $u=E*f$ solves $-u''+u=f$.",
        "**(c)** $\\hat\\delta=1$ and $\\hat1=2\\pi\\delta$ (with the convention $\\hat f(\\xi)=\\int fe^{-ix\\xi}dx$): a spike transforms to a constant and a constant to a spike.",
      ),
    ],
  });
})();
