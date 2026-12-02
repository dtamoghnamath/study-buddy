// Built-in topics (Mathematics, graduate, Partial differential equations, part 6): nonlinear conservation laws and shocks.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "nonlinear-conservation-laws-burgers-equation-characteristics-shocks-rankine-hugoniot-entropy-and-the-riemann-problem",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Nonlinear Conservation Laws: Burgers' Equation, Characteristics, Shocks, Rankine-Hugoniot, Entropy Conditions and the Riemann Problem",
      keywords: ["nonlinear conservation laws and shock waves", "burgers equation and breaking time of characteristics", "rankine hugoniot jump condition and shock speed", "entropy condition and lax admissibility", "riemann problem and rarefaction wave", "traffic flow model lighthill whitham richards", "weak solutions of conservation laws are not unique", "viscous burgers equation and hopf cole transformation", "kruzkov entropy solution and l1 contraction", "equal area rule for multivalued characteristics", "shock profile as a travelling wave of viscous burgers", "conservation law versus nonconservative form shock speed", "genuinely nonlinear systems and euler equations of gas dynamics", "vanishing viscosity limit"],
      intro: [
        "A **scalar conservation law** $u_t+f(u)_x=0$ says that the quantity $u$ is transported with flux $f(u)$: $\\frac d{dt}\\int_a^bu\\,dx=f(u(a))-f(u(b))$. Examples: Burgers' equation $u_t+(\\frac{u^2}2)_x=0$ (a model of gas dynamics), the Lighthill-Whitham-Richards traffic model $\\rho_t+(\\rho(1-\\rho))_x=0$, and the Euler equations of compressible flow. When $f$ is nonlinear the characteristics $\\frac{dx}{dt}=f'(u)$ have slopes that depend on the solution, so they **cross in finite time** even for smooth data and the classical solution breaks down: a **shock** (a jump discontinuity) forms.",
        "After breaking, solutions must be understood in the **weak** (integral) sense: $\\iint(u\\varphi_t+f(u)\\varphi_x)dxdt+\\int u_0\\varphi(x,0)dx=0$ for all test functions $\\varphi$. Weak solutions are not unique: the **Rankin-Hugoniot jump condition** $s=\\frac{[f]}{[u]}$ determines the speed of a shock but both shocks and rarefactions can connect the same states, so an **entropy condition** (Lax, Oleinik, Kruzkov) selects the physical solution, the limit of vanishing viscosity. The **Riemann problem** (piecewise constant data with a single jump) is the building block of both the theory and the numerical schemes (Godunov).",
        "This guide solves Burgers' equation by characteristics, computes breaking times, derives Rankin-Hugoniot, constructs shocks and rarefaction fans with numbers (including a traffic jam), shows the nonuniqueness of weak solutions, and explains the entropy condition and the viscous profile via the Hopf-Cole transformation.",
      ],
      key: [
        "**Characteristics.** For $u_t+f(u)_x=0$, $u$ is constant along the curves $\\frac{dx}{dt}=f'(u)$. For Burgers ($f=\\frac{u^2}2$): $u(x,t)=u_0(x-ut)$ implicitly. The characteristics from $x_0$ are straight lines $x=x_0+u_0(x_0)t$ and they cross when $1+tu_0'(x_0)=0$: the **breaking time** is $t^*=-\\frac1{\\min u_0'}$. For $u_0=e^{-x^2}$: $\\min u_0'=-\\sqrt2e^{-1/2}=-0.858$ at $x=\\frac1{\\sqrt2}$, so $t^*=1.166$.",
        "**Weak solutions and Rankine-Hugoniot.** A piecewise smooth weak solution with a jump along $x=s(t)$ satisfies $s'=\\frac{f(u_r)-f(u_l)}{u_r-u_l}$. For Burgers: $s=\\frac{u_l+u_r}2$. Example: $u_l=1$, $u_r=0$ gives $s=\\frac12$; the shock moves at the average of the two states.",
        "**Conservation form matters.** The equations $u_t+(\\frac{u^2}2)_x=0$ and $(u^2)_t+(\\frac{2u^3}3)_x=0$ agree for smooth solutions but have different shock speeds. For $u_l=1$, $u_r=0$ the first gives $s=\\frac12$ and the second $s=\\frac{[2u^3/3]}{[u^2]}=\\frac23$. The physical conservation law (mass, momentum, energy) decides which weak form is correct",
        "**Nonuniqueness and the entropy condition.** Burgers with $u_0=0$ for $x<0$ and $1$ for $x>0$ has the **rarefaction** $u=\\frac xt$ on $0<x<t$ (continuous, physical) and also the weak solution with a jump $s=\\frac12$ (an expansion shock, unphysical). **Lax's entropy condition** for a shock: $f'(u_l)>s>f'(u_r)$ (characteristics enter the shock from both sides). For convex $f$ it means $u_l>u_r$ (Burgers shocks go down); the Oleinik condition and Kruzkov's entropy inequalities $\\eta(u)_t+q(u)_x\\le0$ for convex $\\eta$ give existence and uniqueness for scalar laws with $L^1$ contraction.",
        "**Riemann problem for convex flux.** Data $u_l$ for $x<0$, $u_r$ for $x>0$: if $u_l>u_r$ a shock with speed $s=\\frac{[f]}{[u]}$; if $u_l<u_r$ a rarefaction fan $f'(u)=\\frac xt$ between $x=f'(u_l)t$ and $x=f'(u_r)t$. Burgers: $u_l=0,u_r=1$: $u=\\frac xt$ for $0<x<t$.",
        "**Traffic flow (LWR).** With density $\\rho\\in[0,1]$ and flux $f=\\rho(1-\\rho)$ (maximum $\\frac14$ at $\\rho=\\frac12$), characteristic speed $f'=1-2\\rho$. A queue of density $\\rho_r=0.8$ behind free-flowing traffic of density $\\rho_l=0.2$: shock speed $s=\\frac{f(0.8)-f(0.2)}{0.6}=\\frac{0.16-0.16}{0.6}=0$: the back of the queue is **stationary**. In general $s=1-\\rho_l-\\rho_r$. The Lax condition $f'(0.2)=0.6>0>f'(0.8)=-0.6$ holds: this shock is admissible.",
        "**Traffic light turning green.** Data $\\rho_l=1$ (jammed), $\\rho_r=0$ (empty): a rarefaction fan $\\rho=\\frac12(1-\\frac xt)$ for $-t<x<t$ (from $f'=1-2\\rho=\\frac xt$). The front of the queue starts moving backwards at speed $1$ (the maximum wave speed) and the flow at $x=0$ is the maximum $\\frac14$ for all $t>0$.",
        "**Viscous Burgers and Hopf-Cole.** $u_t+uu_x=\\nu u_{xx}$ is linearized by $u=-2\\nu\\frac{\\phi_x}\\phi$, which turns it into the heat equation $\\phi_t=\\nu\\phi_{xx}$. It has the travelling shock profile $u=\\frac{u_l+u_r}2-\\frac{u_l-u_r}2\\tanh\\frac{(u_l-u_r)(x-st)}{4\\nu}$ with $s=\\frac{u_l+u_r}2$; the width is $\\frac{4\\nu}{u_l-u_r}$ ($0.04$ for $u_l=1,u_r=0$, $\\nu=0.01$). As $\\nu\\to0$ the profile converges to the entropy shock: the **vanishing viscosity** selection.",
        "**Systems.** For systems $u_t+f(u)_x=0$ ($u\\in\\mathbb R^m$, e.g. the Euler equations $\\rho,\\rho v,E$) the Jacobian $Df$ has real eigenvalues (hyperbolicity) with eigenvalue families that are **genuinely nonlinear** (shocks and rarefactions, like Burgers) or **linearly degenerate** (contact discontinuities). Lax solved the Riemann problem for small data; Glimm proved global existence for small total variation; uniqueness and large data remain open in general.",
      ],
      theory: [
        "**Derivation of Rankine-Hugoniot.** Let $u$ be a weak solution with a jump across $x=s(t)$. Applying the integral conservation law to a small box around the discontinuity gives $\\frac d{dt}\\int_a^bu\\,dx=f(u(a))-f(u(b))$; the left side equals $s'(u_l-u_r)+O(b-a)$ and the right side $f(u_l)-f(u_r)$, so $s'=\\frac{f(u_l)-f(u_r)}{u_l-u_r}$. Geometrically the speed is the slope of the chord of the graph of $f$ between $u_l$ and $u_r$, while characteristic speeds are tangent slopes.",
        "**Breaking of smooth solutions.** The solution of $u_t+f(u)_x=0$ is $u(x,t)=u_0(x_0)$ with $x=x_0+f'(u_0(x_0))t$. The map $x_0\\mapsto x$ has derivative $1+tf''(u_0)u_0'$, which vanishes at the first time $t^*=-\\frac1{\\min f''(u_0)u_0'}$ when $f''(u_0)u_0'<0$ somewhere. Then $u_x\\to-\\infty$ (gradient blow-up) while $u$ stays bounded. If $f''(u_0)u_0'\\ge0$ everywhere the solution is global (a rarefaction). Genuine nonlinearity is exactly $f''\\ne0$.",
        "**Equal-area rule.** After $t^*$ the characteristic solution is multivalued (three values at some $x$). The weak solution replaces the multivalued graph by a jump at the position that makes the two lobes cut off by the jump have **equal area** (conservation of $\\int u\\,dx$). For Burgers with data $u_0=-\\sin x$-type profiles, this gives the shock position and the sawtooth (N-wave) as $t\\to\\infty$, with amplitude decaying like $\\frac1t$ and total variation shrinking.",
        "**Entropy inequalities.** A convex $\\eta$ with entropy flux $q'=\\eta'f'$ satisfies $\\eta(u)_t+q(u)_x=0$ for smooth solutions. At a shock the admissibility condition is $s[\\eta]-[q]\\le0$ with $[g]=g_l-g_r$ (energy dissipation). For Burgers with $\\eta=\\frac{u^2}2$, $q=\\frac{u^3}3$: $s[\\eta]-[q]=\\frac{u_l+u_r}2\\cdot\\frac{u_l^2-u_r^2}2-\\frac{u_l^3-u_r^3}3=-\\frac{(u_l-u_r)^3}{12}\\le0$ iff $u_l\\ge u_r$ ✓: the energy $\\int\\frac{u^2}2$ decays at a shock at the rate $\\frac{(u_l-u_r)^3}{12}$.",
        "**Kruzkov's theory.** For $u_0\\in L^\\infty\\cap L^1$ there is a unique entropy solution (the limit of vanishing viscosity), and any two entropy solutions satisfy the $L^1$ contraction $\\lVert u(t)-v(t)\\rVert_{L^1}\\le\\lVert u_0-v_0\\rVert_{L^1}$ (via the doubling of variables). It also satisfies the maximum principle $\\min u_0\\le u\\le\\max u_0$ and total variation diminishing $TV(u(t))\\le TV(u_0)$, properties imitated by monotone and TVD numerical schemes (Godunov, Lax-Friedrichs).",
        "**Hopf-Cole.** Writing $u=\\psi_x$ gives the potential Burgers equation $\\psi_t+\\frac12\\psi_x^2=\\nu\\psi_{xx}$, and $\\psi=-2\\nu\\ln\\phi$ turns it into $\\phi_t=\\nu\\phi_{xx}$. The solution formula $u=\\frac{\\int\\frac{x-y}te^{-G/2\\nu}dy}{\\int e^{-G/2\\nu}dy}$ with $G=\\frac{(x-y)^2}{2t}+\\int_0^yu_0$ has the limit $\\nu\\to0$ given by the **Hopf-Lax formula** $u=\\frac{x-y^*(x,t)}t$ with $y^*$ minimizing $G$: a variational characterization, connecting conservation laws with Hamilton-Jacobi equations (viscosity solutions).",
      ],
      proofs: [
        "**Breaking time for the Gaussian.** $u_0=e^{-x^2}$: $u_0'=-2xe^{-x^2}$, $u_0''=(4x^2-2)e^{-x^2}=0$ at $x=\\frac1{\\sqrt2}$, where $u_0'=-\\sqrt2e^{-1/2}=-0.8578$ is the minimum. $1+tu_0'(x_0)=0$ first at $t^*=\\frac1{0.8578}=1.166$ ✓. At that time the profile has a vertical tangent at $x=x_0+u_0(x_0)t^*=0.707+0.6065\\cdot1.166=1.414$. For $u_0=\\sin x$ the breaking time is $t^*=1$ and the shock forms at $x=\\pi$ (and $x=0$ by symmetry): characteristics from $x_0=\\pi$ with slope $\\cos\\pi=-1$ meet those from neighbours.",
        "**Shock for step data.** $u_l=1$, $u_r=0$ for Burgers: $s=\\frac{f(1)-f(0)}{1-0}=\\frac12$. The solution is $u=\\mathbf 1_{\\{x<t/2\\}}$. Check the integral law: $\\int_{-L}^Lu\\,dx=L+\\frac t2$, so $\\frac{d}{dt}=\\frac12=f(u(-L))-f(u(L))=\\frac12-0$ ✓. Entropy: $f'(1)=1>\\frac12>f'(0)=0$ ✓ (Lax). The reversed data $u_l=0$, $u_r=1$ also has the weak solution $u=\\mathbf 1_{\\{x>t/2\\}}$ ($s=\\frac12$) but $f'(0)=0<\\frac12<1=f'(1)$ violates Lax: it is an unphysical expansion shock; the entropy solution is the fan $u=\\frac xt$ on $[0,t]$ ✓ continuous and satisfying the equation: $u_t+uu_x=-\\frac x{t^2}+\\frac xt\\cdot\\frac1t=0$ ✓.",
        "**Conservation form and shock speeds.** For $u_l=1$, $u_r=0$: form A ($f=\\frac{u^2}2$): $s=\\frac{1/2-0}{1-0}=\\frac12$. Form B, the equation $(u^2)_t+(\\frac{2u^3}3)_x=0$ for the density $w=u^2$: $s=\\frac{[2u^3/3]}{[u^2]}=\\frac{2/3}{1}=\\frac23$. They differ, although both are equivalent to $u_t+uu_x=0$ for smooth $u$. Physically, form A conserves momentum-like $\\int u$, form B conserves $\\int u^2$; a numerical scheme in the wrong form converges to the wrong shock speed.",
        "**Traffic jam arithmetic.** $f=\\rho(1-\\rho)$. Free flow $\\rho_l=0.2$, jam $\\rho_r=0.8$: $f(0.2)=0.16=f(0.8)$ so $s=0$ ✓: cars arriving at flow $0.16$ meet the queue where the flow is also $0.16$ (they stop and are released at the same rate): the back of the jam stays at the same place. If the free flow is heavier, $\\rho_l=0.4$ ($f=0.24$): $s=1-0.4-0.8=-0.2$, the back of the jam moves upstream at speed $0.2$ (the jam grows backwards). For $\\rho_l=0.1$, $\\rho_r=0.8$: $s=0.1>0$: the jam shrinks. Lax: $f'(0.4)=0.2>-0.2>f'(0.8)=-0.6$ ✓.",
        "**Viscous shock profile.** Insert $u=U(\\xi)$, $\\xi=x-st$ into $u_t+uu_x=\\nu u_{xx}$: $-sU'+UU'=\\nu U''$, integrate: $\\nu U'=\\frac{U^2}2-sU+C=\\frac12(U-u_l)(U-u_r)$ with $s=\\frac{u_l+u_r}2$. Solving, $U=\\frac{u_l+u_r}2-\\frac{u_l-u_r}2\\tanh\\frac{(u_l-u_r)\\xi}{4\\nu}$ ✓. For $u_l=1$, $u_r=0$, $\\nu=0.01$: $U=\\frac12-\\frac12\\tanh(25\\xi)$: the transition from $0.88$ to $0.12$ occurs over $|\\xi|<0.04$ and sharpens to the entropy shock as $\\nu\\to0$. The viscous profile exists only for $u_l>u_r$, which is the entropy condition ✓ (for $u_l<u_r$ the ODE has no connecting orbit).",
        "**Energy dissipation at a shock.** For $u_l=1$, $u_r=0$: the energy flux defect is $\\frac{(u_l-u_r)^3}{12}=\\frac1{12}$: the integral $\\int\\frac{u^2}2dx$ of the shock solution is $\\frac12(\\frac t2+L)$, whose rate of change is $\\frac14$, while the flux $\\frac{u^3}3$ difference at the ends is $\\frac13$; the discrepancy $\\frac14-\\frac13=-\\frac1{12}$ is the dissipation at the shock ✓. A smooth solution would conserve this energy exactly. The dissipated energy is the signature of the entropy solution (it becomes heat in the viscous layer).",
      ],
      example: [
        "**Gas dynamics and aerodynamics.** Shock waves in compressible flow (sonic booms, blast waves, supersonic flight) are described by the Euler equations; the Rankine-Hugoniot conditions give pressure, density and velocity jumps across a normal shock (Mach number jumps from $M_1>1$ to $M_2<1$), and entropy increases across the shock as required by the second law.",
        "**Traffic, crowds and floods.** The LWR model explains stop-and-go waves and queue growth; shallow water equations give hydraulic jumps and tidal bores (a bore is a shock); flood and dam-break problems are Riemann problems; supply-chain and crowd flow models use the same conservation-law structure.",
        "**Numerical methods and computation.** Finite volume schemes (Godunov, Roe, WENO) approximate conservation laws using Riemann solvers at cell interfaces; the Lax-Wendroff theorem says a consistent conservative scheme that converges gives a weak solution, which is why conservative form is essential; entropy-stable and TVD schemes avoid oscillations and nonphysical shocks.",
      ],
      mistakes: [
        "Using a non-conservative form of the equation (e.g. $u_t+uu_x=0$ discretized as is) to compute shocks: the shock speed will be wrong; conservation form, with the right conserved quantity, is essential.",
        "Accepting every weak solution as physical: the jump $u_l=0$, $u_r=1$ satisfies Rankin-Hugoniot but violates the entropy condition; the correct solution is the rarefaction fan.",
        "Computing the shock speed as the average of the characteristic speeds: this is true only for Burgers' quadratic flux; in general $s=\\frac{[f]}{[u]}$ is the chord slope (for traffic $s=1-\\rho_l-\\rho_r$).",
        "Expecting smooth data to give smooth solutions: breaking occurs in finite time whenever $f''(u_0)u_0'<0$ somewhere, however smooth the data.",
        "Applying the Lax condition in the wrong direction: for a convex flux shocks require $u_l>u_r$ (characteristics converge into the shock); the reversed data produce a rarefaction.",
      ],
      formulas: [
        "$u_t+f(u)_x=0$: characteristics $\\frac{dx}{dt}=f'(u)$; breaking $t^*=-\\frac1{\\min f''(u_0)u_0'}$ (Burgers: $-\\frac1{\\min u_0'}$); Rankine-Hugoniot $s=\\frac{f(u_r)-f(u_l)}{u_r-u_l}$",
        "Lax: $f'(u_l)>s>f'(u_r)$; Burgers shock speed $\\frac{u_l+u_r}2$; rarefaction $f'(u)=\\frac xt$; entropy defect $-\\frac{(u_l-u_r)^3}{12}$",
        "traffic $f=\\rho(1-\\rho)$: $s=1-\\rho_l-\\rho_r$, max flow $\\frac14$ at $\\rho=\\frac12$; green light fan $\\rho=\\frac12(1-\\frac xt)$",
        "Hopf-Cole: $u=-2\\nu\\frac{\\phi_x}\\phi$, $\\phi_t=\\nu\\phi_{xx}$; viscous shock $\\tanh\\frac{(u_l-u_r)(x-st)}{4\\nu}$, width $\\frac{4\\nu}{u_l-u_r}$",
      ],
      deep: {
        intro: [
          "**Systems of conservation laws: Glimm, Riemann solvers and compensated compactness.** For $m\\times m$ strictly hyperbolic systems $u_t+f(u)_x=0$, Lax's theory constructs the Riemann solution from $m$ waves (shocks, rarefactions or contact discontinuities for each characteristic family) when the data are close; Glimm's random choice scheme gives global weak solutions for data of small total variation, Bressan's front tracking and the Bianchini-Bressan vanishing viscosity theorem give uniqueness and stability in $BV$ for small data. For $2\\times2$ systems, DiPerna used **compensated compactness** (Tartar-Murat div-curl lemma) to prove existence for large $L^\\infty$ data.",
          "**Multidimensional conservation laws and open problems.** In several space dimensions ($u_t+\\operatorname{div}f(u)=0$) Kruzkov's theory still gives well-posedness for scalar laws, but systems such as the multidimensional Euler equations are not well-posed in $BV$ (Elling, De Lellis-Szekelyhidi convex integration produces **wild** weak solutions satisfying the entropy inequality), so selecting physical solutions requires more than the entropy inequality; Lions' kinetic formulation and averaging lemmas give regularity for scalar laws, and the problem of global well-posedness for 3D Euler and for shock formation in multi-D (Christodoulou) is a major open area.",
        ],
        key: [
          "**Glimm and Bianchini-Bressan.** Small $BV$ data: global existence and stability for systems.",
          "**Convex integration.** Wild weak solutions of multi-D Euler satisfy the entropy inequality.",
          "**Kinetic formulation.** Averaging lemmas give regularity for scalar laws.",
        ],
        example: [
          "**Hopf-Lax for Burgers.** With $u_0=\\mathbf 1_{[0,1]}$-type data (a bump, $\\int u_0=1$): at large $t$ the solution is the N- or triangle wave $u=\\frac xt$ for $0<x<\\sqrt{2t}$ with a shock at $x=\\sqrt{2t}$ (area $\\frac12\\cdot\\sqrt{2t}\\cdot\\sqrt{\\frac{2}t}=1$ ✓), the amplitude decaying like $t^{-1/2}$.",
          "**Wild solutions.** For multi-D isentropic Euler, convex integration constructs infinitely many entropy solutions for the same Riemann data in some regimes (Chiodaroli-De Lellis-Kreml), showing that the entropy inequality alone does not give uniqueness.",
          "**Sonic boom.** An aircraft at Mach $2$ creates a Mach cone with half-angle $\\arcsin\\frac1M=30^\\circ$; the shock strength is $O(M^2-1)$ and the pressure jump across a normal shock at $M=2$ is $\\frac{p_2}{p_1}=\\frac{2\\gamma M^2-(\\gamma-1)}{\\gamma+1}=4.5$ for $\\gamma=1.4$.",
        ],
        mistakes: [
          "Assuming entropy inequalities pick a unique solution for systems in several dimensions: convex integration shows they do not.",
          "Using $BV$ theory beyond small data: for large data $BV$ solutions can fail to exist (blow-up of total variation).",
          "Equating a Mach cone angle $\\arcsin\\frac1M$ with the shock angle for strong shocks: strong oblique shocks have different angles (the $\\theta$-$\\beta$-$M$ relation).",
        ],
        formulas: [
          "triangle wave: $u=\\frac xt$ for $0<x<\\sqrt{2At}$ with shock at $\\sqrt{2At}$ ($A=\\int u_0$); normal shock: $\\frac{p_2}{p_1}=\\frac{2\\gamma M^2-(\\gamma-1)}{\\gamma+1}$",
          "Mach angle $\\mu=\\arcsin\\frac1M$; Glimm: small $TV$ gives global weak solutions; Kruzkov: $\\lVert u-v\\rVert_{L^1}$ non-increasing",
          "entropy: $\\eta(u)_t+q(u)_x\\le0$, $q'=\\eta'f'$",
        ],
      },
      quiz: [
        mc("Basics", "A scalar conservation law is", "$u_t+f(u)_x=0$", ["$u_t=u_{xx}$", "$u_{tt}=u_{xx}$", "$u_x=0$"], "Flux form."),
        mc("Basics", "In Burgers' equation the characteristics are", "straight lines with slope $u_0(x_0)$", ["circles", "parallel always", "all vertical"], "$u$ is constant along them."),
        mc("Key ideas", "The Rankine-Hugoniot shock speed is", "$\\frac{[f]}{[u]}$ (chord slope)", ["$f'(u_l)$", "$\\frac{u_l+u_r}2$ always", "$0$"], "Burgers: the average."),
        mc("Key ideas", "A traffic queue with $\\rho_l=0.2$, $\\rho_r=0.8$ has shock speed", "$0$", ["$0.6$", "$-0.6$", "$1$"], "$f(0.2)=f(0.8)$."),
        mc("Worked examples", "Burgers with $u_0=e^{-x^2}$ first breaks at $t=$", "$\\approx1.166$", ["$0.5$", "$2$", "never"], "$\\frac1{\\sqrt2e^{-1/2}}$."),
        mc("Worked examples", "For $u_l=1$, $u_r=0$ the Burgers shock speed is", "$\\frac12$", ["$1$", "$0$", "$\\frac23$"], "Average of the states."),
        mc("Worked examples", "For $u_l=0$, $u_r=1$ the physical solution is", "the rarefaction fan $u=\\frac xt$ on $0<x<t$", ["a shock of speed $\\frac12$", "constant", "a shock of speed $1$"], "Lax condition fails for the shock."),
        mc("Theory and proofs", "Lax's entropy condition for a shock requires", "$f'(u_l)>s>f'(u_r)$", ["$f'(u_l)<s$", "$s=0$", "$f''=0$"], "Characteristics enter the shock."),
        mc("Theory and proofs", "The viscous Burgers equation is linearized by", "the Hopf-Cole transformation $u=-2\\nu\\phi_x/\\phi$", ["Fourier transform only", "the Laplace transform", "separation of variables"], "Gives the heat equation."),
        mc("Theory and proofs", "Kruzkov's theory gives for scalar laws", "existence, uniqueness and $L^1$ contraction of entropy solutions", ["only existence", "nonuniqueness", "smooth solutions"], "Doubling of variables."),
        mc("Common mistakes", "The conservation forms $(u)_t+(\\frac{u^2}2)_x=0$ and $(u^2)_t+(\\frac23u^3)_x=0$", "have different shock speeds ($\\frac12$ vs $\\frac23$)", ["have the same shocks", "are different for smooth solutions", "have no shocks"], "Equivalent only for smooth solutions."),
        mc("Common mistakes", "Smooth initial data give smooth solutions for all time", "false: characteristics cross in finite time if $f''u_0'<0$ somewhere", ["true for conservation laws", "true for Burgers only", "true if $u_0$ is analytic"], "Gradient blow-up.", true),
        mc("Common mistakes", "A weak solution satisfying Rankine-Hugoniot is automatically physical", "false: the entropy condition must also hold", ["true", "true for convex flux only", "true for $s>0$"], "Expansion shocks are unphysical."),
        mc("Quick reference", "For traffic flow $f=\\rho(1-\\rho)$ the shock speed is", "$1-\\rho_l-\\rho_r$", ["$\\rho_l+\\rho_r$", "$\\frac{\\rho_l+\\rho_r}2$", "$1$"], "Chord slope of a parabola."),
        mc("Quick reference", "The width of the viscous Burgers shock is about", "$\\frac{4\\nu}{u_l-u_r}$", ["$\\nu$", "$u_l-u_r$", "$4\\nu^2$"], "$\\tanh\\frac{(u_l-u_r)\\xi}{4\\nu}$."),
      ],
    },
  );

  // ---- Figures: crossing characteristics of Burgers; shock versus rarefaction for the two orderings of data. ----
  const chars = (() => {
    let inner = text(240, 14, "Burgers, u0 = e^(-x^2): characteristics x = x0 + u0(x0) t cross at t* = 1.166", label("fg-ta", "middle", 11));
    const ox = 60; const oy = 150; const sx = 36; const st = 80;
    inner += line(ox, oy, ox + 8 * sx, oy, "fg-axis") + line(ox + 3 * sx, oy, ox + 3 * sx, 30, "fg-axis");
    for (let k = -8; k <= 12; k += 1) { const x0 = k * 0.3; const u = Math.exp(-x0 * x0); const tmax = 1.9; inner += line(ox + (x0 + 3) * sx, oy, ox + (x0 + u * tmax + 3) * sx, oy - tmax * st * 0.6, k === 0 ? "fg-c" : "fg-a"); }
    inner += line(ox, oy - 1.166 * st * 0.6, ox + 8 * sx, oy - 1.166 * st * 0.6, "fg-b");
    inner += text(ox + 8 * sx + 4, oy - 1.166 * st * 0.6 + 4, "t* = 1.166", label("fg-tb", "start", 10)) + text(ox + 8 * sx + 4, oy + 4, "t = 0", label("fg-tm", "start", 10));
    inner += text(ox + 4, 36, "lines cross: gradient blow-up", label("fg-tc", "start", 10));
    return FG.svg(inner, "A family of straight characteristic lines for Burgers equation starting at time zero with slopes given by a Gaussian initial profile, the lines leaning more where the profile is large and crossing near a time of one point one six six marked by a horizontal line", { w: 480, h: 176 });
  })();
  const shockfan = (() => {
    let inner = text(240, 14, "Riemann problem for Burgers: shock (u_l > u_r) versus fan (u_l < u_r)", label("fg-ta", "middle", 11));
    const ox1 = 20; const ox2 = 250; const oy = 140; const w = 200; const h = 100;
    [ox1, ox2].forEach((ox) => { inner += line(ox, oy, ox + w, oy, "fg-axis") + line(ox + w / 2, oy, ox + w / 2, oy - h, "fg-axis"); });
    inner += line(ox1 + w / 2, oy, ox1 + w / 2 + 70, oy - h * 0.9, "fg-b") + text(ox1 + w / 2 + 74, oy - h * 0.9 + 12, "shock s = 1/2", label("fg-tb", "start", 10));
    inner += text(ox1 + 30, oy - 20, "u = 1", label("fg-ta", "middle", 10)) + text(ox1 + w - 30, oy - 20, "u = 0", label("fg-ta", "middle", 10));
    [0, 0.25, 0.5, 0.75, 1].forEach((v) => { inner += line(ox2 + w / 2, oy, ox2 + w / 2 + v * 80, oy - h * 0.9, "fg-c"); });
    inner += text(ox2 + w / 2 + 12, oy - h * 0.9 - 6, "fan: u = x/t", label("fg-tc", "start", 10));
    inner += text(ox2 + 30, oy - 20, "u = 0", label("fg-ta", "middle", 10)) + text(ox2 + w - 30, oy - 20, "u = 1", label("fg-ta", "middle", 10));
    inner += text(ox1 + w / 2, oy + 14, "x (t upward)", label("fg-tm", "middle", 9)) + text(ox2 + w / 2, oy + 14, "x (t upward)", label("fg-tm", "middle", 9));
    inner += text(ox1 + w / 2, 168, "Lax: 1 > 1/2 > 0 holds", label("fg-tc", "middle", 10)) + text(ox2 + w / 2, 168, "a jump here would violate Lax", label("fg-tb", "middle", 10));
    return FG.svg(inner, "Two space time diagrams, on the left a shock line of slope one half separating the state one on the left from zero on the right, and on the right a fan of characteristics spreading from the origin between the states zero and one, the entropy solution for the reversed data", { w: 480, h: 176 });
  })();
  FIGURES["nonlinear-conservation-laws-burgers-equation-characteristics-shocks-rankine-hugoniot-entropy-and-the-riemann-problem"] = [
    { section: "Key ideas", caption: "Characteristics of Burgers' equation cross in finite time, even for smooth data.", svg: chars },
    { section: "Worked examples", caption: "Downward jumps become shocks; upward jumps spread into rarefaction fans.", svg: shockfan },
  ];
})();
