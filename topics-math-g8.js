// Built-in topics (Mathematics, graduate, Functional analysis, part 1): Banach and Hilbert spaces;
// bounded operators.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "banach-and-hilbert-spaces-norms-completeness-sequence-spaces-orthonormal-bases-projection-theorem-riesz-representation",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Banach and Hilbert Spaces: Norms, Completeness, Sequence Spaces, Orthonormal Bases, the Projection Theorem and Riesz Representation",
      keywords: ["banach space", "banach spaces", "hilbert spaces", "normed space", "banach space definition complete normed space", "hilbert space orthonormal basis and parseval", "orthogonal projection theorem in a hilbert space", "riesz representation theorem for hilbert space functionals", "unit balls of l1 l2 and l infinity", "c of 0 1 with sup norm is complete but not with l1 norm", "parallelogram law characterizes inner product norms", "best approximation of x squared by a line in l2", "bessel inequality and parseval identity", "separable hilbert space isomorphic to l2", "l p sequence spaces and their completeness", "gram schmidt in a hilbert space and legendre polynomials"],
      intro: [
        "**Functional analysis** studies spaces whose points are functions or sequences, using the tools of linear algebra and topology together. The basic objects are **normed spaces**, vector spaces with a notion of length, and the crucial extra property is **completeness**: every Cauchy sequence converges. A complete normed space is a **Banach space**. When the norm comes from an **inner product**, which also measures angles and orthogonality, the space is a **Hilbert space**.",
        "These two properties are what let infinite-dimensional analysis work. Completeness lets one solve equations by limits (series, iterations, approximations). The inner product in a Hilbert space gives orthogonal projections, orthonormal bases and a clean theory of Fourier expansions, so that a Hilbert space behaves almost exactly like Euclidean space $\\mathbb R^n$.",
        "This guide defines normed, Banach and Hilbert spaces with the main examples ($\\ell^p$, $C[0,1]$, $L^p$), proves what distinguishes inner-product norms, develops orthonormal bases and Parseval's identity, and proves the projection theorem and the Riesz representation theorem.",
      ],
      key: [
        "**Normed and Banach spaces.** A norm satisfies $\\|x\\|\\ge0$ with equality only at $0$, $\\|\\alpha x\\|=|\\alpha|\\|x\\|$, and the triangle inequality. A **Banach space** is a normed space in which every Cauchy sequence converges. Finite-dimensional normed spaces are always complete, and all norms on them are equivalent.",
        "**Examples.** $\\ell^p$ with $\\|x\\|_p=(\\sum|x_n|^p)^{1/p}$ and $\\ell^\\infty$ with the sup norm; $L^p(\\mu)$; $C[0,1]$ with $\\|f\\|_\\infty=\\max|f|$ (complete, since uniform limits of continuous functions are continuous); $c_0$, sequences tending to $0$.",
        "**Completeness depends on the norm.** $C[0,1]$ with $\\|f\\|_1=\\int|f|$ is **not** complete: the continuous functions $f_n$ that are $0$ on $[0,\\frac12-\\frac1n]$, $1$ on $[\\frac12,1]$ and linear in between form a Cauchy sequence ($\\|f_n-f_m\\|_1\\le\\frac1{2\\min(n,m)}$) whose limit is a step function, not continuous.",
        "**Unit balls.** In $\\mathbb R^2$ the unit ball of $\\|\\cdot\\|_1$ is a diamond, of $\\|\\cdot\\|_2$ a disc and of $\\|\\cdot\\|_\\infty$ a square, with $\\|x\\|_\\infty\\le\\|x\\|_2\\le\\|x\\|_1\\le2\\|x\\|_\\infty$. In infinite dimensions these norms are **not** equivalent.",
        "**Hilbert spaces.** An inner product $\\langle x,y\\rangle$ gives the norm $\\|x\\|=\\sqrt{\\langle x,x\\rangle}$, the Cauchy-Schwarz inequality $|\\langle x,y\\rangle|\\le\\|x\\|\\|y\\|$ and the **parallelogram law** $\\|x+y\\|^2+\\|x-y\\|^2=2\\|x\\|^2+2\\|y\\|^2$. A norm comes from an inner product iff it satisfies the parallelogram law. $\\ell^2$ and $L^2$ are Hilbert spaces; $\\ell^1,\\ell^\\infty,C[0,1]$ are not (take $x=(1,0),y=(0,1)$ in $\\ell^1$: $2^2+2^2\\ne2+2$).",
        "**Orthonormal bases.** An orthonormal set $\\{e_n\\}$ has $\\langle e_i,e_j\\rangle=\\delta_{ij}$. **Bessel:** $\\sum|\\langle x,e_n\\rangle|^2\\le\\|x\\|^2$. For a complete orthonormal set (a basis), **Parseval:** $\\|x\\|^2=\\sum|\\langle x,e_n\\rangle|^2$ and $x=\\sum\\langle x,e_n\\rangle e_n$. Every separable infinite-dimensional Hilbert space is isometric to $\\ell^2$.",
        "**Example: Fourier basis.** For $f(x)=x$ on $(-\\pi,\\pi)$ the sine coefficients are $b_n=\\frac{2(-1)^{n+1}}n$ and Parseval gives $\\|f\\|^2=\\frac{2\\pi^3}3=\\pi\\sum\\frac4{n^2}=\\pi\\cdot4\\cdot\\frac{\\pi^2}6$ ✓. Gram-Schmidt on $1,x,x^2$ in $L^2[-1,1]$ yields the Legendre polynomials $1,\\ x,\\ x^2-\\frac13$.",
        "**Projection theorem.** If $M$ is a closed subspace of a Hilbert space $H$, every $x$ decomposes uniquely as $x=m+m^\\perp$ with $m\\in M$ the **closest point** to $x$ and $m^\\perp\\in M^\\perp$. Hence $H=M\\oplus M^\\perp$. Example in $L^2[0,1]$: the best approximation of $x^2$ by $a+bx$ is $x-\\frac16$, with squared error $\\int_0^1(x^2-x+\\frac16)^2dx=\\frac1{180}$.",
        "**Riesz representation.** Every bounded linear functional $\\varphi$ on a Hilbert space is $\\varphi(x)=\\langle x,y\\rangle$ for a unique $y$, with $\\|\\varphi\\|=\\|y\\|$. For $\\varphi(f)=\\int_0^1xf(x)\\,dx$ on $L^2[0,1]$, $y=x$ and $\\|\\varphi\\|=\\|x\\|_2=\\frac1{\\sqrt3}$. So $H^*\\cong H$.",
      ],
      theory: [
        "**Completeness of $\\ell^p$.** A Cauchy sequence in $\\ell^p$ is coordinatewise Cauchy, so it converges coordinatewise to some $x$; Fatou (or a direct tail estimate) shows $x\\in\\ell^p$ and the convergence holds in norm. The same argument, with $L^p$ in place of $\\ell^p$, is the Riesz-Fischer theorem.",
        "**Parallelogram law implies an inner product.** Define $\\langle x,y\\rangle=\\frac14(\\|x+y\\|^2-\\|x-y\\|^2)$ (real case). The parallelogram law yields additivity in each variable, hence homogeneity over $\\mathbb Q$ and by continuity over $\\mathbb R$ (Jordan-von Neumann).",
        "**Proof of the projection theorem.** Let $d=\\inf_{m\\in M}\\|x-m\\|$ and choose $m_n\\in M$ with $\\|x-m_n\\|\\to d$. The parallelogram law gives $\\|m_n-m_k\\|^2=2\\|x-m_n\\|^2+2\\|x-m_k\\|^2-4\\|x-\\frac{m_n+m_k}2\\|^2\\le2\\|x-m_n\\|^2+2\\|x-m_k\\|^2-4d^2\\to0$, so $(m_n)$ is Cauchy and converges to some $m\\in M$ (closedness and completeness). Minimality gives $x-m\\perp M$ by varying $m$ in a direction.",
        "**Proof of Riesz representation.** If $\\varphi\\ne0$, its kernel $K$ is a closed proper subspace; pick $z\\in K^\\perp$ with $\\|z\\|=1$. For any $x$, $\\varphi(x)z-\\varphi(z)x\\in K$, so it is orthogonal to $z$: $\\varphi(x)=\\varphi(z)\\langle x,z\\rangle$, i.e. $y=\\overline{\\varphi(z)}z$. Uniqueness: if $\\langle x,y-y'\\rangle=0$ for all $x$ then $y=y'$.",
        "**Why orthonormal bases are not Hamel bases.** In an infinite-dimensional Hilbert space a Hamel (algebraic) basis is uncountable, but an orthonormal basis of a separable space is countable and expansions are infinite series. Convergence, not finite linear combination, is the right notion; the closed span of $\\{e_n\\}$ must be all of $H$ for the set to be an orthonormal basis.",
      ],
      proofs: [
        "**$C[0,1]$ with the $L^1$ norm is incomplete.** For $f_n$ as in the key ideas, $\\|f_n-f_m\\|_1=\\left|\\frac1{2n}-\\frac1{2m}\\right|$ (the difference of two small triangles' areas), which tends to $0$, so $(f_n)$ is Cauchy. If $f_n\\to f$ in $L^1$ with $f$ continuous then $f=0$ on $[0,\\frac12)$ and $f=1$ on $(\\frac12,1]$ almost everywhere, impossible for a continuous function. So no limit exists in the space.",
        "**Best linear approximation of $x^2$.** The normal equations $\\langle x^2-a-bx,1\\rangle=0$ and $\\langle x^2-a-bx,x\\rangle=0$ give $a+\\frac b2=\\frac13$ and $\\frac a2+\\frac b3=\\frac14$, so $b=1$, $a=-\\frac16$. Residual norm squared: $\\int_0^1(x^2-x+\\frac16)^2dx=\\frac1{180}$ (computed exactly and confirmed numerically $0.0055556$), so the error is $0.0745$.",
        "**Orthogonality in Legendre.** $\\langle1,x^2-\\frac13\\rangle=\\int_{-1}^1(x^2-\\frac13)dx=\\frac23-\\frac23=0$ and $\\langle x,x^2-\\frac13\\rangle=0$ by oddness. $\\|x^2-\\frac13\\|^2=\\int(x^4-\\frac23x^2+\\frac19)=\\frac25-\\frac49+\\frac29=\\frac8{45}$.",
        "**Parseval for $f(x)=x$.** $\\|x\\|^2_{L^2(-\\pi,\\pi)}=\\int_{-\\pi}^\\pi x^2dx=\\frac{2\\pi^3}3=20.671$. With the orthonormal functions $\\frac{\\sin nx}{\\sqrt\\pi}$, the coefficients are $\\sqrt\\pi\\frac{2(-1)^{n+1}}n$, and $\\sum\\pi\\frac4{n^2}=4\\pi\\frac{\\pi^2}6=\\frac{2\\pi^3}3$ ✓ (the series sums to $20.67079$ numerically).",
        "**Riesz example.** $\\varphi(f)=\\int_0^1xf(x)dx=\\langle f,x\\rangle$, so $y=x$ and $\\|\\varphi\\|=\\|y\\|=\\left(\\int_0^1x^2\\right)^{1/2}=0.577$. Cauchy-Schwarz gives $|\\varphi(f)|\\le0.577\\|f\\|_2$, with equality for $f=x$.",
        "**Parallelogram failure in $\\ell^1$.** $x=(1,0)$, $y=(0,1)$: $\\|x+y\\|_1^2+\\|x-y\\|_1^2=4+4=8$ but $2\\|x\\|^2+2\\|y\\|^2=4$. So the $\\ell^1$ norm does not come from an inner product; the same computation works for $\\ell^\\infty$ ($\\|x\\pm y\\|_\\infty=1$: $1+1=2\\ne4$).",
      ],
      example: [
        "**Fourier analysis and quantum mechanics.** The Fourier basis is an orthonormal basis of $L^2$, Parseval is conservation of energy, and states of a quantum system are unit vectors in a Hilbert space.",
        "**Least squares and approximation.** The projection theorem says that the best approximation in a subspace is the orthogonal projection; polynomials, splines, regression and Kalman filtering are special cases.",
        "**Fixed points and PDE.** Completeness lets one prove existence by iteration (Banach fixed point theorem) and the Lax-Milgram theorem, a consequence of Riesz, gives weak solutions of elliptic PDE.",
      ],
      mistakes: [
        "Assuming a normed space is complete. $C[0,1]$ is complete in the sup norm but not in the $L^1$ or $L^2$ norm.",
        "Assuming all norms are equivalent. This holds in finite dimensions only; on $\\ell^p$ or function spaces different norms give different topologies.",
        "Confusing an orthonormal basis with an algebraic basis. Expansions are infinite series that converge in norm.",
        "Forgetting that the projection theorem needs $M$ **closed**; the dense subspace of polynomials has $M^\\perp=0$ but $M\\ne H$.",
        "Using Riesz on a non-Hilbert space. $(\\ell^1)^*=\\ell^\\infty$ and $(c_0)^*=\\ell^1$ are different from the original spaces.",
      ],
      formulas: [
        "Banach: complete normed space; $\\|x\\|_p=(\\sum|x_n|^p)^{1/p}$",
        "parallelogram law $\\|x+y\\|^2+\\|x-y\\|^2=2\\|x\\|^2+2\\|y\\|^2$ $\\iff$ inner-product norm",
        "Bessel $\\sum|\\langle x,e_n\\rangle|^2\\le\\|x\\|^2$; Parseval (equality for a basis)",
        "$H=M\\oplus M^\\perp$ for closed $M$; $P_Mx=\\sum\\langle x,e_n\\rangle e_n$",
        "Riesz: $\\varphi(x)=\\langle x,y\\rangle$, $\\|\\varphi\\|=\\|y\\|$",
      ],
      deep: {
        intro: [
          "**Lax-Milgram.** If $a(u,v)$ is a bounded, coercive bilinear form on a Hilbert space $H$ ($a(u,u)\\ge c\\|u\\|^2$), then for every bounded functional $f$ there is a unique $u$ with $a(u,v)=f(v)$ for all $v$. It generalizes Riesz and is the basis of the finite element method.",
          "**Completions.** Every normed space $X$ sits densely in a Banach space $\\hat X$ (its completion), built from Cauchy sequences. $L^1[0,1]$ is the completion of $C[0,1]$ in the $L^1$ norm, and Sobolev spaces $H^k$ are completions of smooth functions in norms that include derivatives.",
          "**Uniform convexity.** A norm is uniformly convex if midpoints of nearby unit vectors are well inside the ball; Hilbert spaces and $L^p$ ($1<p<\\infty$) are uniformly convex, which gives unique nearest points and reflexivity.",
        ],
        key: [
          "**Lax-Milgram** solves variational problems from coercive forms.",
          "**Completions** turn nice normed spaces into Banach spaces (Sobolev, $L^1$).",
          "**Uniform convexity** gives unique best approximations and reflexivity.",
        ],
        example: [
          "**Poisson's equation.** $-u''=f$ on $(0,1)$ with $u(0)=u(1)=0$ has weak form $\\int u'v'=\\int fv$; the left side is coercive on $H^1_0$, so Lax-Milgram gives a unique $u$.",
          "**Completion.** $L^2[0,1]$ is the completion of the continuous functions in the $L^2$ norm.",
          "**Nearest points.** In $\\ell^1$ nearest points to a subspace need not be unique, while in $\\ell^2$ they are.",
        ],
        mistakes: [
          "Applying Lax-Milgram without coercivity.",
          "Thinking the completion consists of functions; it consists of equivalence classes (as with $L^p$).",
          "Expecting unique projections onto convex sets in non-uniformly-convex spaces.",
        ],
        formulas: [
          "Lax-Milgram: $a(u,u)\\ge c\\|u\\|^2\\Rightarrow\\exists!\\,u$, $a(u,\\cdot)=f$",
          "$\\hat X$: equivalence classes of Cauchy sequences",
          "uniformly convex: $\\|x\\|=\\|y\\|=1,\\ \\|x-y\\|\\ge\\varepsilon\\Rightarrow\\|\\frac{x+y}2\\|\\le1-\\delta$",
        ],
      },
      quiz: [
        mc("Basics", "A Banach space is", "a complete normed vector space", ["a vector space with an inner product", "any normed space", "a finite-dimensional space"], "Every Cauchy sequence converges."),
        mc("Basics", "A Hilbert space is a Banach space whose norm comes from", "an inner product", ["a metric only", "a seminorm", "a measure"], "It has angles and orthogonality."),
        mc("Key ideas", "A norm comes from an inner product if and only if it satisfies", "the parallelogram law", ["the triangle inequality", "homogeneity only", "completeness"], "Jordan-von Neumann."),
        mc("Key ideas", "$C[0,1]$ with the $L^1$ norm is", "not complete", ["complete", "a Hilbert space", "finite-dimensional"], "A step function is a limit of continuous ones."),
        mc("Worked examples", "The best approximation to $x^2$ on $[0,1]$ by a line in $L^2$ is", "$x-\\frac16$", ["$x$", "$x-\\frac13$", "$\\frac x2$"], "From the normal equations."),
        mc("Worked examples", "In $L^2[-1,1]$ Gram-Schmidt applied to $1,x,x^2$ gives the third function", "$x^2-\\frac13$", ["$x^2$", "$x^2-1$", "$x^2-\\frac12$"], "It must be orthogonal to $1$."),
        mc("Worked examples", "The norm of $\\varphi(f)=\\int_0^1xf(x)dx$ on $L^2[0,1]$ is", "$\\frac1{\\sqrt3}$", ["$\\frac13$", "$1$", "$\\frac12$"], "$\\|x\\|_2$."),
        mc("Theory and proofs", "The projection theorem requires the subspace $M$ to be", "closed", ["dense", "finite-dimensional only", "a ball"], "Otherwise the nearest point may not exist in $M$."),
        mc("Theory and proofs", "In the proof of the projection theorem, minimizing sequences are shown to be Cauchy using", "the parallelogram law", ["Hölder's inequality", "Fatou's lemma", "the open mapping theorem"], "Midpoint estimate."),
        mc("Theory and proofs", "The Riesz representation theorem identifies $H^*$ with", "$H$ itself", ["$\\ell^\\infty$", "$\\{0\\}$", "the double dual only"], "$\\varphi(x)=\\langle x,y\\rangle$.", true),
        mc("Common mistakes", "Parseval's identity $\\|x\\|^2=\\sum|\\langle x,e_n\\rangle|^2$ holds when", "$\\{e_n\\}$ is a complete orthonormal set", ["$\\{e_n\\}$ is any orthonormal set", "$x$ is a unit vector", "$H$ is finite-dimensional only"], "Otherwise only Bessel's inequality."),
        mc("Common mistakes", "In $\\ell^1$ the parallelogram law", "fails (e.g. for $(1,0)$ and $(0,1)$)", ["holds", "holds only for positive vectors", "is irrelevant"], "$8\\ne4$."),
        mc("Common mistakes", "All norms on a vector space are equivalent when", "the space is finite-dimensional", ["the space is complete", "the space is separable", "always"], "False in infinite dimensions.", true),
        mc("Quick reference", "Every separable infinite-dimensional Hilbert space is isometrically isomorphic to", "$\\ell^2$", ["$\\ell^1$", "$\\ell^\\infty$", "$C[0,1]$"], "Via an orthonormal basis."),
        mc("Quick reference", "The dual of $\\ell^1$ is", "$\\ell^\\infty$", ["$\\ell^1$", "$\\ell^2$", "$c_0$"], "Not the same space, unlike the Hilbert case."),
      ],
    },
    {
      id: "bounded-operators-operator-norm-adjoints-shifts-integral-operators-neumann-series-compact-operators",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Bounded Operators: The Operator Norm, Adjoints, Shifts, Integral Operators, the Neumann Series and Compact Operators",
      keywords: ["bounded linear operator continuity equals boundedness", "operator norm of a matrix largest singular value", "adjoint operator and self adjoint operators", "unilateral shift on l2 isometry", "volterra operator norm two over pi", "hilbert schmidt integral operator norm", "neumann series for the inverse of i minus t", "compact operators and finite rank approximation", "differentiation is an unbounded operator", "multiplication operator on l2", "banach algebra of bounded operators", "adjoint norm t star t equals t squared"],
      intro: [
        "Linear maps between infinite-dimensional spaces are the central objects of functional analysis: differentiation, integration, Fourier transform, shifts, solution operators of differential equations. In finite dimensions every linear map is continuous, but in infinite dimensions linear maps can be **unbounded**, and continuity is a real condition. A linear operator $T:X\\to Y$ is **bounded** if $\\|Tx\\|\\le C\\|x\\|$, and the smallest such $C$ is its **operator norm** $\\|T\\|$.",
        "Bounded operators form a Banach space $B(X,Y)$, and $B(X)$ is a Banach **algebra** under composition. On a Hilbert space there is also the **adjoint** $T^*$, and the interplay between $T$ and $T^*$ (self-adjoint, unitary, normal operators) is the infinite-dimensional version of symmetric, orthogonal and normal matrices. Among bounded operators, **compact operators** are those closest to finite-dimensional ones, with a spectral theory almost as good as for matrices.",
        "This guide defines boundedness and the operator norm, computes it in examples (matrices, shifts, multiplication, integral operators), introduces adjoints, proves the Neumann series for inverses, and develops compact operators.",
      ],
      key: [
        "**Bounded equals continuous.** For linear $T:X\\to Y$ between normed spaces: $T$ is continuous at $0$ $\\iff$ continuous everywhere $\\iff$ $\\|T\\|=\\sup_{\\|x\\|\\le1}\\|Tx\\|<\\infty$. Then $\\|Tx\\|\\le\\|T\\|\\|x\\|$ and $\\|ST\\|\\le\\|S\\|\\|T\\|$.",
        "**Matrices.** On $\\mathbb R^n$ with the Euclidean norm, $\\|A\\|$ is the largest singular value. For $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$, $A^TA=\\begin{pmatrix}10&14\\\\14&20\\end{pmatrix}$ has eigenvalues $29.87$ and $0.134$, so $\\|A\\|=\\sqrt{29.87}=5.465$. The image of the unit circle is an ellipse with semi-axes $5.465$ and $0.366$.",
        "**Shifts.** On $\\ell^2$ the right shift $S(x_1,x_2,\\dots)=(0,x_1,x_2,\\dots)$ is an isometry, $\\|S\\|=1$, with adjoint the left shift $S^*(x_1,x_2,\\dots)=(x_2,x_3,\\dots)$. Then $S^*S=I$ but $SS^*=I-P_1$ ($P_1$ the projection onto the first coordinate). So $S$ is injective, not surjective: a left inverse but no right inverse. In finite dimensions that cannot happen.",
        "**Multiplication operators.** On $L^2[0,1]$, $(M_mf)(x)=m(x)f(x)$ has $\\|M_m\\|=\\|m\\|_\\infty$. For $m(x)=x$, $\\|M_m\\|=1$ (not attained).",
        "**Unbounded operators.** Differentiation $D=\\frac d{dx}$ on $C^1[0,1]\\subset C[0,1]$ is unbounded: for $f_n=\\sin n\\pi x$, $\\|f_n'\\|_2/\\|f_n\\|_2=n\\pi\\to\\infty$. Differential operators are never bounded on the natural function space, which is why they are studied through their inverses (integral operators) or on Sobolev spaces.",
        "**Integral operators.** $(Kf)(x)=\\int_0^1k(x,y)f(y)\\,dy$ with $k\\in L^2([0,1]^2)$ is a **Hilbert-Schmidt** operator with $\\|K\\|\\le\\|k\\|_{L^2}$. For $k(x,y)=\\min(x,y)$: $\\|k\\|_{L^2}^2=\\int\\!\\!\\int\\min(x,y)^2=\\frac16$, so $\\|k\\|_{L^2}=0.408$, while the true operator norm is the top eigenvalue $\\frac4{\\pi^2}=0.405$. The **Volterra operator** $(Vf)(x)=\\int_0^xf$ has $\\|V\\|=\\frac2\\pi=0.637$.",
        "**Adjoint.** On a Hilbert space, $T^*$ is defined by $\\langle Tx,y\\rangle=\\langle x,T^*y\\rangle$. Then $\\|T^*\\|=\\|T\\|$, $\\|T^*T\\|=\\|T\\|^2$, $(ST)^*=T^*S^*$. $T$ is **self-adjoint** if $T=T^*$ (then $\\|T\\|=\\sup_{\\|x\\|=1}|\\langle Tx,x\\rangle|$) and **unitary** if $T^*T=TT^*=I$. The adjoint of an integral operator has kernel $\\overline{k(y,x)}$.",
        "**Neumann series.** If $\\|T\\|<1$ on a Banach space then $I-T$ is invertible with $(I-T)^{-1}=\\sum_{n\\ge0}T^n$ and $\\|(I-T)^{-1}\\|\\le\\frac1{1-\\|T\\|}$. The set of invertible operators is open. It solves $f-\\lambda Kf=g$ for small $\\lambda$: $f=\\sum\\lambda^nK^ng$.",
        "**Compact operators.** $T$ is compact if it maps bounded sets to relatively compact sets. Finite-rank operators are compact; limits (in norm) of finite-rank operators are compact, and on Hilbert space the converse holds. Hilbert-Schmidt operators are compact. The identity on an infinite-dimensional space is **not** compact. A compact self-adjoint operator has eigenvalues $\\lambda_n\\to0$ and an orthonormal eigenbasis.",
      ],
      theory: [
        "**Bounded iff continuous.** If $T$ is bounded, $\\|Tx-Ty\\|\\le\\|T\\|\\|x-y\\|$, so it is Lipschitz. Conversely, continuity at $0$ gives $\\delta$ with $\\|x\\|\\le\\delta\\Rightarrow\\|Tx\\|\\le1$; scaling gives $\\|Tx\\|\\le\\frac1\\delta\\|x\\|$.",
        "**$B(X,Y)$ is complete when $Y$ is.** If $(T_n)$ is Cauchy in operator norm, then $T_nx$ is Cauchy in $Y$ for each $x$, defining $Tx=\\lim T_nx$; $T$ is linear and bounded, and $\\|T_n-T\\|\\to0$ by letting $m\\to\\infty$ in $\\|T_n-T_m\\|\\le\\varepsilon$.",
        "**Proof of the Neumann series.** $\\sum\\|T^n\\|\\le\\sum\\|T\\|^n<\\infty$, so the series converges absolutely in the complete space $B(X)$. Multiplying the partial sums by $(I-T)$ telescopes to $I-T^{N+1}\\to I$, so the sum is the inverse. Openness: if $A$ is invertible and $\\|B-A\\|<\\|A^{-1}\\|^{-1}$ then $B=A(I-A^{-1}(A-B))$ is invertible.",
        "**$\\|T^*T\\|=\\|T\\|^2$ (C*-identity).** $\\|T^*T\\|\\le\\|T^*\\|\\|T\\|=\\|T\\|^2$; conversely $\\|Tx\\|^2=\\langle T^*Tx,x\\rangle\\le\\|T^*T\\|\\|x\\|^2$. This identity makes $B(H)$ a C*-algebra and ties the norm to the algebraic structure.",
        "**Compact operators are an ideal.** If $K$ is compact and $B$ bounded then $KB$ and $BK$ are compact; limits of compact operators in norm are compact. This is used to define the Calkin algebra $B(H)/\\mathcal K(H)$ and the essential spectrum, and underlies the Fredholm alternative: for compact $K$, $I-K$ is either invertible or has a nontrivial kernel.",
      ],
      proofs: [
        "**The matrix norm.** $A^TA=\\begin{pmatrix}1\\cdot1+3\\cdot3&1\\cdot2+3\\cdot4\\\\14&4+16\\end{pmatrix}=\\begin{pmatrix}10&14\\\\14&20\\end{pmatrix}$ with trace $30$ and determinant $200-196=4$. Eigenvalues $\\frac{30\\pm\\sqrt{900-16}}2=29.866,\\ 0.134$. $\\|A\\|=\\sqrt{29.866}=5.465$ and the smaller singular value $0.366$; their product $2=|\\det A|$ ✓.",
        "**The shift.** $\\|Sx\\|^2=0^2+\\sum|x_n|^2=\\|x\\|^2$, so $\\|S\\|=1$. $\\langle Sx,y\\rangle=\\sum x_ny_{n+1}=\\langle x,S^*y\\rangle$ with $S^*y=(y_2,y_3,\\dots)$. $S^*Sx=x$, while $SS^*y=(0,y_2,y_3,\\dots)=y-y_1e_1$.",
        "**Differentiation is unbounded.** $f_n(x)=\\sin n\\pi x$: $\\|f_n\\|_2^2=\\frac12$, $\\|f_n'\\|_2^2=\\frac{n^2\\pi^2}2$, so $\\frac{\\|Df_n\\|}{\\|f_n\\|}=n\\pi$. No constant $C$ works. In the sup norm, $\\|f_n\\|_\\infty=1$ and $\\|f_n'\\|_\\infty=n\\pi$ as well.",
        "**Operator norm of the min kernel.** $T f(x)=\\int_0^1\\min(x,y)f(y)dy$ satisfies $-(Tf)''=f$, $(Tf)(0)=(Tf)'(1)=0$, so eigenfunctions are $\\sin((n-\\frac12)\\pi x)$ with eigenvalues $\\lambda_n=\\frac1{(n-1/2)^2\\pi^2}$. The largest is $\\frac4{\\pi^2}=0.4053=\\|T\\|$ (self-adjoint). Check: $\\sum\\lambda_n^2=\\frac{16}{\\pi^4}\\sum\\frac1{(2n-1)^4}=\\frac{16}{\\pi^4}\\cdot\\frac{\\pi^4}{96}=\\frac16=\\|k\\|_{L^2}^2$ ✓.",
        "**The Volterra operator.** $V^*V$ is the integral operator with kernel $1-\\max(x,y)$, whose top eigenvalue is $\\frac4{\\pi^2}$, so $\\|V\\|=\\frac2\\pi=0.6366$. A discretization with $300$ points gives $0.6377$. Also $\\|V\\|^n$ decays: $V^n$ has norm $\\le\\frac1{n!}$ in the sup norm, so $I-\\lambda V$ is invertible for **every** $\\lambda$ (the Neumann series converges although $\\|\\lambda V\\|$ may exceed $1$).",
        "**Neumann series in action.** $f-\\lambda Vf=g$ is $f(x)-\\lambda\\int_0^xf=g(x)$. The Neumann series gives $f=g+\\lambda\\int_0^xe^{\\lambda(x-t)}g(t)\\,dt$. For $g=1$: $f=e^{\\lambda x}$ (check: $e^{\\lambda x}-\\lambda\\frac{e^{\\lambda x}-1}\\lambda=1$ ✓).",
      ],
      example: [
        "**Differential equations.** Solving $-u''=f$ is applying the integral operator with the Green's function as kernel; compactness of that operator explains why the eigenfunctions $\\sin n\\pi x$ form a basis and why the eigenvalues grow without bound for the differential operator.",
        "**Quantum mechanics.** Observables are self-adjoint operators, many unbounded (position, momentum, energy); time evolution is a unitary group $e^{-itH}$, and the spectral theorem is the mathematical form of 'measurement outcomes'.",
        "**Signal processing and numerical analysis.** Bounded operators model filters; the operator norm is the worst-case amplification of error, and the Neumann series underlies iterative solvers such as Jacobi and Richardson iteration.",
      ],
      mistakes: [
        "Assuming every linear operator is continuous. That is true only in finite dimensions; differentiation is linear but unbounded.",
        "Assuming a left inverse is a two-sided inverse. The right shift has a left inverse $S^*$ but is not surjective.",
        "Reading $\\|T\\|$ as the largest entry or eigenvalue. For matrices it is the largest singular value; for non-normal operators it can exceed every eigenvalue.",
        "Thinking the identity is compact. In infinite dimensions the unit ball is not compact.",
        "Applying the Neumann series without $\\|T\\|<1$ (or at least a convergent series of norms).",
      ],
      formulas: [
        "$\\|T\\|=\\sup_{\\|x\\|\\le1}\\|Tx\\|$; $\\|ST\\|\\le\\|S\\|\\|T\\|$",
        "$\\langle Tx,y\\rangle=\\langle x,T^*y\\rangle$; $\\|T^*T\\|=\\|T\\|^2$",
        "$(I-T)^{-1}=\\sum T^n$ for $\\|T\\|<1$",
        "$\\|K\\|\\le\\|k\\|_{L^2}$ for $Kf=\\int k(\\cdot,y)f(y)dy$",
        "compact $=$ norm limit of finite rank (Hilbert space)",
      ],
      deep: {
        intro: [
          "**Fredholm theory.** For compact $K$ and $\\lambda\\ne0$, $\\lambda-K$ has closed range and $\\dim\\ker(\\lambda-K)=\\dim\\ker(\\lambda-K^*)<\\infty$. The Fredholm alternative: either $(\\lambda-K)x=y$ is uniquely solvable for every $y$, or the homogeneous equation has nontrivial solutions and the equation is solvable iff $y\\perp\\ker(\\lambda-K^*)$.",
          "**Fredholm index.** An operator with finite-dimensional kernel and cokernel has an index $\\dim\\ker T-\\dim\\operatorname{coker}T$, invariant under compact perturbations and continuous deformations. The shift has index $-1$ ($S^*$ has index $+1$); the Atiyah-Singer theorem computes indices of differential operators topologically.",
          "**Unbounded operators.** Operators such as $D$ and multiplication by $x$ on $L^2(\\mathbb R)$ are defined on dense domains and studied through closedness and self-adjointness (not just symmetry); a symmetric operator may have several or no self-adjoint extensions.",
        ],
        key: [
          "**Fredholm alternative:** the compact-perturbation analogue of linear solvability.",
          "**Index** is a stable integer invariant of Fredholm operators.",
          "**Unbounded operators** require domains and self-adjointness.",
        ],
        example: [
          "**Integral equation.** $f-\\lambda Kf=g$ with $K$ compact is solvable for all $g$ unless $1/\\lambda$ is an eigenvalue.",
          "**Index of the shift.** $\\dim\\ker S=0$, $\\dim\\operatorname{coker}S=1$, so $\\operatorname{ind}S=-1$.",
          "**Momentum.** $-i\\frac d{dx}$ on $L^2[0,1]$ with domain $\\{f(0)=f(1)\\}$ is self-adjoint; with $f(0)=f(1)=0$ it is only symmetric.",
        ],
        mistakes: [
          "Assuming a symmetric operator is self-adjoint without checking domains.",
          "Forgetting that the index is not changed by compact perturbations.",
          "Using the Fredholm alternative for non-compact $K$.",
        ],
        formulas: [
          "Fredholm: $\\dim\\ker(\\lambda-K)=\\dim\\ker(\\lambda-K^*)$",
          "$\\operatorname{ind}T=\\dim\\ker T-\\dim\\operatorname{coker}T$",
          "symmetric $\\ne$ self-adjoint for unbounded $T$",
        ],
      },
      quiz: [
        mc("Basics", "A linear operator between normed spaces is continuous iff it is", "bounded", ["injective", "surjective", "compact"], "$\\|Tx\\|\\le C\\|x\\|$."),
        mc("Basics", "The operator norm of $T$ is", "$\\sup_{\\|x\\|\\le1}\\|Tx\\|$", ["$\\sup|Tx|$ over all $x$", "$\\|T1\\|$", "the largest entry"], "The maximal stretching."),
        mc("Key ideas", "For the Euclidean norm the operator norm of a matrix is", "its largest singular value", ["its largest eigenvalue", "its trace", "its determinant"], "$\\sqrt{\\lambda_{\\max}(A^TA)}$."),
        mc("Key ideas", "The right shift $S$ on $\\ell^2$ satisfies", "$S^*S=I$ but $SS^*\\ne I$", ["$SS^*=S^*S=I$", "$S^*S=0$", "$S^2=I$"], "It is an isometry that is not onto."),
        mc("Worked examples", "For $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$, $\\|A\\|$ is about", "$5.465$", ["$5$", "$4$", "$30$"], "$\\sqrt{29.87}$."),
        mc("Worked examples", "Differentiation on $\\{\\sin n\\pi x\\}$ stretches by a factor", "$n\\pi$", ["$\\pi$", "$1$", "$n^2$"], "So $D$ is unbounded."),
        mc("Worked examples", "The norm of the Volterra operator $Vf=\\int_0^xf$ on $L^2[0,1]$ is", "$\\frac2\\pi$", ["$1$", "$\\frac12$", "$\\frac1\\pi$"], "Top singular value."),
        mc("Theory and proofs", "If $\\|T\\|<1$ then $(I-T)^{-1}$ equals", "$\\sum_{n\\ge0}T^n$", ["$\\sum(-1)^nT^n/n!$", "$I+T^{-1}$", "$e^T$"], "The Neumann series."),
        mc("Theory and proofs", "The identity $\\|T^*T\\|=\\|T\\|^2$ is proved using", "$\\|Tx\\|^2=\\langle T^*Tx,x\\rangle$", ["Hölder's inequality", "the open mapping theorem", "Fatou's lemma"], "It makes $B(H)$ a C*-algebra."),
        mc("Theory and proofs", "The Hilbert-Schmidt norm bound for an integral operator with kernel $k$ is", "$\\|K\\|\\le\\|k\\|_{L^2}$", ["$\\|K\\|\\ge\\|k\\|_{L^2}$", "$\\|K\\|=\\|k\\|_\\infty$", "$\\|K\\|=\\int k$"], "Cauchy-Schwarz.", true),
        mc("Common mistakes", "The identity operator on an infinite-dimensional Hilbert space is", "not compact", ["compact", "unbounded", "a Hilbert-Schmidt operator"], "The unit ball is not compact."),
        mc("Common mistakes", "A bounded operator with a left inverse", "need not be invertible (e.g. the shift)", ["is always invertible", "is always compact", "is always unitary"], "Not onto."),
        mc("Common mistakes", "For a non-normal operator, the norm", "can exceed the largest eigenvalue modulus", ["always equals it", "is always smaller", "is $0$"], "Compare nilpotent matrices."),
        mc("Quick reference", "A compact self-adjoint operator has eigenvalues that", "tend to $0$ and an orthonormal eigenbasis", ["tend to infinity", "are all equal", "do not exist"], "Spectral theorem for compact operators."),
        mc("Quick reference", "The set of invertible operators in $B(X)$ is", "open", ["closed", "finite", "dense"], "From the Neumann series."),
      ],
    },
  );

  // ---- Banach and Hilbert spaces: the three unit balls in the plane; the projection of x^2. ----
  const unitBalls = (() => {
    const cx = 160; const cy = 92; const r = 66;
    let inner = text(240, 14, "unit balls of three norms on the plane", label("fg-ta", "middle", 12));
    inner += line(cx - r - 14, cy, cx + r + 14, cy, "fg-axis") + line(cx, cy - r - 12, cx, cy + r + 12, "fg-axis");
    inner += rect(cx - r, cy - r, 2 * r, 2 * r, "fg-fill-c", 0) + circle(cx, cy, r, "fg-fill-a") + FG.poly([[cx - r, cy], [cx, cy - r], [cx + r, cy], [cx, cy + r]], "fg-fill-b");
    inner += text(350, 56, "sup norm: square", label("fg-tc", "middle", 11)) + text(350, 78, "Euclidean norm: disc", label("fg-ta", "middle", 11)) + text(350, 100, "l1 norm: diamond", label("fg-tb", "middle", 11));
    inner += text(350, 128, "||x||inf <= ||x||2 <= ||x||1", label("fg-t", "middle", 10)) + text(350, 144, "equivalent here; not in infinite dimensions", label("fg-t", "middle", 9));
    return FG.svg(inner, "Nested unit balls in the plane: the diamond of the l1 norm inside the disc of the Euclidean norm inside the square of the sup norm, with the inequalities sup norm at most Euclidean norm at most l1 norm, which are equivalent norms in two dimensions but not in infinite dimensions", { w: 480, h: 176 });
  })();
  const bestFit = (() => {
    const ox = 60; const oy = 138; const sc = 110;
    let inner = text(240, 14, "projection in L2[0,1]: best line for x^2 is x - 1/6", label("fg-ta", "middle", 12));
    inner += line(ox, oy, ox + sc + 14, oy, "fg-axis") + line(ox, oy, ox, oy - sc - 10, "fg-axis");
    let d = ""; for (let x = 0; x <= 1.0001; x += 0.02) { d += `${x === 0 ? "M" : "L"}${FG.n(ox + x * sc)},${FG.n(oy - x * x * sc)} `; }
    inner += path(d, "fg-a") + line(ox, oy + sc / 6, ox + sc, oy - (5 / 6) * sc, "fg-b");
    [0.25, 0.5, 0.75].forEach((x) => { inner += line(ox + x * sc, oy - x * x * sc, ox + x * sc, oy - (x - 1 / 6) * sc, "fg-c", true); });
    inner += text(ox + sc + 4, oy - sc + 4, "x^2", label("fg-ta", "start", 10)) + text(ox + sc + 4, oy - 0.83 * sc + 4, "x - 1/6", label("fg-tb", "start", 10)) + text(ox + sc, oy + 14, "1", label("fg-tm", "middle", 10));
    inner += text(380, 62, "residual is orthogonal", label("fg-t", "middle", 10)) + text(380, 76, "to 1 and to x", label("fg-t", "middle", 10)) + text(380, 104, "squared error = 1/180", label("fg-tc", "middle", 11)) + text(380, 122, "(error 0.0745)", label("fg-tc", "middle", 10));
    return FG.svg(inner, "The parabola x squared on the interval from 0 to 1 with its best approximating line x minus one sixth in the L2 sense and dashed vertical residuals between them; the residual is orthogonal to the constants and to x, the squared error being one over 180", { w: 480, h: 176 });
  })();
  FIGURES["banach-and-hilbert-spaces-norms-completeness-sequence-spaces-orthonormal-bases-projection-theorem-riesz-representation"] = [
    { section: "Key ideas", caption: "The unit balls of the l1, Euclidean and sup norms are nested but have very different shapes.", svg: unitBalls },
    { section: "Worked examples", caption: "The best approximation of x squared by a line is the orthogonal projection onto span{1, x}.", svg: bestFit },
  ];

  // ---- Bounded operators: the image of the unit circle under a matrix; the right and left shifts. ----
  const ellipse = (() => {
    const cx = 150; const cy = 92; const s = 11;
    const A = [[1, 2], [3, 4]];
    let d = "";
    for (let k = 0; k <= 60; k += 1) { const t = (2 * Math.PI * k) / 60; const x = Math.cos(t); const y = Math.sin(t); const X = A[0][0] * x + A[0][1] * y; const Y = A[1][0] * x + A[1][1] * y; d += `${k === 0 ? "M" : "L"}${FG.n(cx + X * s)},${FG.n(cy - Y * s)} `; }
    let inner = text(240, 14, "operator norm = longest stretch of the unit circle", label("fg-ta", "middle", 12));
    inner += line(cx - 80, cy, cx + 80, cy, "fg-axis") + line(cx, cy - 70, cx, cy + 70, "fg-axis");
    inner += circle(cx, cy, s, "fg-fill-b") + path(d + "Z", "fg-a");
    inner += text(cx + 14, cy + 22, "unit circle", label("fg-tb", "start", 10));
    inner += text(350, 54, "A = [[1, 2], [3, 4]]", label("fg-t", "middle", 11)) + text(350, 76, "semi-axes 5.465", label("fg-ta", "middle", 11)) + text(350, 92, "and 0.366", label("fg-ta", "middle", 11)) + text(350, 118, "||A|| = 5.465", label("fg-tc", "middle", 12)) + text(350, 138, "product 2 = |det A|", label("fg-t", "middle", 10));
    return FG.svg(inner, "A small unit circle and its image under the matrix with rows 1, 2 and 3, 4: a long thin ellipse with semi-axes 5.465 and 0.366, whose longest semi-axis is the operator norm of the matrix, and whose product of semi-axes is the absolute value of the determinant 2", { w: 480, h: 176 });
  })();
  const shifts = (() => {
    const row = (y, vals, cls) => vals.map((v, i) => rect(70 + i * 44, y, 38, 22, cls[i] || "fg-fill-a", 3) + text(89 + i * 44, y + 16, v, label("fg-t", "middle", 12))).join("");
    let inner = text(240, 14, "shifts on l2: S* S = I but S S* is not I", label("fg-ta", "middle", 12));
    inner += text(10, 50, "x", label("fg-tm", "start", 12)) + row(34, ["x1", "x2", "x3", "x4", "..."], []);
    inner += text(10, 92, "S x", label("fg-tm", "start", 12)) + row(76, ["0", "x1", "x2", "x3", "..."], ["fg-fill-c", "fg-fill-b", "fg-fill-b", "fg-fill-b", "fg-fill-b"]);
    inner += text(10, 134, "S*S x", label("fg-tm", "start", 12)) + row(118, ["x1", "x2", "x3", "x4", "..."], ["fg-fill-a", "fg-fill-a", "fg-fill-a", "fg-fill-a", "fg-fill-a"]);
    inner += arrow(166, 58, 166, 74, "fg-a") + arrow(166, 100, 166, 116, "fg-a");
    inner += text(400, 52, "S: shift right,", label("fg-t", "middle", 10)) + text(400, 66, "isometry, not onto", label("fg-t", "middle", 10)) + text(400, 96, "S*: shift left, drops x1", label("fg-tb", "middle", 10)) + text(400, 126, "S S* y = (0, y2, y3, ...)", label("fg-tc", "middle", 10)) + text(400, 140, "= y minus its first entry", label("fg-tc", "middle", 10));
    return FG.svg(inner, "Rows of sequence entries showing the right shift S of a sequence x one, x two, x three inserting a zero at the front, and then the left shift S star removing the first entry to return the original sequence, so S star S is the identity; applying S S star instead would lose the first entry, so S is an isometry that is not onto", { w: 480, h: 176 });
  })();
  FIGURES["bounded-operators-operator-norm-adjoints-shifts-integral-operators-neumann-series-compact-operators"] = [
    { section: "Key ideas", caption: "A matrix stretches the unit circle into an ellipse; the operator norm is its longest semi-axis.", svg: ellipse },
    { section: "Worked examples", caption: "The shift has a left inverse but no right inverse, impossible for matrices.", svg: shifts },
  ];
})();
