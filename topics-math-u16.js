// Built-in topics (Mathematics, undergraduate, Linear algebra, part 2): inner product spaces; Jordan normal form.
(() => {
  const { text, line, arrow, circle } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const curve = (f, a, b, P, steps = 60) => {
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
      id: "inner-product-spaces-cauchy-schwarz-orthogonal-polynomials-function-spaces",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Inner Product Spaces: Cauchy-Schwarz, Orthogonal Polynomials and Function Spaces",
      keywords: ["inner product axioms", "inner product on function space", "orthogonal polynomials legendre", "legendre polynomials", "cauchy schwarz inequality", "cauchy-schwarz inequality", "gram-schmidt on polynomials", "cauchy-schwarz inequality in an inner product space", "norm induced by an inner product", "parallelogram law", "best polynomial approximation in the least squares sense", "orthogonal functions integral of a product", "frobenius inner product", "complex inner product hermitian"],
      intro: [
        "An **inner product** is a way of multiplying two vectors to get a number, with the properties that make the dot product useful: it is symmetric, linear, and positive on nonzero vectors. Once a space has one, you can talk about lengths, angles and perpendicularity, even when the vectors are matrices or functions.",
        "Everything from the previous guide carries over: orthogonal projection, Gram-Schmidt, best approximation. With the inner product $\\langle f,g\\rangle=\\int_a^bf(x)g(x)\\,dx$, finding the best polynomial approximation of a function is the same problem as finding the closest point in a plane.",
        "This guide gives the axioms, the key inequality (Cauchy-Schwarz), orthogonal polynomials, and a worked best-approximation problem.",
      ],
      key: [
        "**Axioms (real case).** $\\langle u,v\\rangle=\\langle v,u\\rangle$; $\\langle au+bw,v\\rangle=a\\langle u,v\\rangle+b\\langle w,v\\rangle$; and $\\langle v,v\\rangle>0$ for $v\\ne0$. In the complex case the first becomes $\\langle u,v\\rangle=\\overline{\\langle v,u\\rangle}$.",
        "**Examples.** The dot product; weighted sums $\\sum w_ix_iy_i$ with all $w_i>0$; matrices with $\\langle A,B\\rangle=\\operatorname{tr}(A^TB)=\\sum a_{ij}b_{ij}$; and continuous functions with $\\langle f,g\\rangle=\\int_a^bfg\\,dx$.",
        "**Length and angle.** $\\|v\\|=\\sqrt{\\langle v,v\\rangle}$ and $\\cos\\theta=\\frac{\\langle u,v\\rangle}{\\|u\\|\\|v\\|}$. On $[0,1]$: $\\langle x,x^2\\rangle=\\frac14$, $\\|x\\|^2=\\frac13$, $\\|x^2\\|^2=\\frac15$, so $\\cos\\theta=\\frac{1/4}{\\sqrt{1/15}}=\\frac{\\sqrt{15}}4\\approx0.968$.",
        "**Cauchy-Schwarz and the triangle inequality.** $|\\langle u,v\\rangle|\\le\\|u\\|\\|v\\|$, with equality exactly when $u$ and $v$ are dependent, and $\\|u+v\\|\\le\\|u\\|+\\|v\\|$. In the example, $\\left(\\frac14\\right)^2=\\frac1{16}\\le\\frac1{15}=\\frac13\\cdot\\frac15$.",
        "**Projection and Gram-Schmidt work unchanged.** $\\operatorname{proj}_uv=\\frac{\\langle v,u\\rangle}{\\langle u,u\\rangle}u$. On $[-1,1]$ with $\\langle f,g\\rangle=\\int_{-1}^1fg$, Gram-Schmidt on $1,x,x^2$ gives $1,\\ x,\\ x^2-\\frac13$, which are multiples of the Legendre polynomials $P_0$, $P_1$ and $P_2=\\frac{3x^2-1}2$.",
        "**Orthonormal expansions.** If $e_1,\\ldots,e_k$ are orthonormal, the best approximation of $v$ in their span is $\\sum\\langle v,e_i\\rangle e_i$. For Fourier series on $[-\\pi,\\pi]$, the functions $\\sin nx$ are orthogonal with $\\|\\sin nx\\|^2=\\pi$, and the coefficient of $\\sin x$ in $x$ is $\\frac{\\langle x,\\sin x\\rangle}{\\pi}=\\frac{2\\pi}{\\pi}=2$.",
      ],
      theory: [
        "**Proof of Cauchy-Schwarz.** If $v=0$ both sides are $0$. Otherwise write $u=cv+w$ with $c=\\frac{\\langle u,v\\rangle}{\\langle v,v\\rangle}$ and $w$ perpendicular to $v$. By Pythagoras, $\\|u\\|^2=c^2\\|v\\|^2+\\|w\\|^2\\ge\\frac{\\langle u,v\\rangle^2}{\\|v\\|^2}$, which rearranges to the inequality, with equality exactly when $w=0$.",
        "**Which norms come from inner products?** Exactly those satisfying the parallelogram law $\\|u+v\\|^2+\\|u-v\\|^2=2\\|u\\|^2+2\\|v\\|^2$. The maximum norm on $\\mathbb R^2$ fails it: for $u=(1,0)$ and $v=(0,1)$ the left side is $1+1=2$ but the right side is $2+2=4$.",
        "**Bessel and Parseval.** For orthonormal $e_i$, $\\sum\\langle v,e_i\\rangle^2\\le\\|v\\|^2$ (Bessel). If the $e_i$ span everything (a complete system), equality holds (Parseval), the energy of a signal equals the energy of its coefficients.",
        "**Finite versus infinite dimensions.** Every finite-dimensional real inner product space has an orthonormal basis (Gram-Schmidt) and so looks exactly like $\\mathbb R^n$ with the dot product. In infinite dimensions, such as function spaces, completeness is needed for series to converge, and the complete inner product spaces are called Hilbert spaces.",
      ],
      proofs: [
        "**Checking the axioms for an integral.** For $\\langle f,g\\rangle=\\int_0^1fg$, symmetry and linearity are clear. Positivity: $\\langle f,f\\rangle=\\int_0^1f^2\\ge0$, and for a continuous $f$ it equals $0$ only if $f=0$ everywhere. (For functions that may be discontinuous, the definition would need modifying.)",
        "**An angle between functions.** On $[0,1]$: $\\langle x,x^2\\rangle=\\int_0^1x^3\\,dx=\\frac14$, $\\|x\\|^2=\\frac13$, $\\|x^2\\|^2=\\frac15$. So $\\cos\\theta=\\frac{1/4}{\\sqrt{1/15}}=\\frac{\\sqrt{15}}4\\approx0.968$, an angle of about $14.5^\\circ$.",
        "**Gram-Schmidt on $1,x,x^2$ over $[-1,1]$.** $\\langle x,1\\rangle=0$ (odd integrand), so the second vector is $x$. For the third, $\\langle x^2,1\\rangle=\\frac23$, $\\langle1,1\\rangle=2$, and $\\langle x^2,x\\rangle=0$, so $w_3=x^2-\\frac13$. Its length: $\\|w_3\\|^2=\\int_{-1}^1\\left(x^4-\\frac23x^2+\\frac19\\right)dx=\\frac25-\\frac49+\\frac29=\\frac8{45}$.",
        "**Best linear approximation of $x^2$ on $[0,1]$.** Look for $a+bx$ with the normal equations $\\begin{pmatrix}1&\\frac12\\\\\\frac12&\\frac13\\end{pmatrix}\\begin{pmatrix}a\\\\b\\end{pmatrix}=\\begin{pmatrix}\\frac13\\\\\\frac14\\end{pmatrix}$. The solution is $a=-\\frac16$, $b=1$, so the line is $x-\\frac16$, with squared error $\\|x^2\\|^2-(a\\cdot\\frac13+b\\cdot\\frac14)=\\frac15-\\frac7{36}=\\frac1{180}\\approx0.0056$.",
        "**A matrix inner product.** With $\\langle A,B\\rangle=\\operatorname{tr}(A^TB)$, take $A=I$ and $B=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$. Then $\\langle A,B\\rangle=1+4=5$, $\\|A\\|=\\sqrt2$, $\\|B\\|=\\sqrt{30}$, and indeed $5\\le\\sqrt{60}\\approx7.75$.",
        "**A Fourier coefficient.** $\\int_{-\\pi}^{\\pi}x\\sin x\\,dx=[-x\\cos x+\\sin x]_{-\\pi}^{\\pi}=\\pi-(-\\pi)=2\\pi$ and $\\|\\sin x\\|^2=\\pi$, so the best multiple of $\\sin x$ approximating $x$ is $2\\sin x$.",
      ],
      example: [
        "**Curve fitting by polynomials.** Replacing a complicated function by the best quadratic in the least squares sense is orthogonal projection onto the span of $1,x,x^2$ with the integral inner product; Legendre polynomials make the coefficients independent.",
        "**Signals and Fourier series.** A periodic signal is projected onto sines and cosines. Because they are orthogonal, each coefficient is computed alone, and Parseval's identity says the signal's energy is the sum of the coefficient energies.",
        "**Quantum mechanics.** States are vectors in a complex inner product space, and $|\\langle\\psi,\\phi\\rangle|^2$ is the probability of measuring the state $\\phi$ in the state $\\psi$.",
      ],
      mistakes: [
        "Forgetting that the inner product must be positive for every nonzero vector. A weight that is zero or negative somewhere breaks the axioms.",
        "Using $\\int f\\,g$ over an interval without checking the interval: $x$ and $x^2$ are orthogonal on $[-1,1]$ but not on $[0,1]$ ($\\langle x,x^2\\rangle=\\frac14$).",
        "In the complex case, forgetting the conjugate, which makes $\\langle v,v\\rangle$ fail to be real and positive.",
        "Assuming every norm comes from an inner product. The maximum norm and the sum-of-absolute-values norm do not satisfy the parallelogram law.",
        "Computing a projection coefficient with $\\langle u,v\\rangle/\\langle v,v\\rangle$ when the vectors $e_i$ are not orthogonal and adding the pieces; the formula as a sum needs an orthogonal set.",
      ],
      formulas: [
        "$\\|v\\|=\\sqrt{\\langle v,v\\rangle},\\quad\\cos\\theta=\\frac{\\langle u,v\\rangle}{\\|u\\|\\|v\\|}$",
        "$|\\langle u,v\\rangle|\\le\\|u\\|\\|v\\|$",
        "$\\|u+v\\|^2+\\|u-v\\|^2=2\\|u\\|^2+2\\|v\\|^2$",
        "$\\operatorname{proj}_uv=\\frac{\\langle v,u\\rangle}{\\langle u,u\\rangle}u$",
        "Legendre: $P_0=1,\\ P_1=x,\\ P_2=\\frac{3x^2-1}2$",
      ],
      deep: {
        intro: [
          "**Weighted inner products.** $\\langle f,g\\rangle=\\int f g\\,w\\,dx$ with a positive weight $w$ gives other families of orthogonal polynomials: Chebyshev polynomials with $w=\\frac1{\\sqrt{1-x^2}}$ on $[-1,1]$, which minimize worst-case interpolation error.",
          "**Reproducing the Fourier formula.** Orthogonality of $\\sin mx$ and $\\sin nx$ on $[-\\pi,\\pi]$, $\\int\\sin mx\\sin nx\\,dx=\\pi\\delta_{mn}$, gives $b_n=\\frac1\\pi\\int f(x)\\sin nx\\,dx$ as a projection coefficient. For $f(x)=x$, $b_1=2$, $b_2=-1$.",
          "**Adjoints.** Given a linear map $T$, the adjoint $T^*$ satisfies $\\langle Tu,v\\rangle=\\langle u,T^*v\\rangle$. For a real matrix, $T^*=A^T$, and symmetric matrices are exactly the self-adjoint ones; this is why the spectral theorem applies to them.",
        ],
        key: [
          "**Chebyshev polynomials** use the weight $1/\\sqrt{1-x^2}$.",
          "**Fourier coefficient:** $b_n=\\frac1\\pi\\int f\\sin nx\\,dx$.",
          "**Adjoint:** $\\langle Tu,v\\rangle=\\langle u,T^*v\\rangle$.",
        ],
        example: [
          "**Chebyshev $T_2$.** $T_2(x)=2x^2-1$ is orthogonal to $1$ under the weight.",
          "**Sine series of $x$.** $x=2\\sin x-\\sin2x+\\frac23\\sin3x-\\cdots$.",
          "**Self-adjoint.** $\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$ equals its transpose.",
        ],
        mistakes: [
          "Using the unweighted integral when the problem names a weight.",
          "Forgetting that the coefficient formula needs the division by $\\|\\sin nx\\|^2=\\pi$.",
          "Confusing the adjoint with the inverse.",
        ],
        formulas: [
          "$\\langle f,g\\rangle_w=\\int fg\\,w\\,dx$",
          "$\\int_{-\\pi}^\\pi\\sin mx\\sin nx\\,dx=\\pi\\delta_{mn}$",
          "$T^*=A^T$ for real matrices",
        ],
      },
      quiz: [
        mc("Basics", "An inner product must satisfy", "symmetry, linearity and positivity on nonzero vectors", ["only symmetry", "$\\langle v,v\\rangle=0$ for all $v$", "commutativity of vectors"], "Those are the axioms."),
        mc("Basics", "The length of a vector in an inner product space is", "$\\sqrt{\\langle v,v\\rangle}$", ["$\\langle v,v\\rangle$", "$\\langle v,1\\rangle$", "$|v|^2$ always"], "Defined from the inner product."),
        mc("Key ideas", "On $[0,1]$ with $\\langle f,g\\rangle=\\int_0^1fg$, $\\|x\\|^2$ equals", "$\\frac13$", ["$\\frac12$", "$1$", "$\\frac14$"], "$\\int_0^1x^2\\,dx$."),
        mc("Key ideas", "Cauchy-Schwarz says", "$|\\langle u,v\\rangle|\\le\\|u\\|\\|v\\|$", ["$\\langle u,v\\rangle\\ge\\|u\\|\\|v\\|$", "$\\|u+v\\|=\\|u\\|+\\|v\\|$ always", "$\\langle u,v\\rangle=0$"], "It bounds cosines by $1$."),
        mc("Worked examples", "Gram-Schmidt on $1,x,x^2$ over $[-1,1]$ gives third vector", "$x^2-\\frac13$", ["$x^2$", "$x^2-1$", "$x^2-\\frac12$"], "Subtract the projection onto $1$."),
        mc("Worked examples", "The best linear approximation of $x^2$ on $[0,1]$ is", "$x-\\frac16$", ["$x$", "$\\frac13$", "$x-\\frac12$"], "From the normal equations."),
        mc("Worked examples", "The squared error of that approximation is", "$\\frac1{180}$", ["$0$", "$\\frac1{36}$", "$\\frac1{15}$"], "$\\frac15-\\frac7{36}$.", true),
        mc("Theory and proofs", "Cauchy-Schwarz holds with equality exactly when", "the vectors are linearly dependent", ["they are orthogonal", "they have equal length", "one is zero only"], "Then the remainder $w$ vanishes."),
        mc("Theory and proofs", "A norm comes from an inner product exactly when it satisfies", "the parallelogram law", ["the triangle inequality", "homogeneity only", "$\\|v\\|\\ge0$"], "The Jordan-von Neumann theorem."),
        mc("Theory and proofs", "Parseval's identity says that for a complete orthonormal system", "$\\|v\\|^2=\\sum\\langle v,e_i\\rangle^2$", ["$\\|v\\|=\\sum\\langle v,e_i\\rangle$", "$\\|v\\|^2<\\sum\\langle v,e_i\\rangle^2$", "$\\langle v,e_i\\rangle=0$"], "Energy is preserved.", true),
        mc("Common mistakes", "$x$ and $x^2$ are orthogonal", "on $[-1,1]$ but not on $[0,1]$", ["on both intervals", "on neither interval", "only on $[0,1]$"], "On $[-1,1]$ the integrand $x^3$ is odd."),
        mc("Common mistakes", "In a complex inner product space, $\\langle u,v\\rangle$ must be", "conjugate symmetric: $\\langle u,v\\rangle=\\overline{\\langle v,u\\rangle}$", ["symmetric with no conjugate", "always real", "always zero"], "Otherwise $\\langle v,v\\rangle$ may not be real."),
        mc("Common mistakes", "The maximum norm on $\\mathbb R^2$", "does not come from any inner product", ["comes from the dot product", "satisfies the parallelogram law", "equals the Euclidean norm"], "It fails the parallelogram law.", true),
        mc("Quick reference", "The matrix inner product $\\langle A,B\\rangle$ is", "$\\operatorname{tr}(A^TB)$", ["$\\det(AB)$", "$A+B$", "$\\operatorname{tr}(AB)$ always"], "Sum of products of matching entries."),
        mc("Quick reference", "The Legendre polynomial $P_2$ is", "$\\frac{3x^2-1}2$", ["$x^2$", "$2x^2-1$", "$x^2-1$"], "A multiple of $x^2-\\frac13$."),
      ],
    },
    {
      id: "jordan-normal-form-generalized-eigenvectors-nilpotent-blocks",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Jordan Normal Form: Generalized Eigenvectors and Nilpotent Blocks",
      keywords: ["jordan normal form", "jordan canonical form", "jordan block", "generalized eigenvectors", "jordan chain", "nilpotent matrix", "defective matrix", "minimal polynomial", "how to find the jordan form of a matrix", "matrix exponential of a jordan block", "powers of a non-diagonalizable matrix"],
      intro: [
        "Not every matrix can be diagonalized, but over the complex numbers every square matrix can be brought to a nearly diagonal form, the **Jordan normal form**: blocks with an eigenvalue on the diagonal and $1$'s just above it. Diagonalizable matrices are the special case where every block has size $1$.",
        "The missing ingredient is the **generalized eigenvector**, a vector killed not by $A-\\lambda I$ itself but by a power of it. Chains of these vectors fill in the missing directions that ordinary eigenvectors leave out.",
        "This guide shows how to find the Jordan form of a small matrix, how to read it from ranks, and how it controls powers and exponentials, including the extra factor of $t$ in solutions such as $te^{\\lambda t}$.",
      ],
      key: [
        "**The theorem.** Over $\\mathbb C$, every square matrix is similar to a block diagonal matrix whose blocks are $J_k(\\lambda)=\\begin{pmatrix}\\lambda&1&&\\\\&\\lambda&\\ddots&\\\\&&\\ddots&1\\\\&&&\\lambda\\end{pmatrix}$, unique up to the order of the blocks.",
        "**Diagonalizable means all blocks are $1\\times1$.** A repeated eigenvalue with fewer independent eigenvectors than its algebraic multiplicity forces a larger block.",
        "**Generalized eigenvectors.** A nonzero $v$ with $(A-\\lambda I)^kv=0$ for some $k$. The generalized eigenspace of $\\lambda$ has dimension equal to the algebraic multiplicity, and the whole space is the direct sum of these.",
        "**Jordan chains.** For a block of size $k$ with $N=A-\\lambda I$: $v_k$, $v_{k-1}=Nv_k$, $\\ldots$, $v_1=N^{k-1}v_k$, and $Nv_1=0$. The vector $v_1$ is the actual eigenvector.",
        "**Counting blocks by ranks.** With $N=A-\\lambda I$: the number of blocks is $n-\\operatorname{rank}N$, and the number of blocks of size at least $j$ is $\\operatorname{rank}N^{j-1}-\\operatorname{rank}N^{j}$.",
        "**Example.** $A=\\begin{pmatrix}3&1\\\\-1&1\\end{pmatrix}$ has $\\det(A-\\lambda I)=(\\lambda-2)^2$. $N=A-2I=\\begin{pmatrix}1&1\\\\-1&-1\\end{pmatrix}$ has rank $1$, so one eigenvector $(1,-1)$ and one block $J_2(2)$. A generalized eigenvector is $w=(1,0)$ with $Nw=(1,-1)$. With $P=\\begin{pmatrix}1&1\\\\-1&0\\end{pmatrix}$ (columns $Nw$ and $w$), $P^{-1}AP=\\begin{pmatrix}2&1\\\\0&2\\end{pmatrix}$.",
      ],
      theory: [
        "**The minimal polynomial.** The smallest-degree monic polynomial $m$ with $m(A)=0$ is $\\prod(\\lambda-\\lambda_i)^{m_i}$, where $m_i$ is the size of the largest Jordan block for $\\lambda_i$. So $A$ is diagonalizable exactly when every $m_i=1$.",
        "**Powers and exponentials.** Write $J_k(\\lambda)=\\lambda I+N$ with $N^k=0$. Then $J^n=\\sum_j\\binom nj\\lambda^{n-j}N^j$, which for $2\\times2$ is $\\begin{pmatrix}\\lambda^n&n\\lambda^{n-1}\\\\0&\\lambda^n\\end{pmatrix}$, and $e^{tJ}=e^{\\lambda t}\\left(I+tN+\\frac{t^2}2N^2+\\cdots\\right)$. Larger blocks produce factors $t,t^2,\\ldots$ in solutions of $x'=Ax$.",
        "**Why the form exists (outline).** The kernels $\\ker N\\subseteq\\ker N^2\\subseteq\\cdots$ increase until they stabilize at the generalized eigenspace. Choosing basis vectors in each new layer that are not in the previous one, then repeatedly applying $N$, builds the chains.",
        "**A complete similarity invariant.** Two complex matrices are similar exactly when they have the same Jordan form. The eigenvalues alone, or even the characteristic and minimal polynomials together, are not enough in size $4$ and above, but the ranks of $(A-\\lambda I)^j$ are.",
      ],
      proofs: [
        "**Checking the example.** With $P=\\begin{pmatrix}1&1\\\\-1&0\\end{pmatrix}$ and $J=\\begin{pmatrix}2&1\\\\0&2\\end{pmatrix}$: $A(1,-1)=(2,-2)=2(1,-1)$ and $A(1,0)=(3,-1)=(1,-1)+2(1,0)$, which says $AP=PJ$.",
        "**Powers of the example.** $A=2I+N$ with $N^2=\\begin{pmatrix}1&1\\\\-1&-1\\end{pmatrix}^2=0$, so $A^n=2^nI+n2^{n-1}N$. Then $A^2=4I+4N=\\begin{pmatrix}8&4\\\\-4&0\\end{pmatrix}$ and $A^3=8I+12N=\\begin{pmatrix}20&12\\\\-12&-4\\end{pmatrix}$, and multiplying $A\\cdot A^2$ directly confirms it.",
        "**The matrix exponential.** $e^{At}=e^{2t}(I+tN)=e^{2t}\\begin{pmatrix}1+t&t\\\\-t&1-t\\end{pmatrix}$. At $t=0$ this is $I$ and its derivative at $0$ is $2I+N=A$, as it must be.",
        "**Minimal polynomial.** For the example $N\\ne0$ but $N^2=0$, so the minimal polynomial is $(\\lambda-2)^2$, not $\\lambda-2$. This confirms that $A$ is not diagonalizable.",
        "**Reading blocks from ranks.** A $4\\times4$ nilpotent matrix $N$ with $\\operatorname{rank}N=2$, $\\operatorname{rank}N^2=1$, $\\operatorname{rank}N^3=0$ has $4-2=2$ blocks. Blocks of size at least $2$: $2-1=1$. At least $3$: $1-0=1$. At least $4$: $0$. So the sizes are $3$ and $1$, and the minimal polynomial is $\\lambda^3$.",
        "**Counting the possibilities.** If the characteristic polynomial is $(\\lambda-2)^4$, the block sizes form a partition of $4$: $(4),(3,1),(2,2),(2,1,1),(1,1,1,1)$, so there are $5$ possible Jordan forms, and only the last is diagonalizable. The forms $(2,2)$ and $(2,1,1)$ have the same characteristic and minimal polynomials but different $\\dim\\ker(A-2I)$, namely $2$ and $3$.",
      ],
      example: [
        "**Linear differential equations with repeated roots.** For $x'=Ax$ with $A$ not diagonalizable, solutions include $te^{\\lambda t}$ terms. This is the same phenomenon as resonance, and it explains why a critically damped spring has solutions $(c_1+c_2t)e^{-\\lambda t}$.",
        "**Markov chains and growth.** Repeated eigenvalues with a nontrivial Jordan block make the powers grow like $n\\lambda^n$ instead of $\\lambda^n$, which matters when estimating how fast a process converges.",
        "**Theory.** The Jordan form is the classification of linear maps on a complex vector space: it says that, up to a change of basis, there is nothing more to a matrix than its eigenvalues and block sizes.",
      ],
      mistakes: [
        "Thinking a $2\\times2$ matrix with a repeated eigenvalue is diagonalizable. Only $\\lambda I$ itself is; any other such matrix is a single Jordan block after a change of basis.",
        "Putting the chain in the wrong order. The eigenvector comes first in $P$, followed by the generalized eigenvector that maps to it, so that the $1$ lies above the diagonal.",
        "Counting blocks by the algebraic multiplicity. The number of blocks for $\\lambda$ is the geometric multiplicity, $\\dim\\ker(A-\\lambda I)$.",
        "Believing the characteristic polynomial determines the Jordan form. Several different forms share one characteristic polynomial.",
        "Forgetting that $\\binom nj$ appears in powers: $J^n$ has $n\\lambda^{n-1}$, not just $\\lambda^n$, above the diagonal.",
      ],
      formulas: [
        "$J_k(\\lambda)=\\lambda I+N,\\ N^k=0$",
        "number of blocks $=\\dim\\ker(A-\\lambda I)=n-\\operatorname{rank}N$",
        "blocks of size $\\ge j$: $\\operatorname{rank}N^{j-1}-\\operatorname{rank}N^j$",
        "$J_2(\\lambda)^n=\\begin{pmatrix}\\lambda^n&n\\lambda^{n-1}\\\\0&\\lambda^n\\end{pmatrix}$",
        "$e^{tJ_2(\\lambda)}=e^{\\lambda t}\\begin{pmatrix}1&t\\\\0&1\\end{pmatrix}$",
      ],
      deep: {
        intro: [
          "**The Cayley-Hamilton theorem.** Every matrix satisfies its own characteristic polynomial. The minimal polynomial divides it, and the Jordan form shows why: each block $J_k(\\lambda)$ is killed by $(x-\\lambda)^k$, which divides $(x-\\lambda)^{a}$ since $k\\le a$.",
          "**Jordan-Chevalley.** Every matrix is the sum $A=S+N$ of a diagonalizable part $S$ and a nilpotent part $N$ that commute. In the example, $S=2I$ and $N=A-2I$.",
          "**Instability in computation.** The Jordan form is not numerically stable: an arbitrarily small perturbation of $\\begin{pmatrix}2&1\\\\0&2\\end{pmatrix}$ gives distinct eigenvalues and a diagonalizable matrix, so software computes the Schur form instead.",
        ],
        key: [
          "**Cayley-Hamilton:** $p_A(A)=0$.",
          "**$A=S+N$** with $S$ diagonalizable, $N$ nilpotent, commuting.",
          "**Perturbations** can destroy Jordan blocks.",
        ],
        example: [
          "**Check.** For the example $(A-2I)^2=0$.",
          "**Split.** $S=2I$, $N=\\begin{pmatrix}1&1\\\\-1&-1\\end{pmatrix}$, and $SN=NS$.",
          "**Perturbation.** $\\begin{pmatrix}2&1\\\\\\varepsilon&2\\end{pmatrix}$ has eigenvalues $2\\pm\\sqrt\\varepsilon$.",
        ],
        mistakes: [
          "Believing Cayley-Hamilton gives the minimal polynomial. It only gives a polynomial that kills $A$.",
          "Splitting $A$ into parts that do not commute.",
          "Trusting a computed Jordan form of a floating-point matrix.",
        ],
        formulas: [
          "$p_A(A)=0$",
          "$A=S+N$, $SN=NS$",
          "eigenvalues of $\\begin{pmatrix}2&1\\\\\\varepsilon&2\\end{pmatrix}$ are $2\\pm\\sqrt\\varepsilon$",
        ],
      },
      quiz: [
        mc("Basics", "A Jordan block $J_2(\\lambda)$ is", "$\\begin{pmatrix}\\lambda&1\\\\0&\\lambda\\end{pmatrix}$", ["$\\begin{pmatrix}\\lambda&0\\\\0&\\lambda\\end{pmatrix}$", "$\\begin{pmatrix}1&\\lambda\\\\0&1\\end{pmatrix}$", "$\\begin{pmatrix}\\lambda&1\\\\1&\\lambda\\end{pmatrix}$"], "Eigenvalue on the diagonal, $1$ above."),
        mc("Basics", "A matrix is diagonalizable exactly when its Jordan blocks are all", "of size $1\\times1$", ["of size $2\\times2$", "nilpotent", "equal"], "A block of size $1$ is just a number on the diagonal."),
        mc("Key ideas", "A generalized eigenvector $v$ for $\\lambda$ satisfies", "$(A-\\lambda I)^kv=0$ for some $k$, with $v\\ne0$", ["$Av=0$", "$(A-\\lambda I)v=v$", "$A^kv=\\lambda v$ only for $k=1$"], "An ordinary eigenvector is the case $k=1$."),
        mc("Key ideas", "The number of Jordan blocks for $\\lambda$ equals", "$\\dim\\ker(A-\\lambda I)$", ["the algebraic multiplicity", "$\\operatorname{rank}(A-\\lambda I)$", "the size of the largest block"], "Each block has exactly one eigenvector."),
        mc("Worked examples", "For $A=\\begin{pmatrix}3&1\\\\-1&1\\end{pmatrix}$ the eigenvalue is", "$2$ (repeated)", ["$3$ and $1$", "$1$ and $-1$", "$4$"], "Trace $4$, determinant $4$."),
        mc("Worked examples", "The Jordan form of that matrix is", "$\\begin{pmatrix}2&1\\\\0&2\\end{pmatrix}$", ["$\\begin{pmatrix}2&0\\\\0&2\\end{pmatrix}$", "$\\begin{pmatrix}3&0\\\\0&1\\end{pmatrix}$", "$\\begin{pmatrix}2&2\\\\0&2\\end{pmatrix}$"], "Only one eigenvector, so one block of size $2$."),
        mc("Worked examples", "$A^3$ for that matrix equals", "$\\begin{pmatrix}20&12\\\\-12&-4\\end{pmatrix}$", ["$\\begin{pmatrix}8&0\\\\0&8\\end{pmatrix}$", "$\\begin{pmatrix}27&1\\\\-1&1\\end{pmatrix}$", "$\\begin{pmatrix}8&12\\\\-12&8\\end{pmatrix}$"], "$8I+12N$.", true),
        mc("Theory and proofs", "The minimal polynomial has factor $(\\lambda-\\lambda_i)^{m_i}$ where $m_i$ is", "the size of the largest Jordan block for $\\lambda_i$", ["the number of blocks", "the algebraic multiplicity always", "the geometric multiplicity"], "The largest nilpotent part needs that power to vanish."),
        mc("Theory and proofs", "For a Jordan block $J_2(\\lambda)$, $e^{tJ}$ equals", "$e^{\\lambda t}\\begin{pmatrix}1&t\\\\0&1\\end{pmatrix}$", ["$e^{\\lambda t}I$", "$\\begin{pmatrix}e^{\\lambda t}&1\\\\0&e^{\\lambda t}\\end{pmatrix}$", "$e^{t}\\begin{pmatrix}\\lambda&1\\\\0&\\lambda\\end{pmatrix}$"], "$N^2=0$ cuts the series after the $tN$ term."),
        mc("Theory and proofs", "Two complex matrices are similar exactly when they have", "the same Jordan form (up to the order of blocks)", ["the same characteristic polynomial", "the same eigenvalues", "the same determinant"], "It is a complete invariant.", true),
        mc("Common mistakes", "A $2\\times2$ non-scalar matrix with a repeated eigenvalue", "is not diagonalizable", ["is always diagonalizable", "has two independent eigenvectors", "has no eigenvalue"], "Only $\\lambda I$ itself is diagonalizable with a repeated eigenvalue."),
        mc("Common mistakes", "A matrix with characteristic polynomial $(\\lambda-2)^4$ has how many possible Jordan forms?", "$5$", ["$1$", "$4$", "$16$"], "Partitions of $4$."),
        mc("Common mistakes", "The characteristic polynomial", "does not always determine the Jordan form", ["always determines it", "is irrelevant to it", "gives the block sizes directly"], "$(2,2)$ and $(2,1,1)$ share it.", true),
        mc("Quick reference", "For a nilpotent $4\\times4$ matrix with ranks of $N,N^2,N^3$ equal to $2,1,0$, the block sizes are", "$3$ and $1$", ["$2$ and $2$", "$4$", "$2,1,1$"], "$4-2=2$ blocks, one of size at least $3$."),
        mc("Quick reference", "Solutions of $x'=Ax$ with a Jordan block of size $2$ contain terms like", "$te^{\\lambda t}$", ["$e^{\\lambda^2t}$", "$\\lambda t$ only", "$\\sin\\lambda t$"], "From $e^{tJ}=e^{\\lambda t}(I+tN)$."),
      ],
    },
  );

  // ---- Inner product spaces: orthogonal polynomials on [-1,1]; best linear approximation of x^2. ----
  const legendreCurves = (() => {
    const ox = 120; const oy = 100; const sx = 70; const sy = 55;
    const P = (x, y) => [ox + x * sx, oy - y * sy];
    let inner = text(240, 14, "1, x and x^2 - 1/3 are pairwise orthogonal on [-1, 1]", label("fg-ta", "middle", 12));
    inner += arrow(ox - 90, oy, ox + 90, oy, "fg-axis") + arrow(ox, oy + 54, ox, oy - 62, "fg-axis");
    inner += FG.path(curve(() => 1, -1, 1, P, 2), "fg-a") + FG.path(curve((x) => x, -1, 1, P, 2), "fg-b") + FG.path(curve((x) => x * x - 1 / 3, -1, 1, P, 60), "fg-c");
    inner += text(...P(0.95, 1.2), "1", label("fg-ta", "middle", 11)) + text(...P(1.12, 1.0), "x", label("fg-tb", "start", 11)) + text(...P(1.12, 0.52), "x^2 - 1/3", label("fg-tc", "start", 11));
    inner += text(370, 52, "integral of x times 1 = 0", label("fg-t", "middle", 11)) + text(370, 74, "integral of (x^2 - 1/3) times 1 = 0", label("fg-t", "middle", 11)) + text(370, 96, "integral of (x^2 - 1/3) x = 0", label("fg-t", "middle", 11)) + text(370, 124, "|x^2 - 1/3|^2 = 8/45", label("fg-tc", "middle", 12));
    return FG.svg(inner, "Graphs of the constant function 1, the line x and the parabola x squared minus one third over the interval from minus 1 to 1; with the inner product given by the integral of a product, each pair is orthogonal, and the squared length of the parabola is 8 over 45", { w: 480, h: 176 });
  })();
  const bestLinear = (() => {
    const ox = 60; const oy = 150; const sx = 130; const sy = 110;
    const P = (x, y) => [ox + x * sx, oy - y * sy];
    let inner = text(240, 14, "best straight line for x^2 on [0, 1]: x - 1/6", label("fg-ta", "middle", 12));
    inner += arrow(ox - 10, oy, ox + 170, oy, "fg-axis") + arrow(ox, oy + 10, ox, oy - 124, "fg-axis");
    inner += FG.path(curve((x) => x * x, 0, 1, P, 60), "fg-a") + line(...P(0, -1 / 6), ...P(1, 5 / 6), "fg-b");
    inner += text(...P(0.62, 0.68), "x^2", label("fg-ta", "end", 12)) + text(P(1, 0.83)[0] + 8, P(1, 0.83)[1] + 4, "x - 1/6", label("fg-tb", "start", 12));
    inner += text(P(1, 0)[0], oy + 14, "1", label("fg-tm", "middle", 11));
    inner += text(380, 56, "normal equations", label("fg-tm", "middle", 11)) + text(380, 76, "a + b/2 = 1/3", label("fg-t", "middle", 12)) + text(380, 96, "a/2 + b/3 = 1/4", label("fg-t", "middle", 12)) + text(380, 120, "a = -1/6, b = 1", label("fg-tc", "middle", 12)) + text(380, 144, "squared error 1/180", label("fg-tb", "middle", 12));
    return FG.svg(inner, "The parabola y equals x squared on the interval 0 to 1 and the straight line y equals x minus one sixth, which is its best least squares linear approximation; the squared error is 1 over 180", { w: 480, h: 176 });
  })();
  FIGURES["inner-product-spaces-cauchy-schwarz-orthogonal-polynomials-function-spaces"] = [
    { section: "Key ideas", caption: "With the integral inner product, these three functions are mutually perpendicular vectors.", svg: legendreCurves },
    { section: "Worked examples", caption: "Projecting x squared onto the span of 1 and x gives the closest straight line in the least squares sense.", svg: bestLinear },
  ];

  // ---- Jordan form: the chain w -> v -> 0; the dot diagram for block sizes 3 and 1. ----
  const jordanChain = (() => {
    const y = 90;
    let inner = text(240, 14, "a Jordan chain: N sends w to v, and v to zero", label("fg-ta", "middle", 12));
    inner += circle(60, y, 22, "fg-fill-b") + circle(150, y, 22, "fg-fill-a") + circle(240, y, 22, "fg-fill-c");
    inner += text(60, y + 5, "w", label("fg-tb", "middle", 14)) + text(150, y + 5, "v", label("fg-ta", "middle", 14)) + text(240, y + 5, "0", label("fg-tc", "middle", 14));
    inner += arrow(84, y, 124, y, "fg-ink") + arrow(174, y, 214, y, "fg-ink");
    inner += text(104, y - 10, "N", label("fg-t", "middle", 12)) + text(194, y - 10, "N", label("fg-t", "middle", 12));
    inner += text(60, y + 42, "generalized", label("fg-tb", "middle", 11)) + text(150, y + 42, "eigenvector", label("fg-ta", "middle", 11)) + text(60, y + 56, "eigenvector", label("fg-tb", "middle", 11));
    inner += text(380, 50, "N = A - 2I", label("fg-t", "middle", 13)) + text(380, 74, "w = (1, 0), v = (1, -1)", label("fg-t", "middle", 11)) + text(380, 98, "A v = 2 v", label("fg-ta", "middle", 12)) + text(380, 120, "A w = 2 w + v", label("fg-tb", "middle", 12)) + text(380, 146, "J = [2 1; 0 2]", label("fg-tc", "middle", 13));
    return FG.svg(inner, "A chain of three circles labelled w, v and 0 joined by arrows labelled N: the generalized eigenvector w is sent to the eigenvector v and then to zero; for the matrix with rows 3 1 and minus 1 1 this gives A v equals 2 v and A w equals 2 w plus v, so the Jordan block is 2 1 over 0 2", { w: 480, h: 176 });
  })();
  const dotDiagram = (() => {
    const x0 = 80; const y0 = 50; const dx = 46; const dy = 32;
    let inner = text(240, 14, "ranks of N, N^2, N^3 reveal the blocks", label("fg-ta", "middle", 12));
    const cols = [3, 1];
    cols.forEach((h, c) => {
      for (let r = 0; r < h; r++) inner += circle(x0 + c * dx, y0 + r * dy, 9, r === 0 ? "fg-solid-a" : "fg-a");
      inner += text(x0 + c * dx, y0 + 3 * dy + 4, `size ${h}`, label("fg-t", "middle", 11));
    });
    inner += text(x0 + 2 * dx + 10, y0 + 4, "row 1: 2 dots = dim ker N = 2", label("fg-t", "start", 11)) + text(x0 + 2 * dx + 10, y0 + dy + 4, "row 2: 1 dot  (rank N - rank N^2 = 1)", label("fg-t", "start", 11)) + text(x0 + 2 * dx + 10, y0 + 2 * dy + 4, "row 3: 1 dot  (rank N^2 - rank N^3 = 1)", label("fg-t", "start", 11));
    inner += text(300, 158, "ranks 2, 1, 0 give blocks of size 3 and 1", label("fg-tc", "middle", 12));
    return FG.svg(inner, "A dot diagram with one column of three dots and one column of one dot, representing Jordan blocks of sizes 3 and 1 for a nilpotent 4 by 4 matrix; the first row has two dots for the kernel dimension 2, and the second and third rows have one dot each, matching the rank differences", { w: 480, h: 176 });
  })();
  FIGURES["jordan-normal-form-generalized-eigenvectors-nilpotent-blocks"] = [
    { section: "Key ideas", caption: "A generalized eigenvector is pushed to an ordinary eigenvector by N, which then goes to zero.", svg: jordanChain },
    { section: "Worked examples", caption: "The rows of the dot diagram count the dimensions of the kernels, so the block sizes can be read off.", svg: dotDiagram },
  ];
})();
