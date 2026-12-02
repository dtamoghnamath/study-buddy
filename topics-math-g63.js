// Built-in topics (Mathematics, graduate, Partial differential equations, part 4): heat and wave equations.
(() => {
  const { text, line, arrow, circle, rect, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "heat-and-wave-equations-fundamental-solutions-duhamel-energy-methods-finite-speed-and-huygens-principle",
      subject: "Mathematics",
      stage: "Graduate",
      title: "Heat and Wave Equations: Fundamental Solutions, Duhamel's Principle, Energy Methods, Finite Speed and Huygens' Principle",
      keywords: ["heat equation fundamental solution and gaussian kernel", "duhamel principle for inhomogeneous evolution equations", "maximum principle for the heat equation and uniqueness", "energy method for the heat equation", "dalembert formula for the one dimensional wave equation", "finite speed of propagation and domain of dependence", "huygens principle and kirchhoff formula in three dimensions", "energy conservation for the wave equation", "heat kernel smoothing and irreversibility", "vibrating string fixed ends standing wave", "method of descent for the wave equation in two dimensions", "decay rate of heat equation on a bounded interval", "fourier transform solution of the heat equation", "comparison of parabolic and hyperbolic equations infinite versus finite speed"],
      intro: [
        "The **heat equation** $u_t=\\Delta u$ and the **wave equation** $u_{tt}=c^2\\Delta u$ are the prototypes of parabolic and hyperbolic equations, and the contrast between them organizes the whole theory of evolution equations. Heat flow is **irreversible and smoothing**: the solution is $C^\\infty$ for $t>0$ however rough the data, information spreads with infinite speed (the kernel is positive everywhere) and the maximum principle holds. Waves are **reversible and non-smoothing**: singularities of the data propagate unchanged along characteristics, information travels at finite speed $c$ and energy is conserved.",
        "Both equations are solved by a **fundamental solution** and **Duhamel's principle**. For the heat equation the solution is the convolution of the data with the Gaussian $\\Phi(x,t)=(4\\pi t)^{-n/2}e^{-|x|^2/4t}$; for the wave equation in one dimension d'Alembert's formula expresses the solution as two travelling waves, and in three dimensions Kirchhoff's formula shows that the solution at $(x,t)$ depends only on the data on the sphere of radius $ct$ (**Huygens' principle**), while in two dimensions the solution has a tail. Energy methods give uniqueness and stability without any formula.",
        "This guide derives the heat kernel and the maximum principle, solves explicit initial value problems with numbers, proves energy identities, derives d'Alembert's and Kirchhoff's formulas, and compares the qualitative behaviour (smoothing, decay, speed, Huygens) of the two equations.",
      ],
      key: [
        "**Heat kernel.** For $u_t=\\Delta u$ in $\\mathbb R^n$ with $u(\\cdot,0)=g$: $u(x,t)=\\int\\Phi(x-y,t)g(y)\\,dy$ with $\\Phi=(4\\pi t)^{-n/2}e^{-|x|^2/(4t)}$, $\\int\\Phi=1$. On the Fourier side $\\hat u(\\xi,t)=e^{-|\\xi|^2t}\\hat g(\\xi)$. Example: $g=e^{-x^2}$ in 1D gives $u=\\frac{1}{\\sqrt{1+4t}}e^{-x^2/(1+4t)}$ (variance $\\frac12+2t$), peak $\\frac1{\\sqrt2}=0.707$ at $t=\\frac14$.",
        "**Smoothing and positivity.** For $g\\in L^\\infty$ the solution is $C^\\infty$ for $t>0$ and $|\\partial_xu|\\le\\frac{C}{\\sqrt t}\\lVert g\\rVert_\\infty$. For $g=\\mathbf 1_{[0,1]}$: $u(x,t)=\\frac12[\\operatorname{erf}\\frac x{2\\sqrt t}-\\operatorname{erf}\\frac{x-1}{2\\sqrt t}]$, a smooth bump with $u(\\frac12,0.05)=0.886$; for any $t>0$ it is positive on all of $\\mathbb R$ (infinite speed).",
        "**Maximum principle and uniqueness.** If $u_t-\\Delta u\\le0$ in $\\Omega\\times(0,T]$ then $\\max u$ over the closure is attained on the **parabolic boundary** (the bottom and the sides). Consequences: uniqueness of the initial-boundary value problem, comparison ($g_1\\le g_2\\Rightarrow u_1\\le u_2$), and stability $\\lVert u(t)\\rVert_\\infty\\le\\lVert g\\rVert_\\infty$. Without growth conditions at infinity uniqueness fails (Tychonoff's example).",
        "**Duhamel's principle.** The solution of $u_t=\\Delta u+f$, $u(0)=0$ is $u(t)=\\int_0^te^{(t-s)\\Delta}f(s)\\,ds$ (superpose responses to the impulses $f(s)ds$). Example: $f\\equiv1$ gives $u=t$. The same formula solves $u_{tt}=\\Delta u+f$ with $u=\\int_0^tU(t-s,s)ds$ where $U(\\cdot,s)$ solves the homogeneous wave equation with data $U(0)=0,U_t(0)=f(s)$.",
        "**Dirichlet problem on an interval.** $u_t=u_{xx}$ on $(0,1)$ with $u(0)=u(1)=0$ has $u=\\sum b_ne^{-n^2\\pi^2t}\\sin n\\pi x$, $b_n=2\\int g\\sin n\\pi x$. Long-time decay: $\\lVert u(t)\\rVert_2\\le e^{-\\pi^2t}\\lVert g\\rVert_2$, with half-life $\\frac{\\ln2}{\\pi^2}=0.070$ for the first mode; higher modes decay $n^2$ times faster.",
        "**d'Alembert's formula.** $u_{tt}=c^2u_{xx}$, $u(x,0)=g$, $u_t(x,0)=h$ on $\\mathbb R$: $u(x,t)=\\frac12[g(x+ct)+g(x-ct)]+\\frac1{2c}\\int_{x-ct}^{x+ct}h(s)\\,ds$. The value at $(x,t)$ depends only on the data in $[x-ct,x+ct]$ (**domain of dependence**), and the data at $x_0$ influence only $|x-x_0|\\le ct$ (**range of influence**).",
        "**Energy conservation.** $E(t)=\\frac12\\int(u_t^2+c^2|\\nabla u|^2)dx$ is constant for the wave equation (zero or periodic boundary data): $E'=\\int u_t(u_{tt}-c^2\\Delta u)=0$. For the vibrating string $u=\\sin\\pi x\\cos\\pi t$ ($c=1$, fixed ends on $(0,1)$): $E=\\frac{\\pi^2}4=2.467$ for all $t$, with period $2$ and $u(\\cdot,1)=-\\sin\\pi x$.",
        "**Finite speed of propagation.** Energy in the backward cone $K=\\{|y-x_0|\\le c(t_0-s)\\}$ is non-increasing in $s$ going forward: $\\int_{B(x_0,R-ct)}e(x,t)dx$ is non-increasing, so if the data vanish in $B(x_0,R)$ then $u=0$ in the cone $|x-x_0|<R-ct$. Heat equation has no such property. Sound in air: $c=343$ m/s, so a hand clap heard $1$ s later originated $343$ m away.",
        "**Huygens' principle.** In odd dimensions $n\\ge3$ the solution at $(x,t)$ depends only on the data on the sphere $|y-x|=ct$ (sharp signals: a flash of sound stays sharp). Kirchhoff: for $n=3$, $u(x,t)=\\partial_t\\big(t{-\\!\\!\\!\\!\\int}_{\\partial B(x,ct)}g\\big)+t{-\\!\\!\\!\\!\\int}_{\\partial B(x,ct)}h$ ($c=1$). In even dimensions (including $n=2$, by descent from $3$) the solution depends on the whole disc $|y-x|\\le ct$ and a pulse leaves a lingering tail (ripples on a pond).",
      ],
      theory: [
        "**Derivation of the heat kernel.** Taking the Fourier transform in $x$: $\\hat u_t=-|\\xi|^2\\hat u$, so $\\hat u=e^{-|\\xi|^2t}\\hat g$. The inverse transform of $e^{-|\\xi|^2t}$ is $(4\\pi t)^{-n/2}e^{-|x|^2/4t}$ (a Gaussian integral), and the product of Fourier transforms is a convolution. Alternatively use the scaling $u(\\lambda x,\\lambda^2t)$ and look for self-similar solutions $t^{-n/2}v(x/\\sqrt t)$ which reduces the PDE to an ODE with solution $e^{-|z|^2/4}$.",
        "**Proof of the maximum principle.** For $v=u-\\varepsilon t$ with $u_t-u_{xx}\\le0$: $v_t-v_{xx}\\le-\\varepsilon<0$. If $v$ had an interior (or top) maximum at $(x_0,t_0)$ then $v_t\\ge0$ and $v_{xx}\\le0$ so $v_t-v_{xx}\\ge0$, a contradiction. Hence $\\max v$ is on the parabolic boundary; let $\\varepsilon\\to0$. The strong version (Nirenberg) says that an interior maximum forces $u$ to be constant on the earlier time slab.",
        "**Energy method for uniqueness.** If $u_1,u_2$ solve the Dirichlet problem $u_t=\\Delta u+f$ in $\\Omega$, $u=g$ on $\\partial\\Omega\\times(0,T)$, with the same initial data, then $w=u_1-u_2$ satisfies $\\frac d{dt}\\frac12\\int w^2=-\\int|\\nabla w|^2\\le0$ with $w(0)=0$, so $w\\equiv0$. Also $\\frac d{dt}\\int w^2=-2\\int|\\nabla w|^2\\le-2\\lambda_1\\int w^2$ by Poincare gives the exponential decay $\\lVert w(t)\\rVert\\le e^{-\\lambda_1t}\\lVert w(0)\\rVert$ with $\\lambda_1$ the first Dirichlet eigenvalue.",
        "**Derivation of d'Alembert's formula.** In the characteristic variables $\\xi=x-ct$, $\\eta=x+ct$ the equation becomes $u_{\\xi\\eta}=0$ so $u=F(x-ct)+G(x+ct)$. The initial conditions $F+G=g$ and $c(G'-F')=h$ give $G-F=\\frac1c\\int h$; solving for $F,G$ and substituting gives the formula. For reflection at a fixed end $x=0$ one extends $g$ and $h$ as odd functions, so a pulse reverses sign on reflection, while a free (Neumann) end reflects without sign change (even extension).",
        "**Energy flux and finite speed.** Let $e=\\frac12(u_t^2+c^2|\\nabla u|^2)$ and $q=-c^2u_t\\nabla u$. Then $e_t+\\operatorname{div}q=0$ (energy conservation law). Integrating over the truncated cone $\\{|x-x_0|\\le R-ct,\\ 0\\le t\\le R/c\\}$ and using $|q|\\le ce$ shows $\\int_{B(R-ct)}e(x,t)dx$ is non-increasing in $t$. If the initial data vanish on $B(x_0,R)$ the energy in the shrinking ball is $0$, so $u$ is constant there (hence zero).",
        "**Method of descent and spherical means.** For $n=3$ let $M(x,r,t)={-\\!\\!\\!\\!\\int}_{\\partial B(x,r)}u(y,t)dS$. Then $U=rM$ satisfies the 1D wave equation $U_{tt}=U_{rr}$ on $r>0$ with $U(0,t)=0$ (the Euler-Poisson-Darboux equation). Applying d'Alembert's formula to the odd extension of the data and letting $r\\to0$ (so that $M\\to u(x,t)$) gives Kirchhoff's formula. For $n=2$ view the data as constant in a third variable and apply Kirchhoff: the sphere integral becomes an integral over the disc with the kernel $(c^2t^2-|x-y|^2)^{-1/2}$, which does not vanish inside the disc and produces the tail",
      ],
      proofs: [
        "**Gaussian initial data.** $u_t=u_{xx}$ with $g=e^{-x^2}$: use $\\hat g(\\xi)=\\sqrt\\pi e^{-\\xi^2/4}$; $\\hat u=\\sqrt\\pi e^{-\\xi^2(t+1/4)}$ whose inverse transform is $\\frac1{\\sqrt{1+4t}}e^{-x^2/(1+4t)}$ ✓ (a Gaussian with $\\frac1{4t'}=\\frac1{1+4t}$, $t'=t+\\frac14$). Check $u_t=u_{xx}$ at $x=0$: $u(0,t)=(1+4t)^{-1/2}$, $u_t(0,t)=-2(1+4t)^{-3/2}$; $u_{xx}(0,t)=-\\frac2{1+4t}(1+4t)^{-1/2}=-2(1+4t)^{-3/2}$ ✓. The mass $\\int u\\,dx=\\sqrt\\pi$ is conserved, while the peak drops from $1$ to $0.707$ at $t=\\frac14$ and to $\\frac1{\\sqrt3}=0.577$ at $t=\\frac12$.",
        "**Box data and the error function.** $u(x,t)=\\int_0^1\\Phi(x-y,t)dy=\\frac12\\big[\\operatorname{erf}\\frac{x}{2\\sqrt t}-\\operatorname{erf}\\frac{x-1}{2\\sqrt t}\\big]$. At $x=\\frac12$, $t=0.05$: $\\frac{0.5}{2\\sqrt{0.05}}=1.118$, $\\operatorname{erf}(1.118)=0.886$, so $u=\\frac12[0.886+0.886]=0.886$ ✓. At $x=2$ (outside the box) $u=\\frac12[\\operatorname{erf}(4.47)-\\operatorname{erf}(2.24)]=\\frac12[1-0.9986]=7\\times10^{-4}>0$: positive immediately though tiny (infinite speed, but Gaussian decay).",
        "**Interval decay.** For $u_t=u_{xx}$ on $(0,1)$ with $g=\\sin\\pi x+0.5\\sin3\\pi x$: $u=e^{-\\pi^2t}\\sin\\pi x+0.5e^{-9\\pi^2t}\\sin3\\pi x$. At $t=0.1$: $e^{-0.987}=0.373$ and $0.5e^{-8.88}=7\\times10^{-5}$; only the first mode survives, so the profile is $0.373\\sin\\pi x$ (smoothing: the rough high mode is gone). Energy $\\frac12\\int u^2$ drops from $\\frac12(\\frac12+\\frac18)=0.3125$ to $\\frac12\\cdot0.373^2\\cdot\\frac12=0.0348$ ✓.",
        "**d'Alembert with a plucked string.** $c=1$, $g$ the triangle with peak $1$ at $x=0$ and support $[-1,1]$ ($g=1-|x|$), $h=0$: $u=\\frac12[g(x-t)+g(x+t)]$, two triangles of height $\\frac12$ moving apart. At $t=1$ the triangles are centred at $\\pm1$: $u(0,1)=\\frac12[g(-1)+g(1)]=0$ ✓ and $u(1,1)=\\frac12[g(0)+g(2)]=\\frac12$ ✓. The domain of dependence of $(x,t)=(5,1)$ is $[4,6]$ where $g=0$, so $u(5,1)=0$: finite speed ✓.",
        "**Energy of the vibrating string.** $u=\\sin\\pi x\\cos\\pi t$ on $(0,1)$ with fixed ends solves $u_{tt}=u_{xx}$ ($-\\pi^2u=-\\pi^2u$ ✓). $u_t=-\\pi\\sin\\pi x\\sin\\pi t$, $u_x=\\pi\\cos\\pi x\\cos\\pi t$: $E=\\frac12\\int_0^1(\\pi^2\\sin^2\\pi x\\sin^2\\pi t+\\pi^2\\cos^2\\pi x\\cos^2\\pi t)dx=\\frac{\\pi^2}4(\\sin^2\\pi t+\\cos^2\\pi t)=\\frac{\\pi^2}4=2.467$ ✓ constant. The motion has period $2$, i.e. frequency $\\frac c{2L}=\\frac12$ for $c=L=1$ ✓; a guitar string with $c=300$ m/s and $L=0.65$ m has fundamental frequency $\\frac{300}{1.3}=231$ Hz",
        "**Kirchhoff and the tail in two dimensions.** In 3D with $c=1$, $g=0$ and $h=\\mathbf 1_{B(0,1)}$: at a point at distance $2$ from the origin the solution is $t{-\\!\\!\\!\\!\\int}_{\\partial B(x,t)}h$, nonzero only when the sphere $\\partial B(x,t)$ meets $B(0,1)$, i.e. $1<t<3$: a pulse of duration $2$ passes and then $u=0$ again (sharp Huygens). In 2D the same setup has $u(x,t)=\\frac1{2\\pi}\\int_{|y-x|<t}\\frac{h(y)}{\\sqrt{t^2-|x-y|^2}}dy>0$ for all $t>1$ (the disc always overlaps $B(0,1)$ for $t>1$): the signal never stops, decaying like $\\frac1t$.",
      ],
      example: [
        "**Physics and engineering.** Heat conduction in solids, diffusion of chemicals and the Black-Scholes equation are heat equations; the propagation of sound, light (Maxwell), seismic waves and vibrations of strings and membranes are wave equations. Huygens' principle explains why a speaker's note in a 3D room does not blur in time, while 2D waves on water leave ripples; musical pitch is $\\frac{c}{2L}$ for a string.",
        "**Image processing and finance.** Gaussian blur is the heat equation (scale-space theory, Perona-Malik anisotropic diffusion uses a nonlinear heat equation); option prices solve a backward heat equation after change of variables ($u=e^{ax+bt}v$); smoothing of rough data and the instability of backward problems appear in deconvolution.",
        "**Mathematics and geometry.** The heat kernel on a manifold encodes spectral data (Weyl law $\\operatorname{tr}e^{t\\Delta}\\sim(4\\pi t)^{-n/2}\\operatorname{vol}$, Minakshisundaram-Pleijel), Brownian motion has the heat kernel as transition density, Ricci flow is a geometric heat equation, and wave equation methods prove the Atiyah-Singer index theorem and propagation of singularities.",
      ],
      mistakes: [
        "Using the maximum principle for the heat equation on an unbounded domain without a growth condition: Tychonoff's nontrivial solution with zero data exists (growing like $e^{|x|^{2+\\varepsilon}}$).",
        "Expecting waves to smooth: for the wave equation singularities travel along characteristics at speed $c$ without being smoothed, whereas the heat equation smooths instantly.",
        "Applying Huygens' principle in even dimensions: in 2D (and for the 1D equation with nonzero $h$) the solution depends on a whole interval or disc, not only on the boundary sphere; only odd $n\\ge3$ has sharp propagation.",
        "Reflecting a pulse at a fixed end without a sign change: a Dirichlet (fixed) end reflects with a sign flip (odd extension), a Neumann (free) end without.",
        "Running the heat equation backward: the map $g\\mapsto u(t)$ is not continuously invertible (mode $n$ is multiplied by $e^{-n^2\\pi^2t}$), so backward problems are ill-posed.",
      ],
      formulas: [
        "$u_t=\\Delta u$: $u=\\Phi(\\cdot,t)*g$, $\\Phi=(4\\pi t)^{-n/2}e^{-|x|^2/4t}$; $\\hat u=e^{-|\\xi|^2t}\\hat g$; Duhamel $u=\\int_0^te^{(t-s)\\Delta}f(s)ds$; interval decay $e^{-n^2\\pi^2t}$",
        "wave: $u=\\frac12[g(x+ct)+g(x-ct)]+\\frac1{2c}\\int_{x-ct}^{x+ct}h$; $E=\\frac12\\int(u_t^2+c^2|\\nabla u|^2)$ constant; string frequency $\\frac c{2L}$",
        "3D Kirchhoff ($c=1$): $u=\\partial_t(t{-\\!\\!\\!\\!\\int}_{\\partial B(x,t)}g)+t{-\\!\\!\\!\\!\\int}_{\\partial B(x,t)}h$; 2D: kernel $\\frac1{2\\pi\\sqrt{t^2-|x-y|^2}}$ on the disc",
        "maximum principle: $\\max u$ on the parabolic boundary; $\\frac d{dt}\\int u^2=-2\\int|\\nabla u|^2$",
      ],
      deep: {
        intro: [
          "**Dispersive equations and Strichartz estimates.** The Schrodinger equation $iu_t=-\\Delta u$ and the Klein-Gordon and wave equations in higher dimensions are **dispersive**: different frequencies travel at different speeds, so the solution decays in $L^\\infty$ ($\\lVert e^{it\\Delta}g\\rVert_\\infty\\le Ct^{-n/2}\\lVert g\\rVert_1$) although the $L^2$ norm is conserved. Strichartz estimates $\\lVert e^{it\\Delta}g\\rVert_{L^q_tL^r_x}\\le C\\lVert g\\rVert_2$ (for admissible pairs $\\frac2q+\\frac nr=\\frac n2$) are the main tool for nonlinear dispersive equations, giving local and global well-posedness for NLS and nonlinear wave equations.",
          "**Parabolic regularity and the heat kernel on manifolds.** For general parabolic equations $u_t=\\operatorname{div}(A\\nabla u)$ with measurable coefficients the Nash-Aronson estimates give Gaussian bounds $\\frac1{Ct^{n/2}}e^{-C|x-y|^2/t}\\le p(x,y,t)\\le\\frac C{t^{n/2}}e^{-|x-y|^2/(Ct)}$ and the parabolic Harnack inequality (Moser); on a Riemannian manifold the Li-Yau inequality $\\frac{|\\nabla u|^2}{u^2}-\\frac{u_t}u\\le\\frac n{2t}$ for positive solutions with $\\operatorname{Ric}\\ge0$ gives sharp Harnack estimates, and Perelman's monotonicity formulas for Ricci flow are of the same kind.",
        ],
        key: [
          "**Dispersion.** $\\lVert e^{it\\Delta}g\\rVert_\\infty\\le Ct^{-n/2}\\lVert g\\rVert_1$; Strichartz estimates in mixed norms.",
          "**Nash-Aronson.** Two-sided Gaussian bounds for heat kernels with measurable coefficients.",
          "**Li-Yau inequality.** $\\frac{|\\nabla u|^2}{u^2}-\\frac{u_t}u\\le\\frac n{2t}$ for $\\operatorname{Ric}\\ge0$.",
        ],
        example: [
          "**Schrodinger vs heat.** The kernel of $e^{it\\Delta}$ is $(4\\pi it)^{-n/2}e^{i|x|^2/4t}$ (modulus $(4\\pi t)^{-n/2}$, no Gaussian decay): the packet $e^{-x^2}$ spreads and its peak decays like $t^{-1/2}$ in 1D, but $\\int|u|^2$ is conserved, unlike the heat equation where it decays.",
          "**Li-Yau for the Gaussian.** For the heat kernel $u=(4\\pi t)^{-n/2}e^{-|x|^2/4t}$: $\\frac{|\\nabla u|^2}{u^2}-\\frac{u_t}u=\\frac{|x|^2}{4t^2}-\\big(\\frac{|x|^2}{4t^2}-\\frac n{2t}\\big)=\\frac n{2t}$, so equality holds: the inequality is sharp on Euclidean space ✓.",
          "**Strichartz exponent.** For the 1D Schrodinger equation the pair $(q,r)=(6,6)$ is admissible: $\\frac26+\\frac16=\\frac12=\\frac{n}{2}$ ✓, so $\\lVert e^{it\\partial_x^2}g\\rVert_{L^6_{t,x}}\\le C\\lVert g\\rVert_{L^2}$.",
        ],
        mistakes: [
          "Using $L^2$ conservation to conclude no decay: dispersive decay is in $L^\\infty$, while $L^2$ is conserved.",
          "Assuming Gaussian bounds for the heat kernel with arbitrary measurable coefficients in non-divergence form: Nash-Aronson is for divergence form.",
          "Taking the Li-Yau constant from flat space for manifolds with negative Ricci curvature, where extra terms appear.",
        ],
        formulas: [
          "Schrodinger kernel $(4\\pi it)^{-n/2}e^{i|x|^2/4t}$; $\\lVert e^{it\\Delta}g\\rVert_\\infty\\le Ct^{-n/2}\\lVert g\\rVert_1$; Strichartz: $\\frac2q+\\frac nr=\\frac n2$",
          "Aronson: $p\\asymp t^{-n/2}e^{-c|x-y|^2/t}$; Li-Yau: $\\frac{|\\nabla\\ln u|^2}{1}-\\partial_t\\ln u\\le\\frac n{2t}$",
          "Weyl: $\\operatorname{tr}e^{t\\Delta}\\sim(4\\pi t)^{-n/2}\\operatorname{vol}(M)$",
        ],
      },
      quiz: [
        mc("Basics", "The heat kernel in $\\mathbb R^n$ is", "$(4\\pi t)^{-n/2}e^{-|x|^2/4t}$", ["$e^{-t|x|}$", "$\\frac1{|x|^{n-2}}$", "$\\sin(|x|-t)$"], "Gaussian of variance $2t$."),
        mc("Basics", "d'Alembert's formula expresses the 1D wave solution as", "two travelling waves $F(x-ct)+G(x+ct)$", ["a Gaussian convolution", "a power series", "a single standing wave"], "Plus the integral of the velocity."),
        mc("Key ideas", "For $g=e^{-x^2}$ the heat equation gives the peak value at $t=\\frac14$", "$\\frac1{\\sqrt2}\\approx0.707$", ["$1$", "$0.5$", "$0.25$"], "$(1+4t)^{-1/2}$."),
        mc("Key ideas", "The energy $\\frac12\\int(u_t^2+c^2u_x^2)$ of the wave equation is", "conserved", ["decreasing", "increasing", "zero"], "$E'=0$."),
        mc("Worked examples", "$u=\\sin\\pi x\\cos\\pi t$ (fixed ends, $c=1$) has energy", "$\\frac{\\pi^2}4\\approx2.47$ for all $t$", ["$\\pi^2$", "$0$", "$\\frac{\\pi}2$"], "Computed from $u_t$ and $u_x$."),
        mc("Worked examples", "The first Dirichlet mode on $(0,1)$ decays like", "$e^{-\\pi^2t}$ (half-life $0.07$)", ["$e^{-t}$", "$e^{+\\pi^2t}$", "$t^{-\\pi}$"], "Eigenvalue $\\pi^2$."),
        mc("Worked examples", "A plucked-string pulse (triangle, $c=1$) at time $t$ splits into", "two half-height pulses moving apart", ["one pulse at rest", "a pulse of double height", "a spreading Gaussian"], "$\\frac12[g(x-t)+g(x+t)]$."),
        mc("Theory and proofs", "The maximum principle for the heat equation says the maximum is on", "the parabolic boundary (bottom and sides)", ["the final time slice", "the interior", "infinity"], "Proof with $v=u-\\varepsilon t$."),
        mc("Theory and proofs", "Finite speed of propagation follows from", "the decay of energy in shrinking cones", ["the maximum principle", "the Gaussian kernel", "Fourier inversion"], "$e_t+\\operatorname{div}q=0$, $|q|\\le ce$."),
        mc("Theory and proofs", "Huygens' principle (sharp signals) holds in", "odd dimensions $n\\ge3$", ["all dimensions", "$n=2$", "$n=1$ with $h=0$ only"], "Kirchhoff's formula."),
        mc("Common mistakes", "A pulse reflected at a fixed end", "returns with reversed sign", ["returns with the same sign", "is absorbed", "doubles in amplitude"], "Odd extension."),
        mc("Common mistakes", "The heat equation run backward in time is", "ill-posed (high modes grow like $e^{n^2t}$)", ["well-posed", "conservative", "hyperbolic"], "Smoothing is irreversible."),
        mc("Common mistakes", "Uniqueness for the heat equation on $\\mathbb R^n$", "needs a growth condition (Tychonoff's counterexample)", ["always holds", "fails for bounded data", "needs analytic data"], "Rapidly growing solutions with zero data.", true),
        mc("Quick reference", "The fundamental frequency of a string of length $L$ and speed $c$ is", "$\\frac c{2L}$", ["$\\frac cL$", "$\\frac{2c}L$", "$cL$"], "$231$ Hz for $c=300$, $L=0.65$."),
        mc("Quick reference", "Duhamel's principle writes the solution of $u_t=\\Delta u+f$ as", "$\\int_0^te^{(t-s)\\Delta}f(s)ds$", ["$f*\\Phi$ only", "$e^{t\\Delta}f$", "$\\Delta^{-1}f$"], "Superposition of impulses."),
      ],
    },
  );

  // ---- Figures: heat smoothing of a box; d'Alembert split of a triangular pulse. ----
  const smooth = (() => {
    let inner = text(240, 14, "Heat equation smooths a box: u(x,t) = [erf(x/2sqrt t) - erf((x-1)/2sqrt t)]/2", label("fg-ta", "middle", 11));
    const ox = 40; const oy = 142; const sx = 100; const sy = 96;
    inner += line(ox, oy, ox + 4 * sx, oy, "fg-axis") + line(ox + sx, oy, ox + sx, 40, "fg-axis");
    const erf = (x) => { const t = 1 / (1 + 0.3275911 * Math.abs(x)); const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return x >= 0 ? y : -y; };
    const curve = (tt, cl) => { let d = ""; for (let k = 0; k <= 80; k += 1) { const x = -1 + (3 * k) / 80; const v = 0.5 * (erf(x / (2 * Math.sqrt(tt))) - erf((x - 1) / (2 * Math.sqrt(tt)))); d += `${k === 0 ? "M" : "L"}${FG.n(ox + (x + 1) * sx)},${FG.n(oy - v * sy)} `; } inner += path(d, cl); };
    curve(0.002, "fg-a"); curve(0.02, "fg-c"); curve(0.1, "fg-b");
    inner += text(350, 66, "blue: t = 0.002", label("fg-ta", "start", 10)) + text(350, 82, "green: t = 0.02", label("fg-tc", "start", 10)) + text(350, 98, "orange: t = 0.1", label("fg-tb", "start", 10));
    inner += text(350, 122, "u(1/2, 0.05) = 0.886", label("fg-tm", "start", 10)) + text(ox + sx, oy + 14, "0", label("fg-tm", "middle", 10)) + text(ox + 2 * sx, oy + 14, "1", label("fg-tm", "middle", 10));
    return FG.svg(inner, "Three curves showing a unit box of initial data smoothed by the heat equation at increasing times, a nearly square profile, a rounded one and a low smooth bump, with positive tails outside the box", { w: 480, h: 176 });
  })();
  const pulse = (() => {
    let inner = text(240, 14, "d'Alembert: a triangular pulse (c = 1) splits into two half pulses", label("fg-ta", "middle", 11));
    const ox = 240; const oy = 132; const sx = 28; const sy = 80;
    inner += line(ox - 7.5 * sx, oy, ox + 7.5 * sx, oy, "fg-axis");
    const tri = (x, c) => Math.max(0, 1 - Math.abs(x - c));
    const curve = (fn, cl) => { let d = ""; for (let k = 0; k <= 150; k += 1) { const x = -7.5 + k / 10; d += `${k === 0 ? "M" : "L"}${FG.n(ox + x * sx)},${FG.n(oy - fn(x) * sy)} `; } inner += path(d, cl); };
    curve((x) => tri(x, 0), "fg-a");
    curve((x) => 0.5 * (tri(x, 2) + tri(x, -2)), "fg-c");
    curve((x) => 0.5 * (tri(x, 5) + tri(x, -5)), "fg-b");
    inner += text(ox, oy - sy - 6, "t = 0", label("fg-ta", "middle", 10)) + text(ox + 2 * sx, oy - 0.5 * sy - 8, "t = 2", label("fg-tc", "middle", 10)) + text(ox + 5 * sx, oy - 0.5 * sy - 8, "t = 5", label("fg-tb", "middle", 10));
    inner += text(ox, oy + 16, "x", label("fg-tm", "middle", 10)) + text(ox, 168, "heights 1, then 1/2: no smoothing; domain of dependence [x - t, x + t]", label("fg-tm", "middle", 10));
    return FG.svg(inner, "A triangular pulse of height one at time zero, then two triangular pulses of half the height moving left and right at speed one, shown at times two and five, with no change in shape", { w: 480, h: 176 });
  })();
  FIGURES["heat-and-wave-equations-fundamental-solutions-duhamel-energy-methods-finite-speed-and-huygens-principle"] = [
    { section: "Key ideas", caption: "Heat flow smooths rough data instantly and spreads it everywhere.", svg: smooth },
    { section: "Worked examples", caption: "A wave keeps its shape: the pulse splits in two and travels at speed c.", svg: pulse },
  ];
})();
