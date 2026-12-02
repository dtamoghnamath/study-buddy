// Built-in topics (Mathematics, graduate, Functional analysis, part 3): the spectral theorem;
// weak topologies; distributions.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "spectral-theorem-spectrum-compact-self-adjoint-operators-functional-calculus-and-multiplication-operators",
      subject: "Mathematics",
      stage: "Graduate",
      title: "The Spectral Theorem: Spectrum, Compact Self-Adjoint Operators, Functional Calculus and Multiplication Operators",
      keywords: ["spectrum of a bounded operator versus eigenvalues", "spectral theorem for compact self adjoint operators", "spectral decomposition of a symmetric matrix with projections", "continuous functional calculus for self adjoint operators", "spectrum of the right shift is the closed unit disc", "multiplication operator has continuous spectrum", "spectral radius formula of gelfand", "spectral theorem as a multiplication operator or projection valued measure", "mercer expansion of the min kernel", "spectral mapping theorem", "resolvent set and resolvent", "point spectrum continuous spectrum residual spectrum"],
      intro: [
        "For a symmetric matrix the **spectral theorem** says that the space has an orthonormal basis of eigenvectors, so the matrix is a diagonal matrix in the right coordinates. Operators on infinite-dimensional Hilbert spaces are richer: an operator need not have any eigenvectors at all, yet a version of the same theorem still holds. The **spectrum** $\\sigma(T)$ replaces the set of eigenvalues, and diagonalization is replaced either by a (possibly infinite) sum of projections or by a **multiplication operator**.",
        "The spectral theorem is the single most important structural result for self-adjoint operators. It lets one define $f(T)$ for any function $f$ (the **functional calculus**), so one can take square roots, exponentials $e^{itT}$ and resolvents of operators, and it is the mathematical foundation of quantum mechanics, where observables are self-adjoint operators and the spectrum is the set of possible measurement outcomes.",
        "This guide defines the spectrum and its parts, works out the spectra of the shifts, proves the spectral theorem for compact self-adjoint operators, states the general version, and develops the functional calculus.",
      ],
      key: [
        "**Spectrum.** For a bounded operator $T$ on a complex Banach space, the **resolvent set** is $\\rho(T)=\\{\\lambda:T-\\lambda I\\text{ is invertible}\\}$ and the **spectrum** is $\\sigma(T)=\\mathbb C\\setminus\\rho(T)$. It is always **closed, bounded and nonempty**. Eigenvalues belong to $\\sigma(T)$, but the spectrum can be larger.",
        "**Parts of the spectrum.** $\\lambda\\in\\sigma(T)$ may be an eigenvalue (**point spectrum**, $T-\\lambda$ not injective), or $T-\\lambda$ may be injective with dense but non-closed range (**continuous spectrum**), or injective with non-dense range (**residual spectrum**). In finite dimensions only the point spectrum occurs.",
        "**The shifts.** The right shift $S$ on $\\ell^2$ has $\\sigma(S)=$ the closed unit disc $\\{|\\lambda|\\le1\\}$ and **no eigenvalues**. The left shift $S^*$ has the same spectrum, but every $|\\lambda|<1$ is an eigenvalue with eigenvector $(1,\\lambda,\\lambda^2,\\dots)\\in\\ell^2$.",
        "**Multiplication operators.** On $L^2[0,1]$, $(M_xf)(t)=tf(t)$ is bounded and self-adjoint with $\\sigma(M_x)=[0,1]$ and **no eigenvalues**: $tf(t)=\\lambda f(t)$ forces $f=0$ almost everywhere. The spectrum is purely continuous. In general $\\sigma(M_m)$ is the essential range of $m$.",
        "**Spectral radius.** $r(T)=\\max\\{|\\lambda|:\\lambda\\in\\sigma(T)\\}=\\lim_n\\|T^n\\|^{1/n}$ (Gelfand's formula). For self-adjoint $T$, $r(T)=\\|T\\|$. The spectrum of a self-adjoint operator is **real** and contained in $[m,M]$ where $m=\\inf\\langle Tx,x\\rangle$, $M=\\sup\\langle Tx,x\\rangle$ over unit vectors, with $m,M\\in\\sigma(T)$.",
        "**Spectral theorem for symmetric matrices.** If $A=A^T$ then $A=\\sum_k\\lambda_kP_k$ with orthogonal projections $P_k$ onto eigenspaces. For $A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$: eigenvalues $3,1$ with unit eigenvectors $\\frac1{\\sqrt2}(1,1)$ and $\\frac1{\\sqrt2}(1,-1)$, so $A=3P_1+1\\cdot P_2$ with $P_1=\\frac12\\begin{pmatrix}1&1\\\\1&1\\end{pmatrix}$.",
        "**Functional calculus.** $f(A)=\\sum f(\\lambda_k)P_k$. Then $e^A=e^3P_1+eP_2=\\begin{pmatrix}11.402&8.684\\\\8.684&11.402\\end{pmatrix}$ and $\\sqrt{A}=\\sqrt3P_1+P_2$. The same idea defines $f(T)$ for every self-adjoint $T$ and continuous (or Borel) $f$ on $\\sigma(T)$, with $\\sigma(f(T))=f(\\sigma(T))$ (spectral mapping).",
        "**Compact self-adjoint operators.** If $K$ is compact and self-adjoint on a Hilbert space, there is an orthonormal sequence of eigenvectors $e_n$ with real eigenvalues $\\lambda_n\\to0$ such that $Kx=\\sum\\lambda_n\\langle x,e_n\\rangle e_n$, and the $e_n$ (together with $\\ker K$) form a basis. For $Kf(x)=\\int_0^1\\min(x,y)f(y)dy$: eigenfunctions $\\sqrt2\\sin((n-\\frac12)\\pi x)$, eigenvalues $\\frac1{(n-1/2)^2\\pi^2}$, giving $\\min(x,y)=\\sum\\frac{2\\sin((n-\\frac12)\\pi x)\\sin((n-\\frac12)\\pi y)}{(n-1/2)^2\\pi^2}$; at $x=y=\\frac12$ the series sums to $0.49999995\\approx\\frac12$.",
        "**General spectral theorem.** Every self-adjoint (or normal) operator $T$ on a separable Hilbert space is unitarily equivalent to a **multiplication operator**: $T\\cong M_m$ on some $L^2(X,\\mu)$ with $m$ a real function. Equivalently there is a **projection-valued measure** $E$ on $\\mathbb R$ with $T=\\int\\lambda\\,dE(\\lambda)$; the probability of measuring a value in $B$ in state $\\psi$ is $\\langle E(B)\\psi,\\psi\\rangle$.",
      ],
      theory: [
        "**The spectrum is closed and nonempty.** Invertibility is an open condition (Neumann series), so $\\rho(T)$ is open and $\\sigma(T)$ closed; $|\\lambda|>\\|T\\|$ gives $T-\\lambda=-\\lambda(I-T/\\lambda)$ invertible, so $\\sigma(T)$ is bounded. If $\\sigma(T)$ were empty, $\\lambda\\mapsto\\varphi((T-\\lambda)^{-1})$ would be bounded and entire for every functional $\\varphi$ and tend to $0$ at infinity, hence zero by Liouville, a contradiction.",
        "**Self-adjoint spectra are real.** If $\\lambda=a+ib$ with $b\\ne0$ then $\\|(T-\\lambda)x\\|^2=\\|(T-a)x\\|^2+b^2\\|x\\|^2\\ge b^2\\|x\\|^2$, so $T-\\lambda$ is bounded below (injective with closed range); its adjoint is also injective, so the range is dense and $T-\\lambda$ is invertible.",
        "**Proof for compact self-adjoint $K\\ne0$.** Since $\\|K\\|=\\sup|\\langle Kx,x\\rangle|$ over unit vectors, pick unit $x_n$ with $\\langle Kx_n,x_n\\rangle\\to\\pm\\|K\\|$; compactness gives $Kx_n\\to y$, and one shows $\\pm\\|K\\|$ is an eigenvalue. Restrict $K$ to the orthogonal complement of that eigenvector (an invariant subspace) and repeat. Compactness forces the eigenvalues to tend to $0$ (otherwise infinitely many orthonormal eigenvectors would have $Ke_n$ without convergent subsequence).",
        "**Why shifts have no eigenvalues but a big spectrum.** If $Sx=\\lambda x$ then $0=\\lambda x_1$, $x_1=\\lambda x_2,\\dots$; for $\\lambda\\ne0$ this forces $x_1=0$ and then all $x_n=0$, and $\\lambda=0$ is impossible since $S$ is injective. For $|\\lambda|<1$, $S-\\lambda$ is injective but its range is not dense (the vector $(1,\\bar\\lambda,\\bar\\lambda^2,\\dots)$ is orthogonal to it): residual spectrum. Since $\\|S\\|=1$, $\\sigma(S)\\subseteq$ the closed disc, and it is closed so it contains the whole disc.",
        "**Functional calculus construction.** For a polynomial $p$ define $p(T)$ algebraically; for self-adjoint $T$, $\\|p(T)\\|=\\max_{\\sigma(T)}|p|$ (spectral mapping plus $r(p(T))=\\|p(T)\\|$). By Weierstrass the map extends isometrically to continuous functions on $\\sigma(T)$, giving a *-homomorphism $C(\\sigma(T))\\to B(H)$; extending to bounded Borel functions uses the Riesz representation of the functionals $f\\mapsto\\langle f(T)x,x\\rangle$ as measures, which assemble the projection-valued measure.",
      ],
      proofs: [
        "**The $2\\times2$ example.** $\\det(A-\\lambda)=(2-\\lambda)^2-1=0$ gives $\\lambda=3,1$. $A\\frac1{\\sqrt2}(1,1)=\\frac3{\\sqrt2}(1,1)$ ✓. $P_1=vv^T=\\frac12\\begin{pmatrix}1&1\\\\1&1\\end{pmatrix}$, $P_2=I-P_1=\\frac12\\begin{pmatrix}1&-1\\\\-1&1\\end{pmatrix}$, and $3P_1+P_2=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$ ✓. Then $e^A=e^3P_1+eP_2$: diagonal entries $\\frac{e^3+e}2=11.402$, off-diagonal $\\frac{e^3-e}2=8.684$.",
        "**Spectrum of $M_x$.** For $\\lambda\\in[0,1]$, $(M_x-\\lambda)^{-1}$ would be multiplication by $\\frac1{t-\\lambda}$, which is unbounded near $t=\\lambda$, so $M_x-\\lambda$ is not invertible; for $\\lambda\\notin[0,1]$ the multiplier $\\frac1{t-\\lambda}$ is bounded. So $\\sigma(M_x)=[0,1]$. An eigenfunction would satisfy $(t-\\lambda)f(t)=0$ a.e., so $f=0$ a.e.: no eigenvalues.",
        "**Spectrum of the left shift.** For $|\\lambda|<1$, $x=(1,\\lambda,\\lambda^2,\\dots)$ has $\\|x\\|^2=\\frac1{1-|\\lambda|^2}<\\infty$ and $S^*x=(\\lambda,\\lambda^2,\\dots)=\\lambda x$: an eigenvalue. So every point of the open disc is in the point spectrum of $S^*$; closedness gives the closed disc. (Note: $\\sigma(S^*)=\\overline{\\sigma(S)}$ for the adjoint.)",
        "**Mercer check.** $\\sum_{n\\ge1}\\frac{2\\sin^2((n-\\frac12)\\pi/2)}{(n-\\frac12)^2\\pi^2}$: numerically summing $200000$ terms gives $0.49999949$, converging to $\\min(\\frac12,\\frac12)=\\frac12$. At $x=y=1$: $\\sin^2((n-\\frac12)\\pi)=1$ and $\\sum\\frac2{(n-1/2)^2\\pi^2}=\\frac{2}{\\pi^2}\\cdot\\frac{\\pi^2}2=1=\\min(1,1)$ ✓ (using $\\sum\\frac1{(n-1/2)^2}=\\frac{\\pi^2}2$).",
        "**Spectral radius via powers.** For the Jordan-like nilpotent shift $N$ on $\\mathbb C^2$ ($N=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}$): $\\|N\\|=1$ but $N^2=0$, so $r(N)=\\lim\\|N^n\\|^{1/n}=0=\\max|\\sigma(N)|$. The norm exceeds the spectral radius because $N$ is not normal.",
        "**Spectral mapping.** For $A$ above, $f(x)=x^2$: $A^2=9P_1+P_2$ has spectrum $\\{9,1\\}=\\{3^2,1^2\\}=f(\\sigma(A))$ ✓; $A^2=\\begin{pmatrix}5&4\\\\4&5\\end{pmatrix}$ has eigenvalues $9,1$ ✓.",
      ],
      example: [
        "**Quantum mechanics.** An observable is a self-adjoint operator $A$; its spectrum is the set of possible measured values, and $\\langle E(B)\\psi,\\psi\\rangle$ is the probability of finding a value in $B$. The Hamiltonian's spectral decomposition gives energy levels (discrete spectrum of the hydrogen atom) and scattering states (continuous spectrum).",
        "**Differential equations.** Sturm-Liouville problems are eigenvalue problems for compact self-adjoint solution operators; the spectral theorem justifies expanding solutions in eigenfunctions (Fourier series, Bessel functions, spherical harmonics) and the heat flow $e^{-tL}$ via the functional calculus.",
        "**Data science.** Principal component analysis is the spectral theorem for the covariance matrix; spectral clustering uses the eigenvectors of a graph Laplacian; kernel methods use the Mercer expansion of a positive kernel.",
      ],
      mistakes: [
        "Thinking spectrum equals the set of eigenvalues. For the shifts and multiplication operators there are no eigenvalues (or too few).",
        "Assuming $\\|T\\|=r(T)$. This is true for normal operators but not for nilpotent matrices or the shift's non-normal relatives.",
        "Forgetting that the spectrum is over $\\mathbb C$: a real operator can have no real spectrum (rotation matrices), and the spectral theory is on complex spaces.",
        "Applying the discrete spectral decomposition to a non-compact self-adjoint operator. In general one needs integrals over a projection-valued measure.",
        "Expecting the spectrum of a compact operator to be a bounded set with accumulation anywhere but $0$: the only possible limit point is $0$, and $0$ is always in the spectrum in infinite dimensions.",
      ],
      formulas: [
        "$\\sigma(T)=\\{\\lambda:T-\\lambda\\text{ not invertible}\\}$; closed, bounded, nonempty",
        "$r(T)=\\lim\\|T^n\\|^{1/n}$; $r(T)=\\|T\\|$ if $T$ is normal",
        "compact self-adjoint: $K=\\sum\\lambda_n\\langle\\cdot,e_n\\rangle e_n$, $\\lambda_n\\to0$",
        "$f(T)=\\int f(\\lambda)\\,dE(\\lambda)$; $\\sigma(f(T))=f(\\sigma(T))$",
        "self-adjoint $\\iff T\\cong M_m$ with $m$ real on $L^2(X,\\mu)$",
      ],
      deep: {
        intro: [
          "**Unbounded self-adjoint operators.** Position, momentum and Hamiltonians are unbounded, so the theorem needs domains. Stone's theorem links self-adjoint operators $A$ with strongly continuous unitary groups $e^{itA}$, the rigorous statement that the Schrödinger equation is solved by $\\psi(t)=e^{-itH}\\psi_0$.",
          "**Essential spectrum and Weyl's theorem.** The essential spectrum (points that are not isolated eigenvalues of finite multiplicity) is stable under compact perturbations. For a Schrödinger operator $-\\Delta+V$ with $V\\to0$ at infinity, $\\sigma_{ess}=[0,\\infty)$ and the negative spectrum consists of discrete bound-state energies.",
          "**Spectral theory for normal operators and C*-algebras.** The commutative Gelfand-Naimark theorem identifies commutative C*-algebras with $C_0(X)$, giving the continuous functional calculus abstractly; the Gelfand transform diagonalizes commutative Banach algebras.",
        ],
        key: [
          "**Stone's theorem:** self-adjoint operators generate unitary groups.",
          "**Weyl's theorem:** the essential spectrum is invariant under compact perturbations.",
          "**Gelfand-Naimark:** commutative C*-algebras are $C_0(X)$.",
        ],
        example: [
          "**Momentum operator.** $P=-i\\frac d{dx}$ on $L^2(\\mathbb R)$ is unitarily equivalent (via Fourier transform) to multiplication by $\\xi$, with spectrum $\\mathbb R$ and no eigenvalues; $e^{-itP}$ is translation by $t$.",
          "**Hydrogen atom.** $-\\Delta-\\frac1{|x|}$ has discrete eigenvalues $-\\frac1{4n^2}$ and essential spectrum $[0,\\infty)$.",
          "**Compact perturbation.** Adding a finite-rank operator to $M_x$ on $L^2[0,1]$ adds at most finitely many isolated eigenvalues and leaves $[0,1]$ intact.",
        ],
        mistakes: [
          "Treating a symmetric unbounded operator as self-adjoint without checking the domain.",
          "Expecting the essential spectrum to change under compact perturbations.",
          "Assuming bound states exist for every potential.",
        ],
        formulas: [
          "Stone: $U(t)=e^{itA}$ strongly continuous unitary $\\iff A$ self-adjoint",
          "Weyl: $\\sigma_{ess}(A+K)=\\sigma_{ess}(A)$ for compact $K$",
          "Gelfand-Naimark: commutative unital C*-algebra $\\cong C(X)$",
        ],
      },
      quiz: [
        mc("Basics", "The spectrum of a bounded operator $T$ is the set of $\\lambda$ for which", "$T-\\lambda I$ is not invertible", ["$\\lambda$ is an eigenvalue only", "$\\lambda$ is real", "$\\|T\\|=\\lambda$"], "Eigenvalues are only part of it."),
        mc("Basics", "The spectrum of a bounded operator on a complex Banach space is always", "closed, bounded and nonempty", ["finite", "real", "discrete"], "Proved with Neumann series and Liouville."),
        mc("Key ideas", "The right shift on $\\ell^2$ has spectrum", "the closed unit disc, with no eigenvalues", ["$\\{0\\}$", "the unit circle only", "$[0,1]$"], "The left shift has eigenvalues $|\\lambda|<1$."),
        mc("Key ideas", "Multiplication by $t$ on $L^2[0,1]$ has", "spectrum $[0,1]$ and no eigenvalues", ["spectrum $\\{0,1\\}$", "eigenvalues $[0,1]$", "empty spectrum"], "Purely continuous spectrum."),
        mc("Worked examples", "For $A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$, the spectral decomposition is", "$3P_1+1\\cdot P_2$", ["$2P_1+P_2$", "$P_1+3P_2$", "$5P_1$"], "Eigenvalues $3$ and $1$."),
        mc("Worked examples", "For the same $A$, $e^A$ has diagonal entries about", "$11.40$", ["$e^2=7.39$", "$3.0$", "$20.1$"], "$\\frac{e^3+e}2$."),
        mc("Worked examples", "The eigenvalues of $Kf=\\int_0^1\\min(x,y)f(y)dy$ are", "$\\frac1{(n-1/2)^2\\pi^2}$", ["$\\frac1n$", "$\\frac1{n^2}$", "$n\\pi$"], "Eigenfunctions $\\sin((n-\\frac12)\\pi x)$."),
        mc("Theory and proofs", "The spectrum of a self-adjoint operator is", "real", ["the unit circle", "complex with nonzero imaginary part", "empty"], "$\\|(T-\\lambda)x\\|\\ge|\\operatorname{Im}\\lambda|\\|x\\|$."),
        mc("Theory and proofs", "A compact self-adjoint operator has eigenvalues $\\lambda_n$ that", "tend to $0$", ["tend to infinity", "are all equal", "are all positive"], "Otherwise compactness fails."),
        mc("Theory and proofs", "The spectral mapping theorem says $\\sigma(f(T))=$", "$f(\\sigma(T))$", ["$\\sigma(T)^2$", "$f(0)$", "$\\sigma(f)$"], "For continuous $f$ and self-adjoint $T$.", true),
        mc("Common mistakes", "The spectral radius equals the norm for", "normal operators", ["all operators", "nilpotent operators", "compact operators only"], "A nilpotent matrix has $r=0<\\|N\\|$."),
        mc("Common mistakes", "A real rotation matrix has", "no real spectrum (the spectrum is over $\\mathbb C$)", ["real eigenvalues", "spectrum $\\{1\\}$", "empty complex spectrum"], "Eigenvalues $e^{\\pm i\\theta}$."),
        mc("Common mistakes", "The general spectral theorem expresses a self-adjoint operator as", "a multiplication operator or an integral against a projection-valued measure", ["a finite sum of projections always", "a diagonal matrix always", "a compact operator"], "Sums suffice only in the compact case.", true),
        mc("Quick reference", "In quantum mechanics the spectrum of an observable is", "the set of possible measurement outcomes", ["its norm", "its adjoint", "its trace"], "Probabilities come from $\\langle E(B)\\psi,\\psi\\rangle$."),
        mc("Quick reference", "Gelfand's formula for the spectral radius is", "$r(T)=\\lim\\|T^n\\|^{1/n}$", ["$r(T)=\\|T\\|^2$", "$r(T)=\\|T^{-1}\\|$", "$r(T)=\\operatorname{tr}T$"], "It holds for every bounded operator."),
      ],
    },
    {
      id: "weak-topologies-weak-and-weak-star-convergence-banach-alaoglu-mazur-and-the-direct-method",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Weak Topologies: Weak and Weak-Star Convergence, Banach-Alaoglu, Mazur's Theorem and the Direct Method",
      keywords: ["weak convergence in a hilbert space orthonormal sequence tends to zero", "weak star convergence of measures and functionals", "banach alaoglu theorem unit ball weak star compact", "mazur lemma convex combinations converge in norm", "weak lower semicontinuity of the norm", "weak compactness in reflexive spaces", "direct method in the calculus of variations", "weak convergence plus norm convergence implies strong in hilbert space", "banach saks theorem cesaro means", "schur property of l1", "weak topology is not metrizable", "dirac masses converge weak star but not in norm"],
      intro: [
        "In infinite dimensions, the norm topology is often **too strong** to have the compactness one needs: the closed unit ball is never norm compact, so bounded sequences need not have convergent subsequences. The remedy is to use **weaker topologies**, which have fewer open sets and therefore more convergent sequences and more compact sets. The **weak topology** on $X$ is generated by the functionals in $X^*$, and the **weak-star topology** on $X^*$ is generated by evaluation at points of $X$.",
        "These topologies explain what happens when a sequence \"converges without converging\": the orthonormal vectors $e_n$ in $\\ell^2$ all have norm $1$ but tend to $0$ weakly, and oscillating functions $\\sin(nx)$ tend to $0$ weakly in $L^2$ though they stay at constant size. **Banach-Alaoglu** gives weak-star compactness of the dual ball, and in reflexive spaces bounded sets are weakly compact, which is the engine behind the **direct method** for existence of minimizers and solutions of PDE.",
        "This guide defines weak and weak-star convergence with examples, proves the main compactness and closure theorems, shows how weak convergence can be upgraded to strong convergence, and applies the direct method.",
      ],
      key: [
        "**Weak convergence.** $x_n\\rightharpoonup x$ in $X$ if $\\varphi(x_n)\\to\\varphi(x)$ for every $\\varphi\\in X^*$. Norm convergence implies weak convergence, but not conversely. In a Hilbert space: $x_n\\rightharpoonup x$ iff $\\langle x_n,y\\rangle\\to\\langle x,y\\rangle$ for all $y$.",
        "**Standard examples.** In $\\ell^2$, $e_n\\rightharpoonup0$ but $\\|e_n\\|=1$. In $L^2(0,\\pi)$, $\\sin(nx)\\rightharpoonup0$ (Riemann-Lebesgue) while $\\|\\sin nx\\|=\\sqrt{\\pi/2}$. Weak limits average out oscillation and concentrate mass: a weakly convergent sequence can lose norm in the limit.",
        "**Weak lower semicontinuity.** If $x_n\\rightharpoonup x$ then $\\|x\\|\\le\\liminf\\|x_n\\|$. (Pick $\\varphi$ with $\\|\\varphi\\|=1$, $\\varphi(x)=\\|x\\|$ and use $\\varphi(x_n)\\to\\varphi(x)$.) Weakly convergent sequences are bounded (uniform boundedness).",
        "**Weak plus norm gives strong in Hilbert space.** If $x_n\\rightharpoonup x$ and $\\|x_n\\|\\to\\|x\\|$ then $x_n\\to x$ in norm, since $\\|x_n-x\\|^2=\\|x_n\\|^2-2\\operatorname{Re}\\langle x_n,x\\rangle+\\|x\\|^2\\to\\|x\\|^2-2\\|x\\|^2+\\|x\\|^2=0$. The same holds in uniformly convex spaces such as $L^p$, $1<p<\\infty$.",
        "**Mazur's theorem.** A convex set is norm-closed iff it is weakly closed. So if $x_n\\rightharpoonup x$ there are **convex combinations** of the $x_n$ converging to $x$ in norm. For $e_n\\rightharpoonup0$: $\\left\\|\\frac1N\\sum_{k=1}^Ne_k\\right\\|=\\frac1{\\sqrt N}\\to0$ ($0.1$ for $N=100$), the Cesaro averages converging strongly. (Banach-Saks: some subsequence's averages always converge in norm in $\\ell^p$, $L^p$.)",
        "**Weak-star convergence.** For $\\varphi_n,\\varphi\\in X^*$: $\\varphi_n\\overset{*}\\rightharpoonup\\varphi$ if $\\varphi_n(x)\\to\\varphi(x)$ for every $x\\in X$ (pointwise convergence). The Dirac masses $\\delta_{1/n}\\overset*\\rightharpoonup\\delta_0$ in $C[0,1]^*$ (since $f(1/n)\\to f(0)$) but $\\|\\delta_{1/n}-\\delta_0\\|=2$ for every $n$: no norm convergence. Probability measures converging weakly in probability theory is weak-star convergence.",
        "**Banach-Alaoglu.** The closed unit ball of $X^*$ is compact in the weak-star topology. If $X$ is separable, it is also metrizable, so every bounded sequence in $X^*$ has a weak-star convergent subsequence. Example: bounded sequences of probability measures on $[0,1]$ have weakly convergent subsequences (Prokhorov/Helly).",
        "**Reflexive spaces.** $X$ is reflexive iff its closed unit ball is weakly compact (Kakutani). In a reflexive space (such as $\\ell^p$, $L^p$ for $1<p<\\infty$, Hilbert spaces) every bounded sequence has a weakly convergent subsequence (Eberlein-Smulian). In $L^1$ or $\\ell^\\infty$ this fails, e.g. $n\\mathbf 1_{(0,1/n)}$ has no weakly convergent subsequence in $L^1$.",
        "**The direct method.** To minimize a functional $J$ on a reflexive space: take a minimizing sequence, which is bounded if $J$ is **coercive** ($J(x)\\to\\infty$ as $\\|x\\|\\to\\infty$); extract a weakly convergent subsequence $x_n\\rightharpoonup x$; if $J$ is **weakly lower semicontinuous** (e.g. convex and continuous) then $J(x)\\le\\liminf J(x_n)=\\inf J$, so $x$ is a minimizer. Convex plus norm-continuous implies weakly l.s.c. by Mazur.",
      ],
      theory: [
        "**Definition via seminorms.** The weak topology is the coarsest topology making every $\\varphi\\in X^*$ continuous, with basic neighborhoods $\\{y:|\\varphi_i(y-x)|<\\varepsilon,\\ i=1..n\\}$. It is Hausdorff by Hahn-Banach. In infinite dimensions every weak neighborhood contains a finite-codimensional affine subspace, so it is unbounded, and the weak topology is **not metrizable**; the unit sphere is weakly dense in the unit ball.",
        "**Proof of Mazur.** If $C$ is convex and norm-closed and $x_0\\notin C$, Hahn-Banach (strict separation) gives $\\varphi$ and $\\alpha$ with $\\varphi(c)\\le\\alpha<\\varphi(x_0)$ for $c\\in C$. The set $\\{y:\\varphi(y)\\le\\alpha\\}$ is weakly closed and contains $C$ but not $x_0$, so $C$ is weakly closed.",
        "**Proof of Banach-Alaoglu.** Map the dual ball $B_{X^*}$ into $\\prod_{x\\in X}[-\\|x\\|,\\|x\\|]$ by $\\varphi\\mapsto(\\varphi(x))_x$. This is a homeomorphism onto its image (weak-star topology = product topology), the image is closed (linearity is a pointwise condition), and the product is compact by Tychonoff.",
        "**Weak and strong convergence in $\\ell^1$ (Schur).** In $\\ell^1$ weak and norm convergence of sequences coincide: a weakly convergent sequence converges in norm. So in $\\ell^1$ weak sequential convergence adds nothing new; whether weak convergence is strictly weaker than norm convergence for sequences depends on the space.",
        "**Sobolev spaces and PDE.** Existence for $-\\Delta u=f$ by the direct method: minimize $J(u)=\\frac12\\int|\\nabla u|^2-\\int fu$ on $H^1_0(\\Omega)$. $J$ is convex, continuous and coercive (Poincare inequality), $H^1_0$ is a Hilbert space (reflexive), so a minimizer exists; the Euler-Lagrange equation gives the weak form of the PDE.",
      ],
      proofs: [
        "**$e_n\\rightharpoonup0$ in $\\ell^2$.** For $y\\in\\ell^2$, $\\langle e_n,y\\rangle=y_n\\to0$ since $\\sum|y_n|^2<\\infty$. But $\\|e_n\\|=1\\not\\to0$, so $e_n$ does not converge in norm. By weak lower semicontinuity, $0=\\|0\\|\\le\\liminf\\|e_n\\|=1$ ✓.",
        "**Cesaro averages.** $\\left\\|\\frac1N\\sum_{k\\le N}e_k\\right\\|^2=\\frac1{N^2}\\cdot N=\\frac1N$, so the norm is $\\frac1{\\sqrt N}$: $0.1$ for $N=100$. The averages are convex combinations of the $e_k$ converging in norm to the weak limit $0$, as Mazur predicts.",
        "**Weak plus norm.** If $\\|x_n\\|\\to\\|x\\|$ and $x_n\\rightharpoonup x$ in a Hilbert space, $\\|x_n-x\\|^2=\\|x_n\\|^2-2\\operatorname{Re}\\langle x_n,x\\rangle+\\|x\\|^2\\to\\|x\\|^2-2\\|x\\|^2+\\|x\\|^2=0$. For $e_n$ the norms $1\\not\\to0=\\|0\\|$, consistent with no strong convergence.",
        "**Dirac masses.** For $f\\in C[0,1]$, $\\delta_{1/n}(f)=f(1/n)\\to f(0)=\\delta_0(f)$ by continuity, so $\\delta_{1/n}\\overset*\\rightharpoonup\\delta_0$. But $\\|\\delta_{1/n}-\\delta_0\\|=\\sup_{\\|f\\|\\le1}|f(1/n)-f(0)|=2$ (choose a continuous $f$ equal to $1$ at $1/n$ and $-1$ at $0$), so no norm convergence.",
        "**$\\sin(nx)\\rightharpoonup0$ in $L^2(0,\\pi)$.** For $g\\in L^2$, $\\int_0^\\pi g(x)\\sin(nx)\\,dx$ is (up to a constant) a Fourier coefficient of $g$, which tends to $0$ by Bessel's inequality. Yet $\\|\\sin nx\\|_2^2=\\frac\\pi2$ for every $n$. Oscillation cancels against any fixed function.",
        "**Direct method example.** Minimize $J(u)=\\int_0^1\\left(\\frac12u'^2-u\\right)dx$ over $H^1_0(0,1)$. Coercive by Poincare ($\\|u\\|_{L^2}\\le\\frac1\\pi\\|u'\\|_{L^2}$), convex, continuous; a minimizer exists, and its Euler-Lagrange equation $-u''=1$, $u(0)=u(1)=0$ gives $u=\\frac{x(1-x)}2$ with $J(u)=-\\frac1{24}$.",
      ],
      example: [
        "**Calculus of variations and PDE.** Existence of minimizers of energies (elasticity, minimal surfaces, harmonic maps) is proved by the direct method: coercivity gives a bounded minimizing sequence, reflexivity (or Banach-Alaoglu) a weak limit, and convexity lower semicontinuity.",
        "**Probability.** Weak convergence of probability measures (convergence in distribution, central limit theorem) is weak-star convergence in $C_b^*$; Prokhorov's theorem is a compactness criterion of Banach-Alaoglu type.",
        "**Homogenization and oscillation.** Rapidly oscillating coefficients $a(x/\\varepsilon)$ converge only weakly (to their average), which is why products of weakly convergent sequences need care: $\\sin^2(nx)\\rightharpoonup\\frac12\\ne0^2$.",
      ],
      mistakes: [
        "Believing weak convergence controls norms. Weak limits can have smaller norm, and nonlinear functions of weakly convergent sequences need not converge ($\\sin^2(nx)\\rightharpoonup\\frac12$, not $0$).",
        "Assuming bounded sequences always have weakly convergent subsequences. This needs reflexivity (or separability plus weak-star in a dual); it fails in $L^1$ and $\\ell^\\infty$.",
        "Using sequences in the weak topology of a nonseparable or non-metrizable setting where compactness does not imply sequential compactness.",
        "Confusing weak with weak-star: they coincide only for reflexive spaces.",
        "Forgetting convexity: a closed non-convex set need not be weakly closed (the unit sphere is weakly dense in the ball).",
      ],
      formulas: [
        "$x_n\\rightharpoonup x$ iff $\\varphi(x_n)\\to\\varphi(x)$ $\\forall\\varphi\\in X^*$",
        "$\\|x\\|\\le\\liminf\\|x_n\\|$ if $x_n\\rightharpoonup x$",
        "Hilbert: $x_n\\rightharpoonup x$, $\\|x_n\\|\\to\\|x\\|\\Rightarrow x_n\\to x$",
        "Mazur: convex sets are norm-closed iff weakly closed",
        "Banach-Alaoglu: $B_{X^*}$ is weak-star compact",
      ],
      deep: {
        intro: [
          "**Young measures.** For sequences that oscillate, the weak limit does not capture nonlinear quantities. The Young measure records the limiting distribution of values at each point, so $g(u_n)\\rightharpoonup\\int g\\,d\\nu_x$; it is the tool for relaxation and compensated compactness in nonlinear PDE.",
          "**Compensated compactness.** Products of weakly convergent sequences converge weakly to the product of limits when special differential constraints hold (Murat-Tartar div-curl lemma), which is how weak convergence is used in nonlinear problems.",
          "**Concentration-compactness.** Weak limits can lose mass in three ways, vanishing, dichotomy or concentration; Lions' principle classifies the possibilities and recovers compactness of minimizing sequences up to translation and dilation.",
        ],
        key: [
          "**Young measures** record oscillation lost by weak limits.",
          "**Div-curl lemma:** products of weakly convergent sequences with constraints converge.",
          "**Concentration-compactness** classifies how weakly convergent sequences lose mass.",
        ],
        example: [
          "**Young measure.** $\\sin(nx)$ has Young measure the arcsine law on $[-1,1]$ at every $x$.",
          "**Div-curl.** If $\\operatorname{div}u_n$ and $\\operatorname{curl}v_n$ are precompact in $H^{-1}$ then $u_n\\cdot v_n\\rightharpoonup u\\cdot v$.",
          "**Concentration.** $u_n(x)=n^{(d-2)/2}\\phi(nx)$ in $H^1(\\mathbb R^d)$ converges weakly to $0$ with constant norm: it concentrates.",
        ],
        mistakes: [
          "Passing the weak limit through a nonlinear function.",
          "Ignoring that bounded energy does not give compactness on unbounded domains.",
          "Applying div-curl without the compactness hypotheses.",
        ],
        formulas: [
          "Young measure: $g(u_n)\\rightharpoonup\\int g\\,d\\nu_x$",
          "div-curl: $u_n\\cdot v_n\\rightharpoonup u\\cdot v$",
          "concentration: $\\|u_n\\|$ constant, $u_n\\rightharpoonup0$",
        ],
      },
      quiz: [
        mc("Basics", "$x_n\\rightharpoonup x$ (weak convergence) means", "$\\varphi(x_n)\\to\\varphi(x)$ for every bounded functional $\\varphi$", ["$\\|x_n-x\\|\\to0$", "$x_n\\to x$ coordinatewise only", "$x_n$ is bounded"], "Norm convergence implies it, not conversely."),
        mc("Basics", "In $\\ell^2$ the orthonormal vectors $e_n$ converge weakly to", "$0$", ["$e_1$", "do not converge weakly", "$1$"], "$\\langle e_n,y\\rangle=y_n\\to0$."),
        mc("Key ideas", "Under weak convergence $x_n\\rightharpoonup x$ the norms satisfy", "$\\|x\\|\\le\\liminf\\|x_n\\|$", ["$\\|x\\|=\\lim\\|x_n\\|$", "$\\|x\\|\\ge\\limsup\\|x_n\\|$", "$\\|x_n\\|\\to0$"], "Weak lower semicontinuity."),
        mc("Key ideas", "In a Hilbert space, weak convergence together with convergence of norms implies", "norm convergence", ["nothing more", "compactness", "boundedness only"], "Expand $\\|x_n-x\\|^2$."),
        mc("Worked examples", "The Cesaro average $\\frac1N\\sum_{k\\le N}e_k$ in $\\ell^2$ has norm", "$\\frac1{\\sqrt N}$", ["$1$", "$\\frac1N$", "$N$"], "Illustrates Mazur's theorem."),
        mc("Worked examples", "In $C[0,1]^*$, the Dirac masses $\\delta_{1/n}$ converge", "weak-star to $\\delta_0$ but not in norm", ["in norm to $\\delta_0$", "to $0$", "nowhere"], "$\\|\\delta_{1/n}-\\delta_0\\|=2$."),
        mc("Worked examples", "$\\sin(nx)$ in $L^2(0,\\pi)$ converges weakly to", "$0$ (while its norm stays constant)", ["$\\sin x$", "$1$", "it diverges weakly"], "Riemann-Lebesgue."),
        mc("Theory and proofs", "Banach-Alaoglu is proved with", "Tychonoff's theorem", ["the open mapping theorem", "Fubini's theorem", "the Riesz theorem"], "The dual ball sits in a product of compact intervals."),
        mc("Theory and proofs", "Mazur's theorem says a convex set is norm closed if and only if it is", "weakly closed", ["weakly compact", "open", "bounded"], "Via separation."),
        mc("Theory and proofs", "A reflexive Banach space has the property that", "bounded sequences have weakly convergent subsequences", ["bounded sequences converge", "the dual ball is norm compact", "weak and norm topologies agree"], "Eberlein-Smulian.", true),
        mc("Common mistakes", "The weak topology on an infinite-dimensional space is", "not metrizable", ["metrizable", "discrete", "the same as the norm topology"], "Weak neighborhoods are unbounded."),
        mc("Common mistakes", "For nonlinear functions, weak convergence", "does not commute with the function ($\\sin^2(nx)\\rightharpoonup\\frac12$)", ["always commutes", "is irrelevant", "implies norm convergence"], "Weak limits average oscillation."),
        mc("Common mistakes", "Bounded sequences in $L^1$", "need not have weakly convergent subsequences", ["always do", "converge in norm", "are compact"], "$n\\mathbf 1_{(0,1/n)}$.", true),
        mc("Quick reference", "The direct method needs a functional that is coercive and", "weakly lower semicontinuous (e.g. convex and continuous)", ["bounded above", "linear", "compact"], "Then a minimizer exists in a reflexive space."),
        mc("Quick reference", "Weak and weak-star convergence coincide in", "reflexive spaces", ["all spaces", "$c_0$", "$L^1$"], "Because $X^{\\ast\\ast}=X$."),
      ],
    },
    {
      id: "distributions-test-functions-weak-derivatives-fundamental-solutions-fourier-transform-and-sobolev-spaces",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Distributions: Test Functions, Weak Derivatives, Fundamental Solutions, the Fourier Transform and Sobolev Spaces",
      keywords: ["distribution theory test functions and the dirac delta", "distributional derivative of the heaviside step function", "derivative of absolute value is sign and second derivative is two delta", "fundamental solution of the laplacian and green function", "principal value distribution of one over x", "weak derivative and sobolev space h1", "tempered distributions and the fourier transform of delta", "mollifiers approximate identity and smooth approximation", "schwartz space and tempered distributions", "convolution of a distribution with a test function", "bump function compact support smooth", "sobolev embedding and h1 functions in one dimension"],
      intro: [
        "Functions like the step function have no derivative at the jump, and the **Dirac delta** is supposed to be \"infinite at $0$ and zero elsewhere\" with total mass $1$, which is not a function at all. Physicists and engineers used such objects freely long before they were justified. **Distribution theory**, due to Laurent Schwartz, makes them rigorous by changing the viewpoint: instead of evaluating a function at points, we **test it against smooth functions** with compact support, and a distribution is a continuous linear functional on these test functions.",
        "This idea gives meaning to the derivative of **every** distribution: $\\langle T',\\varphi\\rangle=-\\langle T,\\varphi'\\rangle$, defined by integration by parts. So every locally integrable function is infinitely differentiable in the distributional sense, the step function has derivative $\\delta$, and differential equations can be solved with **fundamental solutions**, the response to a delta. Distributions also provide the right setting for the **Fourier transform** of functions like constants and for **Sobolev spaces**, the natural function spaces for partial differential equations.",
        "This guide defines test functions and distributions, computes distributional derivatives of familiar functions, develops fundamental solutions, extends the Fourier transform, and introduces Sobolev spaces.",
      ],
      key: [
        "**Test functions.** $\\mathcal D(\\Omega)=C_c^\\infty(\\Omega)$, smooth functions with compact support. The standard bump $\\varphi(x)=\\exp\\left(-\\frac1{1-x^2}\\right)$ for $|x|<1$ and $0$ otherwise is smooth, supported on $[-1,1]$, with $\\int\\varphi\\approx0.444$. Convergence $\\varphi_n\\to\\varphi$ in $\\mathcal D$ means supports in a fixed compact set and uniform convergence of all derivatives.",
        "**Distributions.** A distribution is a continuous linear functional $T:\\mathcal D\\to\\mathbb C$, written $\\langle T,\\varphi\\rangle$; the space is $\\mathcal D'$. Examples: each locally integrable $f$ gives $\\langle T_f,\\varphi\\rangle=\\int f\\varphi$; the Dirac delta $\\langle\\delta_a,\\varphi\\rangle=\\varphi(a)$ (not a function); the principal value $\\langle\\mathrm{PV}\\frac1x,\\varphi\\rangle=\\lim_{\\varepsilon\\to0}\\int_{|x|>\\varepsilon}\\frac{\\varphi(x)}xdx$.",
        "**Derivative.** $\\langle T',\\varphi\\rangle=-\\langle T,\\varphi'\\rangle$ (integration by parts with no boundary terms because $\\varphi$ has compact support). Every distribution has distributional derivatives of all orders, and differentiation is continuous. Multiplication by smooth functions and sums are also defined.",
        "**Heaviside and delta.** For the step function $H=\\mathbf 1_{x>0}$: $\\langle H',\\varphi\\rangle=-\\int_0^\\infty\\varphi'\\,dx=\\varphi(0)$, so $H'=\\delta$. And $\\delta'$ acts by $\\langle\\delta',\\varphi\\rangle=-\\varphi'(0)$.",
        "**Absolute value.** $|x|'=\\operatorname{sgn}x$ and $|x|''=2\\delta$ in the sense of distributions: $\\langle|x|'',\\varphi\\rangle=\\int|x|\\varphi''=\\varphi(0)+\\varphi(0)=2\\varphi(0)$. Hence $u(x)=\\frac{|x|}2$ solves $u''=\\delta$: it is a **fundamental solution** of $\\frac{d^2}{dx^2}$. And $(\\ln|x|)'=\\mathrm{PV}\\frac1x$.",
        "**Fundamental solutions.** $E$ is a fundamental solution of a linear differential operator $L$ if $LE=\\delta$. Then $u=E*f$ solves $Lu=f$. For the Laplacian in $\\mathbb R^3$, $E(x)=-\\frac1{4\\pi|x|}$ (the Newtonian/Coulomb potential: $\\Delta E=\\delta$); in $\\mathbb R^2$, $E=\\frac1{2\\pi}\\ln|x|$. For $-u''+u=\\delta$, $E=\\frac12e^{-|x|}$.",
        "**Approximate identities.** Mollifiers $\\rho_\\varepsilon(x)=\\varepsilon^{-n}\\rho(x/\\varepsilon)$ ($\\rho\\ge0$ smooth, $\\int\\rho=1$) satisfy $\\rho_\\varepsilon\\to\\delta$ in $\\mathcal D'$, and $\\rho_\\varepsilon*f\\to f$. For the Gaussian $g_\\varepsilon$ of variance $\\varepsilon^2$ and $\\varphi=\\cos x$: $\\langle g_\\varepsilon,\\varphi\\rangle=e^{-\\varepsilon^2/2}$ ($0.99501$ at $\\varepsilon=0.1$) $\\to\\varphi(0)=1$.",
        "**Fourier transform.** On the Schwartz space $\\mathcal S$ of rapidly decreasing functions $\\hat f(\\xi)=\\int f(x)e^{-ix\\xi}dx$ is an isomorphism, and it extends by duality to **tempered distributions** $\\mathcal S'$: $\\langle\\hat T,\\varphi\\rangle=\\langle T,\\hat\\varphi\\rangle$. Then $\\hat\\delta=1$, $\\hat1=2\\pi\\delta$, $\\widehat{e^{ia x}}=2\\pi\\delta_a$ and $\\widehat{T'}=i\\xi\\hat T$: differentiation becomes multiplication, so constant-coefficient PDEs become algebra.",
        "**Sobolev spaces.** $H^1(\\Omega)=\\{u\\in L^2:\\ u'\\in L^2\\text{ in the distributional sense}\\}$ with $\\|u\\|_{H^1}^2=\\|u\\|_2^2+\\|u'\\|_2^2$, a Hilbert space; $W^{k,p}$ is the analogue with $L^p$ and $k$ derivatives. $|x|\\in H^1(-1,1)$ (its weak derivative $\\operatorname{sgn}x$ is bounded) but the step function is not (its derivative is $\\delta\\notin L^2$). In one dimension $H^1$ functions are continuous (indeed absolutely continuous).",
      ],
      theory: [
        "**Why the definition is consistent.** If $f\\in C^1$ then $\\int f'\\varphi=-\\int f\\varphi'$ by integration by parts (the boundary terms vanish since $\\varphi$ has compact support), so $T_{f'}=(T_f)'$: the distributional derivative extends the classical one. Equality of locally integrable functions as distributions means equality almost everywhere (the du Bois-Reymond lemma).",
        "**Structure of distributions.** On a compact set every distribution is a finite-order derivative of a continuous function: locally $T=D^\\alpha f$ with $f$ continuous. Distributions supported at a point are finite combinations of derivatives of $\\delta$. Distributions with $T'=0$ on an interval are constants.",
        "**Convolution and regularization.** For $T\\in\\mathcal D'$ and $\\varphi\\in\\mathcal D$, $T*\\varphi$ is a $C^\\infty$ function, and $T*\\rho_\\varepsilon\\to T$ in $\\mathcal D'$; so smooth functions are dense in $\\mathcal D'$, and approximation arguments reduce statements about distributions to smooth functions.",
        "**Fundamental solutions give solutions.** If $LE=\\delta$ and $f$ has compact support then $L(E*f)=\\delta*f=f$. Existence for all constant-coefficient operators is the Malgrange-Ehrenpreis theorem, and elliptic operators have fundamental solutions smooth away from the origin (hypoellipticity).",
        "**Sobolev embedding.** In dimension $n$, $H^k(\\mathbb R^n)\\subset C^m$ when $k>m+\\frac n2$; in one dimension $H^1\\subset C^{0,1/2}$ since $|u(x)-u(y)|\\le\\int_y^x|u'|\\le|x-y|^{1/2}\\|u'\\|_2$ (Cauchy-Schwarz). This is why $H^1$ is the right space for ODEs, and why in higher dimensions more derivatives are needed for pointwise values.",
      ],
      proofs: [
        "**$H'=\\delta$.** $\\langle H',\\varphi\\rangle=-\\langle H,\\varphi'\\rangle=-\\int_0^\\infty\\varphi'(x)dx=-[\\varphi(\\infty)-\\varphi(0)]=\\varphi(0)=\\langle\\delta,\\varphi\\rangle$.",
        "**$|x|''=2\\delta$.** $\\langle|x|'',\\varphi\\rangle=\\int|x|\\varphi''dx=\\int_0^\\infty x\\varphi''-\\int_{-\\infty}^0x\\varphi''$. Integrate by parts: $\\int_0^\\infty x\\varphi''=[x\\varphi']_0^\\infty-\\int_0^\\infty\\varphi'=0+\\varphi(0)$ and $-\\int_{-\\infty}^0x\\varphi''=-[x\\varphi']_{-\\infty}^0+\\int_{-\\infty}^0\\varphi'=\\varphi(0)$. Total $2\\varphi(0)$, so $|x|''=2\\delta$ and $E=\\frac{|x|}2$ has $E''=\\delta$.",
        "**Fundamental solution of $-u''+u=\\delta$.** $E=\\frac12e^{-|x|}$: away from $0$, $E''=E$; at $0$ the derivative jumps from $+\\frac12$ to $-\\frac12$, a jump of $-1$, so $E''=E-\\delta$ i.e. $-E''+E=\\delta$ ✓. The solution of $-u''+u=f$ is $u=E*f=\\frac12\\int e^{-|x-y|}f(y)dy$.",
        "**The Gaussian approximate identity.** $\\langle g_\\varepsilon,\\cos\\rangle=\\int\\frac{e^{-x^2/2\\varepsilon^2}}{\\varepsilon\\sqrt{2\\pi}}\\cos x\\,dx=e^{-\\varepsilon^2/2}$ (the characteristic function of a normal law). For $\\varepsilon=0.1$ this is $e^{-0.005}=0.99501$ and tends to $1=\\cos0$.",
        "**Principal value pairing.** For $\\varphi(x)=xe^{-x^2}$ (a Schwartz function, with $\\varphi/x=e^{-x^2}$ having no singularity): $\\langle\\mathrm{PV}\\frac1x,\\varphi\\rangle=\\int e^{-x^2}dx=\\sqrt\\pi=1.7725$. The pairing of $\\mathrm{PV}\\frac1x$ with an even test function is $0$ by symmetry, and the formula $\\int_0^\\infty\\frac{\\varphi(x)-\\varphi(-x)}xdx$ is finite for every smooth $\\varphi$.",
        "**$|x|\\in H^1$ but the step is not.** $|x|$ has weak derivative $\\operatorname{sgn}x$ with $\\|\\operatorname{sgn}\\|_{L^2(-1,1)}^2=2<\\infty$. For the step function $H$, $H'=\\delta$ is not in $L^2$ (it is not even a function), so $H\\notin H^1$; indeed $H$ is not continuous, which no $H^1$ function in one dimension can fail to be.",
      ],
      example: [
        "**Physics and engineering.** The Dirac delta models a point charge, an impulse or a sample; Green's functions (fundamental solutions) give the response of a linear system to a point source, and the solution to any source is a convolution. The Coulomb potential $-\\frac1{4\\pi|x|}$ is the fundamental solution of the Laplacian.",
        "**Partial differential equations.** The finite element method uses the weak (variational) form in Sobolev spaces; the existence theory for elliptic, parabolic and hyperbolic equations (Lax-Milgram, Galerkin) is formulated for weak solutions in $H^1$, and regularity theory shows when they are smooth.",
        "**Signal processing and Fourier analysis.** The Fourier transform of a pure tone $e^{iax}$ is $2\\pi\\delta_a$, and sampling is multiplication by a Dirac comb; the Poisson summation formula is the statement that the Fourier transform of a Dirac comb is a Dirac comb.",
      ],
      mistakes: [
        "Treating $\\delta$ as a function with $\\delta(0)=\\infty$. It is a functional; products such as $\\delta^2$ are undefined.",
        "Forgetting the minus sign in $\\langle T',\\varphi\\rangle=-\\langle T,\\varphi'\\rangle$ (it comes from integration by parts).",
        "Multiplying two distributions. Products are defined only in special cases (smooth times distribution).",
        "Confusing a pointwise derivative with a weak one: the step function has pointwise derivative $0$ almost everywhere but distributional derivative $\\delta$.",
        "Assuming every $L^2$ function with a weak derivative in $L^2$ is smooth. $H^1$ functions are only absolutely continuous in 1D and need not be continuous in higher dimensions.",
      ],
      formulas: [
        "$\\langle T_f,\\varphi\\rangle=\\int f\\varphi$; $\\langle\\delta_a,\\varphi\\rangle=\\varphi(a)$",
        "$\\langle T',\\varphi\\rangle=-\\langle T,\\varphi'\\rangle$; $H'=\\delta$, $|x|''=2\\delta$",
        "$LE=\\delta\\Rightarrow L(E*f)=f$; $\\Delta\\left(-\\frac1{4\\pi|x|}\\right)=\\delta$ in $\\mathbb R^3$",
        "$\\hat\\delta=1$, $\\hat1=2\\pi\\delta$, $\\widehat{T'}=i\\xi\\hat T$",
        "$H^1=\\{u\\in L^2:u'\\in L^2\\}$, $\\|u\\|_{H^1}^2=\\|u\\|_2^2+\\|u'\\|_2^2$",
      ],
      deep: {
        intro: [
          "**Wave fronts and microlocal analysis.** The singular support of a distribution tells where it fails to be smooth; the wave-front set records the directions of oscillation causing the singularity. It controls which products and pullbacks of distributions make sense and describes propagation of singularities for PDE.",
          "**Hyperfunctions and ultradistributions.** Larger spaces of generalized functions (boundary values of analytic functions) allow more singular objects; Schwartz distributions are the right setting for linear PDE with polynomial growth, while nonlinear problems need other frameworks such as Colombeau algebras.",
          "**Fractional Sobolev spaces.** Via the Fourier transform one defines $H^s(\\mathbb R^n)=\\{u:(1+|\\xi|^2)^{s/2}\\hat u\\in L^2\\}$ for real $s$, including negative $s$ (duals) and the trace spaces $H^{s}(\\partial\\Omega)$; $\\delta\\in H^{s}$ exactly for $s<-\\frac n2$.",
        ],
        key: [
          "**Wave-front sets** describe singularities and where products are defined.",
          "**Colombeau algebras** try to multiply distributions at the cost of other properties.",
          "**Fractional Sobolev spaces** $H^s$ are defined by weighted $L^2$ norms of $\\hat u$.",
        ],
        example: [
          "**Singular support.** $\\mathrm{PV}\\frac1x$ is smooth away from $0$, with singular support $\\{0\\}$.",
          "**Delta in a Sobolev scale.** In $\\mathbb R$, $\\delta\\in H^s$ iff $s<-\\frac12$.",
          "**Embedding.** $H^s(\\mathbb R^n)\\subset C^0$ when $s>\\frac n2$, so in $\\mathbb R^3$ you need $s>\\frac32$.",
        ],
        mistakes: [
          "Expecting $\\delta^2$ or $\\delta\\cdot\\mathrm{PV}\\frac1x$ to be defined.",
          "Assuming Sobolev embeddings are dimension-independent.",
          "Using $H^s$ with the wrong sign of $s$ for dual spaces.",
        ],
        formulas: [
          "$H^s=\\{u:(1+|\\xi|^2)^{s/2}\\hat u\\in L^2\\}$",
          "$\\delta\\in H^s(\\mathbb R^n)\\iff s<-\\frac n2$",
          "$H^s(\\mathbb R^n)\\subset C^0\\iff s>\\frac n2$",
        ],
      },
      quiz: [
        mc("Basics", "A distribution is", "a continuous linear functional on smooth compactly supported functions", ["a measurable function", "a probability measure only", "a bounded sequence"], "Test functions are $C_c^\\infty$."),
        mc("Basics", "The distributional derivative is defined by", "$\\langle T',\\varphi\\rangle=-\\langle T,\\varphi'\\rangle$", ["$\\langle T',\\varphi\\rangle=\\langle T,\\varphi'\\rangle$", "$\\langle T,\\varphi\\rangle'$", "$T'(x)=\\lim\\frac{T(x+h)-T(x)}h$"], "Integration by parts."),
        mc("Key ideas", "The distributional derivative of the Heaviside step function is", "the Dirac delta", ["$0$", "$1$", "$\\operatorname{sgn}x$"], "$-\\int_0^\\infty\\varphi'=\\varphi(0)$."),
        mc("Key ideas", "$|x|''$ in the sense of distributions equals", "$2\\delta$", ["$\\delta$", "$0$", "$\\operatorname{sgn}x$"], "So $|x|/2$ is a fundamental solution of $d^2/dx^2$."),
        mc("Worked examples", "A fundamental solution of $-u''+u=\\delta$ is", "$\\frac12e^{-|x|}$", ["$\\frac12e^{|x|}$", "$e^{-x^2}$", "$\\operatorname{sgn}(x)$"], "The derivative jumps by $-1$ at $0$."),
        mc("Worked examples", "The Coulomb potential $-\\frac1{4\\pi|x|}$ satisfies, in $\\mathbb R^3$,", "$\\Delta E=\\delta$", ["$\\Delta E=0$ everywhere", "$\\Delta E=1$", "$\\Delta E=\\delta'$"], "The fundamental solution of the Laplacian."),
        mc("Worked examples", "The Fourier transform of $\\delta$ is", "the constant $1$", ["$\\delta$", "$2\\pi\\delta$", "$0$"], "$\\langle\\hat\\delta,\\varphi\\rangle=\\hat\\varphi(0)=\\int\\varphi$."),
        mc("Theory and proofs", "The distributional derivative extends the classical derivative because", "integration by parts holds with no boundary terms for compactly supported $\\varphi$", ["$\\delta$ is smooth", "every function is $C^1$", "test functions are analytic"], "$\\int f'\\varphi=-\\int f\\varphi'$."),
        mc("Theory and proofs", "If $LE=\\delta$ then $u=E*f$ satisfies", "$Lu=f$", ["$Lu=\\delta$", "$Lu=0$", "$Lu=E$"], "$L(E*f)=\\delta*f=f$."),
        mc("Theory and proofs", "In one dimension, $H^1$ functions are", "continuous (Hölder $\\frac12$)", ["discontinuous in general", "analytic", "bounded variation only"], "$|u(x)-u(y)|\\le|x-y|^{1/2}\\|u'\\|_2$.", true),
        mc("Common mistakes", "The step function belongs to $H^1(-1,1)$", "no, since its weak derivative $\\delta$ is not in $L^2$", ["yes, its derivative is $0$ a.e.", "yes, it is bounded", "only if it is smoothed"], "The pointwise derivative is misleading."),
        mc("Common mistakes", "The delta 'function' is best described as", "a functional that evaluates test functions at $0$", ["a function infinite at $0$", "a smooth bump", "a measure that is a function"], "$\\langle\\delta,\\varphi\\rangle=\\varphi(0)$."),
        mc("Common mistakes", "Products of two arbitrary distributions are", "not defined in general", ["always defined", "defined as pointwise products", "defined as convolutions"], "$\\delta^2$ is meaningless.", true),
        mc("Quick reference", "Under the Fourier transform, differentiation becomes", "multiplication by $i\\xi$", ["convolution", "division by $\\xi$", "translation"], "$\\widehat{T'}=i\\xi\\hat T$."),
        mc("Quick reference", "Mollifiers $\\rho_\\varepsilon*f$ converge to $f$ because", "$\\rho_\\varepsilon\\to\\delta$ (an approximate identity)", ["$f$ is smooth", "$\\rho_\\varepsilon$ is bounded", "$\\varepsilon\\to\\infty$"], "Convolution with $\\delta$ is the identity."),
      ],
    },
  );

  // ---- Spectral theorem: the spectrum of a multiplication operator; the right shift spectrum disc. ----
  const spectrumDisc = (() => {
    const cx = 120; const cy = 80; const r = 46;
    let inner = text(240, 14, "spectra: shifts have a disc, multiplication has an interval", label("fg-ta", "middle", 12));
    inner += line(cx - r - 14, cy, cx + r + 14, cy, "fg-axis") + line(cx, cy - r - 10, cx, cy + r + 10, "fg-axis");
    inner += circle(cx, cy, r, "fg-fill-a") + circle(cx, cy, 2.5, "fg-fill-b");
    inner += text(cx, cy + r + 22, "right shift: closed unit disc", label("fg-ta", "middle", 10)) + text(cx, cy + r + 36, "no eigenvalues (left shift: |z| < 1)", label("fg-tm", "middle", 9));
    const ox = 280; const oy = 70; const sc = 120;
    inner += line(ox - 10, oy, ox + sc + 40, oy, "fg-axis") + rect(ox, oy - 4, sc, 8, "fg-fill-b", 2);
    inner += text(ox, oy + 22, "0", label("fg-tm", "middle", 10)) + text(ox + sc, oy + 22, "1", label("fg-tm", "middle", 10));
    inner += text(ox + sc / 2, oy - 18, "M_t on L2[0,1]: spectrum [0, 1]", label("fg-tb", "middle", 10)) + text(ox + sc / 2, oy + 40, "no eigenvalues: continuous spectrum", label("fg-tc", "middle", 10));
    inner += circle(ox + 20, oy + 84, 3, "fg-fill-c") + circle(ox + 60, oy + 84, 3, "fg-fill-c") + circle(ox + 90, oy + 84, 3, "fg-fill-c") + text(ox - 20, oy + 102, "compact: eigenvalues -> 0", label("fg-tc", "start", 10));
    return FG.svg(inner, "On the left the closed unit disc in the complex plane as the spectrum of the right shift on l2, which has no eigenvalues; on the right the interval from 0 to 1 as the spectrum of multiplication by t on L2 of 0 to 1, also with no eigenvalues, and below it a few discrete eigenvalue dots accumulating at 0 for a compact operator", { w: 480, h: 176 });
  })();
  const minKernel = (() => {
    const ox = 60; const oy = 138; const sc = 110;
    let inner = text(240, 14, "min(x, y) at y = 1/2 as a sum of eigenfunctions", label("fg-ta", "middle", 12));
    inner += line(ox, oy, ox + sc + 14, oy, "fg-axis") + line(ox, oy, ox, oy - sc * 0.7 - 8, "fg-axis");
    const K = (x, N) => { let s = 0; for (let n = 1; n <= N; n += 1) { s += (2 * Math.sin((n - 0.5) * Math.PI * x) * Math.sin((n - 0.5) * Math.PI * 0.5)) / ((n - 0.5) ** 2 * Math.PI ** 2); } return s; };
    let target = ""; let one = ""; let three = "";
    for (let x = 0; x <= 1.0001; x += 0.01) { const cmd = x === 0 ? "M" : "L"; target += `${cmd}${FG.n(ox + x * sc)},${FG.n(oy - Math.min(x, 0.5) * sc)} `; one += `${cmd}${FG.n(ox + x * sc)},${FG.n(oy - K(x, 1) * sc)} `; three += `${cmd}${FG.n(ox + x * sc)},${FG.n(oy - K(x, 3) * sc)} `; }
    inner += path(target, "fg-c") + path(one, "fg-b") + path(three, "fg-a");
    inner += text(ox + sc, oy + 14, "x = 1", label("fg-tm", "middle", 10)) + text(ox + sc / 2, oy + 28, "x", label("fg-tm", "middle", 10));
    inner += text(370, 56, "green: min(x, 1/2)", label("fg-tc", "middle", 10)) + text(370, 72, "orange: 1 eigenfunction", label("fg-tb", "middle", 10)) + text(370, 88, "blue: 3 eigenfunctions", label("fg-ta", "middle", 10)) + text(370, 114, "eigenvalues 1/((n-1/2)^2 pi^2)", label("fg-t", "middle", 9)) + text(370, 130, "decay like 1/n^2 (compact)", label("fg-t", "middle", 9));
    return FG.svg(inner, "The function minimum of x and one half, a tent that rises to one half and stays flat, compared with its eigenfunction expansion truncated to one term and three terms from the compact self-adjoint integral operator with kernel min of x and y; three terms already follow the tent closely, since the eigenvalues decay like one over n squared", { w: 480, h: 176 });
  })();
  FIGURES["spectral-theorem-spectrum-compact-self-adjoint-operators-functional-calculus-and-multiplication-operators"] = [
    { section: "Key ideas", caption: "The spectrum can be a disc or an interval even when there are no eigenvalues at all.", svg: spectrumDisc },
    { section: "Worked examples", caption: "Three eigenfunctions already reproduce the kernel min(x, 1/2) closely.", svg: minKernel },
  ];

  // ---- Weak topologies: the weakly null oscillation; the Cesaro averages. ----
  const oscillation = (() => {
    const ox = 50; const oy = 96; const sx = 150;
    let inner = text(240, 14, "sin(nx) -> 0 weakly in L2: constant size, cancelling against any g", label("fg-ta", "middle", 12));
    inner += line(ox, oy, ox + sx + 6, oy, "fg-axis");
    [[1, "fg-a"], [5, "fg-b"], [20, "fg-c"]].forEach(([n, k]) => { let d = ""; for (let i = 0; i <= 300; i += 1) { const x = (i / 300) * Math.PI; d += `${i === 0 ? "M" : "L"}${FG.n(ox + (i / 300) * sx)},${FG.n(oy - 30 * Math.sin(n * x) * (n === 1 ? 1 : 1))} `; } inner += path(d, k); });
    inner += text(ox + sx / 2, oy + 54, "n = 1, 5, 20", label("fg-tm", "middle", 10));
    inner += text(350, 50, "||sin nx|| = sqrt(pi/2)", label("fg-ta", "middle", 10)) + text(350, 64, "for every n", label("fg-ta", "middle", 10)) + text(350, 90, "integral of g sin(nx)", label("fg-t", "middle", 10)) + text(350, 104, "-> 0 for every fixed g", label("fg-tb", "middle", 10)) + text(350, 130, "so the weak limit is 0", label("fg-tc", "middle", 10)) + text(350, 144, "though the norm stays put", label("fg-tc", "middle", 10));
    return FG.svg(inner, "Three sine waves sin x, sin 5x and sin 20x on the interval from 0 to pi: all have the same size in L2 but oscillate faster and faster, so their integrals against any fixed function tend to 0; they converge weakly to 0 without converging in norm", { w: 480, h: 176 });
  })();
  const cesaro = (() => {
    const ox = 60; const oy = 138; const sx = 2.8; const sy = 100;
    let d = ""; for (let n = 1; n <= 100; n += 1) { d += `${n === 1 ? "M" : "L"}${FG.n(ox + n * sx)},${FG.n(oy - (1 / Math.sqrt(n)) * sy)} `; }
    let inner = text(240, 14, "e_n -> 0 weakly, yet averages go to 0 in norm: 1/sqrt(N)", label("fg-ta", "middle", 12));
    inner += line(ox, oy, ox + 104 * sx, oy, "fg-axis") + line(ox, oy, ox, oy - sy - 8, "fg-axis") + line(ox, oy - sy, ox + 100 * sx, oy - sy, "fg-c", true);
    inner += path(d, "fg-a");
    [[1, 1], [4, 0.5], [25, 0.2], [100, 0.1]].forEach(([n, v]) => { inner += circle(ox + n * sx, oy - v * sy, 3.5, "fg-fill-b") + text(ox + n * sx + 6, oy - v * sy - 6, `N=${n}: ${v}`, label("fg-tb", "start", 9)); });
    inner += text(ox - 6, oy - sy + 4, "1", label("fg-tm", "end", 10)) + text(ox + 50 * sx, oy + 14, "N", label("fg-tm", "middle", 10));
    inner += text(428, 80, "norm of each e_k", label("fg-tc", "middle", 10)) + text(428, 94, "stays 1 (dashed)", label("fg-tc", "middle", 10)) + text(428, 120, "Mazur: convex", label("fg-t", "middle", 10)) + text(428, 134, "combinations win", label("fg-t", "middle", 10));
    return FG.svg(inner, "A decaying curve of the norm of the Cesaro average of the first N orthonormal vectors, equal to one over the square root of N, with points N equals 1, 4, 25 and 100 giving norms 1, 0.5, 0.2 and 0.1, while a dashed line at 1 marks the constant norm of each vector; weak convergence turns into norm convergence after averaging, as Mazur's theorem says", { w: 480, h: 176 });
  })();
  FIGURES["weak-topologies-weak-and-weak-star-convergence-banach-alaoglu-mazur-and-the-direct-method"] = [
    { section: "Key ideas", caption: "Oscillating functions keep their size but vanish against every fixed test function.", svg: oscillation },
    { section: "Worked examples", caption: "Averaging a weakly null sequence gives norm convergence at rate 1 over the square root of N.", svg: cesaro },
  ];

  // ---- Distributions: the bump function; |x| and its derivatives. ----
  const bump = (() => {
    const ox = 190; const oy = 130; const sx = 70; const sy = 190;
    let d = "";
    for (let x = -1; x <= 1.0001; x += 0.01) { const v = Math.abs(x) >= 1 ? 0 : Math.exp(-1 / (1 - x * x)); d += `${x === -1 ? "M" : "L"}${FG.n(ox + x * sx)},${FG.n(oy - v * sy)} `; }
    let inner = text(240, 14, "a test function: smooth with compact support", label("fg-ta", "middle", 12));
    inner += line(ox - 100, oy, ox + 100, oy, "fg-axis") + line(ox - 110, oy, ox - sx, oy, "fg-a") + path(d, "fg-a") + line(ox + sx, oy, ox + 110, oy, "fg-a");
    inner += text(ox - sx, oy + 14, "-1", label("fg-tm", "middle", 10)) + text(ox + sx, oy + 14, "1", label("fg-tm", "middle", 10)) + text(ox, oy + 14, "0", label("fg-tm", "middle", 10));
    inner += text(400, 60, "phi(x) = exp(-1/(1 - x^2))", label("fg-t", "middle", 10)) + text(400, 76, "for |x| < 1, else 0", label("fg-t", "middle", 10)) + text(400, 100, "all derivatives exist,", label("fg-tb", "middle", 10)) + text(400, 114, "all vanish at x = +-1", label("fg-tb", "middle", 10)) + text(400, 136, "integral = 0.444", label("fg-tc", "middle", 10));
    return FG.svg(inner, "The standard bump function exp of minus 1 over 1 minus x squared on the interval from minus 1 to 1 and zero outside: a smooth hill with maximum about 0.37 at 0, all derivatives vanishing at the endpoints, the typical test function in distribution theory with integral 0.444", { w: 480, h: 176 });
  })();
  const absDerivatives = (() => {
    const ox = 80; const w = 100;
    let inner = text(240, 14, "derivatives of |x|: sign, then 2 delta", label("fg-ta", "middle", 12));
    const panel = (cx, title) => line(cx - w / 2 - 6, 104, cx + w / 2 + 6, 104, "fg-axis") + line(cx, 34, cx, 150, "fg-axis") + text(cx, 28, title, label("fg-tb", "middle", 11));
    inner += panel(90, "|x|") + path("M40,54 L90,104 L140,54", "fg-a");
    inner += panel(240, "derivative: sgn x") + line(190, 134, 240, 134, "fg-b") + line(240, 74, 290, 74, "fg-b") + circle(240, 74, 3, "fg-fill-b") + circle(240, 134, 3, "fg-fill-b");
    inner += panel(390, "second derivative") + arrow(390, 104, 390, 50, "fg-c") + text(402, 58, "2 delta", label("fg-tc", "start", 11));
    inner += text(240, 168, "pairing: integral of |x| phi'' = 2 phi(0)", label("fg-t", "middle", 10));
    return FG.svg(inner, "Three panels: the graph of absolute value of x as a V shape; its distributional derivative the sign function, minus 1 on the left and plus 1 on the right; and its second derivative, an upward arrow at 0 labelled 2 delta, a Dirac mass of weight 2", { w: 480, h: 176 });
  })();
  FIGURES["distributions-test-functions-weak-derivatives-fundamental-solutions-fourier-transform-and-sobolev-spaces"] = [
    { section: "Key ideas", caption: "Test functions are infinitely smooth and vanish outside a bounded interval.", svg: bump },
    { section: "Worked examples", caption: "Differentiating |x| twice produces a Dirac delta of weight 2 at the corner.", svg: absDerivatives },
  ];
})();
