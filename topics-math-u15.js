// Built-in topics (Mathematics, undergraduate, Linear algebra, part 1): diagonalization; orthogonality and least squares;
// the singular value decomposition.
(() => {
  const { text, line, arrow, circle, poly, rect } = FG;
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
      id: "diagonalization-eigenbasis-matrix-powers-diagonalizability-criteria",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Diagonalization: Eigenbases, Matrix Powers and When It Works",
      keywords: ["how to diagonalize a matrix", "a equals p d p inverse", "matrix powers by diagonalization", "when is a matrix diagonalizable", "algebraic and geometric multiplicity", "defective matrix not diagonalizable", "orthogonal diagonalization of a symmetric matrix", "fibonacci numbers by eigenvalues", "markov chain steady state by eigenvalues", "matrix exponential of a diagonalizable matrix", "eigenvector basis"],
      intro: [
        "A square matrix is **diagonalizable** when, in the right coordinates, it does nothing but stretch each coordinate by a number. In symbols, $A=PDP^{-1}$ with $D$ diagonal: the columns of $P$ are eigenvectors of $A$, and the diagonal entries of $D$ are the matching eigenvalues.",
        "The payoff is large. Powers become easy because $A^n=PD^nP^{-1}$ and $D^n$ just raises each diagonal entry to the $n$th power. The same idea evaluates $e^{A}$, solves recurrences such as the Fibonacci numbers, and predicts the long-run behaviour of a Markov chain.",
        "This guide shows how to diagonalize a matrix, how to decide whether it can be done at all (algebraic versus geometric multiplicity), and what changes for symmetric matrices, whose eigenvectors can be chosen perpendicular.",
      ],
      key: [
        "**Definition.** An $n\\times n$ matrix $A$ is diagonalizable if there is an invertible $P$ and a diagonal $D$ with $A=PDP^{-1}$. Equivalently, there is a basis of the whole space made of eigenvectors of $A$.",
        "**Recipe.** (1) Solve $\\det(A-\\lambda I)=0$ for the eigenvalues. (2) For each $\\lambda$, find a basis of the null space of $A-\\lambda I$. (3) If you collect $n$ independent eigenvectors in total, make them the columns of $P$ and put the eigenvalues, in the same order, on the diagonal of $D$. For $A=\\begin{pmatrix}4&1\\\\2&3\\end{pmatrix}$, $\\lambda=5$ has eigenvector $(1,1)$ and $\\lambda=2$ has $(1,-2)$, so $P=\\begin{pmatrix}1&1\\\\1&-2\\end{pmatrix}$ and $D=\\operatorname{diag}(5,2)$.",
        "**Powers.** $A^n=PD^nP^{-1}$. For the example, $A^n=\\frac13\\begin{pmatrix}2\\cdot5^n+2^n&5^n-2^n\\\\2\\cdot5^n-2\\cdot2^n&5^n+2\\cdot2^n\\end{pmatrix}$, so $A^2=\\begin{pmatrix}18&7\\\\14&11\\end{pmatrix}$.",
        "**Distinct eigenvalues are enough.** If an $n\\times n$ matrix has $n$ different eigenvalues, eigenvectors for different eigenvalues are independent, so $A$ is diagonalizable. Repeated eigenvalues need a check.",
        "**The multiplicity test.** For each eigenvalue, the geometric multiplicity (the dimension of its eigenspace) is at most the algebraic multiplicity (how many times it is a root of the characteristic polynomial). $A$ is diagonalizable exactly when they are equal for every eigenvalue. The matrix $\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$ has $\\lambda=1$ twice but only the eigenvector $(1,0)$, so it is not diagonalizable.",
        "**Symmetric matrices.** A real symmetric matrix is always diagonalizable, with orthonormal eigenvectors: $A=QDQ^T$ where $Q^TQ=I$. For $\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$ the eigenvalues are $3$ and $1$ with eigenvectors $\\frac1{\\sqrt2}(1,1)$ and $\\frac1{\\sqrt2}(1,-1)$.",
      ],
      theory: [
        "**A change of basis, not a new matrix.** If the columns of $P$ are the basis vectors $p_1,\\ldots,p_n$, then $P^{-1}AP$ is the matrix of the same linear map written in that basis. When the basis vectors are eigenvectors, $Ap_i=\\lambda_ip_i$, so the new matrix is diagonal. Diagonalizing means looking at the same transformation in better coordinates.",
        "**Why eigenvectors for different eigenvalues are independent.** Suppose some nontrivial relation $c_1v_1+\\cdots+c_kv_k=0$ exists among them, and take one with the fewest nonzero coefficients (at least two, since a single term $c\\,v=0$ forces $c=0$). Apply $A$ and subtract $\\lambda_1$ times the relation: $\\sum c_i(\\lambda_i-\\lambda_1)v_i=0$. The first term disappears but another survives, giving a nontrivial relation with fewer terms. That is a contradiction.",
        "**Algebraic versus geometric multiplicity.** If $\\det(A-\\lambda I)=\\prod(\\lambda-\\lambda_i)^{a_i}$, then $a_i$ is the algebraic multiplicity. The eigenspace of $\\lambda_i$ has dimension $g_i$ with $1\\le g_i\\le a_i$. The total number of independent eigenvectors is $\\sum g_i$, which equals $n$ exactly when every $g_i=a_i$.",
        "**Real versus complex.** A real matrix such as a rotation of the plane by $90^\\circ$ has eigenvalues $\\pm i$ and no real eigenvectors, so it is not diagonalizable over the real numbers, though it is over the complex numbers. Always say which field you mean.",
      ],
      proofs: [
        "**Diagonalizing the example.** $A\\begin{pmatrix}1\\\\1\\end{pmatrix}=\\begin{pmatrix}5\\\\5\\end{pmatrix}$ and $A\\begin{pmatrix}1\\\\-2\\end{pmatrix}=\\begin{pmatrix}2\\\\-4\\end{pmatrix}=2\\begin{pmatrix}1\\\\-2\\end{pmatrix}$, so $AP=PD$ with $P=\\begin{pmatrix}1&1\\\\1&-2\\end{pmatrix}$ and $D=\\operatorname{diag}(5,2)$. The trace $7=5+2$ and the determinant $10=5\\cdot2$ agree.",
        "**A tenth power.** With the formula above and $5^{10}=9765625$, $2^{10}=1024$: $A^{10}=\\frac13\\begin{pmatrix}19532274&9764601\\\\19529202&9767673\\end{pmatrix}=\\begin{pmatrix}6510758&3254867\\\\6509734&3255891\\end{pmatrix}$. Multiplying $A$ ten times by hand would take much longer.",
        "**Fibonacci numbers.** $\\begin{pmatrix}1&1\\\\1&0\\end{pmatrix}^n=\\begin{pmatrix}F_{n+1}&F_n\\\\F_n&F_{n-1}\\end{pmatrix}$. The characteristic equation $\\lambda^2-\\lambda-1=0$ gives $\\varphi=\\frac{1+\\sqrt5}2$ and $\\psi=\\frac{1-\\sqrt5}2$, and diagonalizing yields Binet's formula $F_n=\\frac{\\varphi^n-\\psi^n}{\\sqrt5}$, for instance $F_{10}=55$.",
        "**A matrix that cannot be diagonalized.** $A=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$ has $\\det(A-\\lambda I)=(1-\\lambda)^2$, so $a=2$. But $A-I=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}$ has null space spanned by $(1,0)$, so $g=1<2$. Only one independent eigenvector exists.",
        "**A symmetric matrix.** $\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}=QDQ^T$ with $Q=\\frac1{\\sqrt2}\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}$ and $D=\\operatorname{diag}(3,1)$. Multiplying out, $\\frac12\\begin{pmatrix}3&1\\\\3&-1\\end{pmatrix}\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}=\\frac12\\begin{pmatrix}4&2\\\\2&4\\end{pmatrix}$, which is the matrix.",
        "**A Markov chain.** Let $M=\\begin{pmatrix}0.9&0.5\\\\0.1&0.5\\end{pmatrix}$ (columns sum to $1$). Its eigenvalues are $1$ and $0.4$ with eigenvectors $(5,1)$ and $(1,-1)$. Starting from $(1,0)=\\frac16(5,1)+\\frac16(1,-1)$, after $n$ steps the state is $\\frac16(5,1)+\\frac{0.4^n}6(1,-1)$, which tends to $\\left(\\frac56,\\frac16\\right)$.",
      ],
      example: [
        "**Recurrences and growth.** Population models with age groups, and sequences such as Fibonacci, are $x_{n+1}=Ax_n$. The largest eigenvalue gives the long-run growth rate and its eigenvector the long-run mix.",
        "**Vibrations.** Coupled springs or buildings swaying obey equations that decouple in the eigenvector basis; each eigenvector is a normal mode that oscillates at its own frequency.",
        "**Data and statistics.** Principal component analysis diagonalizes a covariance matrix, which is symmetric, so the principal directions are orthogonal.",
      ],
      mistakes: [
        "Writing the eigenvectors in $P$ in one order and the eigenvalues in $D$ in another, so $AP\\ne PD$.",
        "Believing a repeated eigenvalue always rules out diagonalization. The identity matrix has $\\lambda=1$ repeated and is already diagonal; what matters is the dimension of each eigenspace.",
        "Assuming every matrix can be diagonalized. Always compare geometric with algebraic multiplicity when an eigenvalue repeats.",
        "Writing $A^n=P^{-1}D^nP$ instead of $PD^nP^{-1}$. The matrix $P$ goes on the left.",
        "Assuming the eigenvectors of any matrix are perpendicular. That holds for symmetric matrices, not in general (the example above has $(1,1)\\cdot(1,-2)=-1$).",
      ],
      formulas: [
        "$A=PDP^{-1},\\quad A^n=PD^nP^{-1}$",
        "$\\operatorname{tr}A=\\sum\\lambda_i,\\quad\\det A=\\prod\\lambda_i$",
        "diagonalizable $\\iff g_i=a_i$ for every eigenvalue",
        "symmetric: $A=QDQ^T$ with $Q^TQ=I$",
        "$e^{A}=Pe^{D}P^{-1}$, $e^D=\\operatorname{diag}(e^{\\lambda_i})$",
      ],
      deep: {
        intro: [
          "**Solving $x'=Ax$.** If $A=PDP^{-1}$, then $x(t)=Pe^{Dt}P^{-1}x(0)$. For $A=\\begin{pmatrix}4&1\\\\2&3\\end{pmatrix}$ the solutions mix $e^{5t}(1,1)$ and $e^{2t}(1,-2)$, so the $e^{5t}$ mode dominates for large $t$.",
          "**Spectral decomposition.** For a symmetric matrix with orthonormal eigenvectors $q_i$, $A=\\sum\\lambda_iq_iq_i^T$: a sum of eigenvalues times rank-one projections. For $\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$ this is $3\\cdot\\frac12\\begin{pmatrix}1&1\\\\1&1\\end{pmatrix}+1\\cdot\\frac12\\begin{pmatrix}1&-1\\\\-1&1\\end{pmatrix}$.",
          "**The minimal polynomial test.** $A$ is diagonalizable exactly when its minimal polynomial has no repeated roots. For $A=\\begin{pmatrix}4&1\\\\2&3\\end{pmatrix}$, $(A-5I)(A-2I)=\\begin{pmatrix}-1&1\\\\2&-2\\end{pmatrix}\\begin{pmatrix}2&1\\\\2&1\\end{pmatrix}=0$.",
        ],
        key: [
          "**Linear ODEs:** $x(t)=Pe^{Dt}P^{-1}x(0)$.",
          "**Spectral form:** $A=\\sum\\lambda_iq_iq_i^T$ when symmetric.",
          "**Minimal polynomial** with distinct roots means diagonalizable.",
        ],
        example: [
          "**Dominant mode.** For $e^{5t}$ against $e^{2t}$, the ratio grows like $e^{3t}$.",
          "**Rank-one pieces.** The two projections above add to $\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$.",
          "**Zero product.** $(A-5I)(A-2I)=0$ for the example matrix.",
        ],
        mistakes: [
          "Forgetting the factor $P^{-1}x(0)$ that gives the starting weights of the modes.",
          "Using the spectral sum for a non-symmetric matrix, where the eigenvectors are not orthonormal.",
          "Testing the minimal polynomial by only looking at the characteristic polynomial.",
        ],
        formulas: [
          "$x(t)=Pe^{Dt}P^{-1}x(0)$",
          "$A=\\sum\\lambda_iq_iq_i^T$",
          "diagonalizable $\\iff$ minimal polynomial has distinct roots",
        ],
      },
      quiz: [
        mc("Basics", "In $A=PDP^{-1}$ with $D$ diagonal, the columns of $P$ are", "eigenvectors of $A$", ["the rows of $A$", "the diagonal entries of $D$", "always orthonormal vectors"], "$AP=PD$ says $A$ times each column is the eigenvalue times that column."),
        mc("Basics", "An $n\\times n$ matrix with $n$ distinct eigenvalues is", "diagonalizable", ["never diagonalizable", "always singular", "always symmetric"], "It has $n$ independent eigenvectors."),
        mc("Key ideas", "$A^n$ equals", "$PD^nP^{-1}$", ["$P^{-1}D^nP$", "$D^n$", "$P^nD^nP^{-n}$"], "The inner $P^{-1}P$ factors cancel."),
        mc("Key ideas", "A matrix is diagonalizable exactly when, for each eigenvalue,", "the geometric multiplicity equals the algebraic multiplicity", ["the eigenvalue is positive", "the algebraic multiplicity is $1$", "the determinant is nonzero"], "Then the eigenspaces add up to the whole space."),
        mc("Worked examples", "The eigenvalues of $\\begin{pmatrix}4&1\\\\2&3\\end{pmatrix}$ are", "$5$ and $2$", ["$4$ and $3$", "$1$ and $6$", "$7$ and $-1$"], "Trace $7$, determinant $10$."),
        mc("Worked examples", "$\\begin{pmatrix}4&1\\\\2&3\\end{pmatrix}^2$ equals", "$\\begin{pmatrix}18&7\\\\14&11\\end{pmatrix}$", ["$\\begin{pmatrix}16&1\\\\4&9\\end{pmatrix}$", "$\\begin{pmatrix}17&5\\\\10&11\\end{pmatrix}$", "$\\begin{pmatrix}8&2\\\\4&6\\end{pmatrix}$"], "Row by column: $4\\cdot4+1\\cdot2=18$, and so on."),
        mc("Worked examples", "$\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$ is not diagonalizable because", "$\\lambda=1$ has algebraic multiplicity $2$ but only a one-dimensional eigenspace", ["its determinant is $1$", "it has no eigenvalues", "it is not invertible"], "Only one independent eigenvector exists.", true),
        mc("Theory and proofs", "Eigenvectors belonging to different eigenvalues are", "linearly independent", ["always orthogonal", "always equal", "always parallel"], "Shown by a minimal-relation argument."),
        mc("Theory and proofs", "The geometric multiplicity of an eigenvalue is always", "at most its algebraic multiplicity", ["at least its algebraic multiplicity", "exactly twice it", "unrelated to it"], "$1\\le g\\le a$."),
        mc("Theory and proofs", "A real symmetric matrix can always be written", "$QDQ^T$ with $Q$ orthogonal", ["as a product of two diagonal matrices", "with only complex eigenvalues", "only if it is invertible"], "The spectral theorem.", true),
        mc("Common mistakes", "If the eigenvector columns of $P$ are $v_1,v_2$ in that order, then $D$ must be", "$\\operatorname{diag}(\\lambda_1,\\lambda_2)$ in the same order", ["in increasing order", "always the identity", "in any order"], "Column $i$ of $AP$ is $\\lambda_iv_i$."),
        mc("Common mistakes", "The identity matrix is", "diagonalizable even though $\\lambda=1$ is repeated", ["not diagonalizable because $1$ repeats", "not diagonalizable because it has one eigenvalue", "diagonalizable only over the complex numbers"], "It is already diagonal; every vector is an eigenvector."),
        mc("Common mistakes", "A rotation of the plane by $90^\\circ$, over the real numbers,", "has no real eigenvalues, so it is not diagonalizable over the reals", ["has eigenvalues $1$ and $-1$", "is diagonal already", "has eigenvalue $0$"], "Its eigenvalues are $\\pm i$.", true),
        mc("Quick reference", "The trace of a diagonalizable matrix equals", "the sum of its eigenvalues", ["the product of its eigenvalues", "the largest eigenvalue", "the sum of the entries of $P$"], "$\\operatorname{tr}(PDP^{-1})=\\operatorname{tr}D$."),
        mc("Quick reference", "For $A=PDP^{-1}$, $e^{A}$ equals", "$Pe^DP^{-1}$", ["$e^{P}e^{D}e^{P^{-1}}$", "$P^{-1}e^DP$", "$e^D$"], "Apply the exponential series term by term."),
      ],
    },
    {
      id: "orthogonality-least-squares-projections-gram-schmidt-normal-equations",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Orthogonality and Least Squares: Projections, Gram-Schmidt and the Normal Equations",
      keywords: ["orthogonal projection onto a subspace", "projection matrix", "orthogonal projection", "orthogonal projections", "gram-schmidt process", "gram schmidt orthogonalization", "least squares solution of an overdetermined system", "normal equations a transpose a", "least squares line through points", "orthonormal basis", "qr factorization", "orthogonal complement", "best approximation theorem", "residual is orthogonal to the column space"],
      intro: [
        "Two vectors are **orthogonal** when their dot product is $0$. Orthogonality is what makes geometry computable: it lets you split a vector into a part inside a subspace and a part perpendicular to it, and the inside part is the closest point of the subspace to the original vector.",
        "That idea solves a very common problem. A system $Ax=b$ with more equations than unknowns usually has no exact solution. The **least squares** solution picks $x$ so that $Ax$ is as close as possible to $b$, and the geometry says the leftover error must be perpendicular to the column space of $A$.",
        "This guide covers orthogonal projections, the Gram-Schmidt process that builds orthonormal bases, the normal equations $A^TA\\hat x=A^Tb$, and a fully worked line fit.",
      ],
      key: [
        "**Projection onto a line.** $\\operatorname{proj}_uv=\\frac{v\\cdot u}{u\\cdot u}u$. For $v=(1,2,3)$ and $u=(1,1,1)$ the coefficient is $\\frac63=2$, so the projection is $(2,2,2)$ and the remainder is $(-1,0,1)$, which is perpendicular to $u$.",
        "**Projection onto a subspace.** If the columns of $A$ are independent and span $W$, then $P=A(A^TA)^{-1}A^T$ projects onto $W$, with $P^2=P$ and $P^T=P$. If the columns $q_i$ are orthonormal, simply $P=QQ^T$.",
        "**Orthogonal complement.** $W^\\perp$ is the set of vectors perpendicular to everything in $W$. Then $\\dim W+\\dim W^\\perp=n$, every $v$ splits uniquely as $w+w^\\perp$, and $\\operatorname{null}(A^T)=\\operatorname{col}(A)^\\perp$.",
        "**Gram-Schmidt.** From independent vectors $a_1,a_2,\\ldots$ build orthogonal $w_k=a_k-\\sum_{j<k}\\frac{a_k\\cdot w_j}{w_j\\cdot w_j}w_j$, then divide by lengths. Applied to $(1,1,0)$ and $(1,0,1)$: $w_1=(1,1,0)$ and $w_2=\\left(\\frac12,-\\frac12,1\\right)$.",
        "**Normal equations.** The least squares solution minimizes $\\|Ax-b\\|$ and satisfies $A^TA\\hat x=A^Tb$. The residual $b-A\\hat x$ is perpendicular to every column of $A$.",
        "**QR factorization.** Gram-Schmidt on the columns gives $A=QR$ with $Q$ having orthonormal columns and $R$ upper triangular. The normal equations become $R\\hat x=Q^Tb$, which is cheaper and numerically safer.",
      ],
      theory: [
        "**Why the closest point is the projection.** Let $p$ be the projection of $b$ onto $W$ and $r=b-p$, which is perpendicular to $W$. For any $w\\in W$, $b-w=r+(p-w)$ with $p-w\\in W$, so by the Pythagorean theorem $\\|b-w\\|^2=\\|r\\|^2+\\|p-w\\|^2\\ge\\|r\\|^2$, with equality only when $w=p$.",
        "**Deriving the normal equations.** $A\\hat x$ is the projection of $b$ onto $\\operatorname{col}(A)$ exactly when $b-A\\hat x$ is perpendicular to every column, that is $A^T(b-A\\hat x)=0$, which rearranges to $A^TA\\hat x=A^Tb$. Setting the gradient of $\\|Ax-b\\|^2$ to zero gives the same equations.",
        "**When the solution is unique.** $A^TA$ is invertible exactly when the columns of $A$ are independent. Otherwise there are infinitely many least squares solutions, all with the same projection $A\\hat x$.",
        "**Why orthonormal bases are convenient.** In an orthonormal basis the coordinates are just dot products: $v=\\sum(v\\cdot q_i)q_i$ and $\\|v\\|^2=\\sum(v\\cdot q_i)^2$. No linear system needs solving.",
      ],
      proofs: [
        "**A line fit.** Fit $y=c+mx$ to the points $(0,1),(1,2),(2,2),(3,4)$. The columns of $A$ are $(1,1,1,1)$ and $(0,1,2,3)$, so $A^TA=\\begin{pmatrix}4&6\\\\6&14\\end{pmatrix}$ and $A^Tb=\\begin{pmatrix}9\\\\18\\end{pmatrix}$. The solution is $c=0.9$, $m=0.9$: check $4(0.9)+6(0.9)=9$ and $6(0.9)+14(0.9)=18$. The line is $y=0.9+0.9x$.",
        "**Checking the residual.** Fitted values are $0.9,1.8,2.7,3.6$ and residuals $0.1,0.2,-0.7,0.4$. They sum to $0$ (perpendicular to the column of ones) and $\\sum x_ir_i=0+0.2-1.4+1.2=0$ (perpendicular to the $x$ column). The sum of squared errors is $0.01+0.04+0.49+0.16=0.70$.",
        "**A projection matrix.** Projection onto $\\operatorname{span}\\{(1,1,1)\\}$ is $P=\\frac13\\begin{pmatrix}1&1&1\\\\1&1&1\\\\1&1&1\\end{pmatrix}$. Then $P(1,2,3)=(2,2,2)$, and $P^2=P$ because each entry of $P^2$ is $\\frac19\\cdot3=\\frac13$.",
        "**Gram-Schmidt in full.** $q_1=\\frac1{\\sqrt2}(1,1,0)$. For the second vector, $w_2=(1,0,1)-\\frac12(1,1,0)=\\left(\\frac12,-\\frac12,1\\right)$ with length $\\sqrt{\\frac14+\\frac14+1}=\\sqrt{\\frac32}$, so $q_2=\\frac1{\\sqrt6}(1,-1,2)$ and $q_1\\cdot q_2=0$. Then $R=\\begin{pmatrix}\\sqrt2&\\frac1{\\sqrt2}\\\\0&\\sqrt{3/2}\\end{pmatrix}$.",
        "**Distance to a line.** The distance from $(1,2,3)$ to the line through $(1,1,1)$ is the length of the remainder $(-1,0,1)$, which is $\\sqrt2$.",
        "**Pythagoras check.** $\\|(1,2,3)\\|^2=14$ and $\\|(2,2,2)\\|^2+\\|(-1,0,1)\\|^2=12+2=14$.",
      ],
      example: [
        "**Fitting trends.** A scientist with many noisy measurements and a two-parameter line or a few-parameter curve has an overdetermined system; least squares gives the best-fitting curve.",
        "**Orthonormal bases in practice.** Compression of images and sound expands a signal in an orthogonal basis (cosines or wavelets), where each coefficient is a single dot product, and keeps only the large ones.",
        "**Positioning.** A GPS receiver uses more satellite distances than unknowns and solves the resulting system in the least squares sense.",
      ],
      mistakes: [
        "Adding the projections onto each of several non-orthogonal vectors. That works only for an orthogonal set; otherwise use $A(A^TA)^{-1}A^T$.",
        "Trying to solve an overdetermined $Ax=b$ by 'dividing by $A$'. $A$ is not square, so multiply by $A^T$ and solve the normal equations.",
        "Thinking the least squares line minimizes the perpendicular distances to the line. It minimizes the squared vertical distances.",
        "Using $(A^TA)^{-1}$ when the columns of $A$ are dependent; the matrix is then singular.",
        "In Gram-Schmidt, forgetting to divide by $w_j\\cdot w_j$ in the projection step, or forgetting to normalize at the end when orthonormal vectors are required.",
      ],
      formulas: [
        "$\\operatorname{proj}_uv=\\frac{v\\cdot u}{u\\cdot u}u$",
        "$P=A(A^TA)^{-1}A^T$, $P^2=P=P^T$",
        "$A^TA\\hat x=A^Tb$",
        "$A=QR$, $R\\hat x=Q^Tb$",
        "$\\|v\\|^2=\\|\\operatorname{proj}v\\|^2+\\|v-\\operatorname{proj}v\\|^2$",
      ],
      deep: {
        intro: [
          "**Ridge regression.** When the columns of $A$ are nearly dependent, $A^TA$ is almost singular. Solving $(A^TA+\\lambda I)x=A^Tb$ with $\\lambda>0$ is always possible and trades a little bias for much more stability.",
          "**Numerical stability.** The condition number of $A^TA$ is the square of that of $A$, which is why software prefers the QR factorization (with Householder reflections) to forming the normal equations.",
          "**Fourier series as projection.** Expanding a function in sines and cosines is orthogonal projection onto a subspace spanned by orthogonal functions; the next guide on inner product spaces makes that precise.",
        ],
        key: [
          "**Ridge:** $(A^TA+\\lambda I)x=A^Tb$.",
          "**QR beats normal equations** for conditioning.",
          "**Fourier coefficients** are projection coefficients.",
        ],
        example: [
          "**Near-dependent columns.** Two almost identical measurements make $A^TA$ nearly singular, and ridge fixes it.",
          "**Conditioning.** If $\\kappa(A)=10^4$, then $\\kappa(A^TA)=10^8$.",
          "**One sine.** The coefficient of $\\sin x$ in $x$ on $[-\\pi,\\pi]$ is a projection coefficient, equal to $2$.",
        ],
        mistakes: [
          "Setting $\\lambda$ so large that the fit ignores the data.",
          "Squaring the condition number by forming $A^TA$ when accuracy matters.",
          "Treating Fourier coefficients as unrelated to projections.",
        ],
        formulas: [
          "$(A^TA+\\lambda I)x=A^Tb$",
          "$\\kappa(A^TA)=\\kappa(A)^2$",
          "coefficient $=\\frac{\\langle f,e\\rangle}{\\langle e,e\\rangle}$",
        ],
      },
      quiz: [
        mc("Basics", "Two vectors are orthogonal when", "their dot product is $0$", ["they have the same length", "they are parallel", "their sum is $0$"], "Perpendicular means zero dot product."),
        mc("Basics", "The orthogonal projection of $(1,2,3)$ onto $(1,1,1)$ is", "$(2,2,2)$", ["$(1,1,1)$", "$(6,6,6)$", "$(1,2,3)$"], "Coefficient $\\frac{6}{3}=2$."),
        mc("Key ideas", "The normal equations for $Ax\\approx b$ are", "$A^TA\\hat x=A^Tb$", ["$AA^T\\hat x=b$", "$A\\hat x=A^Tb$", "$A^T\\hat x=Ab$"], "They say the residual is perpendicular to the columns of $A$."),
        mc("Key ideas", "A projection matrix $P$ satisfies", "$P^2=P$ and $P^T=P$", ["$P^2=I$", "$P=P^{-1}$ only", "$P^T=-P$"], "Projecting twice is the same as projecting once."),
        mc("Worked examples", "For the points $(0,1),(1,2),(2,2),(3,4)$ the least squares line is", "$y=0.9+0.9x$", ["$y=1+x$", "$y=0.5+x$", "$y=0.9x$"], "Normal equations $4c+6m=9$, $6c+14m=18$."),
        mc("Worked examples", "The sum of squared residuals for that line is", "$0.70$", ["$0$", "$0.9$", "$1.4$"], "$0.01+0.04+0.49+0.16$."),
        mc("Worked examples", "Applying Gram-Schmidt to $(1,1,0)$ and $(1,0,1)$ gives second vector (before normalizing)", "$\\left(\\frac12,-\\frac12,1\\right)$", ["$(0,-1,1)$", "$(1,-1,1)$", "$\\left(\\frac12,\\frac12,1\\right)$"], "Subtract $\\frac12(1,1,0)$ from $(1,0,1)$.", true),
        mc("Theory and proofs", "The closest point of a subspace $W$ to $b$ is", "the orthogonal projection of $b$ onto $W$", ["the origin", "the vector in $W$ longest from $b$", "any vector in $W$"], "By the Pythagorean theorem."),
        mc("Theory and proofs", "The residual $b-A\\hat x$ is perpendicular to", "every column of $A$", ["$b$", "the rows of $A$ only", "nothing in particular"], "$A^T(b-A\\hat x)=0$."),
        mc("Theory and proofs", "$A^TA$ is invertible exactly when", "the columns of $A$ are linearly independent", ["$A$ is square", "$A$ is symmetric", "$b$ is in the column space"], "Otherwise the least squares solution is not unique.", true),
        mc("Common mistakes", "The least squares line minimizes", "the sum of squared vertical distances", ["the sum of perpendicular distances", "the largest error only", "the sum of the errors"], "The error is measured in $y$."),
        mc("Common mistakes", "To project onto a plane spanned by non-orthogonal vectors, you should", "use $A(A^TA)^{-1}A^T$ or orthogonalize first", ["add the projections onto each vector", "average the vectors", "project onto the longer one"], "Adding works only for orthogonal vectors."),
        mc("Common mistakes", "In Gram-Schmidt the projection step divides by", "$w_j\\cdot w_j$", ["$a_k\\cdot a_k$", "$1$ always", "the number of vectors"], "Unless the $w_j$ are already unit length.", true),
        mc("Quick reference", "With orthonormal columns $Q$, the projection matrix is", "$QQ^T$", ["$Q^TQ$ only", "$Q^{-1}$", "$Q+Q^T$"], "$A^TA=I$ simplifies the formula."),
        mc("Quick reference", "$\\operatorname{null}(A^T)$ equals", "$\\operatorname{col}(A)^\\perp$", ["$\\operatorname{col}(A)$", "$\\operatorname{null}(A)$", "$\\operatorname{row}(A)$"], "A vector killed by $A^T$ is perpendicular to every column."),
      ],
    },
    {
      id: "singular-value-decomposition-singular-values-low-rank-approximation",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "The Singular Value Decomposition: Singular Values and Low-Rank Approximation",
      keywords: ["svd of a matrix", "svd", "low rank approximation", "best low rank approximation of a matrix by svd", "singular values and singular vectors", "singular value decomposition example 2 by 2", "low rank approximation eckart-young", "rank one approximation of a matrix", "a equals u sigma v transpose", "pseudoinverse moore-penrose", "condition number as ratio of singular values", "image compression with svd", "full and reduced svd"],
      intro: [
        "The **singular value decomposition** (SVD) writes every matrix, square or not, as $A=U\\Sigma V^T$: a rotation or reflection, then a stretch along the coordinate axes, then another rotation or reflection. The stretching factors $\\sigma_1\\ge\\sigma_2\\ge\\cdots\\ge0$ are the **singular values**.",
        "Unlike diagonalization, the SVD exists for every matrix and uses orthogonal matrices on both sides. It reveals the rank, the shape of the image of the unit sphere (an ellipsoid), the condition number, and the best low-rank approximations, which is why it sits behind image compression, recommendation systems and principal component analysis.",
        "This guide shows how to compute an SVD by hand for a $2\\times2$ matrix, what the pieces mean geometrically, and how truncating small singular values gives the best approximation.",
      ],
      key: [
        "**Statement.** Every real $m\\times n$ matrix factors as $A=U\\Sigma V^T$, with $U$ ($m\\times m$) and $V$ ($n\\times n$) orthogonal and $\\Sigma$ an $m\\times n$ diagonal matrix with entries $\\sigma_1\\ge\\sigma_2\\ge\\cdots\\ge0$.",
        "**Geometry.** $A$ maps the unit circle (sphere) to an ellipse (ellipsoid) whose semi-axes have lengths $\\sigma_i$ and point along the columns $u_i$ of $U$; the vectors $v_i$ in $V$ are the input directions that land on those axes.",
        "**Computing.** The numbers $\\sigma_i^2$ are the eigenvalues of $A^TA$, the $v_i$ are its orthonormal eigenvectors, and $u_i=Av_i/\\sigma_i$ for $\\sigma_i>0$. For $A=\\begin{pmatrix}3&0\\\\4&5\\end{pmatrix}$, $A^TA=\\begin{pmatrix}25&20\\\\20&25\\end{pmatrix}$ has eigenvalues $45$ and $5$, so $\\sigma_1=3\\sqrt5\\approx6.708$ and $\\sigma_2=\\sqrt5\\approx2.236$.",
        "**Rank.** The rank of $A$ is the number of nonzero singular values. The columns of $U$ for nonzero $\\sigma_i$ span the column space, and the columns of $V$ for zero singular values span the null space.",
        "**Low-rank approximation (Eckart-Young).** $A_k=\\sum_{i\\le k}\\sigma_iu_iv_i^T$ is the best rank-$k$ approximation to $A$ in the spectral norm (error $\\sigma_{k+1}$) and in the Frobenius norm (error $\\sqrt{\\sigma_{k+1}^2+\\cdots}$).",
        "**Condition number.** For an invertible matrix, $\\kappa(A)=\\sigma_1/\\sigma_n$ measures how much errors in $b$ can be magnified when solving $Ax=b$. For the example, $\\kappa=\\frac{3\\sqrt5}{\\sqrt5}=3$.",
      ],
      theory: [
        "**Why it exists.** $A^TA$ is symmetric and positive semidefinite, so it has orthonormal eigenvectors $v_i$ with eigenvalues $\\sigma_i^2\\ge0$. Then $\\|Av_i\\|^2=v_i^TA^TAv_i=\\sigma_i^2$, and for $i\\ne j$, $Av_i\\cdot Av_j=v_i^TA^TAv_j=\\sigma_j^2\\,v_i\\cdot v_j=0$. So the vectors $u_i=Av_i/\\sigma_i$ are orthonormal, and $A=\\sum\\sigma_iu_iv_i^T$.",
        "**Norms from singular values.** The largest stretch is $\\|A\\|_2=\\sigma_1$, and the Frobenius norm satisfies $\\|A\\|_F^2=\\sum a_{ij}^2=\\sum\\sigma_i^2$. Also $|\\det A|=\\prod\\sigma_i$ for a square matrix.",
        "**The pseudoinverse.** $A^+=V\\Sigma^+U^T$, where $\\Sigma^+$ inverts the nonzero singular values, gives the least squares solution $x=A^+b$ of smallest length. This is the same least squares problem as in the previous guide, now solved even for dependent columns.",
        "**Relation to eigenvalues.** Eigendecomposition needs a square, diagonalizable matrix and one basis; the SVD works for every matrix and uses two orthonormal bases. For a symmetric matrix, $\\sigma_i=|\\lambda_i|$, and for a positive semidefinite matrix the two decompositions coincide.",
      ],
      proofs: [
        "**The Gram matrix.** $A^TA=\\begin{pmatrix}3&4\\\\0&5\\end{pmatrix}\\begin{pmatrix}3&0\\\\4&5\\end{pmatrix}=\\begin{pmatrix}25&20\\\\20&25\\end{pmatrix}$. Its eigenvalues are $25\\pm20=45,5$ with eigenvectors $v_1=\\frac1{\\sqrt2}(1,1)$ and $v_2=\\frac1{\\sqrt2}(1,-1)$.",
        "**The left singular vectors.** $Av_1=\\frac1{\\sqrt2}(3,9)$ has length $\\sqrt{90/2}=\\sqrt{45}$, so $u_1=\\frac1{\\sqrt{10}}(1,3)$. $Av_2=\\frac1{\\sqrt2}(3,-1)$ has length $\\sqrt5$, so $u_2=\\frac1{\\sqrt{10}}(3,-1)$. Indeed $u_1\\cdot u_2=\\frac{3-3}{10}=0$.",
        "**Two sanity checks.** $\\det A=15=\\sigma_1\\sigma_2=3\\sqrt5\\cdot\\sqrt5$, and $\\|A\\|_F^2=9+0+16+25=50=45+5=\\sigma_1^2+\\sigma_2^2$.",
        "**The best rank-one approximation.** $A_1=\\sigma_1u_1v_1^T=\\begin{pmatrix}1.5&1.5\\\\4.5&4.5\\end{pmatrix}$. The error $A-A_1=\\begin{pmatrix}1.5&-1.5\\\\-0.5&0.5\\end{pmatrix}$ has squared Frobenius norm $2.25+2.25+0.25+0.25=5=\\sigma_2^2$, so the error is $\\sigma_2=\\sqrt5\\approx2.236$.",
        "**The condition number.** $\\kappa(A)=\\sigma_1/\\sigma_2=3$. Relative errors in $b$ can be magnified by at most a factor of $3$ when solving $Ax=b$.",
        "**A rank-deficient matrix.** For $\\begin{pmatrix}1&1\\\\1&1\\end{pmatrix}$, $A^TA=\\begin{pmatrix}2&2\\\\2&2\\end{pmatrix}$ has eigenvalues $4$ and $0$, so $\\sigma=2,0$ and the rank is $1$. Indeed $A=2\\cdot\\frac1{\\sqrt2}\\begin{pmatrix}1\\\\1\\end{pmatrix}\\cdot\\frac1{\\sqrt2}\\begin{pmatrix}1&1\\end{pmatrix}$.",
      ],
      example: [
        "**Image compression.** A grayscale $1000\\times1000$ picture has $1{,}000{,}000$ numbers. Keeping $k=50$ singular values and vectors stores $50\\cdot(1000+1000+1)=100{,}050$ numbers, about $10\\%$, and often looks nearly the same.",
        "**Recommendations.** A matrix of users against movies is approximated by a low-rank product; the few large singular values capture taste patterns such as 'likes comedies'.",
        "**Noise reduction and PCA.** Data lying near a low-dimensional subspace has a few large singular values and many small ones; dropping the small ones removes noise, and principal components are the right singular vectors of the centered data.",
      ],
      mistakes: [
        "Taking the singular values as the eigenvalues of $A$. They are the square roots of the eigenvalues of $A^TA$ (and equal $|\\lambda|$ only for symmetric matrices).",
        "Forgetting the square root: the eigenvalues $45$ and $5$ of $A^TA$ give $\\sigma=\\sqrt{45}$ and $\\sqrt5$.",
        "Choosing $u_i$ independently of $v_i$; the signs and directions must satisfy $Av_i=\\sigma_iu_i$.",
        "Believing a small singular value means a small matrix entry. It means the matrix squeezes some direction strongly, not that any entry is small.",
        "Counting rank by the number of nonzero entries of $A$ instead of the number of nonzero singular values.",
      ],
      formulas: [
        "$A=U\\Sigma V^T=\\sum\\sigma_iu_iv_i^T$",
        "$\\sigma_i=\\sqrt{\\lambda_i(A^TA)}$, $u_i=Av_i/\\sigma_i$",
        "$\\|A\\|_2=\\sigma_1$, $\\|A\\|_F^2=\\sum\\sigma_i^2$",
        "$\\|A-A_k\\|_2=\\sigma_{k+1}$",
        "$\\kappa(A)=\\sigma_1/\\sigma_n$, $A^+=V\\Sigma^+U^T$",
      ],
      deep: {
        intro: [
          "**Energy captured.** The fraction of $\\|A\\|_F^2$ kept by the first $k$ terms is $\\frac{\\sigma_1^2+\\cdots+\\sigma_k^2}{\\sum\\sigma_i^2}$. For the example, $\\sigma_1^2/(\\sigma_1^2+\\sigma_2^2)=\\frac{45}{50}=90\\%$.",
          "**Polar decomposition.** $A=(UV^T)(V\\Sigma V^T)$ writes a matrix as a rotation or reflection times a positive semidefinite stretch, the matrix analogue of a complex number $re^{i\\theta}$.",
          "**Why Eckart-Young holds (idea).** Any rank-$k$ matrix has a null space of dimension at least $n-k$, which must meet the span of $v_1,\\ldots,v_{k+1}$ in a unit vector $x$; then $\\|(A-B)x\\|=\\|Ax\\|\\ge\\sigma_{k+1}$, so no rank-$k$ matrix is closer than $\\sigma_{k+1}$.",
        ],
        key: [
          "**Energy kept** $=\\sum_{i\\le k}\\sigma_i^2/\\sum\\sigma_i^2$.",
          "**Polar decomposition:** rotation times stretch.",
          "**Eckart-Young** by a dimension-counting argument.",
        ],
        example: [
          "**Example matrix.** One singular value keeps $90\\%$ of the energy, and two keep $100\\%$.",
          "**Image.** If the first $50$ of $1000$ singular values hold $95\\%$ of the energy, the image is reproduced well.",
          "**Polar form.** A matrix with $\\sigma_i=1$ for all $i$ is already a rotation or reflection.",
        ],
        mistakes: [
          "Measuring energy with $\\sigma_i$ instead of $\\sigma_i^2$.",
          "Assuming the polar decomposition is a product of two rotations.",
          "Treating Eckart-Young as true for any norm; it holds for the spectral and Frobenius norms.",
        ],
        formulas: [
          "$\\text{energy}=\\sum_{i\\le k}\\sigma_i^2/\\|A\\|_F^2$",
          "$A=(UV^T)(V\\Sigma V^T)$",
          "$\\min_{\\operatorname{rank}B=k}\\|A-B\\|_2=\\sigma_{k+1}$",
        ],
      },
      quiz: [
        mc("Basics", "The singular value decomposition writes a matrix as", "$U\\Sigma V^T$ with $U,V$ orthogonal and $\\Sigma$ diagonal", ["$PDP^{-1}$ with $D$ diagonal only", "$LU$ with $L$ lower triangular", "$QR$ only"], "Rotate, stretch, rotate."),
        mc("Basics", "Which matrices have an SVD?", "every real matrix, square or not", ["only square matrices", "only symmetric matrices", "only invertible matrices"], "Existence needs no conditions."),
        mc("Key ideas", "The squares $\\sigma_i^2$ of the singular values are eigenvalues of", "$A^TA$", ["$A$", "$A+A^T$", "$A^{-1}$"], "So $\\sigma_i=\\sqrt{\\lambda_i(A^TA)}$."),
        mc("Key ideas", "The matrix $A$ maps the unit circle to", "an ellipse with semi-axes $\\sigma_1,\\sigma_2$", ["a circle of radius $\\sigma_1$", "a line segment always", "a square"], "The stretches along the left singular vectors."),
        mc("Worked examples", "For $\\begin{pmatrix}3&0\\\\4&5\\end{pmatrix}$ the singular values are", "$3\\sqrt5$ and $\\sqrt5$", ["$3$ and $5$", "$45$ and $5$", "$5$ and $4$"], "$\\sqrt{45}$ and $\\sqrt5$."),
        mc("Worked examples", "The error of the best rank-one approximation of that matrix is", "$\\sqrt5$", ["$0$", "$3\\sqrt5$", "$5$"], "The second singular value."),
        mc("Worked examples", "The condition number of that matrix is", "$3$", ["$9$", "$\\sqrt5$", "$15$"], "$\\sigma_1/\\sigma_2=3\\sqrt5/\\sqrt5$.", true),
        mc("Theory and proofs", "$A^TA$ has orthonormal eigenvectors because it is", "symmetric", ["diagonal", "invertible", "orthogonal"], "The spectral theorem applies."),
        mc("Theory and proofs", "$\\|A\\|_F^2$ equals", "$\\sum\\sigma_i^2$", ["$\\sigma_1^2$ only", "$\\sum\\sigma_i$", "$\\prod\\sigma_i$"], "Orthogonal factors do not change the Frobenius norm."),
        mc("Theory and proofs", "The Eckart-Young theorem says the best rank-$k$ approximation is", "the truncated SVD $\\sum_{i\\le k}\\sigma_iu_iv_i^T$", ["the first $k$ columns of $A$", "the first $k$ rows of $A$", "the diagonal of $A$"], "Its spectral-norm error is $\\sigma_{k+1}$.", true),
        mc("Common mistakes", "The singular values of a non-symmetric matrix", "are not in general the absolute values of its eigenvalues", ["always equal $|\\lambda_i|$", "are always integers", "equal the diagonal entries"], "That holds only for symmetric (normal) matrices."),
        mc("Common mistakes", "If $A^TA$ has eigenvalues $45$ and $5$, then $\\sigma_1$ is", "$\\sqrt{45}$", ["$45$", "$\\frac{45}{2}$", "$5$"], "Take the square root."),
        mc("Common mistakes", "The rank of $A$ equals", "the number of nonzero singular values", ["the number of nonzero entries", "the largest singular value", "the number of rows"], "Zero singular values mean collapsed directions.", true),
        mc("Quick reference", "Truncating to $k$ terms of a $1000\\times1000$ image stores about", "$k\\cdot2001$ numbers", ["$k^2$ numbers", "$1000k$ numbers", "$2000$ numbers"], "Each term has $u_i$, $v_i$ and $\\sigma_i$."),
        mc("Quick reference", "$|\\det A|$ for a square matrix equals", "$\\prod\\sigma_i$", ["$\\sum\\sigma_i$", "$\\sigma_1$", "$\\sigma_1-\\sigma_n$"], "Orthogonal factors have determinant $\\pm1$."),
      ],
    },
  );

  // ---- Diagonalization: eigen-directions; directions of A^n x0 converge to the dominant eigenvector. ----
  const eigenDirections = (() => {
    const ox = 130; const oy = 100; const s = 12;
    const P = (x, y) => [ox + x * s, oy - y * s];
    let inner = text(240, 14, "eigenvectors keep their direction; A only stretches them", label("fg-ta", "middle", 12));
    inner += arrow(ox - 50, oy, ox + 90, oy, "fg-axis") + arrow(ox, oy + 62, ox, oy - 80, "fg-axis");
    inner += line(...P(-3, -3), ...P(6, 6), "fg-ink", true) + line(...P(-2, 4), ...P(2.5, -5), "fg-ink", true);
    inner += arrow(...P(0, 0), ...P(1, 1), "fg-c") + arrow(...P(0, 0), ...P(5, 5), "fg-a");
    inner += arrow(...P(0, 0), ...P(1, -2), "fg-d") + arrow(...P(0, 0), ...P(2, -4), "fg-b");
    inner += text(P(5, 5)[0] + 8, P(5, 5)[1] + 4, "A v = 5 v", label("fg-ta", "start", 11));
    inner += text(P(2, -4)[0] + 8, P(2, -4)[1] + 4, "A w = 2 w", label("fg-tb", "start", 11));
    inner += text(P(1, 1)[0] - 6, P(1, 1)[1] - 6, "v", label("fg-tc", "end", 11)) + text(P(1, -2)[0] - 6, P(1, -2)[1] + 4, "w", label("fg-td", "end", 11));
    inner += text(370, 54, "A = P D P^-1", label("fg-t", "middle", 13)) + text(370, 78, "P = [ v  w ]", label("fg-t", "middle", 12)) + text(370, 100, "D = diag(5, 2)", label("fg-t", "middle", 12)) + text(370, 126, "A^n = P D^n P^-1", label("fg-tc", "middle", 13));
    return FG.svg(inner, "The matrix with rows 4 1 and 2 3 stretches its eigenvector v equals 1 comma 1 by a factor of 5 and its eigenvector w equals 1 comma minus 2 by a factor of 2, both staying on their own lines; this gives A equals P D P inverse with D equal to diag 5 comma 2", { w: 480, h: 176 });
  })();
  const dominantMode = (() => {
    const ox = 60; const oy = 140; const R = 100;
    const angles = [0, 26.57, 37.87, 42.2, 43.9];
    let inner = text(240, 14, "directions of A^n x0 swing toward the dominant eigenvector", label("fg-ta", "middle", 12));
    inner += line(ox, oy, ox + 130, oy, "fg-axis");
    inner += line(ox, oy, ox + 1.3 * R * Math.cos(Math.PI / 4), oy - 1.3 * R * Math.sin(Math.PI / 4), "fg-ink", true);
    angles.forEach((a, i) => {
      const r = (a * Math.PI) / 180;
      inner += arrow(ox, oy, ox + R * Math.cos(r), oy - R * Math.sin(r), i === 0 ? "fg-c" : i === 4 ? "fg-b" : "fg-a");
    });
    inner += text(ox + R + 6, oy + 4, "n = 0", label("fg-tc", "start", 11)) + text(ox + R * Math.cos(0.4638) + 8, oy - R * Math.sin(0.4638) + 8, "n = 1", label("fg-ta", "start", 11)) + text(ox + 98, oy - 98, "limit 45 degrees", label("fg-t", "start", 11));
    inner += text(330, 50, "x0 = (1, 0) = (2/3) v + (1/3) w", label("fg-t", "middle", 11)) + text(330, 74, "A^n x0 = (2/3) 5^n v + (1/3) 2^n w", label("fg-t", "middle", 11)) + text(330, 100, "angles: 0, 26.6, 37.9, 42.2, 43.9", label("fg-tm", "middle", 11)) + text(330, 126, "the 5^n term wins", label("fg-tc", "middle", 13));
    return FG.svg(inner, "Arrows showing the direction of A to the n times the starting vector 1 comma 0 for n from 0 to 4, at angles 0, 26.6, 37.9, 42.2 and 43.9 degrees, approaching the dashed 45 degree line of the dominant eigenvector, because the 5 to the n term outgrows the 2 to the n term", { w: 480, h: 176 });
  })();
  FIGURES["diagonalization-eigenbasis-matrix-powers-diagonalizability-criteria"] = [
    { section: "Key ideas", caption: "Eigenvectors stay on their own lines and are only stretched, by 5 and by 2 here.", svg: eigenDirections },
    { section: "Worked examples", caption: "Repeated multiplication swings any starting vector toward the eigenvector with the largest eigenvalue.", svg: dominantMode },
  ];

  // ---- Least squares: projection geometry; the fitted line with residuals. ----
  const projectionGeometry = (() => {
    let inner = text(240, 14, "the residual is perpendicular to the column space", label("fg-ta", "middle", 12));
    inner += poly([[40, 150], [200, 150], [260, 110], [100, 110]], "fg-fill-a");
    inner += text(70, 140, "col(A)", label("fg-ta", "start", 12));
    const b = [170, 42]; const p = [170, 130];
    inner += line(...p, ...b, "fg-b", true);
    inner += arrow(100, 145, ...b, "fg-ink") + arrow(100, 145, ...p, "fg-a");
    inner += circle(...p, 4, "fg-solid-a") + circle(...b, 4, "fg-solid-a");
    inner += line(p[0] + 8, p[1], p[0] + 8, p[1] - 8, "fg-ink") + line(p[0], p[1] - 8, p[0] + 8, p[1] - 8, "fg-ink");
    inner += text(b[0] + 8, b[1] + 4, "b", label("fg-t", "start", 13)) + text(p[0] + 12, p[1] + 14, "A x-hat = projection", label("fg-ta", "start", 11)) + text(b[0] + 8, 92, "residual r", label("fg-tb", "start", 11));
    inner += text(380, 60, "A^T A x-hat = A^T b", label("fg-tc", "middle", 13)) + text(380, 86, "A^T r = 0", label("fg-t", "middle", 12)) + text(380, 110, "|b|^2 = |p|^2 + |r|^2", label("fg-t", "middle", 12));
    return FG.svg(inner, "A tilted plane representing the column space of A, a vector b above it, its projection A x-hat on the plane, and the residual r from the projection to b drawn perpendicular to the plane with a right angle mark; the normal equations say A transpose times r equals zero", { w: 480, h: 176 });
  })();
  const fittedLine = (() => {
    const ox = 60; const oy = 150; const sx = 60; const sy = 30;
    const P = (x, y) => [ox + x * sx, oy - y * sy];
    let inner = text(240, 14, "least squares line y = 0.9 + 0.9x through four points", label("fg-ta", "middle", 12));
    inner += arrow(ox - 14, oy, ox + 220, oy, "fg-axis") + arrow(ox, oy + 8, ox, oy - 124, "fg-axis");
    inner += line(...P(-0.2, 0.72), ...P(3.3, 3.87), "fg-a");
    const pts = [[0, 1], [1, 2], [2, 2], [3, 4]];
    pts.forEach(([x, y]) => {
      const fit = 0.9 + 0.9 * x;
      inner += line(...P(x, y), ...P(x, fit), "fg-b", true);
    });
    pts.forEach(([x, y]) => { inner += circle(...P(x, y), 4, "fg-solid-a"); });
    inner += text(...P(3.3, 3.4), "fit", label("fg-ta", "start", 11)) + text(...P(0.1, 0.5), "residuals 0.1, 0.2, -0.7, 0.4", label("fg-tb", "start", 10));
    inner += text(390, 56, "A^T A = [4 6; 6 14]", label("fg-t", "middle", 12)) + text(390, 80, "A^T b = (9, 18)", label("fg-t", "middle", 12)) + text(390, 104, "solution (0.9, 0.9)", label("fg-tc", "middle", 12)) + text(390, 128, "squared error 0.70", label("fg-tb", "middle", 12));
    return FG.svg(inner, "A scatter of the points 0 comma 1, 1 comma 2, 2 comma 2 and 3 comma 4 with the line y equals 0.9 plus 0.9 x and dashed vertical residual segments of lengths 0.1, 0.2, 0.7 and 0.4 whose squares sum to 0.70", { w: 480, h: 176 });
  })();
  FIGURES["orthogonality-least-squares-projections-gram-schmidt-normal-equations"] = [
    { section: "Key ideas", caption: "The closest point of the plane to b is the projection, and the leftover error is perpendicular to the plane.", svg: projectionGeometry },
    { section: "Worked examples", caption: "The line that minimizes the sum of squared vertical gaps; the gaps sum to zero.", svg: fittedLine },
  ];

  // ---- SVD: unit circle to ellipse; the singular value bars. ----
  const circleToEllipse = (() => {
    const cx1 = 80; const cx2 = 330; const cy = 95; const k = 10;
    const M = [[3, 0], [4, 5]];
    let inner = text(240, 14, "A sends the unit circle to an ellipse", label("fg-ta", "middle", 12));
    inner += circle(cx1, cy, k, "fg-a");
    inner += arrow(cx1, cy, cx1 + k * 0.8, cy - k * 0.8, "fg-c") + arrow(cx1, cy, cx1 + k * 0.8, cy + k * 0.8, "fg-d");
    inner += text(cx1, cy + 40, "unit circle", label("fg-tm", "middle", 11)) + text(cx1 + 16, cy - 12, "v1", label("fg-tc", "start", 11)) + text(cx1 + 16, cy + 22, "v2", label("fg-td", "start", 11));
    inner += arrow(cx1 + 30, cy, cx2 - 100, cy, "fg-axis") + text((cx1 + cx2 - 70) / 2, cy - 8, "A", label("fg-t", "middle", 13));
    let d = "";
    for (let i = 0; i <= 80; i++) {
      const t = (2 * Math.PI * i) / 80;
      const x = M[0][0] * Math.cos(t); const y = M[1][0] * Math.cos(t) + M[1][1] * Math.sin(t);
      d += `${i ? "L" : "M"}${(cx2 + k * x).toFixed(1)},${(cy - k * y).toFixed(1)}`;
    }
    inner += FG.path(d + "Z", "fg-b");
    const u1 = [1 / Math.sqrt(10), 3 / Math.sqrt(10)]; const u2 = [3 / Math.sqrt(10), -1 / Math.sqrt(10)];
    const s1 = 3 * Math.sqrt(5) * k; const s2 = Math.sqrt(5) * k;
    inner += line(cx2, cy, cx2 + s1 * u1[0], cy - s1 * u1[1], "fg-c") + line(cx2, cy, cx2 + s2 * u2[0], cy - s2 * u2[1], "fg-d");
    inner += text(cx2 + s1 * u1[0] + 6, cy - s1 * u1[1] + 4, "6.71 u1", label("fg-tc", "start", 11)) + text(cx2 + s2 * u2[0] + 6, cy - s2 * u2[1] + 12, "2.24 u2", label("fg-td", "start", 11));
    return FG.svg(inner, "The unit circle on the left with two perpendicular directions v1 and v2, an arrow labelled A, and on the right the ellipse that the matrix with rows 3 0 and 4 5 sends it to, with semi-axes of length 6.71 along u1 and 2.24 along u2", { w: 480, h: 176 });
  })();
  const singularBars = (() => {
    const base = 150; const u = 15;
    let inner = text(240, 14, "singular values of A = [3 0; 4 5]", label("fg-ta", "middle", 12));
    inner += line(60, base, 220, base, "fg-axis");
    inner += rect(90, base - 6.708 * u, 40, 6.708 * u, "fg-fill-a") + rect(160, base - 2.236 * u, 40, 2.236 * u, "fg-fill-b");
    inner += text(110, base - 6.708 * u - 6, "6.708", label("fg-ta", "middle", 11)) + text(180, base - 2.236 * u - 6, "2.236", label("fg-tb", "middle", 11));
    inner += text(110, base + 14, "sigma 1", label("fg-t", "middle", 11)) + text(180, base + 14, "sigma 2", label("fg-t", "middle", 11));
    inner += text(350, 52, "energy 45 + 5 = 50 = |A|_F^2", label("fg-t", "middle", 11)) + text(350, 76, "rank-1 keeps 45/50 = 90%", label("fg-ta", "middle", 12)) + text(350, 100, "rank-1 error = sigma 2", label("fg-tb", "middle", 12)) + text(350, 124, "= 2.236", label("fg-tb", "middle", 12)) + text(350, 148, "condition number 3", label("fg-tc", "middle", 13));
    return FG.svg(inner, "A bar chart of the singular values 6.708 and 2.236 of the matrix with rows 3 0 and 4 5; the first singular value carries 90 percent of the squared size of the matrix, the rank one approximation error equals the second singular value 2.236, and the condition number is 3", { w: 480, h: 176 });
  })();
  FIGURES["singular-value-decomposition-singular-values-low-rank-approximation"] = [
    { section: "Key ideas", caption: "The matrix stretches the unit circle into an ellipse; the stretch factors are the singular values.", svg: circleToEllipse },
    { section: "Worked examples", caption: "The first singular value dominates, so one term of the SVD already captures 90 percent of the energy.", svg: singularBars },
  ];
})();
