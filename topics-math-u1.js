// Built-in topics: eigenvalues, determinants, maximum likelihood, the central limit theorem, the Cramer-Rao bound.
(() => {
  const { chart, text, line, arrow, circle, rect, poly, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const GRAD_NOTE = "Graduate-level guide. Definitions and theorems are standard; for full proofs and more examples, use a textbook alongside it.";
  const normalPdf = (x, mu, sd) => Math.exp(-0.5 * ((x - mu) / sd) ** 2) / (sd * Math.sqrt(2 * Math.PI));

  TOPICS.push(
    {
      id: "eigenvalues",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Eigenvalues and Eigenvectors",
      keywords: ["eigenvalues", "eigenvectors", "eigenvalue", "eigenvector", "characteristic polynomial", "diagonalization", "diagonalizable", "spectral theorem", "cayley-hamilton", "linear algebra", "eigen decomposition", "power iteration"],
      intro: [
        "A square matrix $A$ transforms vectors. Most change direction, but some special vectors only get stretched or flipped. A nonzero vector $v$ with $Av=\\lambda v$ is an **eigenvector**, and the number $\\lambda$ is its **eigenvalue**.",
        "Eigenvectors show the directions a transformation leaves alone. The eigenvalue says how much they are scaled in that direction.",
        "To find eigenvalues, solve the **characteristic equation** $\\det(A-\\lambda I)=0$. Then for each $\\lambda$, solve $(A-\\lambda I)v=0$ for the eigenvectors.",
      ],
      key: [
        "An $n\\times n$ matrix has at most $n$ eigenvalues, and exactly $n$ counting multiplicity and complex values.",
        "**Trace and determinant:** the sum of the eigenvalues is $\\operatorname{tr}A$ and the product is $\\det A$.",
        "**Triangular matrices:** the eigenvalues are the diagonal entries.",
        "**Diagonalization:** if $A$ has $n$ linearly independent eigenvectors, then $A=PDP^{-1}$, with eigenvectors as the columns of $P$ and the eigenvalues on the diagonal of $D$. Then $A^k=PD^kP^{-1}$.",
        "**Symmetric matrices:** real symmetric matrices have real eigenvalues and orthogonal eigenvectors (the spectral theorem).",
      ],
      theory: [
        "**Multiplicities.** The **algebraic multiplicity** of $\\lambda$ is its multiplicity as a root of the characteristic polynomial, and the **geometric multiplicity** is the dimension of its eigenspace. Geometric $\\le$ algebraic, and $A$ is diagonalizable exactly when they agree for every eigenvalue.",
        "**Cayley-Hamilton theorem.** Every matrix satisfies its own characteristic polynomial: $p(A)=0$.",
        "**Similarity.** Similar matrices $B=P^{-1}AP$ have the same eigenvalues, so eigenvalues describe the transformation, not the choice of basis.",
        "**Applications.** Stationary distributions of Markov chains, principal component analysis, stability of differential equations $x'=Ax$, vibration modes, and Google's PageRank.",
      ],
      proofs: [
        "**A worked computation.** For $A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$, $\\det(A-\\lambda I)=(2-\\lambda)^2-1=\\lambda^2-4\\lambda+3=(\\lambda-1)(\\lambda-3)$. For $\\lambda=3$ the eigenvector is $(1,1)$, and for $\\lambda=1$ it is $(1,-1)$. Check: the trace $4=1+3$ and the determinant $3=1\\cdot3$.",
        "**Eigenvectors of distinct eigenvalues are independent.** Suppose $c_1v_1+c_2v_2=0$ with $Av_i=\\lambda_iv_i$ and $\\lambda_1\\ne\\lambda_2$. Applying $A$ gives $c_1\\lambda_1v_1+c_2\\lambda_2v_2=0$. Subtracting $\\lambda_2$ times the first equation leaves $c_1(\\lambda_1-\\lambda_2)v_1=0$, so $c_1=0$, and then $c_2=0$.",
        "**Trace is the sum of eigenvalues.** The characteristic polynomial expands as $\\lambda^n-(\\operatorname{tr}A)\\lambda^{n-1}+\\cdots+(-1)^n\\det A$, and it also equals $\\prod(\\lambda-\\lambda_i)$. Comparing the $\\lambda^{n-1}$ and constant terms gives $\\sum\\lambda_i=\\operatorname{tr}A$ and $\\prod\\lambda_i=\\det A$.",
        "**Powers.** If $A=PDP^{-1}$ then $A^2=PDP^{-1}PDP^{-1}=PD^2P^{-1}$, and by induction $A^k=PD^kP^{-1}$. For the matrix above, $A^k$ has eigenvalues $3^k$ and $1$, so repeated multiplication stretches vectors along $(1,1)$ the most.",
        "**A matrix that cannot be diagonalized.** $\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$ has the eigenvalue $1$ with algebraic multiplicity $2$, but $A-I=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}$ has null space spanned by $(1,0)$ only, so the geometric multiplicity is $1$.",
        "**No real eigenvectors.** The rotation $\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}$ has characteristic equation $\\lambda^2+1=0$, so $\\lambda=\\pm i$. No real direction is left fixed by a $90^\\circ$ rotation.",
        "**Cayley-Hamilton check.** For $A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$, $A^2-4A+3I=\\begin{pmatrix}5&4\\\\4&5\\end{pmatrix}-\\begin{pmatrix}8&4\\\\4&8\\end{pmatrix}+\\begin{pmatrix}3&0\\\\0&3\\end{pmatrix}=0$.",
      ],
      example: [
        "A Markov chain with transition matrix $P=\\begin{pmatrix}0.9&0.5\\\\0.1&0.5\\end{pmatrix}$ has eigenvalues $1$ and $0.4$. The eigenvector for $1$ is proportional to $(5,1)$, so the long-run distribution is $(\\frac56,\\frac16)$.",
        "A stretch by factor $3$ along the direction $(1,1)$ and by factor $1$ along $(1,-1)$ is exactly what $A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$ does to the plane.",
        "In principal component analysis, the eigenvectors of the covariance matrix give the directions of greatest variation, ordered by eigenvalue.",
      ],
      mistakes: [
        "Allowing the zero vector as an eigenvector. Eigenvectors must be nonzero.",
        "Assuming every matrix is diagonalizable. A defective matrix like $\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$ is not.",
        "Thinking row operations preserve eigenvalues. Row reduction changes the eigenvalues of a matrix.",
      ],
      formulas: [
        "$Av=\\lambda v$, $v\\ne0$",
        "$\\det(A-\\lambda I)=0$",
        "$\\sum\\lambda_i=\\operatorname{tr}A$, $\\prod\\lambda_i=\\det A$",
        "$A=PDP^{-1}\\Rightarrow A^k=PD^kP^{-1}$",
        "Cayley-Hamilton: $p(A)=0$",
      ],
      deep: {
        intro: [
          "**Name.** \"Eigen\" is German for \"own\" or \"characteristic\": the characteristic directions of a matrix.",
          "**Geometry.** In the plane, a matrix with two real independent eigenvectors maps the unit circle to an ellipse, whose axes (for a symmetric matrix) are along the eigenvectors.",
          "**Why useful.** Along an eigenvector, the complicated matrix acts as a simple number, so many problems split into independent one-dimensional pieces.",
        ],
        key: [
          "**Eigenspace:** all eigenvectors for $\\lambda$ together with $0$, which is the null space of $A-\\lambda I$.",
          "**Complex eigenvalues** of real matrices come in conjugate pairs and correspond to rotation combined with scaling.",
          "**Power iteration:** repeatedly applying $A$ to a vector and normalizing converges to the eigenvector of the largest-magnitude eigenvalue, if it is unique.",
        ],
        example: [
          "**Differential equation.** The system $x'=Ax$ has solutions $e^{\\lambda t}v$, so with eigenvalues $3$ and $1$ solutions grow like $e^{3t}$ and $e^t$.",
          "**Fibonacci.** The matrix $\\begin{pmatrix}1&1\\\\1&0\\end{pmatrix}$ has eigenvalues $\\frac{1\\pm\\sqrt5}{2}$, and the golden ratio $\\frac{1+\\sqrt5}{2}$ governs the growth of Fibonacci numbers.",
          "**Stability.** For $x_{k+1}=Ax_k$, the system settles to $0$ when every eigenvalue has magnitude less than $1$.",
        ],
        mistakes: [
          "Forgetting to normalize in power iteration, so the numbers grow without bound.",
          "Confusing an eigenvector with the eigenvalue. The vector is a direction, and the eigenvalue is a scalar.",
          "Assuming a matrix with repeated eigenvalues is defective. Many such matrices are diagonalizable (the identity, for instance).",
        ],
        formulas: [
          "eigenspace $=\\ker(A-\\lambda I)$",
          "$x'=Ax$: solutions $e^{\\lambda t}v$",
          "$|\\lambda|<1$ for all $\\lambda\\Rightarrow A^k\\to0$",
        ],
      },
      quiz: [
        mc("Basics", "An eigenvector $v$ of $A$ satisfies", "$Av=\\lambda v$ with $v\\ne0$", ["$Av=0$ for all $v$", "$Av=v^T$", "$A+v=\\lambda$"], "$A$ only scales it."),
        mc("Basics", "Eigenvalues are found by solving", "$\\det(A-\\lambda I)=0$", ["$A\\lambda=0$", "$\\det A=\\lambda$", "$A^2=\\lambda I$"], "The characteristic equation."),
        mc("Key ideas", "The sum of the eigenvalues of a matrix equals its", "trace", ["determinant", "rank", "norm"], "The sum of the diagonal entries."),
        mc("Key ideas", "The product of the eigenvalues equals the", "determinant", ["trace", "rank", "largest entry"], "$\\prod\\lambda_i=\\det A$."),
        mc("Worked examples", "The eigenvalues of $\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$ are", "$1$ and $3$", ["$2$ and $2$", "$0$ and $4$", "$1$ and $2$"], "$\\lambda^2-4\\lambda+3=0$."),
        mc("Worked examples", "An eigenvector for $\\lambda=3$ of that matrix is", "$(1,1)$", ["$(1,-1)$", "$(1,0)$", "$(0,1)$"], "$A(1,1)=(3,3)$."),
        mc("Worked examples", "The rotation by $90^\\circ$ in the plane has eigenvalues", "$\\pm i$ (no real ones)", ["$1$ and $-1$", "$0$ and $1$", "$\\pm1$"], "No real direction is preserved.", true),
        mc("Theory and proofs", "Eigenvectors for distinct eigenvalues are", "linearly independent", ["always orthogonal", "equal", "always zero"], "Orthogonal only for symmetric matrices."),
        mc("Theory and proofs", "The matrix $\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$ is not diagonalizable because", "its geometric multiplicity is less than its algebraic multiplicity", ["it has no eigenvalues", "it is singular", "it is symmetric"], "The eigenspace is only one-dimensional."),
        mc("Theory and proofs", "The Cayley-Hamilton theorem says", "a matrix satisfies its own characteristic polynomial", ["every matrix is diagonalizable", "trace equals determinant", "eigenvalues are real"], "$p(A)=0$.", true),
        mc("Common mistakes", "The zero vector", "is never counted as an eigenvector", ["is an eigenvector for $\\lambda=0$", "is an eigenvector for every $\\lambda$", "is the only eigenvector"], "Otherwise every $\\lambda$ would be an eigenvalue."),
        mc("Common mistakes", "Row operations", "change the eigenvalues in general", ["preserve eigenvalues", "preserve eigenvectors", "preserve the trace"], "Use similarity transformations instead."),
        mc("Common mistakes", "Every square matrix is", "not necessarily diagonalizable", ["always diagonalizable", "diagonalizable if invertible", "diagonalizable if real"], "Defective matrices exist.", true),
        mc("Quick reference", "If $A=PDP^{-1}$ then $A^k=$", "$PD^kP^{-1}$", ["$P^kD P^{-k}$", "$D^kP^k$", "$kPDP^{-1}$"], "Powers act on the diagonal."),
        mc("Quick reference", "A real symmetric matrix has", "real eigenvalues and orthogonal eigenvectors", ["complex eigenvalues only", "no eigenvectors", "repeated eigenvalues only"], "The spectral theorem."),
      ],
    },
    {
      id: "determinants",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Determinants",
      keywords: ["determinant", "determinants", "cofactor expansion", "cramer's rule", "invertible matrix", "area scaling", "leibniz formula", "adjugate", "signed volume", "singular matrix", "det"],
      intro: [
        "The **determinant** is a single number computed from a square matrix. For $A=\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}$, $\\det A=ad-bc$.",
        "Geometrically, $|\\det A|$ is the factor by which the transformation $x\\mapsto Ax$ scales **area** (in 2D) or **volume** (in 3D). The sign tells whether orientation is preserved or flipped.",
        "A matrix is **invertible** exactly when its determinant is nonzero. A zero determinant means the transformation squashes space into a lower dimension.",
      ],
      key: [
        "**Product rule:** $\\det(AB)=\\det A\\cdot\\det B$, and $\\det A^T=\\det A$.",
        "**Row operations:** swapping two rows flips the sign; multiplying a row by $c$ multiplies the determinant by $c$; adding a multiple of one row to another changes nothing.",
        "**Triangular matrices:** the determinant is the product of the diagonal entries.",
        "**Cofactor expansion:** expand along any row or column, with alternating signs $+,-,+,\\dots$ and minors obtained by deleting a row and a column.",
        "**Cramer's rule:** if $\\det A\\ne0$, the solution of $Ax=b$ has $x_i=\\frac{\\det A_i}{\\det A}$, where $A_i$ has column $i$ replaced by $b$.",
      ],
      theory: [
        "**Leibniz formula.** $\\det A=\\sum_{\\sigma\\in S_n}\\operatorname{sgn}(\\sigma)\\prod_{i=1}^na_{i,\\sigma(i)}$. It has $n!$ terms, so it is useful for theory but not computation.",
        "**Characterization.** The determinant is the unique function of the rows that is multilinear, alternating (zero if two rows are equal), and equal to $1$ on the identity.",
        "**Adjugate formula.** $A^{-1}=\\frac1{\\det A}\\operatorname{adj}(A)$, where $\\operatorname{adj}(A)$ is the transpose of the cofactor matrix.",
        "**Cost.** Row reduction computes a determinant in about $n^3$ operations, much cheaper than cofactor expansion, which takes about $n!$.",
      ],
      proofs: [
        "**The $2\\times2$ formula as area.** The columns $(a,c)$ and $(b,d)$ span a parallelogram. For the matrix $\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$ the unit square becomes the parallelogram spanned by $(2,1)$ and $(1,2)$, of area $2\\cdot2-1\\cdot1=3$.",
        "**A row swap flips the sign.** Swapping the rows of $\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}$ gives $cb-da=-(ad-bc)$.",
        "**The product rule, numerically.** For $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$ ($\\det=-2$) and $B=\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$ ($\\det=-1$), $AB=\\begin{pmatrix}2&1\\\\4&3\\end{pmatrix}$ has determinant $6-4=2=(-2)(-1)$.",
        "**A $3\\times3$ example.** Expanding $\\begin{vmatrix}1&2&3\\\\0&1&4\\\\5&6&0\\end{vmatrix}$ along the first row: $1(0-24)-2(0-20)+3(0-5)=-24+40-15=1$.",
        "**Invertible iff $\\det\\ne0$.** If $AA^{-1}=I$, then $\\det A\\det A^{-1}=\\det I=1$, so $\\det A\\ne0$. Conversely, if $\\det A\\neq0$, row reduction produces a pivot in every column (a zero pivot would force a zero row and zero determinant), so $A$ is invertible.",
        "**Cramer's rule.** For $\\begin{pmatrix}2&1\\\\1&3\\end{pmatrix}x=\\begin{pmatrix}3\\\\5\\end{pmatrix}$, $\\det A=5$, $x_1=\\frac{9-5}{5}=0.8$ and $x_2=\\frac{10-3}{5}=1.4$. Check: $2(0.8)+1.4=3$ and $0.8+3(1.4)=5$.",
      ],
      example: [
        "The matrix $\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}$ has determinant $4-4=0$: its columns are parallel, so it squashes the plane onto a line.",
        "A rotation matrix has determinant $1$ (area is preserved), while a reflection has determinant $-1$.",
        "The determinant of a triangular matrix such as $\\begin{pmatrix}2&5\\\\0&3\\end{pmatrix}$ is just $2\\cdot3=6$.",
      ],
      mistakes: [
        "Believing $\\det(A+B)=\\det A+\\det B$. Determinants multiply across products, but they do not add across sums.",
        "Forgetting that scaling the whole $n\\times n$ matrix by $c$ multiplies its determinant by $c^n$, not $c$.",
        "Using cofactor expansion for large matrices, which is far slower than row reduction.",
      ],
      formulas: [
        "$\\det\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}=ad-bc$",
        "$\\det(AB)=\\det A\\det B$; $\\det A^T=\\det A$",
        "$\\det(cA)=c^n\\det A$",
        "$A$ invertible $\\iff\\det A\\ne0$",
        "Cramer: $x_i=\\det A_i/\\det A$",
      ],
      deep: {
        intro: [
          "**History.** Determinants were studied before matrices, in the 1600s and 1700s, as a way to decide when systems of equations have solutions.",
          "**Orientation.** In 2D, $\\det>0$ keeps the counterclockwise order of the basis vectors, and $\\det<0$ reverses it, as a mirror does.",
          "**A measure of volume.** For $n$ vectors in $\\mathbb R^n$, $|\\det|$ is the volume of the parallelepiped they span.",
        ],
        key: [
          "**Eigenvalues:** $\\det A=\\prod\\lambda_i$, so $\\det A=0$ exactly when $0$ is an eigenvalue.",
          "**Change of variables:** in multivariable integration, the Jacobian determinant gives the local scaling factor of volume.",
          "**Block matrices:** for block triangular matrices, the determinant is the product of the determinants of the diagonal blocks.",
        ],
        example: [
          "**Jacobian.** Polar coordinates have Jacobian determinant $r$, which is why $dA=r\\,dr\\,d\\theta$.",
          "**Volume.** The vectors $(1,0,0),(0,2,0),(0,0,3)$ span a box of volume $\\det=6$.",
          "**Eigenvalues.** For $\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$, $\\det=3=1\\cdot3$, the product of its eigenvalues.",
        ],
        mistakes: [
          "Ignoring the sign: $\\det=-3$ still scales area by $3$, but also reverses orientation.",
          "Computing the Jacobian but forgetting to take its absolute value in integrals.",
          "Treating a zero determinant as \"small\" instead of exactly singular.",
        ],
        formulas: [
          "$|\\det|=$ volume of the parallelepiped spanned by the columns",
          "Jacobian: $dA=|\\det J|\\,du\\,dv$",
          "block triangular: $\\det=\\det A_{11}\\det A_{22}$",
        ],
      },
      quiz: [
        mc("Basics", "For $\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}$ the determinant is", "$ad-bc$", ["$ad+bc$", "$ab-cd$", "$ac-bd$"], "The standard formula."),
        mc("Basics", "A matrix is invertible exactly when its determinant is", "nonzero", ["zero", "positive", "one"], "Zero means the map collapses space."),
        mc("Key ideas", "Swapping two rows of a matrix", "multiplies the determinant by $-1$", ["leaves it unchanged", "doubles it", "makes it zero"], "A sign flip."),
        mc("Key ideas", "The determinant of a triangular matrix is", "the product of the diagonal entries", ["the sum of the diagonal", "zero", "the largest entry"], "A useful shortcut."),
        mc("Worked examples", "The determinant of $\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}$ is", "$0$", ["$4$", "$-4$", "$6$"], "The columns are parallel."),
        mc("Worked examples", "$\\det\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$ equals", "$3$", ["$4$", "$5$", "$2$"], "$4-1$."),
        mc("Worked examples", "Cramer's rule gives $x_1$ for $\\begin{pmatrix}2&1\\\\1&3\\end{pmatrix}x=\\begin{pmatrix}3\\\\5\\end{pmatrix}$ as", "$0.8$", ["$1.4$", "$1$", "$0.5$"], "$\\frac{9-5}{5}$.", true),
        mc("Theory and proofs", "The Leibniz formula for an $n\\times n$ determinant has how many terms?", "$n!$", ["$n^2$", "$2^n$", "$n$"], "One per permutation."),
        mc("Theory and proofs", "$\\det(AB)=$", "$\\det A\\cdot\\det B$", ["$\\det A+\\det B$", "$\\det A/\\det B$", "$\\det(A)^{\\det B}$"], "The product rule."),
        mc("Theory and proofs", "$A^{-1}$ can be written as", "$\\frac1{\\det A}\\operatorname{adj}(A)$", ["$\\det A\\cdot A^T$", "$\\operatorname{adj}(A)^2$", "$A/\\det A$"], "The adjugate formula.", true),
        mc("Common mistakes", "$\\det(A+B)$ equals", "not generally $\\det A+\\det B$", ["always $\\det A+\\det B$", "$\\det A\\det B$", "$0$"], "Determinants do not add."),
        mc("Common mistakes", "If $A$ is $3\\times3$, then $\\det(2A)=$", "$8\\det A$", ["$2\\det A$", "$6\\det A$", "$\\det A$"], "Each of the three rows is doubled."),
        mc("Common mistakes", "For large matrices, the fastest way to compute a determinant is", "row reduction", ["cofactor expansion", "Leibniz formula", "Cramer's rule"], "About $n^3$ operations.", true),
        mc("Quick reference", "$|\\det A|$ measures", "how much $A$ scales area or volume", ["the rank", "the trace", "the eigenvectors"], "The geometric meaning."),
        mc("Quick reference", "$\\det A^T=$", "$\\det A$", ["$-\\det A$", "$1/\\det A$", "$0$"], "Transposing does not change it."),
      ],
    },
    {
      id: "maximum-likelihood",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Maximum Likelihood Estimation",
      keywords: ["maximum likelihood", "mle", "likelihood function", "log-likelihood", "parameter estimation", "estimator", "fisher information", "statistical inference", "point estimation", "likelihood"],
      intro: [
        "Statistics often asks: given data, which parameter value best explains it? The **likelihood** $L(\\theta)$ is the probability (or density) of the observed data, viewed as a function of the parameter $\\theta$.",
        "For independent observations $x_1,\\dots,x_n$ with density $f(x;\\theta)$, $L(\\theta)=\\prod_{i=1}^nf(x_i;\\theta)$.",
        "The **maximum likelihood estimate** (MLE) $\\hat\\theta$ is the value of $\\theta$ that makes the observed data most probable.",
      ],
      key: [
        "Maximize the **log-likelihood** $\\ell(\\theta)=\\ln L(\\theta)=\\sum\\ln f(x_i;\\theta)$ instead. It has the same maximizer and turns products into sums.",
        "**Recipe:** write $\\ell$, take the derivative, set it to zero, solve, and check it is a maximum.",
        "**Common MLEs:** Bernoulli $\\hat p=\\bar x$; Poisson $\\hat\\lambda=\\bar x$; exponential $\\hat\\lambda=1/\\bar x$; normal $\\hat\\mu=\\bar x$ and $\\hat\\sigma^2=\\frac1n\\sum(x_i-\\bar x)^2$.",
        "**Invariance:** if $\\hat\\theta$ is the MLE of $\\theta$, then $g(\\hat\\theta)$ is the MLE of $g(\\theta)$.",
        "**Large samples:** MLEs are consistent and approximately normal, with variance about $\\frac1{nI(\\theta)}$.",
      ],
      theory: [
        "**Fisher information.** $I(\\theta)=-E\\left[\\frac{\\partial^2}{\\partial\\theta^2}\\ln f(X;\\theta)\\right]$ measures how sharply the log-likelihood curves at the true value. More curvature means a more precise estimate.",
        "**Asymptotic normality.** Under regularity conditions, $\\sqrt n(\\hat\\theta-\\theta)\\to N\\bigl(0,\\,1/I(\\theta)\\bigr)$.",
        "**Bias.** MLEs can be biased in finite samples, as the normal variance MLE shows, and they need not exist or be unique.",
        "**Least squares.** Under independent normal errors with equal variance, the MLE of the regression coefficients is the least squares estimate.",
      ],
      proofs: [
        "**Bernoulli.** With $k$ successes in $n$ trials, $\\ell(p)=k\\ln p+(n-k)\\ln(1-p)$. Setting $\\ell'(p)=\\frac kp-\\frac{n-k}{1-p}=0$ gives $\\hat p=\\frac kn$, and $\\ell''<0$ confirms a maximum.",
        "**Exponential.** For $f(x;\\lambda)=\\lambda e^{-\\lambda x}$, $\\ell=n\\ln\\lambda-\\lambda\\sum x_i$, so $\\ell'=\\frac n\\lambda-\\sum x_i=0$ gives $\\hat\\lambda=\\frac n{\\sum x_i}=\\frac1{\\bar x}$.",
        "**Poisson.** $\\ell=\\sum(x_i\\ln\\lambda-\\lambda-\\ln x_i!)$, so $\\ell'=\\frac{\\sum x_i}\\lambda-n=0$ gives $\\hat\\lambda=\\bar x$.",
        "**Normal.** $\\ell=-\\frac n2\\ln(2\\pi\\sigma^2)-\\frac1{2\\sigma^2}\\sum(x_i-\\mu)^2$. Differentiating in $\\mu$ gives $\\hat\\mu=\\bar x$, and then in $\\sigma^2$ gives $\\hat\\sigma^2=\\frac1n\\sum(x_i-\\bar x)^2$. Its expectation is $\\frac{n-1}n\\sigma^2$, so it is biased (dividing by $n-1$ fixes this).",
        "**A numerical comparison.** For $7$ heads in $10$ tosses, $L(0.7)=0.7^7\\cdot0.3^3\\approx0.00222$ while $L(0.5)=0.5^{10}\\approx0.00098$. The data are about $2.3$ times as likely under $p=0.7$ as under $p=0.5$.",
        "**Invariance example.** The MLE of the odds $\\frac p{1-p}$ is $\\frac{\\hat p}{1-\\hat p}=\\frac{0.7}{0.3}\\approx2.33$.",
        "**Why the logarithm is allowed.** $\\ln$ is increasing, so $L$ and $\\ln L$ peak at the same $\\theta$, and $\\ln\\prod f=\\sum\\ln f$ is far easier to differentiate.",
      ],
      example: [
        "A factory sees $3,0,2,1,4$ defects per day. Under a Poisson model, $\\hat\\lambda=\\bar x=\\frac{10}5=2$ defects per day.",
        "Waiting times of $2,4,6$ minutes under an exponential model give $\\hat\\lambda=\\frac{3}{12}=0.25$ per minute, a mean wait of $4$ minutes.",
        "A poll of $400$ people with $230$ in favour gives $\\hat p=0.575$.",
      ],
      mistakes: [
        "Treating the likelihood as a probability distribution over $\\theta$. It does not integrate to $1$ in general, and is not a posterior.",
        "Forgetting to check that the stationary point is a maximum, not a minimum.",
        "Assuming the MLE is always unbiased. The normal variance MLE underestimates $\\sigma^2$.",
      ],
      formulas: [
        "$L(\\theta)=\\prod f(x_i;\\theta)$, $\\ell=\\ln L$",
        "solve $\\ell'(\\hat\\theta)=0$",
        "Bernoulli/Poisson: $\\hat\\theta=\\bar x$; exponential: $\\hat\\lambda=1/\\bar x$",
        "normal: $\\hat\\sigma^2=\\frac1n\\sum(x_i-\\bar x)^2$",
        "asymptotic variance $\\approx\\frac1{nI(\\theta)}$",
      ],
      deep: {
        intro: [
          "**Origin.** Ronald Fisher developed and popularized maximum likelihood in the early $1900$s.",
          "**Intuition.** Pick the parameter under which what you actually observed would have been the least surprising.",
          "**Likelihood versus probability.** Probability varies the data for a fixed parameter, and likelihood varies the parameter for fixed data.",
        ],
        key: [
          "**Standard error:** $\\widehat{\\mathrm{SE}}\\approx\\frac1{\\sqrt{nI(\\hat\\theta)}}$, and for Bernoulli data $\\sqrt{\\hat p(1-\\hat p)/n}$.",
          "**Confidence intervals:** $\\hat\\theta\\pm1.96\\,\\widehat{\\mathrm{SE}}$ gives an approximate $95\\%$ interval.",
          "**Several parameters:** set the gradient of $\\ell$ to zero, and use the Hessian to check it is a maximum.",
        ],
        example: [
          "**Standard error.** With $\\hat p=0.575$ and $n=400$, $\\widehat{\\mathrm{SE}}=\\sqrt{0.575\\cdot0.425/400}\\approx0.0247$, so a $95\\%$ interval is about $0.575\\pm0.048$.",
          "**Sharper data.** Quadrupling $n$ halves the standard error, because it scales as $\\frac1{\\sqrt n}$.",
          "**Normal.** For data $2,4,6$, $\\hat\\mu=4$ and $\\hat\\sigma^2=\\frac{4+0+4}3\\approx2.67$, while the unbiased version divides by $2$ and gives $4$.",
        ],
        mistakes: [
          "Using the asymptotic standard error with very small samples, where it can be unreliable.",
          "Treating $\\hat\\sigma^2$ (divide by $n$) and the sample variance $s^2$ (divide by $n-1$) as identical.",
          "Maximizing a likelihood on a boundary without checking, since the derivative need not vanish there.",
        ],
        formulas: [
          "$\\widehat{\\mathrm{SE}}\\approx1/\\sqrt{nI(\\hat\\theta)}$",
          "approximate 95% interval: $\\hat\\theta\\pm1.96\\,\\widehat{\\mathrm{SE}}$",
          "Bernoulli: $\\mathrm{SE}=\\sqrt{\\hat p(1-\\hat p)/n}$",
        ],
      },
      quiz: [
        mc("Basics", "The likelihood of a parameter value measures", "how probable the observed data are under that value", ["the probability the value is true", "the sample size", "the variance of the data"], "It is a function of $\\theta$ for fixed data."),
        mc("Basics", "The MLE is the parameter value that", "maximizes the likelihood", ["minimizes the likelihood", "equals the sample median", "has zero bias"], "Most probable data."),
        mc("Key ideas", "We usually maximize the log-likelihood because", "it has the same maximizer and turns products into sums", ["it is always larger", "it removes the parameter", "it is unbiased"], "$\\ln$ is increasing."),
        mc("Key ideas", "The MLE of $p$ for Bernoulli data is", "the sample proportion $\\bar x$", ["$\\bar x^2$", "$1/\\bar x$", "the sample median"], "$k/n$."),
        mc("Worked examples", "For $7$ heads in $10$ tosses the MLE of $p$ is", "$0.7$", ["$0.5$", "$0.3$", "$0.07$"], "$7/10$."),
        mc("Worked examples", "Waiting times $2,4,6$ under an exponential model give $\\hat\\lambda=$", "$0.25$", ["$4$", "$0.5$", "$12$"], "$n/\\sum x_i=3/12$."),
        mc("Worked examples", "The MLE of the odds $\\frac p{1-p}$ when $\\hat p=0.7$ is about", "$2.33$", ["$0.7$", "$1.4$", "$0.43$"], "Invariance: $0.7/0.3$.", true),
        mc("Theory and proofs", "Fisher information measures", "how sharply the log-likelihood curves", ["the bias of the data", "the sample size", "the prior"], "More curvature, more precision."),
        mc("Theory and proofs", "The normal variance MLE $\\frac1n\\sum(x_i-\\bar x)^2$ is", "biased downward", ["unbiased", "biased upward", "undefined"], "Its mean is $\\frac{n-1}n\\sigma^2$."),
        mc("Theory and proofs", "Under normal errors, the MLE of regression coefficients is the", "least squares estimate", ["median estimate", "Bayes estimate", "zero vector"], "Maximizing the likelihood minimizes squared error.", true),
        mc("Common mistakes", "The likelihood as a function of $\\theta$", "is not a probability distribution over $\\theta$", ["is a posterior", "always integrates to $1$", "is the prior"], "That requires Bayes' theorem and a prior."),
        mc("Common mistakes", "Setting the derivative to zero finds", "a stationary point, which must still be checked as a maximum", ["always the maximum", "always the minimum", "the variance"], "Check the second derivative."),
        mc("Common mistakes", "MLEs are", "not always unbiased", ["always unbiased", "never biased", "unbiased only for normal data"], "Bias can appear in finite samples.", true),
        mc("Quick reference", "Quadrupling the sample size changes the standard error by a factor of", "$\\frac12$", ["$\\frac14$", "$2$", "$4$"], "SE scales as $1/\\sqrt n$."),
        mc("Quick reference", "For the exponential distribution, $\\hat\\lambda=$", "$1/\\bar x$", ["$\\bar x$", "$\\bar x^2$", "$n\\bar x$"], "Reciprocal of the mean."),
      ],
    },
    {
      id: "central-limit-theorem",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "The Central Limit Theorem",
      keywords: ["central limit theorem", "clt", "sampling distribution", "standard error", "law of large numbers", "normal approximation", "sample mean", "berry-esseen", "sum of random variables", "continuity correction"],
      intro: [
        "Take $n$ independent observations from any distribution with mean $\\mu$ and finite variance $\\sigma^2$, and average them. The **sample mean** $\\bar X$ is itself random, with its own distribution.",
        "The **Central Limit Theorem (CLT)** says that for large $n$ the distribution of $\\bar X$ is approximately normal, **whatever the shape of the original distribution**.",
        "Precisely, $\\frac{\\bar X-\\mu}{\\sigma/\\sqrt n}$ approaches the standard normal distribution $N(0,1)$ as $n\\to\\infty$.",
      ],
      key: [
        "**Mean and spread of $\\bar X$:** $E[\\bar X]=\\mu$ and $\\mathrm{SD}(\\bar X)=\\frac\\sigma{\\sqrt n}$, called the **standard error**.",
        "**Sums:** $S_n=X_1+\\cdots+X_n$ is approximately $N(n\\mu,\\,n\\sigma^2)$.",
        "**How big is big?** About $n\\ge30$ works for mildly skewed data, and more is needed for heavy skew.",
        "**Binomial:** $\\text{Bin}(n,p)$ is approximately $N\\bigl(np,\\,np(1-p)\\bigr)$ when $np$ and $n(1-p)$ are both at least about $10$.",
        "**Why it matters:** it justifies confidence intervals and hypothesis tests for means, even when data are not normal.",
      ],
      theory: [
        "**Proof idea.** The moment generating function of the standardized sum tends to $e^{t^2/2}$, the MGF of the standard normal. Lindeberg and Feller extended the theorem to non-identical distributions.",
        "**Rate of convergence.** The Berry-Esseen theorem bounds the error by a constant times $\\frac{E|X-\\mu|^3}{\\sigma^3\\sqrt n}$, so convergence is at rate $1/\\sqrt n$.",
        "**Law of large numbers versus CLT.** The law of large numbers says $\\bar X\\to\\mu$. The CLT describes the size and shape of the fluctuations around $\\mu$.",
        "**Failure.** Without finite variance the CLT can fail: the mean of $n$ standard Cauchy variables is again standard Cauchy.",
      ],
      proofs: [
        "**Mean and variance of $\\bar X$.** By linearity $E[\\bar X]=\\frac1n\\sum E[X_i]=\\mu$. By independence $\\mathrm{Var}(\\bar X)=\\frac1{n^2}\\sum\\mathrm{Var}(X_i)=\\frac{\\sigma^2}n$.",
        "**A die.** One roll has $\\mu=3.5$ and $\\sigma^2=\\frac{35}{12}\\approx2.917$, so $\\sigma\\approx1.708$. For $n=30$ the standard error is $\\frac{1.708}{\\sqrt{30}}\\approx0.312$, and $P(\\bar X>4)\\approx P\\bigl(Z>\\frac{0.5}{0.312}\\bigr)=P(Z>1.60)\\approx0.055$.",
        "**Binomial with continuity correction.** For $X\\sim\\text{Bin}(100,\\frac12)$, $\\mu=50$ and $\\sigma=5$. Then $P(X\\ge60)\\approx P\\bigl(Z\\ge\\frac{59.5-50}5\\bigr)=P(Z\\ge1.9)\\approx0.029$.",
        "**Sketch via MGFs.** Let $Z_n=\\sum\\frac{X_i-\\mu}{\\sigma\\sqrt n}$. Each term has MGF $1+\\frac{t^2}{2n}+o(\\frac1n)$, so the product of $n$ of them is $\\bigl(1+\\frac{t^2}{2n}+o(\\frac1n)\\bigr)^n\\to e^{t^2/2}$.",
        "**Cauchy counterexample.** The standard Cauchy distribution has characteristic function $e^{-|t|}$. The mean of $n$ independent copies has $\\bigl(e^{-|t|/n}\\bigr)^n=e^{-|t|}$, the same distribution, so averaging does not narrow it and no normal limit appears.",
        "**Poll size.** To estimate a proportion within $\\pm3\\%$ at $95\\%$ confidence in the worst case $p=\\frac12$, we need $1.96\\sqrt{\\frac{0.25}n}\\le0.03$, so $n\\ge\\frac{1.96^2\\cdot0.25}{0.03^2}\\approx1067$.",
      ],
      example: [
        "A fair die rolled $30$ times has an average within about $0.6$ of $3.5$ about $95\\%$ of the time ($2$ standard errors).",
        "Heights of adults are roughly normal, but even incomes, which are very skewed, have averages (over large samples) that are close to normal.",
        "A call centre with average call length $5$ minutes and standard deviation $3$: the mean of $100$ calls has standard error $0.3$ minutes.",
      ],
      mistakes: [
        "Thinking the CLT makes the **data** normal. It makes the **sample mean** (or sum) approximately normal.",
        "Using $\\sigma$ instead of $\\sigma/\\sqrt n$ for the spread of a sample mean.",
        "Applying it to heavy-tailed data with infinite variance, such as the Cauchy distribution.",
      ],
      formulas: [
        "$E[\\bar X]=\\mu$, $\\mathrm{SE}=\\sigma/\\sqrt n$",
        "$\\frac{\\bar X-\\mu}{\\sigma/\\sqrt n}\\to N(0,1)$",
        "$S_n\\approx N(n\\mu,n\\sigma^2)$",
        "$\\text{Bin}(n,p)\\approx N(np,np(1-p))$",
        "poll size: $n\\ge\\frac{z^2p(1-p)}{m^2}$",
      ],
      deep: {
        intro: [
          "**Why a bell curve appears.** Many small independent effects add up. Averaging cancels out extremes, and what remains has the same universal bell shape.",
          "**History.** De Moivre found a special case for coin tosses in $1733$, and Laplace and later Lyapunov gave general versions.",
          "**Uses.** Polling, quality control, insurance, and error analysis in physics all rely on it.",
        ],
        key: [
          "**Confidence interval for a mean:** $\\bar x\\pm z^*\\frac s{\\sqrt n}$, with $z^*=1.96$ for $95\\%$.",
          "**Square-root law:** to halve the standard error, you need $4$ times as many observations.",
          "**Continuity correction:** when approximating a discrete count by a normal, use the half-unit boundary, such as $59.5$ for $X\\ge60$.",
        ],
        example: [
          "**Interval.** A sample of $n=36$ with $\\bar x=100$ and $s=12$ has $\\mathrm{SE}=2$, so a $95\\%$ interval is about $100\\pm3.9$.",
          "**Quadrupling.** Going from $100$ to $400$ observations cuts the standard error in half.",
          "**Total.** The total of $50$ independent orders with mean $\\$20$ and sd $\\$8$ is approximately $N(1000,\\,50\\cdot64=3200)$, with $\\mathrm{sd}\\approx56.6$.",
        ],
        mistakes: [
          "Using the CLT for tiny samples from very skewed data without checking.",
          "Skipping the continuity correction when approximating a discrete distribution, which noticeably shifts small probabilities.",
          "Confusing the standard deviation of the data with the standard error of the mean.",
        ],
        formulas: [
          "$\\bar x\\pm z^*\\,s/\\sqrt n$",
          "halve the SE $\\Rightarrow$ $4\\times$ the sample",
          "discrete $X\\ge k$: use $k-\\tfrac12$",
        ],
      },
      quiz: [
        mc("Basics", "The CLT says the sample mean is approximately normal for", "large $n$, whatever the original distribution (with finite variance)", ["any $n$ if the data are normal only", "only symmetric data", "only for $n=2$"], "That is its power."),
        mc("Basics", "The standard error of $\\bar X$ is", "$\\sigma/\\sqrt n$", ["$\\sigma$", "$\\sigma\\sqrt n$", "$\\sigma^2/n$"], "It shrinks as $n$ grows."),
        mc("Key ideas", "$E[\\bar X]$ equals", "$\\mu$", ["$\\mu/n$", "$n\\mu$", "$\\sigma$"], "The sample mean is unbiased."),
        mc("Key ideas", "The sum $S_n$ is approximately", "$N(n\\mu,\\,n\\sigma^2)$", ["$N(\\mu,\\sigma^2)$", "$N(n\\mu,\\sigma^2)$", "$N(0,1)$"], "Means and variances add."),
        mc("Worked examples", "For one die roll the mean is", "$3.5$", ["$3$", "$4$", "$21$"], "$\\frac{1+\\cdots+6}6$."),
        mc("Worked examples", "To halve the standard error, you need", "four times as many observations", ["twice as many", "half as many", "the same number"], "SE scales as $1/\\sqrt n$."),
        mc("Worked examples", "For $\\text{Bin}(100,\\frac12)$, the normal approximation has mean and standard deviation", "$50$ and $5$", ["$50$ and $25$", "$100$ and $5$", "$25$ and $5$"], "$\\sqrt{100\\cdot\\frac14}=5$.", true),
        mc("Theory and proofs", "The Berry-Esseen theorem describes", "how fast the normal approximation improves, at rate $1/\\sqrt n$", ["when the CLT fails", "the law of large numbers", "the shape of the data"], "A bound on the approximation error."),
        mc("Theory and proofs", "The mean of $n$ standard Cauchy variables is", "again standard Cauchy", ["normal", "zero", "uniform"], "No finite variance, so the CLT fails."),
        mc("Theory and proofs", "The CLT's proof sketch shows the standardized sum's MGF tends to", "$e^{t^2/2}$", ["$e^t$", "$1$", "$e^{-t}$"], "The MGF of the standard normal.", true),
        mc("Common mistakes", "The CLT makes", "the sample mean approximately normal, not the data", ["the data normal", "the data symmetric", "the variance zero"], "The data keep their shape."),
        mc("Common mistakes", "The spread of a sample mean uses", "$\\sigma/\\sqrt n$, not $\\sigma$", ["$\\sigma$", "$\\sigma\\sqrt n$", "$\\sigma^2$"], "Averaging reduces variability."),
        mc("Common mistakes", "A discrete count $X\\ge60$ is approximated by a normal using the boundary", "$59.5$", ["$60.5$", "$60$", "$61$"], "The continuity correction.", true),
        mc("Quick reference", "A $95\\%$ confidence interval for a mean is about", "$\\bar x\\pm1.96\\,s/\\sqrt n$", ["$\\bar x\\pm s$", "$\\bar x\\pm1.96\\,s$", "$\\bar x\\pm s/n$"], "Two standard errors."),
        mc("Quick reference", "A worst-case poll with margin $3\\%$ at $95\\%$ confidence needs about", "$1067$ people", ["$100$", "$400$", "$10{,}000$"], "$\\frac{1.96^2\\cdot0.25}{0.03^2}$."),
      ],
    },
    {
      id: "cramer-rao",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Fisher Information and the Cramer-Rao Bound",
      keywords: ["cramer-rao", "cramer rao bound", "fisher information", "efficient estimator", "unbiased estimator", "score function", "estimation theory", "minimum variance", "umvue", "statistical theory", "information inequality", "efficiency"],
      review: GRAD_NOTE,
      intro: [
        "An **estimator** $T(X)$ guesses a parameter $\\theta$ from data. It is **unbiased** if $E_\\theta[T]=\\theta$ for every $\\theta$. Among unbiased estimators we prefer the one with the smallest variance.",
        "The **score** is the derivative of the log-density, $s(x;\\theta)=\\frac\\partial{\\partial\\theta}\\ln f(x;\\theta)$. The **Fisher information** of one observation is $I(\\theta)=E[s^2]=\\mathrm{Var}(s)$.",
        "The **Cramer-Rao bound** says no unbiased estimator can do better than a certain variance, set by the Fisher information.",
      ],
      key: [
        "**Theorem:** for $n$ independent observations and an unbiased estimator $T$ of $\\theta$, $\\mathrm{Var}(T)\\ge\\frac1{nI(\\theta)}$.",
        "**Efficient** estimators attain the bound. The sample mean is efficient for the mean of a normal (known $\\sigma$), Bernoulli and Poisson distributions.",
        "**Useful formulas:** Bernoulli $I(p)=\\frac1{p(1-p)}$; normal mean $I(\\mu)=\\frac1{\\sigma^2}$; Poisson $I(\\lambda)=\\frac1\\lambda$.",
        "**Alternative form:** $I(\\theta)=-E\\left[\\frac{\\partial^2}{\\partial\\theta^2}\\ln f\\right]$, the expected curvature of the log-likelihood.",
        "**Interpretation:** more information means a tighter bound, so a more precise estimate is possible.",
      ],
      theory: [
        "**Regularity conditions.** The support of $f$ must not depend on $\\theta$, and differentiation and integration must be exchangeable. Without them the bound can fail.",
        "**The bound need not be attained.** For normal data with unknown mean, the usual unbiased variance estimator $s^2$ has variance $\\frac{2\\sigma^4}{n-1}$, above the bound $\\frac{2\\sigma^4}n$, although no unbiased estimator does better (it is UMVU).",
        "**Biased estimators.** For an estimator with bias $b(\\theta)$, $\\mathrm{Var}(T)\\ge\\frac{(1+b'(\\theta))^2}{nI(\\theta)}$.",
        "**Several parameters.** The bound becomes a matrix inequality with the Fisher information matrix, and the MLE is asymptotically efficient.",
      ],
      proofs: [
        "**The score has mean zero.** $E[s]=\\int\\frac{\\partial f}{\\partial\\theta}\\,dx=\\frac d{d\\theta}\\int f\\,dx=\\frac d{d\\theta}1=0$. Hence $I(\\theta)=E[s^2]=\\mathrm{Var}(s)$.",
        "**Proof of the bound (one parameter).** Let $S=\\sum s(X_i)$, so $\\mathrm{Var}(S)=nI$. For unbiased $T$, $\\mathrm{Cov}(T,S)=\\int T\\frac{\\partial f_n}{\\partial\\theta}=\\frac d{d\\theta}E[T]=\\frac d{d\\theta}\\theta=1$. By Cauchy-Schwarz $1=\\mathrm{Cov}(T,S)^2\\le\\mathrm{Var}(T)\\mathrm{Var}(S)$, so $\\mathrm{Var}(T)\\ge\\frac1{nI}$.",
        "**Normal mean.** With known $\\sigma$, $\\ln f=-\\frac{(x-\\mu)^2}{2\\sigma^2}+\\text{const}$, so the score is $\\frac{x-\\mu}{\\sigma^2}$ and $I=\\frac{\\sigma^2}{\\sigma^4}=\\frac1{\\sigma^2}$. The bound is $\\frac{\\sigma^2}n$, which is exactly $\\mathrm{Var}(\\bar X)$.",
        "**Bernoulli.** The score is $\\frac xp-\\frac{1-x}{1-p}=\\frac{x-p}{p(1-p)}$, with variance $\\frac{p(1-p)}{p^2(1-p)^2}=\\frac1{p(1-p)}$. The bound $\\frac{p(1-p)}n$ equals $\\mathrm{Var}(\\bar X)$.",
        "**Poisson.** The score is $\\frac x\\lambda-1$, with variance $\\frac\\lambda{\\lambda^2}=\\frac1\\lambda$. The bound is $\\frac\\lambda n=\\mathrm{Var}(\\bar X)$, so $\\bar X$ is efficient.",
        "**Regularity matters.** For $X\\sim\\text{Uniform}(0,\\theta)$ the support depends on $\\theta$. The estimator $\\frac{n+1}nX_{(n)}$ is unbiased with variance $\\frac{\\theta^2}{n(n+2)}$, which is of order $\\frac1{n^2}$, far below any $\\frac1n$ bound.",
      ],
      example: [
        "Estimating the mean of $N(\\mu,4)$ from $25$ observations: $I=\\frac14$, so $\\mathrm{Var}\\ge\\frac4{25}=0.16$, and $\\bar X$ achieves exactly $0.16$.",
        "The sample median of normal data is unbiased for $\\mu$ but has variance about $\\frac{\\pi}2\\cdot\\frac{\\sigma^2}n\\approx1.57\\frac{\\sigma^2}n$, so it is about $64\\%$ efficient.",
        "Estimating the Poisson rate from $50$ observations with $\\lambda=2$: the best possible variance is $\\frac\\lambda n=0.04$.",
      ],
      mistakes: [
        "Applying the bound to biased estimators without the bias correction. Biased estimators can have variance below $\\frac1{nI}$.",
        "Using it when the support depends on $\\theta$, as for the uniform distribution on $(0,\\theta)$.",
        "Assuming the bound is always attained. Many problems have no efficient unbiased estimator.",
      ],
      formulas: [
        "$I(\\theta)=E[s^2]=-E[\\partial_\\theta^2\\ln f]$",
        "$\\mathrm{Var}(T)\\ge\\frac1{nI(\\theta)}$ (unbiased $T$)",
        "Bernoulli: $\\frac1{p(1-p)}$; Poisson: $\\frac1\\lambda$; normal mean: $\\frac1{\\sigma^2}$",
        "efficiency $=\\frac{1/(nI)}{\\mathrm{Var}(T)}\\le1$",
        "biased: $\\mathrm{Var}(T)\\ge\\frac{(1+b')^2}{nI}$",
      ],
      deep: {
        intro: [
          "**Names.** Harald Cramer and C. R. Rao proved the bound independently in the $1940$s, and Fisher introduced the information earlier.",
          "**Geometry.** Fisher information is a metric on the space of distributions: it measures how distinguishable nearby parameter values are.",
          "**Meaning of the bound.** It sets a speed limit for estimation: data of a given kind can only pin down $\\theta$ so well.",
        ],
        key: [
          "**Efficiency:** the ratio of the bound to the estimator's variance, at most $1$ for unbiased estimators.",
          "**Asymptotic efficiency:** under regularity, the MLE has asymptotic variance exactly $\\frac1{nI(\\theta)}$.",
          "**Sufficient statistics and Rao-Blackwell:** conditioning an unbiased estimator on a sufficient statistic never increases the variance.",
        ],
        example: [
          "**Efficiency of the median.** The median of normal data has asymptotic variance $\\frac\\pi2\\frac{\\sigma^2}n$, so its efficiency is $\\frac2\\pi\\approx0.64$.",
          "**Sample size.** To match the precision of the mean, the median needs about $\\frac\\pi2\\approx1.57$ times as many observations.",
          "**Information adds.** For $n$ independent observations the Fisher information is $nI$, so doubling the sample doubles the information.",
        ],
        mistakes: [
          "Forgetting that the information for $n$ observations is $n$ times that of one.",
          "Quoting the bound for a transformed parameter without using the chain rule: for $g(\\theta)$ the bound is $\\frac{g'(\\theta)^2}{nI(\\theta)}$.",
          "Confusing low variance with efficiency: a biased constant estimator has zero variance.",
        ],
        formulas: [
          "information for $n$ observations: $nI(\\theta)$",
          "for $g(\\theta)$: $\\mathrm{Var}\\ge\\frac{g'(\\theta)^2}{nI(\\theta)}$",
          "median efficiency (normal): $\\frac2\\pi$",
        ],
      },
      quiz: [
        mc("Basics", "An unbiased estimator $T$ satisfies", "$E_\\theta[T]=\\theta$ for every $\\theta$", ["$\\mathrm{Var}(T)=0$", "$T=\\theta$", "$E[T]=0$"], "Correct on average."),
        mc("Basics", "The Fisher information of one observation is", "$E[s^2]$, the variance of the score", ["the mean of the score", "the sample size", "the bias"], "It measures how much the data reveal about $\\theta$."),
        mc("Key ideas", "The Cramer-Rao bound says $\\mathrm{Var}(T)\\ge$", "$\\frac1{nI(\\theta)}$", ["$nI(\\theta)$", "$I(\\theta)^2$", "$\\frac nI$"], "For unbiased $T$."),
        mc("Key ideas", "The Fisher information of a Bernoulli observation is", "$\\frac1{p(1-p)}$", ["$p(1-p)$", "$\\frac1p$", "$p$"], "The bound is $p(1-p)/n$."),
        mc("Worked examples", "For $N(\\mu,4)$ with $25$ observations, the bound on the variance of an unbiased estimator of $\\mu$ is", "$0.16$", ["$4$", "$0.04$", "$1$"], "$\\frac{\\sigma^2}{n}=\\frac4{25}$."),
        mc("Worked examples", "The sample median of normal data has efficiency about", "$0.64$", ["$1$", "$0.5$", "$1.57$"], "$2/\\pi$."),
        mc("Worked examples", "The Poisson Fisher information is", "$\\frac1\\lambda$", ["$\\lambda$", "$\\lambda^2$", "$\\frac1{\\lambda^2}$"], "The score $\\frac x\\lambda-1$ has variance $\\frac1\\lambda$.", true),
        mc("Theory and proofs", "The score has expectation", "zero", ["one", "$I(\\theta)$", "$\\theta$"], "Differentiating $\\int f=1$."),
        mc("Theory and proofs", "The proof of the bound uses", "the Cauchy-Schwarz inequality", ["Jensen's inequality", "the triangle inequality", "Markov's inequality"], "On $\\mathrm{Cov}(T,S)=1$."),
        mc("Theory and proofs", "For Uniform$(0,\\theta)$ the bound fails because", "the support depends on $\\theta$", ["the data are discrete", "the score is infinite everywhere", "$n$ is too small"], "Regularity conditions are violated.", true),
        mc("Common mistakes", "Biased estimators", "can have variance below $\\frac1{nI}$", ["never go below the bound", "must equal the bound", "have infinite variance"], "The bound is for unbiased estimators."),
        mc("Common mistakes", "The information from $n$ independent observations is", "$n$ times the information of one", ["the same", "$\\sqrt n$ times", "$n^2$ times"], "Information adds."),
        mc("Common mistakes", "A constant estimator has variance zero but", "is biased, so the bound does not apply", ["is the most efficient estimator", "violates the bound", "has infinite information"], "It ignores the data.", true),
        mc("Quick reference", "Efficiency of an unbiased estimator is at most", "$1$", ["$0$", "$2$", "$\\infty$"], "It is the bound divided by the variance."),
        mc("Quick reference", "$I(\\theta)=$", "$-E[\\partial_\\theta^2\\ln f]$", ["$E[\\partial_\\theta\\ln f]$", "$\\partial_\\theta E[\\ln f]$", "$E[\\ln f]$"], "Expected curvature of the log-likelihood."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const eigenMap = (() => {
    const cx = 130, cy = 130, u = 34;
    const P = (x, y) => [cx + u * x, cy - u * y];
    const pts = [];
    for (let k = 0; k <= 72; k++) { const t = (k / 72) * 2 * Math.PI; const c = Math.cos(t), s = Math.sin(t); pts.push(P(2 * c + s, c + 2 * s)); }
    const d = `M ${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L ")} Z`;
    const r = Math.SQRT1_2;
    const [e1x, e1y] = P(3 * r, 3 * r), [e2x, e2y] = P(r, -r);
    return FG.svg(
      line(20, cy, 240, cy, "fg-axis") + line(cx, 20, cx, 240, "fg-axis") + circle(cx, cy, u, "fg-grid") + path(d, "fg-b") +
      arrow(cx, cy, ...P(r, r), "fg-a") + arrow(P(r, r)[0], P(r, r)[1], e1x, e1y, "fg-a") + arrow(cx, cy, e2x, e2y, "fg-c") +
      text(e1x + 8, e1y - 6, "×3", label("fg-ta", "start", 13)) + text(e2x + 8, e2y + 14, "×1", label("fg-tc", "start", 13)) +
      text(330, 70, "A = [[2, 1], [1, 2]]", label("fg-t", "start", 13)) + text(330, 98, "unit circle (grey) becomes", label("fg-tm", "start", 11)) + text(330, 114, "an ellipse (orange)", label("fg-tb", "start", 11)) +
      text(330, 150, "eigenvector (1, 1): stretched ×3", label("fg-ta", "start", 11)) + text(330, 168, "eigenvector (1, −1): kept ×1", label("fg-tc", "start", 11)) + text(330, 196, "Along eigenvectors, A only scales.", label("fg-t", "start", 11)),
      "The unit circle mapped by the matrix two, one, one, two into an ellipse whose axes lie along the eigenvectors one one and one minus one, stretched by three and one", { w: 520, h: 250 });
  })();
  const charPoly = (() => {
    const c = chart({ x: [-0.5, 4.5], y: [-2.3, 4], pad: { l: 40, r: 16, t: 24, b: 36 } });
    return c.wrap(c.axes({ xlabel: "λ", ylabel: "det(A − λI)", origin: true, xticks: [[1], [2], [3], [4]], yticks: [[-1], [1], [2], [3]] }) + c.curve((x) => x * x - 4 * x + 3, "fg-a", { from: -0.4, to: 4.4 }) + c.point(1, 0) + c.point(3, 0) +
      c.text(1.05, 0.55, "λ = 1", label("fg-tb", "start", 12)) + c.text(2.55, 0.55, "λ = 3", label("fg-tb", "start", 12)) + c.text(0.3, -1.85, "λ² − 4λ + 3 = (λ − 1)(λ − 3)", label("fg-ta", "start", 12)),
      "The characteristic polynomial lambda squared minus four lambda plus three, crossing zero at the eigenvalues one and three");
  })();
  FIGURES["eigenvalues"] = [
    { section: "Key ideas", caption: "The matrix stretches the plane by 3 along (1, 1) and by 1 along (1, −1): those are its eigen-directions.", svg: eigenMap },
    { section: "Worked examples", caption: "Eigenvalues are the roots of the characteristic polynomial.", svg: charPoly },
  ];

  const areaScale = (() => {
    const o = [60, 190], u = 50;
    const P = (x, y) => [o[0] + u * x, o[1] - u * y];
    return FG.svg(
      line(30, o[1], 260, o[1], "fg-axis") + line(o[0], 200, o[0], 20, "fg-axis") +
      FG.poly([P(0, 0), P(1, 0), P(1, 1), P(0, 1)], "fg-fill-a") + FG.poly([P(0, 0), P(2, 1), P(3, 3), P(1, 2)], "fg-fill-b") +
      arrow(...P(0, 0), ...P(2, 1), "fg-b") + arrow(...P(0, 0), ...P(1, 2), "fg-b") +
      text(P(0.5, 0.5)[0], P(0.5, 0.5)[1] + 4, "1", label("fg-ta", "middle", 13)) + text(P(1.5, 1.5)[0], P(1.5, 1.5)[1] + 4, "3", label("fg-tb", "middle", 15)) +
      text(P(2, 1)[0] + 6, P(2, 1)[1] + 14, "(2, 1)", label("fg-tb", "start", 11)) + text(P(1, 2)[0] - 6, P(1, 2)[1] - 6, "(1, 2)", label("fg-tb", "end", 11)) +
      text(330, 60, "det = 2·2 − 1·1 = 3", label("fg-tb", "start", 14)) + text(330, 90, "The unit square (area 1)", label("fg-t", "start", 11)) + text(330, 106, "becomes a parallelogram", label("fg-t", "start", 11)) + text(330, 122, "of area |det| = 3.", label("fg-t", "start", 11)) + text(330, 160, "det = 0: the parallelogram", label("fg-tm", "start", 11)) + text(330, 176, "collapses to a line.", label("fg-tm", "start", 11)),
      "The unit square mapped by the matrix two, one, one, two into a parallelogram of area three", { w: 520, h: 214 });
  })();
  const orient = (() => {
    const pair = (x, y, a, b, cls1, cls2, tag, note) => arrow(x, y, x + a[0], y - a[1], cls1) + arrow(x, y, x + b[0], y - b[1], cls2) + text(x + a[0] + 6, y - a[1] + 4, "1", label("fg-t", "start", 14)) + text(x + b[0] - 4, y - b[1] - 6, "2", label("fg-t", "middle", 14)) + text(x + 20, y + 40, tag, label("fg-ta", "middle", 14)) + text(x + 20, y + 58, note, label("fg-tm", "middle", 10));
    return FG.svg(
      text(240, 22, "The sign of the determinant is orientation", label("fg-ta", "middle", 14)) +
      pair(90, 130, [60, 0], [0, 60], "fg-a", "fg-a", "det > 0", "order 1 → 2 stays counterclockwise") + pair(330, 130, [0, 60], [60, 0], "fg-b", "fg-b", "det < 0", "order 1 → 2 is now clockwise (flipped)") +
      text(240, 232, "A reflection or a row swap flips the sign; the size |det| is still the area scale.", label("fg-t", "middle", 11)),
      "Two pairs of basis vectors, one in counterclockwise order with positive determinant and one swapped into clockwise order with negative determinant", { w: 480, h: 246 });
  })();
  FIGURES["determinants"] = [
    { section: "Key ideas", caption: "The determinant is the area (or volume) scale factor: the unit square becomes a parallelogram of area 3.", svg: areaScale },
    { section: "Worked examples", caption: "A negative determinant means the transformation flips orientation, like a mirror.", svg: orient },
  ];

  const likelihood = (() => {
    const c = chart({ x: [0, 1], y: [0, 1.15], pad: { l: 40, r: 16, t: 24, b: 40 } });
    const rel = (p) => (Math.pow(p, 7) * Math.pow(1 - p, 3)) / (Math.pow(0.7, 7) * Math.pow(0.3, 3));
    return c.wrap(c.axes({ xlabel: "p (probability of heads)", ylabel: "relative likelihood", origin: false, xticks: [[0], [0.5], [0.7], [1]], yticks: [[0.5], [1]] }) + c.curve(rel, "fg-a", { from: 0, to: 1 }) + c.line(0.7, 0, 0.7, 1, "fg-b", true) + c.point(0.7, 1) + c.point(0.5, rel(0.5)) +
      c.text(0.72, 1.07, "MLE p̂ = 0.7", label("fg-tb", "start", 12)) + c.text(0.5, rel(0.5) + 0.12, "p = 0.5: 2.3× less likely", label("fg-tm", "end", 11)) + c.text(0.02, 1.07, "7 heads in 10 tosses", label("fg-ta", "start", 12)),
      "The likelihood of the coin probability p for seven heads in ten tosses, peaking at p equals 0.7");
  })();
  const loglik = (() => {
    const c = chart({ x: [0.35, 0.95], y: [-4.2, 0.5], pad: { l: 40, r: 16, t: 24, b: 40 } });
    const l = (n) => (p) => n * (0.7 * Math.log(p / 0.7) + 0.3 * Math.log((1 - p) / 0.3));
    return c.wrap(c.axes({ xlabel: "p", ylabel: "log-likelihood (peak = 0)", origin: false, xticks: [[0.4], [0.5], [0.6], [0.7], [0.8], [0.9]], yticks: [[-3], [-2], [-1], [0]] }) + c.curve(l(10), "fg-a", { from: 0.36, to: 0.94 }) + c.curve(l(40), "fg-b", { from: 0.5, to: 0.86 }) + c.point(0.7, 0) +
      c.text(0.36, -3.6, "n = 10 (flat)", label("fg-ta", "start", 12)) + c.text(0.94, -3.9, "n = 40 (sharp)", label("fg-tb", "end", 12)),
      "Log-likelihood curves for the same proportion 0.7 with ten and with forty tosses, where the larger sample gives a sharper peak");
  })();
  FIGURES["maximum-likelihood"] = [
    { section: "Key ideas", caption: "The likelihood of the coin's p after 7 heads in 10 tosses peaks at p = 0.7.", svg: likelihood },
    { section: "Worked examples", caption: "More data makes the log-likelihood peak sharper, so the estimate is more precise (this is Fisher information).", svg: loglik },
  ];

  const narrowing = (() => {
    const c = chart({ x: [-3, 3], y: [0, 2.3], pad: { l: 40, r: 16, t: 24, b: 36 } });
    return c.wrap(c.axes({ xlabel: "sample mean minus μ", origin: false, xticks: [[-2], [-1], [0], [1], [2]], yticks: [] }) + c.curve((x) => normalPdf(x, 0, 1), "fg-a", { from: -3, to: 3 }) + c.curve((x) => normalPdf(x, 0, 0.5), "fg-b", { from: -3, to: 3 }) + c.curve((x) => normalPdf(x, 0, 0.25), "fg-c", { from: -3, to: 3 }) +
      c.text(1.1, 0.5, "n = 1 (sd σ)", label("fg-ta", "start", 12)) + c.text(0.45, 1.0, "n = 4 (sd σ/2)", label("fg-tb", "start", 12)) + c.text(0.3, 1.9, "n = 16 (sd σ/4)", label("fg-tc", "start", 12)),
      "Three normal curves for sample means with n equal to one, four and sixteen, growing narrower by a factor of the square root of n");
  })();
  const skewToNormal = (() => {
    const c = chart({ x: [0, 3], y: [0, 2.5], pad: { l: 40, r: 16, t: 24, b: 36 } });
    return c.wrap(c.axes({ xlabel: "value", origin: false, xticks: [[0], [1], [2], [3]], yticks: [] }) + c.curve((x) => Math.exp(-x), "fg-b", { from: 0, to: 3 }) + c.curve((x) => normalPdf(x, 1, 1 / Math.sqrt(30)), "fg-a", { from: 0.3, to: 1.7 }) +
      c.text(0.9, 0.9, "one observation: skewed (exponential)", label("fg-tb", "start", 12)) + c.text(1.35, 2.25, "mean of 30: nearly normal", label("fg-ta", "start", 12)),
      "A strongly skewed exponential density next to the nearly normal distribution of the mean of thirty such observations");
  })();
  FIGURES["central-limit-theorem"] = [
    { section: "Key ideas", caption: "Averaging more observations narrows the sample mean's distribution by a factor of √n.", svg: narrowing },
    { section: "Worked examples", caption: "Even a very skewed population has averages that are almost bell-shaped.", svg: skewToNormal },
  ];

  const bound = (() => {
    const c = chart({ x: [1, 30], y: [0, 1.7], pad: { l: 40, r: 16, t: 24, b: 40 } });
    return c.wrap(c.axes({ xlabel: "sample size n", ylabel: "variance (σ = 1)", origin: false, xticks: [[5], [10], [20], [30]], yticks: [[0.5], [1], [1.5]] }) + c.curve((n) => Math.PI / (2 * n), "fg-b", { from: 1.6, to: 30 }) + c.curve((n) => 1 / n, "fg-a", { from: 1.2, to: 30 }) +
      c.text(8, 0.7, "sample median: π/(2n)", label("fg-tb", "start", 12)) + c.text(8, 0.45, "sample mean: 1/n = the bound", label("fg-ta", "start", 12)) + c.text(8, 1.4, "no unbiased estimator below the bound", label("fg-tc", "start", 11)),
      "Variance against sample size for the sample mean, which sits on the Cramer-Rao bound one over n, and the sample median, which sits above it");
  })();
  const curvature = (() => {
    const c = chart({ x: [-2, 2], y: [-4.2, 0.6], pad: { l: 40, r: 16, t: 24, b: 36 } });
    return c.wrap(c.axes({ xlabel: "θ − θ̂", ylabel: "log-likelihood", origin: false, xticks: [[-1], [0], [1]], yticks: [[-3], [-2], [-1], [0]] }) + c.curve((x) => -2 * x * x, "fg-a", { from: -1.45, to: 1.45 }) + c.curve((x) => -0.5 * x * x, "fg-b", { from: -2, to: 2 }) + c.point(0, 0) +
      c.text(-1.95, 0.25, "high information: sharp", label("fg-ta", "start", 12)) + c.text(0.25, 0.25, "low information: flat", label("fg-tb", "start", 12)),
      "Two log-likelihood curves, a sharply curved one for high Fisher information and a flat one for low Fisher information");
  })();
  FIGURES["cramer-rao"] = [
    { section: "Key ideas", caption: "Fisher information is the curvature of the log-likelihood: sharper curvature means a better possible estimate.", svg: curvature },
    { section: "Worked examples", caption: "The sample mean reaches the Cramer-Rao bound for normal data; the median stays above it.", svg: bound },
  ];
})();
