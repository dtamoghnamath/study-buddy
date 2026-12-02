// Built-in topics (Mathematics, graduate, Partial differential equations, part 2): Sobolev spaces for PDE.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "sobolev-spaces-for-pde-embedding-theorems-poincare-and-hardy-inequalities-rellich-compactness-and-traces",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Sobolev Spaces for PDE: Embedding Theorems, Poincare and Hardy Inequalities, Rellich Compactness and Traces",
      keywords: ["poincare inequality", "sobolev spaces w k p", "sobolev embedding theorem and sobolev conjugate exponent", "gagliardo nirenberg sobolev inequality", "morrey inequality and holder continuity of sobolev functions", "poincare inequality and first dirichlet eigenvalue", "rellich kondrachov compactness theorem", "trace theorem and boundary values of sobolev functions", "hardy inequality with the weight x squared", "h zero one and dirichlet boundary conditions", "fractional sobolev spaces and fourier characterization", "unbounded sobolev function in two dimensions log log", "dual space h minus one and the delta function", "density of smooth functions in sobolev spaces", "critical sobolev exponent and trudinger inequality"],
      intro: [
        "PDE solutions are rarely classical: a function may fail to be twice differentiable and still solve an equation in an averaged sense. **Sobolev spaces** are the right setting: $W^{k,p}(\\Omega)$ is the space of functions in $L^p$ whose weak derivatives up to order $k$ are also in $L^p$, with norm $\\lVert u\\rVert_{W^{k,p}}=(\\sum_{|\\alpha|\\le k}\\lVert\\partial^\\alpha u\\rVert_p^p)^{1/p}$. For $p=2$ they are Hilbert spaces $H^k$, which makes energy methods and Fourier analysis available: on $\\mathbb R^n$, $\\lVert u\\rVert_{H^s}^2=\\int(1+|\\xi|^2)^s|\\hat u(\\xi)|^2d\\xi$ for every real $s$.",
        "What makes the spaces useful is that they come with **inequalities** that convert integral control of derivatives into pointwise or integrability control, and into compactness. The Sobolev embedding theorems say how much integrability or continuity $k$ derivatives in $L^p$ buy in dimension $n$; the Poincare inequality bounds a function by its gradient (using boundary values or mean zero); Rellich's theorem gives compactness of the embedding (the engine of existence proofs by the direct method); the trace theorem makes sense of boundary values for functions that are not continuous.",
        "This guide states and proves the key inequalities in the model cases, computes the sharp Poincare constant and critical exponents, gives the examples that show each embedding is sharp, and explains traces, the spaces $H_0^1$ and $H^{-1}$ and the failure of Hardy-type and unbounded examples.",
      ],
      key: [
        "**Definition.** $u\\in W^{k,p}(\\Omega)$ if $u$ and its weak derivatives $\\partial^\\alpha u$ ($|\\alpha|\\le k$) lie in $L^p$; $W^{k,p}_0(\\Omega)$ is the closure of $C_c^\\infty(\\Omega)$ (functions that vanish on the boundary in the trace sense); $H^k=W^{k,2}$, $H_0^1=W_0^{1,2}$. These are Banach spaces, separable for $p<\\infty$, reflexive for $1<p<\\infty$, and $C^\\infty(\\Omega)\\cap W^{k,p}$ is dense (Meyers-Serrin).",
        "**Gagliardo-Nirenberg-Sobolev.** For $1\\le p<n$: $\\lVert u\\rVert_{L^{p^*}(\\mathbb R^n)}\\le C\\lVert\\nabla u\\rVert_{L^p}$ with the **Sobolev conjugate** $p^*=\\frac{np}{n-p}$. For $n=3$, $p=2$: $2^*=6$ ($H^1\\subset L^6$); for $n=3$, $p=1$: $1^*=\\frac32$. The exponent is dictated by scaling: $u_\\lambda(x)=u(\\lambda x)$ has $\\lVert u_\\lambda\\rVert_{p^*}=\\lambda^{-n/p^*}\\lVert u\\rVert_{p^*}$ and $\\lVert\\nabla u_\\lambda\\rVert_p=\\lambda^{1-n/p}\\lVert\\nabla u\\rVert_p$, equal only for $p^*=\\frac{np}{n-p}$.",
        "**Morrey's inequality ($p>n$).** $W^{1,p}\\subset C^{0,\\gamma}$ with $\\gamma=1-\\frac np$: $|u(x)-u(y)|\\le C|x-y|^{1-n/p}\\lVert\\nabla u\\rVert_p$. In one dimension $H^1(0,1)\\subset C^{0,1/2}$: $|u(x)-u(y)|=|\\int_y^xu'|\\le|x-y|^{1/2}\\lVert u'\\rVert_2$. In general $H^s(\\mathbb R^n)\\subset C^0$ iff $s>\\frac n2$ (so $H^2\\subset C^{0,1/2}$ in $\\mathbb R^3$).",
        "**The borderline $p=n$.** $W^{1,n}\\not\\subset L^\\infty$; instead $W^{1,n}\\subset\\exp L^{n/(n-1)}$ (Trudinger-Moser): $\\int e^{c|u|^{n/(n-1)}}<\\infty$. Example in $n=2$: $u=\\ln\\ln\\frac1{|x|}$ on $|x|<\\frac12$ has $|\\nabla u|=\\frac1{r\\ln(1/r)}$ and $\\int|\\nabla u|^2=2\\pi\\int_0^{1/2}\\frac{dr}{r\\ln^2(1/r)}=\\frac{2\\pi}{\\ln2}=9.07<\\infty$, yet $u\\to\\infty$ at $0$.",
        "**Poincare inequality.** For $u\\in H_0^1(\\Omega)$ ($\\Omega$ bounded): $\\lVert u\\rVert_2\\le C_\\Omega\\lVert\\nabla u\\rVert_2$ with the sharp constant $C_\\Omega=\\lambda_1^{-1/2}$, $\\lambda_1$ the first Dirichlet eigenvalue. On $(0,1)$: $\\lambda_1=\\pi^2$, $\\lVert u\\rVert_2\\le\\frac1\\pi\\lVert u'\\rVert_2$, with equality for $u=\\sin\\pi x$ ($\\lVert u'\\rVert^2=\\frac{\\pi^2}2$, $\\lVert u\\rVert^2=\\frac12$). For mean-zero functions on a connected Lipschitz domain the same inequality holds with the first Neumann eigenvalue (also $\\pi^2$ on $(0,1)$).",
        "**Rellich-Kondrachov compactness.** For bounded Lipschitz $\\Omega$: $W^{1,p}(\\Omega)\\subset\\subset L^q(\\Omega)$ for $q<p^*$ (the embedding is compact), in particular $H^1(\\Omega)\\subset\\subset L^2(\\Omega)$. Bounded sequences in $H^1$ have $L^2$-convergent subsequences. The critical embedding $H^1\\subset L^{p^*}$ is **not** compact (concentration). Example: $u_n=\\sqrt2\\sin n\\pi x$ is bounded in $L^2$ with no convergent subsequence, consistent with $\\lVert u_n'\\rVert_2=n\\pi$ unbounded in $H^1$.",
        "**Traces.** For Lipschitz $\\Omega$ there is a bounded linear operator $T:W^{1,p}(\\Omega)\\to L^p(\\partial\\Omega)$ with $Tu=u|_{\\partial\\Omega}$ for $u\\in C(\\bar\\Omega)\\cap W^{1,p}$; for $p=2$ its range is exactly $H^{1/2}(\\partial\\Omega)$ (trace theorem, Gagliardo) and $H_0^1=\\ker T$. A function in $H^1$ may be discontinuous in dimension $\\ge2$, so \"boundary values\" make sense only in the trace sense.",
        "**Hardy inequality.** For $n\\ge3$ and $u\\in H^1(\\mathbb R^n)$: $\\int\\frac{u^2}{|x|^2}dx\\le\\frac4{(n-2)^2}\\int|\\nabla u|^2dx$, with sharp constant $\\frac4{(n-2)^2}$ (not attained). For $n=3$ the constant is $4$. It implies that $|x|^{-\\alpha}$ belongs locally to $H^1(\\mathbb R^n)$ iff $\\alpha<\\frac{n-2}2$; for $n=3$: $|x|^{-0.4}\\in H^1_{loc}$ but $|x|^{-1/2}\\notin H^1$.",
        "**Negative spaces and duality.** $H^{-1}(\\Omega)=(H_0^1(\\Omega))^*$ contains $L^2$ and all distributions $\\operatorname{div}F$ with $F\\in L^2$. On $\\mathbb R^n$, $\\delta\\in H^s$ iff $s<-\\frac n2$: so $\\delta\\in H^{-1}(\\mathbb R)$ (one dimension, since $H^1\\subset C^0$ makes point evaluation continuous) but $\\delta\\notin H^{-1}(\\mathbb R^2)$ (needs $s<-1$ strictly). This explains why point sources are fine for the 1D Poisson equation and singular in 2D energy spaces.",
        "**Extension and density.** For Lipschitz domains there is an extension operator $E:W^{k,p}(\\Omega)\\to W^{k,p}(\\mathbb R^n)$ (reflection plus partition of unity), so inequalities proved on $\\mathbb R^n$ transfer to $\\Omega$ and $C^\\infty(\\bar\\Omega)$ is dense in $W^{k,p}(\\Omega)$. Without regularity (a domain with an inward cusp) embeddings and compactness can fail.",
      ],
      theory: [
        "**Proof of Gagliardo-Nirenberg-Sobolev for $p=1$.** For $u\\in C_c^1(\\mathbb R^n)$: $|u(x)|\\le\\int_{-\\infty}^{\\infty}|\\partial_iu|dx_i$ for each coordinate direction $i$, so $|u(x)|^{n/(n-1)}\\le\\prod_i(\\int|\\partial_iu|dx_i)^{1/(n-1)}$. Integrating successively in $x_1,\\dots,x_n$ and applying the (Loomis-Whitney) generalized Holder inequality gives $\\int|u|^{n/(n-1)}\\le\\prod_i(\\int|\\nabla u|dx)^{1/(n-1)}$, i.e. $\\lVert u\\rVert_{n/(n-1)}\\le\\lVert\\nabla u\\rVert_1$. The general $p<n$ follows by applying this to $|u|^\\gamma$ with $\\gamma=\\frac{p(n-1)}{n-p}$ and Holder.",
        "**Proof of Morrey's inequality.** For a ball $B_r(x)$ and $u\\in C^1$: $|u(y)-\\bar u_{B_r}|\\le C\\int_{B_r}\\frac{|\\nabla u(z)|}{|y-z|^{n-1}}dz$; Holder with $p>n$ bounds the singular kernel in $L^{p'}$ (finite since $(n-1)p'<n$ iff $p>n$), giving $|u(y)-\\bar u|\\le Cr^{1-n/p}\\lVert\\nabla u\\rVert_p$. Subtracting the estimates for $x$ and $y$ with $r=|x-y|$ gives the Holder bound.",
        "**Proof of Poincare by compactness.** If the inequality failed, there would be $u_k\\in H_0^1$ with $\\lVert u_k\\rVert_2=1$ and $\\lVert\\nabla u_k\\rVert_2\\to0$. By Rellich a subsequence converges in $L^2$ to $u$ with $\\lVert u\\rVert_2=1$; but $\\nabla u_k\\to0$ in $L^2$ forces $\\nabla u=0$ and $u\\in H_0^1$ gives $u=0$, a contradiction. The sharp constant comes from the eigenvalue problem $-\\Delta\\phi=\\lambda\\phi$: $\\lVert\\nabla u\\rVert_2^2\\ge\\lambda_1\\lVert u\\rVert_2^2$ by expansion in eigenfunctions.",
        "**Proof of Rellich-Kondrachov (idea).** Bounded sets in $H^1$ are uniformly approximated by mollifications: $\\lVert u-u_\\varepsilon\\rVert_{L^2}\\le\\varepsilon\\lVert\\nabla u\\rVert_{L^2}$, while the mollified functions are bounded and equicontinuous so Arzela-Ascoli gives a convergent subsequence; the uniform approximation then makes the set totally bounded in $L^2$. On the Fourier side: low frequencies form a compact set and high frequencies carry little $L^2$ mass since $\\int_{|\\xi|>R}|\\hat u|^2\\le R^{-2}\\lVert\\nabla u\\rVert^2$.",
        "**Fourier characterization and fractional spaces.** $H^s(\\mathbb R^n)=\\{u:(1+|\\xi|^2)^{s/2}\\hat u\\in L^2\\}$ for real $s$. Sobolev embedding $H^s\\subset C^0$ for $s>\\frac n2$ follows from $\\lVert u\\rVert_\\infty\\le\\int|\\hat u|\\le\\lVert(1+|\\xi|^2)^{s/2}\\hat u\\rVert_2\\lVert(1+|\\xi|^2)^{-s/2}\\rVert_2$ and $\\int(1+|\\xi|^2)^{-s}d\\xi<\\infty$ iff $2s>n$. Traces correspond to restricting $\\hat u$ to a hyperplane and losing $\\frac12$ derivative.",
        "**Trace theorem (half space).** For $u\\in C_c^\\infty(\\mathbb R^n_+)$: $|u(x',0)|^2=-\\int_0^\\infty\\partial_t|u(x',t)|^2dt\\le2\\int_0^\\infty|u||\\partial_tu|dt$, so $\\int|u(x',0)|^2dx'\\le2\\lVert u\\rVert_2\\lVert\\partial_tu\\rVert_2\\le\\lVert u\\rVert_{H^1}^2$: the trace is bounded $H^1\\to L^2(\\partial\\Omega)$. Gagliardo's theorem identifies the range as $H^{1/2}$ (functions with finite Slobodeckij seminorm $\\iint\\frac{|g(x)-g(y)|^2}{|x-y|^n}$).",
      ],
      proofs: [
        "**Sharp Poincare constant on $(0,1)$.** For $u\\in H_0^1(0,1)$ write $u=\\sum b_k\\sqrt2\\sin k\\pi x$; then $\\lVert u\\rVert_2^2=\\sum b_k^2$ and $\\lVert u'\\rVert_2^2=\\sum k^2\\pi^2b_k^2\\ge\\pi^2\\sum b_k^2$ ✓ with equality iff only $k=1$ is present. Check with $u=x(1-x)$: $\\lVert u\\rVert^2=\\frac1{30}$, $\\lVert u'\\rVert^2=\\int(1-2x)^2=\\frac13$; ratio $\\frac{1/3}{1/30}=10>\\pi^2=9.87$ ✓ (close to the sharp value because $x(1-x)$ resembles $\\sin\\pi x$).",
        "**Hölder bound in one dimension.** $u(x)=x^{0.6}$ on $(0,1)$: $u'=0.6x^{-0.4}$, $\\lVert u'\\rVert_2^2=0.36\\int_0^1x^{-0.8}dx=\\frac{0.36}{0.2}=1.8<\\infty$, so $u\\in H^1$ and is Holder-$\\frac12$: $|u(x)-u(0)|=x^{0.6}\\le x^{1/2}$ ✓. By contrast $u=x^{0.5}$ has $\\lVert u'\\rVert^2=\\frac14\\int x^{-1}=\\infty$, so $u\\notin H^1$ although it is Holder-$\\frac12$: the embedding $H^1\\subset C^{0,1/2}$ is not an equivalence, and the borderline example $x^\\alpha\\in H^1$ iff $\\alpha>\\frac12$ ✓.",
        "**Unbounded $H^1$ function in the plane.** $u=\\ln\\ln\\frac1r$ on $0<r<\\frac12$: $u'(r)=-\\frac1{r\\ln(1/r)}$; $\\int_{B_{1/2}}|\\nabla u|^2=2\\pi\\int_0^{1/2}\\frac{dr}{r\\ln^2(1/r)}=2\\pi\\Big[\\frac1{\\ln(1/r)}\\Big]_0^{1/2}=\\frac{2\\pi}{\\ln2}=9.065$ ✓ finite (the antiderivative $\\frac1{\\ln(1/r)}$ vanishes as $r\\to0$). Also $u\\in L^2$, so $u\\in H^1(B_{1/2})$ but $u(0)=+\\infty$: $H^1\\not\\subset L^\\infty$ when $p=n=2$. The Trudinger-Moser inequality says such $u$ is still exponentially integrable: $\\int e^{u^2}<\\infty$ is allowed since $e^{(\\ln\\ln1/r)^2}$ grows slower than any power of $\\frac1r$.",
        "**Weighted examples and the critical exponent.** Take $u=|x|^{-\\alpha}$ near $0$ in $\\mathbb R^3$. Then $|\\nabla u|=\\alpha r^{-\\alpha-1}$ and $\\int_0^1\\alpha^2r^{-2\\alpha-2}r^2dr<\\infty$ iff $-2\\alpha>-1$, i.e. $\\alpha<\\frac12$ ✓ (matching $\\frac{n-2}2=\\frac12$): $|x|^{-0.4}\\in H^1$ with $\\lVert\\nabla u\\rVert_2^2=0.16\\cdot4\\pi\\int_0^1r^{-0.8}dr=0.64\\pi\\cdot5=10.05$, while $|x|^{-0.5}\\notin H^1$. Which $L^q$ does $|x|^{-0.4}$ lie in? $\\int r^{-0.4q+2}dr<\\infty$ iff $q<7.5$, which is consistent with $H^1\\subset L^6$ ✓.",
        "**Delta function in $H^s$.** $\\hat\\delta=1$, so $\\lVert\\delta\\rVert_{H^s(\\mathbb R^n)}^2=\\int(1+|\\xi|^2)^sd\\xi<\\infty$ iff $2s<-n$. For $n=1$: $s<-\\frac12$, so $\\delta\\in H^{-1}(\\mathbb R)$ ✓ and the 1D Poisson equation $-u''=\\delta$ has the energy solution $u=-\\frac12|x|$ (locally $H^1$). For $n=2$: $s<-1$, so $\\delta\\notin H^{-1}(\\mathbb R^2)$ (borderline): the fundamental solution $-\\frac1{2\\pi}\\ln|x|$ is not in $H^1_{loc}$ ($\\int|\\nabla u|^2=\\int\\frac{r\\,dr}{r^2}$ diverges).",
      ],
      example: [
        "**Existence for nonlinear PDEs.** The direct method of the calculus of variations minimizes $\\int|\\nabla u|^2+F(u)$ over $H_0^1$: coercivity comes from Poincare, weak compactness from reflexivity and Rellich's theorem lets the lower-order term pass to the limit. Subcritical growth ($F(u)\\sim|u|^q$ with $q<2^*$) is exactly the range where the compact embedding applies; the critical case $q=2^*$ (Yamabe problem, Brezis-Nirenberg) requires concentration-compactness.",
        "**Finite elements and numerical analysis.** Error estimates for finite element methods are stated in Sobolev norms ($\\lVert u-u_h\\rVert_{H^1}\\le Ch^k\\lVert u\\rVert_{H^{k+1}}$); the Bramble-Hilbert lemma and Poincare-type inequalities underlie them, and trace inequalities handle boundary terms in discontinuous Galerkin methods.",
        "**Geometry and physics.** The Sobolev inequality is equivalent to the isoperimetric inequality for $p=1$ (Federer-Fleming); the Yamabe problem asks for a conformal metric of constant scalar curvature and is a critical Sobolev problem; the Hardy inequality gives the stability of the hydrogen atom (uncertainty-principle type bounds on $\\int\\frac{|\\psi|^2}{|x|}$) and of the Schrodinger operator with inverse-square potential.",
      ],
      mistakes: [
        "Assuming $H^1$ functions are continuous: this holds only in one dimension; in $\\mathbb R^2$ the example $\\ln\\ln\\frac1r$ is unbounded, and in $\\mathbb R^3$ $|x|^{-0.4}$ is too.",
        "Using the Poincare inequality for functions that do not vanish on the boundary and have non-zero mean: constants have $\\nabla u=0$ but $\\lVert u\\rVert_2\\ne0$; one needs $H_0^1$ or a mean-zero condition.",
        "Taking the compact embedding at the critical exponent: $H^1\\subset\\subset L^q$ only for $q<2^*$; at $q=2^*$ the embedding is bounded but not compact (bubbles concentrate).",
        "Writing \"$u=0$ on $\\partial\\Omega$\" for an $H^1$ function without the trace: pointwise boundary values are not defined; the boundary condition holds in the sense $Tu=0$, equivalently $u\\in H_0^1$.",
        "Believing a larger derivative count always helps in every norm: embedding exponents depend on the dimension ($W^{1,2}\\subset L^6$ in $\\mathbb R^3$ but only $\\exp L^2$ in $\\mathbb R^2$), so results do not transfer between dimensions.",
      ],
      formulas: [
        "$\\lVert u\\rVert_{L^{p^*}}\\le C\\lVert\\nabla u\\rVert_{L^p}$, $p^*=\\frac{np}{n-p}$ ($p<n$); $W^{1,p}\\subset C^{0,1-n/p}$ ($p>n$); $H^s(\\mathbb R^n)\\subset C^0$ iff $s>\\frac n2$",
        "Poincare: $\\lVert u\\rVert_2\\le\\lambda_1^{-1/2}\\lVert\\nabla u\\rVert_2$ for $u\\in H_0^1$; $(0,1)$: $\\lambda_1=\\pi^2$; Hardy: $\\int\\frac{u^2}{|x|^2}\\le\\frac4{(n-2)^2}\\int|\\nabla u|^2$",
        "Rellich: $W^{1,p}\\subset\\subset L^q$ for $q<p^*$; trace $T:H^1(\\Omega)\\to H^{1/2}(\\partial\\Omega)$, $H_0^1=\\ker T$; $\\lVert u\\rVert_{H^s}^2=\\int(1+|\\xi|^2)^s|\\hat u|^2$",
        "$\\delta\\in H^s(\\mathbb R^n)$ iff $s<-\\frac n2$; Trudinger-Moser: $W^{1,n}\\subset\\exp L^{n/(n-1)}$",
      ],
      deep: {
        intro: [
          "**Sharp constants, extremals and concentration compactness.** The best constant in the Sobolev inequality $\\lVert u\\rVert_{p^*}\\le S\\lVert\\nabla u\\rVert_p$ is attained by the Aubin-Talenti bubbles $u(x)=(a+b|x|^{p/(p-1)})^{-(n-p)/p}$ (for $p=2$: $(1+|x|^2)^{-(n-2)/2}$ up to scaling and translation), and the loss of compactness is captured by Lions' concentration-compactness principle: minimizing sequences either converge, vanish, or split into bubbles. This governs the Yamabe problem, critical semilinear equations $-\\Delta u=u^{2^*-1}$ and blow-up analysis in geometric PDE.",
          "**Besov and Triebel-Lizorkin spaces, Hardy spaces and interpolation.** Fractional Sobolev spaces $W^{s,p}$ with non-integer $s$ are obtained by interpolation or by Littlewood-Paley decomposition; they sit in the scales $B^s_{p,q}$ (Besov) and $F^s_{p,q}$ (Triebel-Lizorkin), with $F^s_{p,2}=H^{s,p}$ (Bessel potential spaces). The $p=1$ endpoint of the Sobolev inequality is governed by $BV$ (functions of bounded variation) and the Hardy space $H^1$, where the Riesz transforms are bounded, relevant for sets of finite perimeter and for the regularity of PDE with measure data.",
        ],
        key: [
          "**Aubin-Talenti bubbles.** $(1+|x|^2)^{-(n-2)/2}$ attains the sharp $H^1\\to L^{2^*}$ constant.",
          "**Concentration-compactness.** Minimizing sequences for critical problems vanish, converge, or split into bubbles.",
          "**BV and the case $p=1$.** $BV(\\mathbb R^n)\\subset L^{n/(n-1)}$ (isoperimetric inequality).",
        ],
        example: [
          "**The extremal in 3D.** For $n=3$, $p=2$ the extremal of $\\lVert u\\rVert_6\\le S\\lVert\\nabla u\\rVert_2$ is $u=(1+|x|^2)^{-1/2}$: it has $|\\nabla u|=\\frac r{(1+r^2)^{3/2}}$, so $\\lVert\\nabla u\\rVert_2^2=4\\pi\\int_0^\\infty\\frac{r^4}{(1+r^2)^3}dr=\\frac{3\\pi^2}4$ and $\\lVert u\\rVert_6^6=4\\pi\\int_0^\\infty\\frac{r^2}{(1+r^2)^3}dr=\\frac{\\pi^2}4$, both finite",
          "**Isoperimetric inequality.** For $p=1$ the extremals are indicator functions of balls: $\\lVert u\\rVert_{n/(n-1)}\\le c_n|Du|(\\mathbb R^n)$ gives $|E|^{(n-1)/n}\\le c_n\\operatorname{Per}(E)$ with $c_n=(n\\omega_n^{1/n})^{-1}$; in the plane, $A\\le\\frac{L^2}{4\\pi}$ (for $L=1$: $A\\le0.0796$, versus $0.0625$ for the unit-perimeter square).",
          "**Bubble scaling.** $u_\\lambda(x)=\\lambda^{(n-2)/2}u(\\lambda x)$ preserves the $\\dot H^1$ norm and the $L^{2^*}$ norm and converges weakly to $0$ as $\\lambda\\to\\infty$: concentration without any loss of norm, so the critical embedding is not compact.",
        ],
        mistakes: [
          "Assuming extremals exist for every Sobolev inequality: Hardy's inequality has an optimal constant that is not attained, and the Sobolev inequality on bounded domains has no extremal at the critical exponent for the pure power problem.",
          "Using fractional Sobolev spaces as if they were closed under products without checking $s>\\frac n2$ (algebra property).",
          "Forgetting that $BV\\not\\subset W^{1,1}$ and that $W^{1,1}$ is not reflexive, so the direct method for $p=1$ needs measures.",
        ],
        formulas: [
          "bubble: $u(x)=(1+|x|^2)^{-(n-2)/2}$; scaling invariance $u_\\lambda=\\lambda^{(n-2)/2}u(\\lambda\\cdot)$ in $\\dot H^1$ and $L^{2^*}$",
          "isoperimetric (plane): $A\\le\\frac{L^2}{4\\pi}$; Sobolev $p=1$: $\\lVert u\\rVert_{n/(n-1)}\\le c_n|Du|(\\mathbb R^n)$",
          "algebra property: $H^s(\\mathbb R^n)$ is an algebra iff $s>\\frac n2$",
        ],
      },
      quiz: [
        mc("Basics", "$W^{k,p}(\\Omega)$ consists of $L^p$ functions whose", "weak derivatives up to order $k$ are in $L^p$", ["classical derivatives exist everywhere", "Fourier transform vanishes", "values are bounded"], "Weak derivatives defined by integration by parts."),
        mc("Basics", "$H_0^1(\\Omega)$ is the closure of", "$C_c^\\infty(\\Omega)$ in $H^1$", ["constants", "$C^1(\\bar\\Omega)$", "$L^2$ functions"], "Functions vanishing on the boundary in the trace sense."),
        mc("Key ideas", "The Sobolev conjugate $p^*$ for $p<n$ is", "$\\frac{np}{n-p}$", ["$\\frac{n}{p}$", "$p+n$", "$np$"], "Dictated by scaling."),
        mc("Key ideas", "In $\\mathbb R^3$, $H^1\\subset L^q$ for", "$2\\le q\\le6$", ["all $q<\\infty$ only in 2D", "$q\\le2$", "$q=\\infty$"], "$2^*=6$."),
        mc("Worked examples", "The sharp Poincare constant for $H_0^1(0,1)$ is $\\lVert u\\rVert_2\\le$", "$\\frac1\\pi\\lVert u'\\rVert_2$", ["$\\lVert u'\\rVert_2$", "$\\frac1{\\pi^2}\\lVert u'\\rVert_2$", "$\\frac12\\lVert u'\\rVert_2$"], "Equality for $\\sin\\pi x$."),
        mc("Worked examples", "In the plane the function $\\ln\\ln\\frac1{|x|}$ near $0$ is", "in $H^1$ but unbounded", ["bounded", "not in $H^1$", "continuous"], "$\\int|\\nabla u|^2=\\frac{2\\pi}{\\ln2}$."),
        mc("Worked examples", "In $\\mathbb R^3$, $|x|^{-\\alpha}\\in H^1_{loc}$ iff", "$\\alpha<\\frac12$", ["$\\alpha<1$", "$\\alpha<\\frac32$", "$\\alpha>0$"], "$\\frac{n-2}2$."),
        mc("Theory and proofs", "Poincare's inequality can be proved by contradiction using", "Rellich's compactness theorem", ["the maximum principle", "Fatou's lemma only", "Zorn's lemma"], "Normalized sequence with gradient $\\to0$."),
        mc("Theory and proofs", "The Morrey inequality for $p>n$ gives", "Holder continuity with exponent $1-\\frac np$", ["no continuity", "boundedness only", "analyticity"], "$W^{1,p}\\subset C^{0,1-n/p}$."),
        mc("Theory and proofs", "The trace of an $H^1(\\Omega)$ function lies in", "$H^{1/2}(\\partial\\Omega)$", ["$H^1(\\partial\\Omega)$", "$C(\\partial\\Omega)$", "$H^{3/2}(\\partial\\Omega)$"], "Half a derivative is lost."),
        mc("Common mistakes", "$H^1$ functions are continuous", "only in one dimension", ["in every dimension", "never", "only in dimension $2$"], "Counterexamples in $n\\ge2$."),
        mc("Common mistakes", "The embedding $H^1\\subset L^{2^*}$ is", "bounded but not compact", ["compact", "false", "an equality"], "Concentration (bubbles)."),
        mc("Common mistakes", "The delta function belongs to $H^{-1}$", "in $\\mathbb R^1$ but not in $\\mathbb R^2$", ["in every dimension", "never", "in $\\mathbb R^2$ only"], "$\\delta\\in H^s$ iff $s<-\\frac n2$.", true),
        mc("Quick reference", "$H^s(\\mathbb R^n)\\subset C^0$ iff", "$s>\\frac n2$", ["$s>n$", "$s>0$", "$s<\\frac n2$"], "Fourier argument."),
        mc("Quick reference", "The sharp Hardy constant in $\\mathbb R^n$, $n\\ge3$, is", "$\\frac4{(n-2)^2}$", ["$\\frac1{(n-2)^2}$", "$n-2$", "$\\frac{n}{4}$"], "Not attained."),
      ],
    },
  );

  // ---- Figures: u = |x|^(-alpha) integrability thresholds; the Poincare ratio for modes. ----
  const embed = (() => {
    let inner = text(240, 14, "Embedding map for H^1 in R^n: which L^q? (2* = 2n/(n-2))", label("fg-ta", "middle", 11));
    const ox = 50; const oy = 140; const sx = 60; const sy = 14;
    inner += line(ox, oy, ox + 6 * sx, oy, "fg-axis") + line(ox, oy, ox, 30, "fg-axis");
    const rows = [[3, 6, "n = 3: L^6"], [4, 4, "n = 4: L^4"], [5, 10 / 3, "n = 5: L^(10/3)"], [6, 3, "n = 6: L^3"]];
    rows.forEach((r, i) => { const x = ox + (r[0] - 2) * sx * 1.3; const h = r[1] * sy * 1.2; inner += rect(x, oy - h, 36, h, "fg-fill-a") + text(x + 18, oy - h - 5, r[2].split(": ")[1], label("fg-ta", "middle", 10)) + text(x + 18, oy + 14, "n = " + r[0], label("fg-tm", "middle", 10)); });
    inner += text(ox, 172, "n = 2: every q < infinity; n = 1: L^infinity (Holder 1/2); at q = 2* the embedding is not compact", label("fg-tm", "start", 9));
    return FG.svg(inner, "A bar chart of the critical Lebesgue exponent for H one in dimensions three to six, six, four, ten thirds and three, decreasing with the dimension, with notes for dimensions one and two", { w: 480, h: 176 });
  })();
  const poin = (() => {
    let inner = text(240, 14, "Poincare on (0,1): ||u'||^2 / ||u||^2 >= pi^2 = 9.87", label("fg-ta", "middle", 11));
    const ox = 50; const oy = 140; const bw = 34;
    inner += line(ox - 6, oy, ox + 9 * bw, oy, "fg-axis");
    const rows = [["sin(pi x)", Math.PI ** 2], ["x(1-x)", 10], ["sin(2 pi x)", 4 * Math.PI ** 2], ["sin(3 pi x)", 9 * Math.PI ** 2]];
    rows.forEach((r, i) => { const h = Math.min(r[1] * 1.1, 100); const x = ox + i * 1.8 * bw; inner += rect(x, oy - h, bw, h, i < 2 ? "fg-fill-a" : "fg-fill-b") + text(x + bw / 2, oy - h - 5, r[1].toFixed(2), label("fg-ta", "middle", 10)) + text(x + bw / 2, oy + 14, r[0], label("fg-tm", "middle", 8)); });
    inner += line(ox - 6, oy - Math.PI ** 2 * 1.1, ox + 9 * bw, oy - Math.PI ** 2 * 1.1, "fg-c");
    inner += text(310, 56, "green: pi^2 (sharp)", label("fg-tc", "start", 10)) + text(310, 72, "equality only for sin(pi x)", label("fg-tc", "start", 10)) + text(310, 94, "higher modes: k^2 pi^2", label("fg-tb", "start", 10));
    return FG.svg(inner, "A bar chart of the ratio of the squared norm of the derivative to the squared norm of the function for four test functions on the unit interval, all at least pi squared with equality for sine of pi x, with a horizontal line at pi squared", { w: 480, h: 176 });
  })();
  FIGURES["sobolev-spaces-for-pde-embedding-theorems-poincare-and-hardy-inequalities-rellich-compactness-and-traces"] = [
    { section: "Key ideas", caption: "The critical exponent for H^1 decreases with the dimension.", svg: embed },
    { section: "Worked examples", caption: "No test function beats pi^2 in the Poincare quotient.", svg: poin },
  ];
})();
