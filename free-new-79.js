// Free-response questions for guides added after the first library (batch 79: mathematics, undergraduate, Linear algebra, part 1).

(() => {
  Object.assign(FREE_RESPONSE, {
    "diagonalization-eigenbasis-matrix-powers-diagonalizability-criteria": [
      fr(
        "(a) Diagonalize $A=\\begin{pmatrix}4&1\\\\2&3\\end{pmatrix}$. (b) Use the result to find a formula for $A^n$. (c) Check it for $n=2$.",
        "**(a)** $\\det(A-\\lambda I)=\\lambda^2-7\\lambda+10=(\\lambda-5)(\\lambda-2)$. For $\\lambda=5$, $(A-5I)v=0$ gives $v=(1,1)$; for $\\lambda=2$ it gives $(1,-2)$. So $P=\\begin{pmatrix}1&1\\\\1&-2\\end{pmatrix}$ and $D=\\operatorname{diag}(5,2)$.",
        "**(b)** $A^n=PD^nP^{-1}$ with $P^{-1}=\\frac13\\begin{pmatrix}2&1\\\\1&-1\\end{pmatrix}$, which gives $A^n=\\frac13\\begin{pmatrix}2\\cdot5^n+2^n&5^n-2^n\\\\2\\cdot5^n-2\\cdot2^n&5^n+2\\cdot2^n\\end{pmatrix}$.",
        "**(c)** For $n=2$: $\\frac13\\begin{pmatrix}54&21\\\\42&33\\end{pmatrix}=\\begin{pmatrix}18&7\\\\14&11\\end{pmatrix}$, and multiplying $A$ by itself gives the same.",
      ),
      fr(
        "(a) State exactly when a matrix is diagonalizable in terms of multiplicities. (b) Show that $\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$ fails the test. (c) Explain why a symmetric matrix such as $\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$ never fails it, and write its diagonalization.",
        "**(a)** A matrix is diagonalizable exactly when, for every eigenvalue, the geometric multiplicity (dimension of the eigenspace) equals the algebraic multiplicity (multiplicity as a root of the characteristic polynomial). Equivalently there are $n$ independent eigenvectors.",
        "**(b)** The characteristic polynomial is $(1-\\lambda)^2$, so $a=2$. But $A-I=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}$ has a one-dimensional null space, so $g=1<2$.",
        "**(c)** By the spectral theorem a real symmetric matrix has an orthonormal basis of eigenvectors, so it always has $n$ independent ones. For the example, $A=QDQ^T$ with $Q=\\frac1{\\sqrt2}\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}$ and $D=\\operatorname{diag}(3,1)$.",
      ),
    ],
    "orthogonality-least-squares-projections-gram-schmidt-normal-equations": [
      fr(
        "(a) Project $v=(1,2,3)$ onto $u=(1,1,1)$ and verify the remainder is perpendicular to $u$. (b) Apply Gram-Schmidt to $(1,1,0)$ and $(1,0,1)$ and give the orthonormal vectors. (c) Explain why summing projections onto non-orthogonal vectors is wrong.",
        "**(a)** $\\operatorname{proj}_uv=\\frac{6}{3}(1,1,1)=(2,2,2)$. The remainder is $(-1,0,1)$, and $(-1,0,1)\\cdot(1,1,1)=0$.",
        "**(b)** $q_1=\\frac1{\\sqrt2}(1,1,0)$. $w_2=(1,0,1)-\\frac12(1,1,0)=\\left(\\frac12,-\\frac12,1\\right)$ with length $\\sqrt{3/2}$, so $q_2=\\frac1{\\sqrt6}(1,-1,2)$.",
        "**(c)** The projection formula onto a plane is $A(A^TA)^{-1}A^T$. When the columns are orthogonal $A^TA$ is diagonal and this reduces to a sum of one-dimensional projections. For non-orthogonal vectors, each projection counts part of the same component twice.",
      ),
      fr(
        "(a) Write the normal equations for fitting $y=c+mx$ to $(0,1),(1,2),(2,2),(3,4)$ and solve them. (b) Verify that the residual vector is perpendicular to both columns. (c) Why do the normal equations come from the geometry of the problem?",
        "**(a)** $A^TA=\\begin{pmatrix}4&6\\\\6&14\\end{pmatrix}$ and $A^Tb=\\begin{pmatrix}9\\\\18\\end{pmatrix}$. Solving $4c+6m=9$ and $6c+14m=18$ gives $c=m=0.9$.",
        "**(b)** Fitted values $0.9,1.8,2.7,3.6$; residuals $0.1,0.2,-0.7,0.4$. The sum is $0$ (perpendicular to the column of ones) and $0+0.2-1.4+1.2=0$ (perpendicular to the $x$ column).",
        "**(c)** The closest point $A\\hat x$ of the column space to $b$ is the orthogonal projection, so $b-A\\hat x$ must be perpendicular to every column of $A$, i.e. $A^T(b-A\\hat x)=0$, which is $A^TA\\hat x=A^Tb$.",
      ),
    ],
    "singular-value-decomposition-singular-values-low-rank-approximation": [
      fr(
        "(a) Find the singular values of $A=\\begin{pmatrix}3&0\\\\4&5\\end{pmatrix}$. (b) Find $v_1$, $u_1$ and verify $Av_1=\\sigma_1u_1$. (c) Check your singular values against $\\det A$ and $\\|A\\|_F^2$.",
        "**(a)** $A^TA=\\begin{pmatrix}25&20\\\\20&25\\end{pmatrix}$ has eigenvalues $45$ and $5$, so $\\sigma_1=\\sqrt{45}=3\\sqrt5\\approx6.708$ and $\\sigma_2=\\sqrt5\\approx2.236$.",
        "**(b)** $v_1=\\frac1{\\sqrt2}(1,1)$, $Av_1=\\frac1{\\sqrt2}(3,9)$ with length $\\sqrt{45}$, so $u_1=\\frac1{\\sqrt{10}}(1,3)$ and $Av_1=\\sqrt{45}\\,u_1$.",
        "**(c)** $\\sigma_1\\sigma_2=3\\sqrt5\\cdot\\sqrt5=15=\\det A$, and $\\sigma_1^2+\\sigma_2^2=50=9+0+16+25=\\|A\\|_F^2$.",
      ),
      fr(
        "(a) Write the best rank-one approximation of $A=\\begin{pmatrix}3&0\\\\4&5\\end{pmatrix}$ and its error. (b) What does the Eckart-Young theorem guarantee? (c) How much would you store for a rank-$50$ approximation of a $1000\\times1000$ image?",
        "**(a)** $A_1=\\sigma_1u_1v_1^T=\\begin{pmatrix}1.5&1.5\\\\4.5&4.5\\end{pmatrix}$. The error matrix $\\begin{pmatrix}1.5&-1.5\\\\-0.5&0.5\\end{pmatrix}$ has Frobenius norm $\\sqrt5=\\sigma_2$.",
        "**(b)** No rank-$k$ matrix is closer to $A$ than $A_k=\\sum_{i\\le k}\\sigma_iu_iv_i^T$, in either the spectral norm (distance $\\sigma_{k+1}$) or the Frobenius norm.",
        "**(c)** Each term needs one $1000$-vector $u_i$, one $1000$-vector $v_i$ and one $\\sigma_i$, so $50\\cdot2001=100{,}050$ numbers, about $10\\%$ of the original $1{,}000{,}000$.",
      ),
    ],
    "inner-product-spaces-cauchy-schwarz-orthogonal-polynomials-function-spaces": [
      fr(
        "(a) State the inner product axioms for a real vector space. (b) On $[0,1]$ with $\\langle f,g\\rangle=\\int_0^1fg$, compute $\\|x\\|$, $\\|x^2\\|$, $\\langle x,x^2\\rangle$ and verify Cauchy-Schwarz. (c) Give the cosine of the angle between $x$ and $x^2$.",
        "**(a)** Symmetry $\\langle u,v\\rangle=\\langle v,u\\rangle$; linearity in each argument; and $\\langle v,v\\rangle>0$ whenever $v\\ne0$.",
        "**(b)** $\\|x\\|^2=\\frac13$, $\\|x^2\\|^2=\\frac15$, $\\langle x,x^2\\rangle=\\frac14$. Cauchy-Schwarz says $\\frac1{16}\\le\\frac13\\cdot\\frac15=\\frac1{15}$, which is true.",
        "**(c)** $\\cos\\theta=\\frac{1/4}{\\sqrt{1/15}}=\\frac{\\sqrt{15}}4\\approx0.968$.",
      ),
      fr(
        "(a) Apply Gram-Schmidt to $1,x,x^2$ on $[-1,1]$ with the integral inner product. (b) Find the best straight-line approximation to $x^2$ on $[0,1]$ and its squared error. (c) Explain why this is an orthogonal projection.",
        "**(a)** $\\langle x,1\\rangle=0$, so the second vector is $x$. For the third, $\\langle x^2,1\\rangle=\\frac23$, $\\langle1,1\\rangle=2$, $\\langle x^2,x\\rangle=0$, giving $x^2-\\frac13$.",
        "**(b)** The normal equations $a+\\frac b2=\\frac13$ and $\\frac a2+\\frac b3=\\frac14$ give $a=-\\frac16$, $b=1$. The line is $x-\\frac16$ with squared error $\\frac15-\\frac7{36}=\\frac1{180}$.",
        "**(c)** The error $x^2-(a+bx)$ is perpendicular, under the inner product, to both $1$ and $x$, so the line is the projection of $x^2$ onto $\\operatorname{span}\\{1,x\\}$, the closest vector there.",
      ),
    ],
    "jordan-normal-form-generalized-eigenvectors-nilpotent-blocks": [
      fr(
        "(a) Find the Jordan form of $A=\\begin{pmatrix}3&1\\\\-1&1\\end{pmatrix}$ and a matrix $P$ with $P^{-1}AP=J$. (b) Explain why $A$ is not diagonalizable. (c) Find $A^n$.",
        "**(a)** $\\det(A-\\lambda I)=(\\lambda-2)^2$ and $N=A-2I=\\begin{pmatrix}1&1\\\\-1&-1\\end{pmatrix}$ has rank $1$. An eigenvector is $(1,-1)$, and $w=(1,0)$ satisfies $Nw=(1,-1)$. With $P=\\begin{pmatrix}1&1\\\\-1&0\\end{pmatrix}$ we get $J=\\begin{pmatrix}2&1\\\\0&2\\end{pmatrix}$.",
        "**(b)** The eigenvalue $2$ has algebraic multiplicity $2$ but its eigenspace is one-dimensional, so there is no basis of eigenvectors.",
        "**(c)** $A=2I+N$ with $N^2=0$, so $A^n=2^nI+n2^{n-1}N$, for example $A^2=\\begin{pmatrix}8&4\\\\-4&0\\end{pmatrix}$.",
      ),
      fr(
        "(a) A $4\\times4$ nilpotent matrix $N$ has $\\operatorname{rank}N=2$, $\\operatorname{rank}N^2=1$, $\\operatorname{rank}N^3=0$. Find its Jordan blocks and minimal polynomial. (b) List the possible Jordan forms with characteristic polynomial $(\\lambda-2)^4$. (c) Which of them share the same minimal polynomial, and how can you tell them apart?",
        "**(a)** The number of blocks is $4-2=2$. Blocks of size at least $2$: $2-1=1$; at least $3$: $1-0=1$. So the sizes are $3$ and $1$ and the minimal polynomial is $\\lambda^3$.",
        "**(b)** Partitions of $4$: $(4)$, $(3,1)$, $(2,2)$, $(2,1,1)$, $(1,1,1,1)$, so five forms; only the last is diagonalizable.",
        "**(c)** $(2,2)$ and $(2,1,1)$ both have minimal polynomial $(\\lambda-2)^2$ and characteristic polynomial $(\\lambda-2)^4$. They differ in $\\dim\\ker(A-2I)$, which is $2$ for $(2,2)$ and $3$ for $(2,1,1)$.",
      ),
    ],
  });
})();
