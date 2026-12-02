// Built-in topics (Mathematics, undergraduate, Differential equations, part 2): Fourier series; the heat, wave and Laplace
// partial differential equations.
(() => {
  const { text, line, arrow, circle } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const curve = (f, a, b, P, steps = 80) => {
    let d = "";
    for (let i = 0; i <= steps; i++) {
      const x = a + ((b - a) * i) / steps;
      const [px, py] = P(x, f(x));
      d += `${i ? "L" : "M"}${px.toFixed(1)},${py.toFixed(1)}`;
    }
    return d;
  };
  const squareSum = (terms) => (x) => {
    let sum = 0;
    for (let k = 0; k < terms; k++) sum += (4 / Math.PI) * Math.sin((2 * k + 1) * x) / (2 * k + 1);
    return sum;
  };

  TOPICS.push(
    {
      id: "fourier-series-coefficients-convergence-gibbs-phenomenon-parseval",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Fourier Series: Coefficients, Convergence, the Gibbs Phenomenon and Parseval",
      keywords: ["fourier series", "fourier coefficients", "fourier series of a square wave", "fourier series of x on minus pi to pi", "even and odd functions fourier sine cosine series", "gibbs phenomenon", "parseval identity fourier series", "parsevals identity", "half range sine series", "convergence of fourier series at a jump", "complex fourier series", "sum of one over n squared by fourier series"],
      intro: [
        "A **Fourier series** writes a periodic function as a sum of sines and cosines of increasing frequency. A sound is a sum of pure tones, a repeating signal is a sum of harmonics, and the series tells you how much of each is present.",
        "The coefficients come from one idea: sines and cosines of different frequencies are orthogonal over a period, so each coefficient is found by an integral that isolates one frequency, exactly as a projection coefficient in an inner product space.",
        "This guide gives the coefficient formulas, works the classic examples (the sawtooth $x$, the square wave and $|x|$), explains convergence including the Gibbs overshoot at jumps, and uses Parseval's identity to sum famous series.",
      ],
      key: [
        "**The series.** For $f$ of period $2\\pi$: $f(x)\\sim\\frac{a_0}2+\\sum_{n\\ge1}(a_n\\cos nx+b_n\\sin nx)$ with $a_n=\\frac1\\pi\\int_{-\\pi}^{\\pi}f(x)\\cos nx\\,dx$ and $b_n=\\frac1\\pi\\int_{-\\pi}^{\\pi}f(x)\\sin nx\\,dx$.",
        "**Symmetry.** An even function has only cosine terms ($b_n=0$); an odd function has only sine terms ($a_n=0$).",
        "**The sawtooth.** For $f(x)=x$ on $(-\\pi,\\pi)$: $b_n=\\frac{2(-1)^{n+1}}n$, so $x\\sim2\\sin x-\\sin2x+\\frac23\\sin3x-\\cdots$.",
        "**The square wave.** For $f(x)=\\operatorname{sign}x$ on $(-\\pi,\\pi)$: $f\\sim\\frac4\\pi\\left(\\sin x+\\frac{\\sin3x}3+\\frac{\\sin5x}5+\\cdots\\right)$. At $x=\\frac\\pi2$ this gives $1=\\frac4\\pi\\left(1-\\frac13+\\frac15-\\cdots\\right)$, so $\\frac\\pi4=1-\\frac13+\\frac15-\\cdots$.",
        "**Other periods.** For period $2L$ replace $nx$ by $\\frac{n\\pi x}L$ and $\\frac1\\pi\\int_{-\\pi}^\\pi$ by $\\frac1L\\int_{-L}^L$. A function on $(0,L)$ can be expanded in sines only or cosines only (a half-range expansion).",
        "**Parseval's identity.** $\\frac1\\pi\\int_{-\\pi}^\\pi f^2\\,dx=\\frac{a_0^2}2+\\sum(a_n^2+b_n^2)$. The energy of the signal equals the energy in its frequencies.",
      ],
      theory: [
        "**Where the formulas come from.** Over a period, $\\int\\sin mx\\sin nx\\,dx=\\pi$ if $m=n$ and $0$ otherwise (for $m,n\\ge1$), the same holds for cosines, and $\\int\\sin mx\\cos nx\\,dx=0$. Multiplying the series by $\\sin nx$ and integrating kills every term except $b_n\\pi$, so $b_n=\\frac1\\pi\\int f\\sin nx\\,dx$. This is the projection coefficient formula in the integral inner product.",
        "**Convergence (Dirichlet).** If $f$ is piecewise smooth, the series converges at every point where $f$ is continuous to $f(x)$, and at a jump to the average $\\frac{f(x^+)+f(x^-)}2$. For the square wave at $x=0$ every partial sum is $0$, the average of $-1$ and $1$.",
        "**Smoothness controls decay.** A jump gives coefficients of size about $\\frac1n$ (square wave, sawtooth). A continuous function with a corner gives about $\\frac1{n^2}$ ($|x|$). A smooth function gives coefficients that decay faster than any power. So smoother signals need fewer harmonics.",
        "**The Gibbs phenomenon.** Near a jump the partial sums overshoot by about $9\\%$ of the jump height, and adding terms narrows the overshoot without lowering it. For the square wave the peak tends to $\\frac2\\pi\\operatorname{Si}(\\pi)\\approx1.179$, an overshoot of $0.179$ on a jump of size $2$, about $8.95\\%$.",
      ],
      proofs: [
        "**Sawtooth coefficients.** $\\int_{-\\pi}^{\\pi}x\\sin nx\\,dx=\\left[-\\frac{x\\cos nx}n+\\frac{\\sin nx}{n^2}\\right]_{-\\pi}^{\\pi}=\\frac{2\\pi(-1)^{n+1}}n$, so $b_n=\\frac{2(-1)^{n+1}}n$. The first values are $2,-1,\\frac23$.",
        "**Square-wave coefficients.** $b_n=\\frac2\\pi\\int_0^\\pi\\sin nx\\,dx=\\frac{2}{\\pi n}\\left(1-(-1)^n\\right)$, which is $\\frac4{\\pi n}$ for odd $n$ and $0$ for even $n$.",
        "**Leibniz's series.** At $x=\\frac\\pi2$, $\\sin\\frac{(2k+1)\\pi}2=(-1)^k$, so $1=\\frac4\\pi\\sum_{k\\ge0}\\frac{(-1)^k}{2k+1}$, which gives $\\frac\\pi4=1-\\frac13+\\frac15-\\frac17+\\cdots$.",
        "**Parseval for the sawtooth.** $\\frac1\\pi\\int_{-\\pi}^{\\pi}x^2\\,dx=\\frac{2\\pi^2}3$ and $\\sum b_n^2=4\\sum\\frac1{n^2}$. Equating, $\\sum_{n\\ge1}\\frac1{n^2}=\\frac{\\pi^2}6\\approx1.6449$.",
        "**The function $|x|$.** $|x|=\\frac\\pi2-\\frac4\\pi\\left(\\cos x+\\frac{\\cos3x}{9}+\\frac{\\cos5x}{25}+\\cdots\\right)$ on $[-\\pi,\\pi]$ (even, so only cosines; $a_n=\\frac{2}{\\pi}\\int_0^\\pi x\\cos nx\\,dx=-\\frac{4}{\\pi n^2}$ for odd $n$). At $x=0$: $0=\\frac\\pi2-\\frac4\\pi\\sum\\frac1{(2k+1)^2}$, so $\\sum\\frac1{(2k+1)^2}=\\frac{\\pi^2}8$.",
        "**The overshoot.** The partial sum of the square wave with $10$ terms (up to $\\sin19x$) peaks at about $1.1798$, and with $25$ terms at about $1.1791$: the peak does not fall toward $1$, it settles near $1.179$.",
      ],
      example: [
        "**Sound and music.** A violin and a flute playing the same note differ in the sizes of their harmonics. The Fourier coefficients are the recipe, and an equalizer changes the coefficients.",
        "**Compression and denoising.** Signals are stored by keeping the large coefficients and dropping the tiny ones; the decay rate of the coefficients tells how many matter.",
        "**Solving equations.** Heat, wave and vibration problems on an interval turn into one ODE per Fourier mode, which is the subject of the next guide.",
      ],
      mistakes: [
        "Forgetting that the formulas assume period $2\\pi$ (or use $\\frac{n\\pi x}L$ for period $2L$).",
        "Computing $a_n$ for an odd function or $b_n$ for an even one instead of using the symmetry to see they vanish.",
        "Claiming the series equals $f$ at a jump: it converges to the average of the two one-sided limits.",
        "Expecting the Gibbs overshoot to disappear with more terms. It narrows but does not shrink.",
        "Dropping the factor $\\frac{a_0}2$: the constant term is $\\frac{a_0}2=\\frac1{2\\pi}\\int f$, the average of $f$.",
      ],
      formulas: [
        "$f\\sim\\frac{a_0}2+\\sum(a_n\\cos nx+b_n\\sin nx)$",
        "$a_n=\\frac1\\pi\\int_{-\\pi}^\\pi f\\cos nx\\,dx,\\quad b_n=\\frac1\\pi\\int_{-\\pi}^\\pi f\\sin nx\\,dx$",
        "$x\\sim2\\sum\\frac{(-1)^{n+1}}n\\sin nx$",
        "$\\operatorname{sign}x\\sim\\frac4\\pi\\sum\\frac{\\sin(2k+1)x}{2k+1}$",
        "Parseval: $\\frac1\\pi\\int f^2=\\frac{a_0^2}2+\\sum(a_n^2+b_n^2)$",
      ],
      deep: {
        intro: [
          "**Complex form.** $f(x)=\\sum_{n=-\\infty}^\\infty c_ne^{inx}$ with $c_n=\\frac1{2\\pi}\\int_{-\\pi}^\\pi f(x)e^{-inx}\\,dx$ and $a_n-ib_n=2c_n$. This is the version that extends to the Fourier transform and the fast Fourier transform.",
          "**Differentiating and integrating.** Differentiating term by term multiplies the $n$th coefficient by $n$, making convergence worse; integrating divides by $n$, improving it. The sawtooth is the integral (up to a constant) of the square-wave-like series for the derivative.",
          "**Fejer averaging.** Averaging the partial sums (Cesaro means) removes the Gibbs overshoot, because the weights smooth out the oscillation. This is why windowing is used in signal processing.",
        ],
        key: [
          "**Complex form:** $c_n=\\frac1{2\\pi}\\int f e^{-inx}$.",
          "**Differentiation** multiplies coefficients by $n$.",
          "**Fejer means** remove the overshoot.",
        ],
        example: [
          "**Sawtooth.** $c_n=\\frac{(-1)^{n+1}}{in}$ gives $b_n=\\frac{2(-1)^{n+1}}n$.",
          "**Term-by-term.** Differentiating $2\\sin x-\\sin2x+\\cdots$ gives $2\\cos x-2\\cos2x+\\cdots$, which does not converge.",
          "**Windowing.** A triangular window turns the square-wave partial sums into a curve with no overshoot.",
        ],
        mistakes: [
          "Differentiating a Fourier series term by term at a jump and expecting convergence.",
          "Forgetting the factor $2$ in $a_n-ib_n=2c_n$.",
          "Applying Fejer averaging and then expecting the same coefficients.",
        ],
        formulas: [
          "$c_n=\\frac1{2\\pi}\\int f e^{-inx}\\,dx$",
          "$f'\\sim\\sum in\\,c_ne^{inx}$",
          "$a_n-ib_n=2c_n$",
        ],
      },
      quiz: [
        mc("Basics", "A Fourier series expresses a periodic function as", "a sum of sines and cosines", ["a polynomial", "a single exponential", "a product of sines"], "Pure tones of increasing frequency."),
        mc("Basics", "An odd function has a Fourier series with only", "sine terms", ["cosine terms", "a constant term only", "no terms"], "The cosine coefficients vanish."),
        mc("Key ideas", "The coefficient $b_n$ for period $2\\pi$ is", "$\\frac1\\pi\\int_{-\\pi}^\\pi f(x)\\sin nx\\,dx$", ["$\\int f\\sin nx\\,dx$ with no factor", "$\\frac1{2\\pi}\\int f\\cos nx\\,dx$", "$\\frac1\\pi\\int f(x)\\,dx$"], "Orthogonality of sines."),
        mc("Key ideas", "The Fourier series of $f(x)=x$ on $(-\\pi,\\pi)$ begins", "$2\\sin x-\\sin2x+\\cdots$", ["$\\sin x+\\sin2x+\\cdots$", "$\\cos x-\\cos2x+\\cdots$", "$x-\\frac{x^3}6+\\cdots$"], "$b_n=\\frac{2(-1)^{n+1}}n$."),
        mc("Worked examples", "The square wave $\\operatorname{sign}x$ has $b_n$ equal to", "$\\frac4{\\pi n}$ for odd $n$ and $0$ for even $n$", ["$\\frac2n$ for all $n$", "$\\frac1n$ for even $n$", "$0$ for all $n$"], "Only odd harmonics."),
        mc("Worked examples", "Evaluating the square-wave series at $x=\\frac\\pi2$ gives", "$1-\\frac13+\\frac15-\\cdots=\\frac\\pi4$", ["$1+\\frac13+\\frac15+\\cdots=\\frac\\pi4$", "$\\frac\\pi2$", "$\\ln2$"], "Leibniz's series."),
        mc("Worked examples", "Parseval's identity applied to the sawtooth gives $\\sum\\frac1{n^2}=$", "$\\frac{\\pi^2}6$", ["$\\frac{\\pi^2}8$", "$\\frac\\pi4$", "$2$"], "$\\frac{2\\pi^2}3=4\\sum\\frac1{n^2}$.", true),
        mc("Theory and proofs", "At a jump discontinuity the Fourier series converges to", "the average of the left and right limits", ["the left limit", "the larger limit", "zero always"], "Dirichlet's theorem."),
        mc("Theory and proofs", "Coefficients of a function with a jump decay like", "$\\frac1n$", ["$\\frac1{n^2}$", "$e^{-n}$", "they do not decay"], "Both sawtooth and square wave."),
        mc("Theory and proofs", "The Gibbs overshoot of the square wave partial sums is about", "$9\\%$ of the jump, and it does not shrink as terms are added", ["$0$ for large $N$", "$50\\%$ of the jump", "$1\\%$ and shrinking"], "The peak tends to $1.179$.", true),
        mc("Common mistakes", "The Fourier series of $f$ at a jump point equals", "the average of the one-sided limits, not $f$ itself", ["the value $f(x)$ always", "infinity", "the larger value"], "The value of $f$ at the jump is irrelevant."),
        mc("Common mistakes", "For period $2L$, $nx$ becomes", "$\\frac{n\\pi x}{L}$", ["$\\frac{nx}{L}$", "$n\\pi Lx$", "$nLx$"], "So that the period is $2L$."),
        mc("Common mistakes", "The constant term of the series is", "$\\frac{a_0}2$, the average value of $f$", ["$a_0$", "the maximum of $f$", "$\\int f\\,dx$"], "$\\frac1{2\\pi}\\int f$.", true),
        mc("Quick reference", "$|x|$ on $[-\\pi,\\pi]$ has a series with only", "cosine terms (it is even)", ["sine terms", "odd harmonics only of sines", "no constant"], "Even function."),
        mc("Quick reference", "In complex form, $c_n=$", "$\\frac1{2\\pi}\\int_{-\\pi}^\\pi f(x)e^{-inx}\\,dx$", ["$\\int f e^{inx}\\,dx$", "$\\frac{1}{\\pi}\\int f\\,dx$", "$a_n+b_n$"], "With $a_n-ib_n=2c_n$."),
      ],
    },
    {
      id: "partial-differential-equations-heat-wave-laplace-separation-of-variables",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Partial Differential Equations: The Heat, Wave and Laplace Equations by Separation of Variables",
      keywords: ["partial differential equations", "pde", "pdes", "dalemberts formula", "heat equation", "heat equation separation of variables", "wave equation", "dalembert solution of the wave equation", "laplace equation", "separation of variables for pdes", "harmonic functions and the mean value property", "standing waves on a string", "steady state temperature", "boundary value problem on an interval", "maximum principle for harmonic functions"],
      intro: [
        "A **partial differential equation** involves rates of change in more than one variable at once. Three equations organize most of the subject: the **heat equation** $u_t=k\\,u_{xx}$ (diffusion), the **wave equation** $u_{tt}=c^2u_{xx}$ (vibration), and **Laplace's equation** $u_{xx}+u_{yy}=0$ (steady state).",
        "The main technique on an interval is **separation of variables**: look for solutions of the form $X(x)T(t)$, which splits the PDE into two ODEs, then add up the pure modes with Fourier coefficients so the sum matches the initial data.",
        "This guide solves a heat problem completely, explains standing and travelling waves, and solves Laplace's equation on a square.",
      ],
      key: [
        "**The heat equation.** $u_t=k\\,u_{xx}$ on $0<x<L$ with $u(0,t)=u(L,t)=0$ and $u(x,0)=f(x)$.",
        "**Separation.** Put $u=X(x)T(t)$. Then $\\frac{X''}X=\\frac{T'}{kT}=-\\lambda$, a constant. The boundary conditions force $X''+\\lambda X=0$, $X(0)=X(L)=0$, so $\\lambda_n=\\left(\\frac{n\\pi}L\\right)^2$ and $X_n=\\sin\\frac{n\\pi x}L$, with $T_n=e^{-k\\lambda_nt}$.",
        "**The solution.** $u(x,t)=\\sum b_ne^{-k(n\\pi/L)^2t}\\sin\\frac{n\\pi x}L$ with $b_n=\\frac2L\\int_0^Lf(x)\\sin\\frac{n\\pi x}L\\,dx$. For $L=\\pi$, $k=1$, $f=x(\\pi-x)$: $b_n=\\frac8{\\pi n^3}$ for odd $n$ and $0$ for even $n$, so $u=\\sum_{n\\text{ odd}}\\frac8{\\pi n^3}e^{-n^2t}\\sin nx$.",
        "**The wave equation.** On the whole line, d'Alembert's formula is $u=\\frac12\\left[f(x-ct)+f(x+ct)\\right]+\\frac1{2c}\\int_{x-ct}^{x+ct}g(s)\\,ds$ for initial displacement $f$ and velocity $g$: two waves travelling at speed $c$ in opposite directions. On $[0,\\pi]$ with fixed ends and $c=1$, standing waves are $\\sin nx\\cos nt$.",
        "**Laplace's equation.** Solutions are harmonic functions; they satisfy the mean value property and the maximum principle (no interior maximum or minimum). On the square $[0,\\pi]^2$ with $u=\\sin x$ on the bottom edge and $0$ on the other three, $u=\\frac{\\sin x\\,\\sinh(\\pi-y)}{\\sinh\\pi}$.",
        "**Types.** The heat equation is parabolic, the wave equation hyperbolic and Laplace's equation elliptic. They behave differently: heat smooths and decays, waves carry information at finite speed, and harmonic functions are as smooth as possible.",
      ],
      theory: [
        "**Why the separated form is enough.** Each product $X_n(x)T_n(t)$ solves the PDE and the boundary conditions. Because the equation is linear, any sum of them does too. The initial condition requires $\\sum b_n\\sin\\frac{n\\pi x}L=f(x)$, a half-range Fourier sine series, so the Fourier coefficients give exactly the $b_n$ needed.",
        "**Why heat smooths.** Mode $n$ decays like $e^{-kn^2\\pi^2t/L^2}$, so high frequencies die far faster than low ones. After a short time only the first few modes survive and the profile is smooth, and eventually $u\\to0$ (or to the steady state fixed by the boundary values).",
        "**Why waves travel.** $f(x-ct)$ is the profile $f$ moving right at speed $c$, because it is constant along $x-ct=\\text{const}$. Nothing decays, and a disturbance at one point affects another only after the travel time. A string of length $L$ with fixed ends has frequencies $\\frac{n\\pi c}L$.",
        "**Harmonic functions.** $u_{xx}+u_{yy}=0$ means $u$ equals its average over any small circle (the mean value property). So an interior maximum is impossible, and the solution with given boundary values is unique: the steady temperature is the smoothest function matching the edges.",
      ],
      proofs: [
        "**Separation in detail.** With $u=XT$, $XT'=kX''T$. Dividing by $kXT$ gives $\\frac{T'}{kT}=\\frac{X''}X$, with the left side depending only on $t$ and the right only on $x$, so both equal a constant, say $-\\lambda$. The boundary condition $X(0)=X(L)=0$ with $\\lambda>0$ gives $X=\\sin\\sqrt\\lambda x$ and $\\sqrt\\lambda L=n\\pi$.",
        "**The parabola start.** For $f=x(\\pi-x)$ on $[0,\\pi]$: $b_n=\\frac2\\pi\\int_0^\\pi x(\\pi-x)\\sin nx\\,dx=\\frac{4(1-(-1)^n)}{\\pi n^3}$, which equals $\\frac8{\\pi n^3}$ for odd $n$: $b_1=\\frac8\\pi\\approx2.546$ and $b_3=\\frac8{27\\pi}\\approx0.0943$. At $t=0$, $x=\\frac\\pi2$ the series gives $\\frac8\\pi\\left(1-\\frac1{27}+\\frac1{125}-\\cdots\\right)=\\frac{\\pi^2}4\\approx2.467$, matching $f\\left(\\frac\\pi2\\right)$.",
        "**A value at a later time.** At $x=\\frac\\pi2$, $t=1$: $\\frac8\\pi e^{-1}\\approx0.9368$, and the $n=3$ term is $-\\frac8{27\\pi}e^{-9}\\approx-0.00001$, so $u\\approx0.937$. The temperature at the middle has dropped from $2.467$ to $0.937$ by $t=1$, dominated by the first mode.",
        "**d'Alembert check.** For $f=\\sin x$, $g=0$: $u=\\frac12[\\sin(x-ct)+\\sin(x+ct)]=\\sin x\\cos ct$, a standing wave: two travelling waves added. At $x=\\frac\\pi2$ the string oscillates as $\\cos ct$ with period $\\frac{2\\pi}c$.",
        "**Laplace verification.** $u=\\frac{\\sin x\\sinh(\\pi-y)}{\\sinh\\pi}$: $u_{xx}=-u$ and $u_{yy}=+u$, so the sum is $0$. At $y=0$, $u=\\sin x$; at $y=\\pi$, $u=0$; at $x=0$ and $x=\\pi$, $u=0$. At the centre, $u=\\frac{\\sinh(\\pi/2)}{\\sinh\\pi}=\\frac1{2\\cosh(\\pi/2)}\\approx0.199$.",
        "**Steady state of the heat equation.** If the temperature stops changing, $u_t=0$ so $u_{xx}=0$ and $u$ is a straight line. With $u(0)=0$ and $u(L)=T$, $u=\\frac{Tx}L$, and every solution of the heat problem with these ends approaches it as $t\\to\\infty$.",
      ],
      example: [
        "**Heat flow.** Cooling of a metal rod, temperature in the Earth's crust, and the spread of a drug in tissue are all diffusion; the same equation governs the random spread of particles and the pricing of options (after a change of variables).",
        "**Vibrations.** Guitar and piano strings, drum heads and air columns in a flute obey wave equations; the allowed frequencies $\\frac{n\\pi c}L$ are why they have a pitch and overtones.",
        "**Steady states.** The voltage around charges, the temperature of a plate held at fixed edge temperatures, and the height of a stretched soap film are harmonic functions.",
      ],
      mistakes: [
        "Using a separation constant of the wrong sign. With $u=0$ at both ends, only $\\lambda>0$ gives nonzero solutions.",
        "Forgetting that the coefficient $b_n$ comes from the initial condition and uses the sine series on $[0,L]$ (factor $\\frac2L$).",
        "Leaving out the time factor $e^{-k\\lambda_nt}$, or using $e^{-\\lambda_nt}$ without the diffusivity $k$.",
        "Expecting a wave to decay like heat. The wave equation conserves energy; the modes oscillate instead of decaying.",
        "Looking for an interior maximum of a harmonic function: by the maximum principle it must be on the boundary.",
      ],
      formulas: [
        "$u_t=ku_{xx}$: $u=\\sum b_ne^{-k(n\\pi/L)^2t}\\sin\\frac{n\\pi x}L$",
        "$b_n=\\frac2L\\int_0^Lf\\sin\\frac{n\\pi x}L\\,dx$",
        "$u_{tt}=c^2u_{xx}$: $u=\\frac12[f(x-ct)+f(x+ct)]+\\frac1{2c}\\int_{x-ct}^{x+ct}g$",
        "$u_{xx}+u_{yy}=0$: mean value property, maximum principle",
        "standing wave frequencies $\\omega_n=\\frac{n\\pi c}L$",
      ],
      deep: {
        intro: [
          "**The fundamental solution.** On the whole line the heat equation has the Gaussian solution $u=\\frac1{\\sqrt{4\\pi kt}}e^{-x^2/(4kt)}$, a point of heat at time $0$ spreading with width $\\sqrt{2kt}$. Any initial profile is a superposition of these. It shows heat reaches every point instantly, unlike waves.",
          "**Neumann and Robin conditions.** If the ends are insulated ($u_x=0$) rather than held at $0$, the modes become cosines, $\\cos\\frac{n\\pi x}L$, with $\\lambda_0=0$ present: the average temperature is conserved and the profile flattens to it.",
          "**Energy for the wave equation.** $E=\\frac12\\int(u_t^2+c^2u_x^2)\\,dx$ is constant in time for fixed ends. It gives uniqueness, and it says the oscillation never damps.",
        ],
        key: [
          "**Heat kernel:** $\\frac1{\\sqrt{4\\pi kt}}e^{-x^2/4kt}$.",
          "**Insulated ends** give cosine modes and a conserved average.",
          "**Wave energy** is conserved.",
        ],
        example: [
          "**Spreading.** At $kt=1$ the Gaussian has width $\\sqrt2$ and height $\\frac1{\\sqrt{4\\pi}}\\approx0.282$.",
          "**Insulated rod.** The long-time temperature is the initial average, the zero-frequency mode.",
          "**Vibrating string.** The energy $E$ of $\\sin x\\cos t$ stays constant as it swings.",
        ],
        mistakes: [
          "Using sine modes for insulated ends. The zero-flux boundary needs cosines.",
          "Expecting finite propagation speed for the heat equation.",
          "Forgetting the constant mode when ends are insulated.",
        ],
        formulas: [
          "$u=\\frac1{\\sqrt{4\\pi kt}}e^{-x^2/(4kt)}$",
          "insulated: $u=\\frac{a_0}2+\\sum a_ne^{-k(n\\pi/L)^2t}\\cos\\frac{n\\pi x}L$",
          "$E=\\frac12\\int(u_t^2+c^2u_x^2)\\,dx$ constant",
        ],
      },
      quiz: [
        mc("Basics", "The heat equation is", "$u_t=ku_{xx}$", ["$u_{tt}=c^2u_{xx}$", "$u_{xx}+u_{yy}=0$", "$u_t=u_x$"], "Diffusion."),
        mc("Basics", "Laplace's equation describes", "steady states, where nothing changes in time", ["vibrations", "diffusion in time", "waves moving at speed $c$"], "$u_{xx}+u_{yy}=0$."),
        mc("Key ideas", "In separation of variables for the heat equation, $\\frac{T'}{kT}=\\frac{X''}X=-\\lambda$ because", "a function of $t$ equals a function of $x$ only if both are constant", ["$\\lambda$ is always $1$", "$X$ is constant", "$T$ is linear"], "The variables are independent."),
        mc("Key ideas", "With $u(0,t)=u(L,t)=0$, the allowed spatial modes are", "$\\sin\\frac{n\\pi x}L$", ["$\\cos\\frac{n\\pi x}L$", "$e^{nx}$", "$x^n$"], "They vanish at both ends."),
        mc("Worked examples", "With $L=\\pi$, $k=1$, mode $n$ decays like", "$e^{-n^2t}$", ["$e^{-nt}$", "$e^{n^2t}$", "$e^{-t/n}$"], "$k(n\\pi/L)^2=n^2$."),
        mc("Worked examples", "For $f=x(\\pi-x)$, the Fourier sine coefficients are $b_n=$", "$\\frac8{\\pi n^3}$ for odd $n$, $0$ for even", ["$\\frac4{n}$ for all $n$", "$\\frac{2}{\\pi n}$", "$0$ for all $n$"], "Only odd modes, symmetric about the centre."),
        mc("Worked examples", "Starting from $f(\\pi/2)=2.467$, the middle temperature at $t=1$ is about", "$0.937$", ["$2.467$", "$0$", "$1.5$"], "$\\frac8\\pi e^{-1}$.", true),
        mc("Theory and proofs", "High-frequency heat modes", "decay much faster than low-frequency ones", ["decay slower", "grow", "do not change"], "The rate is proportional to $n^2$."),
        mc("Theory and proofs", "The wave $f(x-ct)$ moves", "to the right with speed $c$", ["to the left with speed $c$", "without moving", "with speed $c^2$"], "Constant along $x-ct=$const."),
        mc("Theory and proofs", "A harmonic function on a region has its maximum", "on the boundary", ["at the centre", "anywhere inside", "nowhere"], "The maximum principle.", true),
        mc("Common mistakes", "For a rod with insulated ends, the spatial modes are", "cosines, and the average temperature is conserved", ["sines, and temperature decays to $0$", "exponentials", "polynomials"], "Zero flux means $u_x=0$ at the ends."),
        mc("Common mistakes", "The wave equation, unlike the heat equation,", "does not damp its modes", ["has no solutions", "needs no initial data", "has only decaying solutions"], "Energy is conserved."),
        mc("Common mistakes", "The coefficients $b_n$ in the heat solution are determined by", "the initial temperature $f(x)$", ["the boundary conditions only", "the diffusivity $k$ only", "the time $t$"], "A Fourier sine series of $f$.", true),
        mc("Quick reference", "The frequencies of a string of length $L$ with fixed ends are", "$\\frac{n\\pi c}L$", ["$\\frac{nL}{c}$", "$n\\pi cL$", "$\\frac{c}{nL}$"], "$\\sin\\frac{n\\pi x}L\\cos\\frac{n\\pi ct}L$."),
        mc("Quick reference", "The steady temperature in a rod with $u(0)=0$, $u(L)=T$ is", "$\\frac{Tx}L$", ["$T$", "$\\frac{T}{2}$", "$T\\sin\\frac{\\pi x}L$"], "$u_{xx}=0$ gives a line."),
      ],
    },
  );

  // ---- Fourier: partial sums of the square wave; the Gibbs overshoot. ----
  const squarePartial = (() => {
    const ox = 130; const oy = 96; const sx = 26; const sy = 38;
    const P = (x, y) => [ox + x * sx, oy - y * sy];
    let inner = text(240, 14, "partial sums of the square wave, 1 and 3 terms", label("fg-ta", "middle", 12));
    inner += arrow(ox - 90, oy, ox + 90, oy, "fg-axis") + arrow(ox, oy + 60, ox, oy - 70, "fg-axis");
    inner += line(...P(-Math.PI, -1), ...P(0, -1), "fg-ink", true) + line(...P(0, -1), ...P(0, 1), "fg-ink", true) + line(...P(0, 1), ...P(Math.PI, 1), "fg-ink", true);
    inner += FG.path(curve(squareSum(1), -Math.PI, Math.PI, P), "fg-a") + FG.path(curve(squareSum(3), -Math.PI, Math.PI, P, 160), "fg-b");
    inner += text(P(Math.PI, 0)[0] + 4, oy + 14, "pi", label("fg-tm", "start", 11)) + text(P(-Math.PI, 0)[0], oy + 14, "-pi", label("fg-tm", "middle", 11));
    inner += text(370, 52, "sign(x) = (4/pi)(sin x", label("fg-t", "middle", 11)) + text(370, 72, "+ sin(3x)/3 + sin(5x)/5 + ...)", label("fg-t", "middle", 11)) + text(370, 98, "blue: 1 term", label("fg-ta", "middle", 11)) + text(370, 118, "orange: 3 terms", label("fg-tb", "middle", 11)) + text(370, 142, "x = pi/2: pi/4 = 1 - 1/3 + 1/5 ...", label("fg-tc", "middle", 10));
    return FG.svg(inner, "The square wave equal to minus 1 for negative x and plus 1 for positive x, drawn dashed, with its partial Fourier sums: a blue single sine wave and an orange three-term sum that hugs the plateaus more closely, with the sum equal to zero at the jump", { w: 480, h: 176 });
  })();
  const gibbsZoom = (() => {
    const ox = 50; const oy = 100; const sx = 190; const sy = 190;
    const P = (x, y) => [ox + x * sx, oy - (y - 1) * sy];
    let inner = text(240, 14, "Gibbs overshoot: 10 terms near the jump at x = 0", label("fg-ta", "middle", 12));
    inner += line(ox - 6, oy + 60, ox + 270, oy + 60, "fg-axis") + line(ox, oy + 60, ox, oy - 78, "fg-axis");
    inner += line(...P(0, 1), ...P(1.35, 1), "fg-ink", true) + line(...P(0, 1.179), ...P(1.35, 1.179), "fg-b", true);
    inner += FG.path(curve(squareSum(10), 0, 1.35, P, 200), "fg-a");
    const peak = P(0.157, squareSum(10)(0.157));
    inner += circle(...peak, 3, "fg-solid-b");
    inner += text(ox + 276, P(0, 1)[1] + 4, "1", label("fg-tm", "start", 11)) + text(ox + 276, P(0, 1.179)[1] + 4, "1.179", label("fg-tb", "start", 11));
    inner += text(P(0.2, 1.185)[0] + 6, P(0.2, 1.185)[1] - 8, "peak", label("fg-tb", "start", 10));
    inner += text(412, 64, "jump size 2", label("fg-t", "middle", 12)) + text(412, 88, "overshoot 0.179", label("fg-tb", "middle", 12)) + text(412, 112, "= 8.95% of the jump", label("fg-tb", "middle", 12)) + text(412, 138, "more terms: narrower,", label("fg-tm", "middle", 11)) + text(412, 154, "not lower", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A zoom on the ten-term Fourier partial sum of the square wave just to the right of the jump at x equals 0: the curve rises above the dashed plateau at height 1 to a peak near 1.179 and then oscillates around the plateau; the overshoot is about 8.95 percent of the jump of size 2 and does not shrink with more terms", { w: 480, h: 176 });
  })();
  FIGURES["fourier-series-coefficients-convergence-gibbs-phenomenon-parseval"] = [
    { section: "Key ideas", caption: "Each extra term brings the sum closer to the square wave except at the jump, where it passes through zero.", svg: squarePartial },
    { section: "Worked examples", caption: "Near the jump the partial sum overshoots by about 9 percent, and adding terms only squeezes the overshoot toward the jump.", svg: gibbsZoom },
  ];

  // ---- PDEs: decay of the first mode; the Laplace profile along the centre line. ----
  const heatDecay = (() => {
    const ox = 40; const sx = 45; const base = 140; const sy = 90;
    const P = (x, y) => [ox + x * sx, base - y * sy];
    let inner = text(240, 14, "heat equation: the first mode e^-t sin x fades", label("fg-ta", "middle", 12));
    inner += arrow(ox - 6, base, ox + 165, base, "fg-axis") + arrow(ox, base + 6, ox, base - 108, "fg-axis");
    const times = [[0, "fg-a", "t = 0"], [0.5, "fg-c", "t = 0.5"], [1, "fg-b", "t = 1"], [2, "fg-d", "t = 2"]];
    times.forEach(([t, cls]) => { inner += FG.path(curve((x) => Math.exp(-t) * Math.sin(x), 0, Math.PI, P, 60), cls); });
    inner += text(P(Math.PI / 2, 1)[0], P(Math.PI / 2, 1)[1] - 6, "t = 0", label("fg-ta", "middle", 10)) + text(P(Math.PI / 2, 0.607)[0] + 38, P(Math.PI / 2, 0.607)[1] + 4, "t = 0.5", label("fg-tc", "start", 10)) + text(P(Math.PI / 2, 0.368)[0] + 38, P(Math.PI / 2, 0.368)[1] - 2, "t = 1", label("fg-tb", "start", 10)) + text(P(Math.PI / 2, 0.135)[0] + 38, P(Math.PI / 2, 0.135)[1] + 8, "t = 2", label("fg-td", "start", 10));
    inner += text(P(Math.PI, 0)[0], base + 14, "pi", label("fg-tm", "middle", 11));
    inner += text(350, 54, "u_t = u_xx on [0, pi], ends at 0", label("fg-t", "middle", 11)) + text(350, 78, "mode n decays like e^(-n^2 t)", label("fg-ta", "middle", 12)) + text(350, 102, "peak: 1, 0.607, 0.368, 0.135", label("fg-t", "middle", 11)) + text(350, 130, "high modes die first", label("fg-tc", "middle", 12));
    return FG.svg(inner, "Four copies of the half sine wave on the interval 0 to pi, with peaks 1, 0.607, 0.368 and 0.135 at times 0, 0.5, 1 and 2, showing the first heat mode decaying like e to the minus t; mode n decays like e to the minus n squared t, so higher modes disappear first", { w: 480, h: 176 });
  })();
  const laplaceProfile = (() => {
    const ox = 50; const base = 140; const sx = 46; const sy = 100;
    const P = (y, u) => [ox + y * sx, base - u * sy];
    let inner = text(240, 14, "Laplace on the square: u along the line x = pi/2", label("fg-ta", "middle", 12));
    inner += arrow(ox - 6, base, ox + 165, base, "fg-axis") + arrow(ox, base + 6, ox, base - 108, "fg-axis");
    inner += FG.path(curve((y) => Math.sinh(Math.PI - y) / Math.sinh(Math.PI), 0, Math.PI, P, 60), "fg-a");
    inner += circle(...P(Math.PI / 2, 0.1993), 4, "fg-solid-b") + circle(...P(0, 1), 4, "fg-solid-a") + circle(...P(Math.PI, 0), 4, "fg-solid-c");
    inner += text(P(Math.PI / 2, 0.1993)[0] + 8, P(Math.PI / 2, 0.1993)[1] - 8, "centre 0.199", label("fg-tb", "start", 11)) + text(P(0, 1)[0] + 8, P(0, 1)[1] + 4, "edge value 1", label("fg-ta", "start", 11)) + text(P(Math.PI, 0)[0], base + 14, "y = pi", label("fg-tm", "middle", 11)) + text(ox, base + 14, "0", label("fg-tm", "middle", 11));
    inner += text(360, 52, "u = sin x sinh(pi - y) / sinh(pi)", label("fg-t", "middle", 11)) + text(360, 76, "u_xx = -u, u_yy = +u", label("fg-t", "middle", 12)) + text(360, 100, "sum = 0: harmonic", label("fg-ta", "middle", 12)) + text(360, 128, "max on the boundary", label("fg-tc", "middle", 12));
    return FG.svg(inner, "A graph of the temperature u along the vertical line through the middle of the square, falling from 1 at the heated bottom edge to 0.199 at the centre and 0 at the top edge, for the solution sin x times sinh of pi minus y over sinh pi of Laplace's equation; the function is harmonic and its maximum is on the boundary", { w: 480, h: 176 });
  })();
  FIGURES["partial-differential-equations-heat-wave-laplace-separation-of-variables"] = [
    { section: "Key ideas", caption: "Every mode of the heat equation decays, and the higher the frequency the faster.", svg: heatDecay },
    { section: "Worked examples", caption: "Along the middle line the steady temperature falls from the heated edge to a small value at the centre.", svg: laplaceProfile },
  ];
})();
