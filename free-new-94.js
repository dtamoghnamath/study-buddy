// Free-response questions for guides added after the first library (batch 94: mathematics, graduate, Functional analysis, part 1).

(() => {
  Object.assign(FREE_RESPONSE, {
    "banach-and-hilbert-spaces-norms-completeness-sequence-spaces-orthonormal-bases-projection-theorem-riesz-representation": [
      fr(
        "(a) Show that $C[0,1]$ with the $L^1$ norm is not complete. (b) Show that the $\\ell^1$ norm on $\\mathbb R^2$ does not come from an inner product. (c) What changes in finite dimensions?",
        "**(a)** Let $f_n$ be $0$ on $[0,\\frac12-\\frac1n]$, $1$ on $[\\frac12,1]$ and linear in between. Then $\\|f_n-f_m\\|_1=\\left|\\frac1{2n}-\\frac1{2m}\\right|\\to0$, so the sequence is Cauchy, but its only possible limit is the step function $\\mathbf 1_{[1/2,1]}$ (a.e.), which is not continuous. So no limit exists in the space.",
        "**(b)** For $x=(1,0)$ and $y=(0,1)$: $\\|x+y\\|_1^2+\\|x-y\\|_1^2=4+4=8$ but $2\\|x\\|^2+2\\|y\\|^2=4$. The parallelogram law fails, so the norm is not induced by an inner product.",
        "**(c)** Every finite-dimensional normed space is complete and all norms on it are equivalent.",
      ),
      fr(
        "(a) Find the best approximation of $x^2$ on $[0,1]$ by $a+bx$ in $L^2$ and its error. (b) State the projection theorem. (c) Find the Riesz representer of $\\varphi(f)=\\int_0^1xf(x)dx$ and $\\|\\varphi\\|$.",
        "**(a)** Normal equations $a+\\frac b2=\\frac13$, $\\frac a2+\\frac b3=\\frac14$ give $b=1$, $a=-\\frac16$. The squared error is $\\int_0^1(x^2-x+\\frac16)^2dx=\\frac1{180}$, so the error is about $0.0745$.",
        "**(b)** If $M$ is a closed subspace of a Hilbert space $H$, every $x$ is uniquely $m+m^\\perp$ with $m\\in M$ the closest point to $x$ and $m^\\perp\\in M^\\perp$; so $H=M\\oplus M^\\perp$.",
        "**(c)** $\\varphi(f)=\\langle f,x\\rangle$, so the representer is $y=x$ and $\\|\\varphi\\|=\\|x\\|_2=\\frac1{\\sqrt3}$.",
      ),
    ],
    "bounded-operators-operator-norm-adjoints-shifts-integral-operators-neumann-series-compact-operators": [
      fr(
        "(a) Compute $\\|A\\|$ for $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$ in the Euclidean norm. (b) Show differentiation is unbounded on $L^2[0,1]$. (c) State the Neumann series.",
        "**(a)** $A^TA=\\begin{pmatrix}10&14\\\\14&20\\end{pmatrix}$ has eigenvalues $\\frac{30\\pm\\sqrt{884}}2=29.87,\\ 0.134$; $\\|A\\|=\\sqrt{29.87}=5.465$, the largest singular value.",
        "**(b)** For $f_n=\\sin n\\pi x$: $\\|f_n\\|_2^2=\\frac12$ and $\\|f_n'\\|_2^2=\\frac{n^2\\pi^2}2$, so $\\|Df_n\\|/\\|f_n\\|=n\\pi\\to\\infty$.",
        "**(c)** If $\\|T\\|<1$ then $I-T$ is invertible with $(I-T)^{-1}=\\sum_{n\\ge0}T^n$ and norm at most $\\frac1{1-\\|T\\|}$.",
      ),
      fr(
        "(a) For the right shift $S$ on $\\ell^2$ find $S^*$, $S^*S$ and $SS^*$. (b) Why is this impossible for matrices? (c) Solve $f-\\lambda Vf=1$ with $(Vf)(x)=\\int_0^xf$.",
        "**(a)** $S^*(y_1,y_2,\\dots)=(y_2,y_3,\\dots)$ (left shift); $S^*S=I$ and $SS^*y=(0,y_2,y_3,\\dots)=y-y_1e_1$.",
        "**(b)** For a square matrix a left inverse is automatically a right inverse (injective $\\iff$ surjective by dimension counting). In infinite dimensions an isometry can be injective without being surjective.",
        "**(c)** $f(x)-\\lambda\\int_0^xf=1$ is solved by $f=e^{\\lambda x}$ (differentiate: $f'=\\lambda f$, $f(0)=1$); equivalently the Neumann series $\\sum\\lambda^nV^n1=\\sum\\frac{(\\lambda x)^n}{n!}$.",
      ),
    ],
    "hahn-banach-theorem-extension-of-functionals-separation-of-convex-sets-dual-spaces-and-reflexivity": [
      fr(
        "(a) State the normed Hahn-Banach theorem. (b) Show that the norm of a vector is $\\max|\\varphi(x)|$ over the dual unit ball. (c) Is the extension unique in $(\\mathbb R^2,\\|\\cdot\\|_1)$ for $f(t,0)=t$?",
        "**(a)** If $M\\subseteq X$ is a subspace and $f\\in M^*$ there is $F\\in X^*$ with $F|_M=f$ and $\\|F\\|=\\|f\\|$.",
        "**(b)** For $x\\ne0$ define $f(tx)=t\\|x\\|$ on $\\mathbb Rx$; it has norm $1$. Its norm-preserving extension $\\varphi$ satisfies $\\|\\varphi\\|=1$, $\\varphi(x)=\\|x\\|$, while $|\\varphi(x)|\\le\\|x\\|$ for every unit functional. So the maximum equals $\\|x\\|$.",
        "**(c)** No. The functional $x_1+cx_2$ has dual norm $\\max(1,|c|)$, so every $|c|\\le1$ gives a norm-one extension. In the Euclidean norm only $c=0$ works.",
      ),
      fr(
        "(a) Separate the $\\ell^1$ unit ball in $\\mathbb R^2$ from $(1,1)$. (b) Why is $c_0$ not reflexive? (c) What is a Banach limit of $(1,0,1,0,\\dots)$?",
        "**(a)** $\\varphi(x)=x_1+x_2$ satisfies $\\varphi(x)\\le\\|x\\|_1<1$ on the ball but $\\varphi(1,1)=2$; the line $x_1+x_2=1$ separates them.",
        "**(b)** $c_0^*=\\ell^1$ and $(\\ell^1)^*=\\ell^\\infty$, so $c_0^{\\ast\\ast}=\\ell^\\infty$. The canonical image of $c_0$ is a proper subspace (it misses $(1,1,\\dots)$), so $J$ is not onto.",
        "**(c)** A Banach limit is shift-invariant: $x+Sx=(1,1,1,\\dots)$ gives $2\\operatorname{LIM}(x)=1$, so $\\operatorname{LIM}(x)=\\frac12$.",
      ),
    ],
    "open-mapping-closed-graph-and-uniform-boundedness-theorems-baire-category-and-their-applications": [
      fr(
        "(a) State the uniform boundedness principle. (b) Use it to show that some continuous periodic function has a Fourier series divergent at $0$. (c) Why does it fail on $c_{00}$?",
        "**(a)** If $X$ is Banach and $\\{T_\\alpha\\}\\subset B(X,Y)$ satisfies $\\sup_\\alpha\\|T_\\alpha x\\|<\\infty$ for every $x$, then $\\sup_\\alpha\\|T_\\alpha\\|<\\infty$.",
        "**(b)** The functionals $T_nf=S_nf(0)$ on $C(\\mathbb T)$ have norms $L_n=\\frac1{2\\pi}\\int|D_n|\\sim\\frac4{\\pi^2}\\ln n\\to\\infty$ ($L_{100}=3.14$). If all partial sums at $0$ were bounded for every $f$, the principle would force $\\sup L_n<\\infty$; so some continuous $f$ has $\\sup_n|S_nf(0)|=\\infty$.",
        "**(c)** On $c_{00}$ the maps $T_nx=nx_n$ are pointwise bounded (each $x$ has finite support) but $\\|T_n\\|=n$. The space is not complete, so Baire's theorem is unavailable.",
      ),
      fr(
        "(a) State the closed graph theorem. (b) Show differentiation $C^1[0,1]\\to C[0,1]$ is closed but unbounded; why is there no contradiction? (c) Prove the Hellinger-Toeplitz theorem.",
        "**(a)** A linear map $T:X\\to Y$ between Banach spaces with closed graph (that is, $x_n\\to x$, $Tx_n\\to y$ implies $y=Tx$) is bounded.",
        "**(b)** If $f_n\\to f$ and $f_n'\\to g$ uniformly then $f'=g$, so the graph is closed. But $f_n=\\frac{\\sin nx}n$ has $\\|f_n\\|_\\infty=\\frac1n$ and $\\|f_n'\\|_\\infty=1$. There is no contradiction because the domain $C^1[0,1]$ is not complete in the sup norm.",
        "**(c)** If $T$ is defined on all of $H$ and symmetric, and $x_n\\to x$, $Tx_n\\to y$, then $\\langle y,z\\rangle=\\lim\\langle x_n,Tz\\rangle=\\langle x,Tz\\rangle=\\langle Tx,z\\rangle$ for all $z$, so $y=Tx$. The graph is closed and $T$ is bounded by the closed graph theorem.",
      ),
    ],
  });
})();
