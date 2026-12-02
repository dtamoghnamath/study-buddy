// Built-in topics (Mathematics, graduate, Partial differential equations, part 1): classification of PDEs.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "classification-of-pdes-characteristics-elliptic-parabolic-hyperbolic-types-well-posedness-and-cauchy-kovalevskaya",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Classification of PDEs: Characteristics, Elliptic, Parabolic and Hyperbolic Types, Well-posedness and Cauchy-Kovalevskaya",
      keywords: ["elliptic parabolic hyperbolic", "classification of partial differential equations", "elliptic parabolic and hyperbolic equations", "characteristic curves of a second order pde", "method of characteristics for first order pdes", "hadamard well posedness and ill posed problems", "cauchy kovalevskaya theorem", "discriminant b squared minus 4ac", "canonical form of a second order equation", "tricomi equation of mixed type", "hadamard example for the cauchy problem for laplace equation", "principal symbol and characteristic surfaces", "backward heat equation ill posed"],
      intro: [
        "A **partial differential equation** relates an unknown function of several variables to its partial derivatives. The first question to ask about any PDE is its **type**, because the type decides which problems are sensible: what data to prescribe, where information travels, how smooth solutions are, and which numerical methods work. For a second order linear equation $Au_{xx}+Bu_{xy}+Cu_{yy}+\\dots=0$ the sign of the **discriminant** $B^2-4AC$ gives the type: $<0$ **elliptic** (like Laplace's equation), $=0$ **parabolic** (like the heat equation), $>0$ **hyperbolic** (like the wave equation).",
        "The geometric content is the notion of **characteristics**: curves (or surfaces) along which the equation degenerates and along which information can propagate or singularities can travel. Hyperbolic equations have real characteristics (finite speed of propagation), elliptic equations have none (infinite smoothing, global dependence), parabolic ones have a single characteristic direction (time). Hadamard's notion of **well-posedness** (existence, uniqueness, continuous dependence on the data) shows that the same equation can be a good problem with one kind of data and a hopelessly unstable one with another.",
        "This guide classifies the standard equations, finds characteristics and canonical forms, solves first order equations by characteristics, proves Hadamard's instability example for the Cauchy problem for Laplace's equation, and states the Cauchy-Kovalevskaya theorem and its limits.",
      ],
      key: [
        "**Type by the discriminant.** For $Au_{xx}+Bu_{xy}+Cu_{yy}+\\text{lower order}=0$: elliptic if $B^2-4AC<0$ ($u_{xx}+u_{yy}=0$), parabolic if $=0$ ($u_t=u_{xx}$ has $A=-1,B=C=0$ in $(x,t)$ variables), hyperbolic if $>0$ ($u_{tt}=c^2u_{xx}$). In $n$ variables: classify by the signs of the eigenvalues of the coefficient matrix $(a_{ij})$ (all same: elliptic; one zero eigenvalue: parabolic; one opposite sign: hyperbolic).",
        "**Mixed type.** The Tricomi equation $yu_{xx}+u_{yy}=0$ has discriminant $-4y$: elliptic for $y>0$, hyperbolic for $y<0$, parabolic on the line $y=0$. It models transonic flow, where the type changes across the sonic line.",
        "**Characteristics of a second order equation.** Curves $\\phi(x,y)=\\text{const}$ with $A\\phi_x^2+B\\phi_x\\phi_y+C\\phi_y^2=0$, i.e. $\\frac{dy}{dx}=\\frac{B\\pm\\sqrt{B^2-4AC}}{2A}$. For $u_{xx}+2u_{xy}-3u_{yy}=0$ ($D=16$): slopes $\\frac{2\\pm4}2=3,-1$, so $\\xi=y-3x$, $\\eta=y+x$ and the general solution is $u=F(y-3x)+G(y+x)$.",
        "**Canonical forms.** Hyperbolic: $u_{\\xi\\eta}+\\dots=0$ (or $u_{tt}-u_{xx}$); parabolic: $u_{\\xi\\xi}+\\dots=0$; elliptic: $u_{\\xi\\xi}+u_{\\eta\\eta}+\\dots=0$. For constant coefficients the change of variables is linear; in general it is only local (variable coefficients) and exists in two variables but not in general for $n\\ge3$.",
        "**First order equations by characteristics.** For $a(x,y)u_x+b(x,y)u_y=c$, solve $\\frac{dx}a=\\frac{dy}b=\\frac{du}c$. Transport: $u_t+2u_x=0$ has $\\frac{dx}{dt}=2$ and $u$ constant along $x-2t=\\text{const}$, so $u=f(x-2t)$. Quasilinear: Burgers' $u_t+uu_x=0$ has characteristics $\\frac{dx}{dt}=u$, straight lines with slope given by the data; they may cross, giving shocks.",
        "**Well-posedness (Hadamard).** A problem is well posed if a solution exists, is unique, and depends continuously on the data in suitable norms. Typical well-posed problems: Dirichlet problem for elliptic equations, initial-boundary value problem for the heat equation (forward in time), Cauchy problem for the wave equation. Typical ill-posed ones: Cauchy problem for Laplace's equation, heat equation backward in time, wave equation with data on a time-like surface inconsistent with causality.",
        "**Hadamard's example.** For $u_{xx}+u_{yy}=0$ with $u(x,0)=0$, $u_y(x,0)=\\frac{\\sin nx}n$ the solution is $u_n=\\frac{\\sin nx\\,\\sinh ny}{n^2}$. The data tend to $0$ uniformly as $n\\to\\infty$ but at $y=1$ the solution has amplitude $\\frac{\\sinh n}{n^2}$, which is $110$ for $n=10$ and tends to $\\infty$: no continuous dependence.",
        "**Cauchy-Kovalevskaya.** If the PDE (and the data on a non-characteristic analytic surface) are real-analytic, the Cauchy problem has a unique local analytic solution. Limits: the solution is local, analyticity is essential (Lewy's example of a smooth linear equation $u_x+iu_y-2i(x+iy)u_t=f$ with no solution), and the theorem gives no stability. Holmgren's theorem gives uniqueness among all (not only analytic) solutions of linear analytic equations.",
        "**Systems and the principal symbol.** For a system or an order $m$ equation $\\sum_{|\\alpha|\\le m}a_\\alpha(x)\\partial^\\alpha u=0$ the **principal symbol** is $p(x,\\xi)=\\sum_{|\\alpha|=m}a_\\alpha(x)\\xi^\\alpha$. The equation is **elliptic** if $p(x,\\xi)\\ne0$ for all $\\xi\\ne0$, and $\\xi$ is a **characteristic direction** if $p(x,\\xi)=0$. Hyperbolic means real distinct roots in a time direction. Examples: Laplace $p=|\\xi|^2$, heat $p=|\\xi'|^2$ (spatial part), wave $p=\\xi_0^2-c^2|\\xi'|^2$.",
      ],
      theory: [
        "**Reduction to canonical form (hyperbolic).** With characteristics $\\xi=\\phi_1(x,y)$, $\\eta=\\phi_2(x,y)$ as new variables the coefficients of $u_{\\xi\\xi}$ and $u_{\\eta\\eta}$ are $A\\phi_{ix}^2+B\\phi_{ix}\\phi_{iy}+C\\phi_{iy}^2=0$, so the equation becomes $2(\\dots)u_{\\xi\\eta}+\\dots=0$. For constant coefficients $u_{xx}-c^{-2}u_{tt}=0$ this gives $u_{\\xi\\eta}=0$ with $\\xi=x-ct$, $\\eta=x+ct$ and the solution $F(\\xi)+G(\\eta)$. For the elliptic case complex characteristics $\\phi=\\alpha\\pm i\\beta$ give the canonical form in the real variables $(\\alpha,\\beta)$.",
        "**Method of characteristics for $F(x,y,u,p,q)=0$.** For a general nonlinear first order equation the characteristic system is $\\dot x=F_p$, $\\dot y=F_q$, $\\dot u=pF_p+qF_q$, $\\dot p=-F_x-pF_u$, $\\dot q=-F_y-qF_u$. Given initial data on a curve, one solves these ODEs (the **characteristic strips**) and the family sweeps out the solution surface. Hamilton-Jacobi equations are the case $u_t+H(x,\\nabla u)=0$, with characteristics being Hamilton's equations.",
        "**Why the type matters for data.** Characteristics are the curves where the data on the curve cannot determine the normal derivative (the Cauchy data are determined by the equation). A Cauchy problem with data on a non-characteristic curve is solvable locally (in the analytic category); data on a characteristic curve is overdetermined or underdetermined. For the wave equation the sets $x\\pm ct=\\text{const}$ are the characteristics, and the domain of dependence of $(x,t)$ is $[x-ct,x+ct]$.",
        "**Regularity and the type.** Elliptic equations with analytic coefficients have only analytic solutions (and $C^\\infty$ coefficients give $C^\\infty$ solutions: hypoellipticity); parabolic equations smooth instantaneously ($u(\\cdot,t)\\in C^\\infty$ for $t>0$) but the effect is irreversible; hyperbolic equations propagate singularities along characteristics without smoothing (a kink in the data moves at speed $c$). Singularities live on the **wave front set**, which propagates along bicharacteristics (Hormander).",
        "**Hadamard's analysis.** For the Cauchy problem for Laplace in Fourier space the mode $e^{inx}$ evolves as $\\cosh(ny)$ and $\\sinh(ny)/n$, which grow like $e^{ny}$: unbounded amplification of high frequencies. For the heat equation backward in time the mode $e^{inx}$ evolves as $e^{+n^2t}$, even worse. A problem is stable for a given norm only if the Fourier multiplier of the solution operator is bounded; ill-posed problems need regularization (Tikhonov, truncation of frequencies) to be solved numerically.",
        "**Proof sketch of Cauchy-Kovalevskaya.** Write the equation as $\\partial_t^mu=G(x,t,\\partial_x^\\alpha\\partial_t^ju)$ with $j<m$ and prescribe $\\partial_t^ju(x,0)=\\phi_j(x)$. All $t$-derivatives at $t=0$ are determined formally by differentiating the equation, giving a formal power series. Cauchy's method of majorants dominates this series by that of an explicit (scalar) problem with a known analytic solution, showing it converges in a neighbourhood of the data surface.",
      ],
      proofs: [
        "**Classifying standard equations.** Laplace $u_{xx}+u_{yy}=0$: $A=C=1$, $B=0$, $B^2-4AC=-4<0$ elliptic. Heat $u_t-u_{xx}=0$ in variables $(x,t)$: only $u_{xx}$ is present, $A=-1$, $B=C=0$, discriminant $0$: parabolic. Wave $u_{tt}-c^2u_{xx}=0$: $A=-c^2$, $C=1$, $B=0$, discriminant $4c^2>0$: hyperbolic. Tricomi $yu_{xx}+u_{yy}$: $A=y$, $C=1$, discriminant $-4y$: elliptic for $y>0$, hyperbolic for $y<0$ ✓. Equation $u_{xx}+4u_{xy}+4u_{yy}=0$: $16-16=0$ parabolic, single characteristic slope $\\frac{4}{2}=2$, $\\xi=y-2x$ and canonical form $u_{\\eta\\eta}=0$ giving $u=F(y-2x)+\\eta G(y-2x)$ with $\\eta=x$.",
        "**Characteristic solution of $u_{xx}+2u_{xy}-3u_{yy}=0$.** Slopes $3$ and $-1$, so $\\xi=y-3x$, $\\eta=y+x$; for $u=F(\\xi)+G(\\eta)$: $u_{xx}=9F''+G''$, $u_{xy}=-3F''+G''$, $u_{yy}=F''+G''$, hence $u_{xx}+2u_{xy}-3u_{yy}=(9-6-3)F''+(1+2-3)G''=0$ ✓. Initial data $u(x,0)=\\phi(x)$, $u_y(x,0)=\\psi(x)$ determine $F,G$ uniquely: $F(-3x)+G(x)=\\phi$, $F'(-3x)+G'(x)=\\psi$ gives a solvable system since the characteristic directions differ from the line $y=0$.",
        "**Transport and Burgers by characteristics.** $u_t+2u_x=0$, $u(x,0)=e^{-x^2}$: along $\\dot x=2$, $u$ is constant so $u(x,t)=e^{-(x-2t)^2}$ (the pulse travels right at speed $2$) ✓. For Burgers $u_t+uu_x=0$, $u(x,0)=e^{-x^2}$: $u=u_0(x-ut)$ implicitly; characteristics cross when $1+tu_0'(x_0)=0$, first at $t^*=-\\frac1{\\min u_0'}=\\frac{1}{\\sqrt2e^{-1/2}}=1.166$ (the minimum of $u_0'=-2xe^{-x^2}$ at $x=\\frac1{\\sqrt2}$ is $-0.858$) ✓: a shock forms at $t=1.166$.",
        "**Hadamard's instability numbers.** $u_n=\\frac{\\sin nx\\sinh ny}{n^2}$ satisfies $u_{xx}+u_{yy}=\\frac{(-n^2+n^2)\\sin nx\\sinh ny}{n^2}=0$ ✓ with $u(x,0)=0$ and $u_y(x,0)=\\frac{\\sin nx}n$ (since $\\partial_y\\sinh ny=n\\cosh ny$). The data has sup norm $\\frac1n\\to0$ but $\\sup_xu_n(x,1)=\\frac{\\sinh n}{n^2}$: $n=5$: $\\frac{74.2}{25}=2.97$; $n=10$: $\\frac{11\\,013}{100}=110.1$; $n=20$: $\\frac{2.4\\times10^8}{400}=6\\times10^5$. The zero solution is the limit of the data but not of the solutions.",
        "**Heat equation forward and backward.** For $u_t=u_{xx}$ on $(0,\\pi)$ with Dirichlet conditions, $u=\\sum b_ne^{-n^2t}\\sin nx$. Forward, the amplitude of mode $n=5$ after $t=0.1$ shrinks by $e^{-2.5}=0.082$, and high modes disappear: a smoothing, stable operator. Backward in time the same mode would be multiplied by $e^{+25t}$: for $t=0.1$ the factor is $12.2$, for mode $n=10$ it is $e^{10}=22\\,026$. A $10^{-6}$ measurement error in the $n=10$ component becomes $0.02$: the backward heat equation is ill-posed.",
        "**Quasilinear example with the principal symbol.** For $(u^2-1)u_{xx}+u_{tt}=0$ we have $A=u^2-1$, $B=0$, $C=1$ and discriminant $B^2-4AC=4(1-u^2)$: hyperbolic where $|u|<1$ and elliptic where $|u|>1$. The type depends on the solution itself, so the character of the problem can change as the solution evolves (a known difficulty in nonlinear elasticity and in two-phase flow models that lose hyperbolicity)",
      ],
      example: [
        "**Physics and engineering.** Elliptic equations: electrostatics, steady heat flow, elasticity (equilibrium); parabolic: diffusion, heat conduction, Black-Scholes; hyperbolic: waves, acoustics, electromagnetism (Maxwell), gas dynamics. Choosing a stable numerical scheme starts with the type (implicit schemes for parabolic stiffness, CFL-limited explicit schemes for hyperbolic, iterative or multigrid solvers for elliptic).",
        "**Inverse problems and imaging.** Inverse problems (deblurring, tomography, seismic inversion) are often ill-posed in the Hadamard sense: continuous dependence fails, so reconstruction needs regularization (Tikhonov, total variation) and stability estimates quantify how much noise is amplified.",
        "**Geometry and relativity.** Einstein's equations are hyperbolic (in suitable gauge) and the Cauchy problem is well posed (Choquet-Bruhat); the Ricci flow is parabolic (after DeTurck's trick); the Yamabe and minimal surface equations are elliptic; Tricomi-type mixed equations describe transonic flight.",
      ],
      mistakes: [
        "Reading the discriminant of the heat equation as a number in the variables $(x,t)$ without noting that only $u_{xx}$ appears: $B^2-4AC=0$ makes it parabolic, but the time derivative is first order (lower-order in the principal part).",
        "Applying the classification to a nonlinear equation without noting that the type may depend on the solution or the point; the \"type\" is a pointwise, solution-dependent property.",
        "Assuming every PDE problem is well posed: the Cauchy problem for Laplace's equation, the backward heat equation and the heat equation on a bounded domain with data prescribed at the final time are ill-posed.",
        "Expecting Cauchy-Kovalevskaya to produce global or stable solutions: it gives local analytic solutions only, and Lewy's example shows there are smooth linear equations with no solutions at all.",
        "Confusing characteristics for the type: a hyperbolic equation has real characteristics through every point, an elliptic one has none, but a parabolic equation has one family, not two.",
      ],
      formulas: [
        "$Au_{xx}+Bu_{xy}+Cu_{yy}$: $B^2-4AC<0$ elliptic, $=0$ parabolic, $>0$ hyperbolic; characteristics $\\frac{dy}{dx}=\\frac{B\\pm\\sqrt{B^2-4AC}}{2A}$",
        "$u_{tt}=c^2u_{xx}$: $u=F(x-ct)+G(x+ct)$; transport $u_t+au_x=0$: $u=f(x-at)$; Burgers: $\\frac{dx}{dt}=u$, breaking time $t^*=-\\frac1{\\min u_0'}$",
        "Hadamard: $u_n=\\frac{\\sin nx\\sinh ny}{n^2}$, data $\\frac1n\\to0$ but $\\sup u_n(x,1)=\\frac{\\sinh n}{n^2}\\to\\infty$; backward heat mode $e^{n^2t}$",
        "principal symbol $p(x,\\xi)=\\sum_{|\\alpha|=m}a_\\alpha\\xi^\\alpha$; elliptic iff $p\\ne0$ for $\\xi\\ne0$; characteristic iff $p(x,\\xi)=0$",
      ],
      deep: {
        intro: [
          "**Hyperbolic systems, symmetric hyperbolicity and energy estimates.** A first order system $u_t+\\sum A_j(x,t)u_{x_j}=0$ is **symmetric hyperbolic** if the $A_j$ are symmetric; then the energy $\\int|u|^2dx$ satisfies $\\frac d{dt}E\\le CE$ (integration by parts removes the principal terms) and the Cauchy problem is well posed in $H^s$. Strong hyperbolicity (real eigenvalues, diagonalizable symbol uniformly) suffices in one dimension, but in several variables a hyperbolic symbol with Jordan blocks can give weakly hyperbolic (ill-posed in $C^\\infty$) problems; this issue underlies the gauge conditions in general relativity.",
          "**Microlocal analysis and propagation of singularities.** The wave front set $WF(u)\\subset T^*\\mathbb R^n\\setminus0$ records where and in which direction $u$ is not smooth; Hormander's theorem says that for a solution of $Pu=f$, $WF(u)\\setminus WF(f)$ is contained in the characteristic set of $P$ and is invariant under the bicharacteristic (Hamiltonian) flow of the principal symbol, and for elliptic $P$ the characteristic set is empty so $WF(u)=WF(f)$ (elliptic regularity). This explains why waves propagate singularities, heat smooths and Laplace's equation has analytic solutions.",
        ],
        key: [
          "**Symmetric hyperbolic systems.** Symmetric $A_j$ gives an $L^2$ energy estimate and well-posedness in $H^s$.",
          "**Propagation of singularities.** $WF(u)$ moves along the Hamiltonian flow of the principal symbol on its zero set.",
          "**Weak hyperbolicity.** Jordan blocks in the symbol can destroy well-posedness in $C^\\infty$.",
        ],
        example: [
          "**Wave front for the wave equation.** For $u_{tt}=u_{xx}$ with data having a corner at $x=0$ the singularity splits into two corners following $x=t$ and $x=-t$; the bicharacteristics are the null lines with covectors $(\\xi,\\tau)=(\\pm1,\\pm1)$.",
          "**Weakly hyperbolic example.** The system $u_t=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}u_x$ has the symbol $A=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}$ with a double zero eigenvalue and a Jordan block; its solutions $u_2=g_2(x)$, $u_1=g_1(x)+tg_2'(x)$ lose one derivative, so it is not well posed in $L^2$ though all characteristics are real.",
          "**Energy for symmetric systems.** $u_t+Au_x=0$ with $A=A^T$ constant: $\\frac d{dt}\\frac12\\int|u|^2=-\\int u\\cdot Au_x=-\\frac12\\int(u\\cdot Au)_x=0$, so the $L^2$ norm is conserved.",
        ],
        mistakes: [
          "Believing real characteristics alone give well-posedness: with Jordan blocks the system is weakly hyperbolic and loses derivatives.",
          "Using the wave front set as if it were the singular support: $WF$ carries direction information and is finer.",
          "Treating the classification as global for systems with variable coefficients: strong hyperbolicity must hold uniformly.",
        ],
        formulas: [
          "symmetric hyperbolic: $u_t+\\sum A_ju_{x_j}=0$, $A_j=A_j^T$, $\\frac d{dt}\\lVert u\\rVert^2\\le C\\lVert u\\rVert^2$",
          "propagation: $WF(u)\\setminus WF(Pu)\\subset\\operatorname{Char}(P)$, invariant under the bicharacteristic flow",
          "elliptic regularity: $WF(u)=WF(Pu)$ when $\\operatorname{Char}(P)=\\emptyset$",
        ],
      },
      quiz: [
        mc("Basics", "A second order equation $Au_{xx}+Bu_{xy}+Cu_{yy}+\\dots=0$ is elliptic when", "$B^2-4AC<0$", ["$B^2-4AC>0$", "$B^2-4AC=0$", "$A=0$"], "Like Laplace's equation."),
        mc("Basics", "The wave equation $u_{tt}=c^2u_{xx}$ is", "hyperbolic", ["elliptic", "parabolic", "of mixed type"], "Discriminant $4c^2>0$."),
        mc("Key ideas", "For $u_{xx}+2u_{xy}-3u_{yy}=0$ the characteristic slopes are", "$3$ and $-1$", ["$1$ and $-3$", "$2$ and $0$", "$\\pm i$"], "$\\frac{2\\pm4}2$."),
        mc("Key ideas", "The Tricomi equation $yu_{xx}+u_{yy}=0$ is hyperbolic for", "$y<0$", ["$y>0$", "$y=1$", "all $y$"], "Discriminant $-4y>0$."),
        mc("Worked examples", "Burgers' equation with $u_0=e^{-x^2}$ first develops a shock at $t=$", "$\\approx1.166$", ["$1$", "$0.5$", "never"], "$-\\frac1{\\min u_0'}$."),
        mc("Worked examples", "In Hadamard's example the solution at $y=1$ for $n=10$ has amplitude about", "$110$", ["$0.1$", "$1$", "$10^{-3}$"], "$\\sinh(10)/100$."),
        mc("Worked examples", "Backward in time the heat equation multiplies mode $n=10$ by", "$e^{n^2t}$ (huge): ill-posed", ["$e^{-100t}$", "$1$", "$\\sin 10t$"], "Amplifies high frequencies."),
        mc("Theory and proofs", "Characteristic curves are those along which", "the Cauchy data do not determine the normal derivative", ["the solution vanishes", "the equation is linear", "the solution is constant always"], "$A\\phi_x^2+B\\phi_x\\phi_y+C\\phi_y^2=0$."),
        mc("Theory and proofs", "The Cauchy-Kovalevskaya theorem gives", "local analytic solutions for analytic data", ["global smooth solutions", "stable solutions", "uniqueness only"], "Proof by majorants."),
        mc("Theory and proofs", "A symmetric hyperbolic system has", "an $L^2$ energy estimate (well-posed in $H^s$)", ["no solutions", "an ill-posed Cauchy problem", "only analytic solutions"], "Integration by parts."),
        mc("Common mistakes", "The heat equation is", "parabolic (first order in time, second order in space)", ["hyperbolic", "elliptic", "of mixed type"], "Discriminant $0$."),
        mc("Common mistakes", "A well-posed problem needs", "existence, uniqueness and continuous dependence on data", ["only existence", "only uniqueness", "analytic data"], "Hadamard."),
        mc("Common mistakes", "A hyperbolic equation with real characteristics can still be ill-posed if", "it is only weakly hyperbolic (Jordan blocks)", ["it is linear", "it has constant coefficients and a symmetric symbol", "it is first order scalar"], "Derivatives are lost.", true),
        mc("Quick reference", "The principal symbol of the Laplacian is", "$|\\xi|^2$", ["$\\xi$", "$\\xi_0^2-|\\xi'|^2$", "$1$"], "Elliptic: nonzero for $\\xi\\ne0$."),
        mc("Quick reference", "Information in a hyperbolic equation propagates", "along characteristics at finite speed", ["instantly everywhere", "only forward in space", "not at all"], "Domain of dependence."),
      ],
    },
  );

  // ---- Figures: the three types by the sign of the discriminant; Hadamard's instability. ----
  const types = (() => {
    let inner = text(240, 14, "Type from the sign of B^2 - 4AC (Tricomi: y u_xx + u_yy = 0)", label("fg-ta", "middle", 11));
    const ox = 40; const oy = 90;
    inner += rect(ox, 34, 190, 56, "fg-fill-b") + rect(ox, oy, 190, 56, "fg-fill-a") + line(ox, oy, ox + 190, oy, "fg-c");
    inner += text(ox + 95, 50, "y > 0: elliptic (no real characteristics)", label("fg-tb", "middle", 10)) + text(ox + 95, 64, "like Laplace: smoothing, Dirichlet data", label("fg-tb", "middle", 9));
    inner += text(ox + 95, 112, "y < 0: hyperbolic (real characteristics)", label("fg-ta", "middle", 10)) + text(ox + 95, 128, "like the wave equation: finite speed", label("fg-ta", "middle", 9));
    inner += text(ox + 95, oy - 4, "y = 0: parabolic (sonic line)", label("fg-tc", "middle", 9));
    const rows = [["u_xx + u_yy = 0", "elliptic", "fg-tb"], ["u_t = u_xx", "parabolic", "fg-tc"], ["u_tt = c^2 u_xx", "hyperbolic", "fg-ta"]];
    rows.forEach((r, i) => { inner += text(262, 56 + i * 30, r[0], label("fg-t", "start", 10)) + text(400, 56 + i * 30, r[1], label(r[2], "start", 10)); });
    inner += text(262, 150, "data: Dirichlet / initial / Cauchy", label("fg-tm", "start", 9));
    return FG.svg(inner, "A plane divided by a horizontal line into an upper elliptic region and a lower hyperbolic region for the Tricomi equation, with the parabolic line between them, next to a table of Laplace, heat and wave equations and their types", { w: 480, h: 176 });
  })();
  const hadamard = (() => {
    let inner = text(240, 14, "Hadamard: Laplace Cauchy problem, u_n = sin(nx) sinh(ny) / n^2", label("fg-ta", "middle", 11));
    const ox = 50; const oy = 140; const sx = 36;
    inner += line(ox, oy, ox + 9 * sx, oy, "fg-axis") + line(ox, oy, ox, 30, "fg-axis");
    let dData = ""; let dSol = "";
    for (let n = 1; n <= 9; n += 1) { const x = ox + n * sx - sx / 2; dData += `${n === 1 ? "M" : "L"}${FG.n(x)},${FG.n(oy - 100 / n * 0.9)} `; const v = Math.sinh(n) / (n * n); dSol += `${n === 1 ? "M" : "L"}${FG.n(x)},${FG.n(oy - Math.min(105, Math.log10(v + 1) * 36))} `; }
    inner += path(dData, "fg-a") + path(dSol, "fg-b");
    inner += text(ox + 9 * sx - 4, oy - 100 / 9 * 0.9 - 6, "blue: data size 1/n -> 0", label("fg-ta", "end", 10)) + text(ox + 70, 32, "orange: solution size at y = 1, sinh(n)/n^2 (log scale)", label("fg-tb", "start", 10));
    inner += text(ox + 4.5 * sx, oy + 14, "n = 1, 2, ..., 9", label("fg-tm", "middle", 10));
    return FG.svg(inner, "Two curves against the frequency n, the data size one over n decreasing to zero while the size of the solution at y equal one, sinh of n over n squared, grows rapidly, illustrating Hadamard's example of an ill posed Cauchy problem for Laplace's equation", { w: 480, h: 176 });
  })();
  FIGURES["classification-of-pdes-characteristics-elliptic-parabolic-hyperbolic-types-well-posedness-and-cauchy-kovalevskaya"] = [
    { section: "Key ideas", caption: "The sign of B^2 - 4AC decides the type, and the Tricomi equation changes type across y = 0.", svg: types },
    { section: "Worked examples", caption: "Data tend to zero while the solution blows up: the Cauchy problem for Laplace is ill posed.", svg: hadamard },
  ];
})();
