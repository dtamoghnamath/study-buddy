// Built-in topics (Mathematics, undergraduate, Differential equations, part 1): systems of linear ODEs; Laplace transforms;
// phase planes and stability.
(() => {
  const { text, line, arrow, circle, rect } = FG;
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
  const trace = (fx, fy, a, b, P, steps = 120) => {
    let d = "";
    for (let i = 0; i <= steps; i++) {
      const t = a + ((b - a) * i) / steps;
      const [px, py] = P(fx(t), fy(t));
      d += `${i ? "L" : "M"}${px.toFixed(1)},${py.toFixed(1)}`;
    }
    return d;
  };

  TOPICS.push(
    {
      id: "systems-of-linear-odes-eigenvalue-method-complex-repeated-roots-matrix-exponential",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Systems of Linear ODEs: The Eigenvalue Method, Complex Roots and the Matrix Exponential",
      keywords: ["systems of linear differential equations", "systems of odes", "x prime equals a x", "solve a system of odes with eigenvalues", "eigenvalue method for systems of odes", "complex eigenvalues in a system of odes", "repeated eigenvalue system of odes", "matrix exponential solution of a linear system", "convert a second order ode to a system", "general solution of a linear system", "coupled differential equations"],
      intro: [
        "Many things change together: two populations that feed on each other, the voltages in a pair of coupled circuits, the positions of two masses joined by springs. Each is a **system of linear ODEs**, $\\mathbf x'=A\\mathbf x$, where $\\mathbf x(t)$ is a vector and $A$ is a constant matrix.",
        "The scalar equation $x'=ax$ has solution $e^{at}x(0)$, and the system behaves the same way with eigenvalues playing the role of $a$. Each eigenvector direction evolves independently by $e^{\\lambda t}$, so the solution is a combination of these pure exponential modes.",
        "This guide covers the eigenvalue method for real, complex and repeated eigenvalues, the matrix exponential $e^{At}$, and how to turn a higher-order equation into a first-order system.",
      ],
      key: [
        "**The setup.** Solve $\\mathbf x'=A\\mathbf x$ with $\\mathbf x(0)=\\mathbf x_0$. The solutions form a vector space of dimension $n$, so the general solution is $c_1\\mathbf x_1(t)+\\cdots+c_n\\mathbf x_n(t)$ for $n$ independent solutions.",
        "**Real distinct eigenvalues.** If $A\\mathbf v=\\lambda\\mathbf v$, then $\\mathbf x(t)=e^{\\lambda t}\\mathbf v$ is a solution. For $A=\\begin{pmatrix}1&1\\\\4&1\\end{pmatrix}$, $\\lambda=3$ with $\\mathbf v=(1,2)$ and $\\lambda=-1$ with $\\mathbf v=(1,-2)$, so $\\mathbf x=c_1e^{3t}\\begin{pmatrix}1\\\\2\\end{pmatrix}+c_2e^{-t}\\begin{pmatrix}1\\\\-2\\end{pmatrix}$.",
        "**Initial conditions.** Solve $c_1\\mathbf v_1+c_2\\mathbf v_2=\\mathbf x_0$. For $\\mathbf x_0=(1,0)$, $c_1=c_2=\\frac12$, giving $\\mathbf x(t)=\\frac12e^{3t}(1,2)+\\frac12e^{-t}(1,-2)$.",
        "**Complex eigenvalues.** If $\\lambda=a+bi$ with eigenvector $\\mathbf v=\\mathbf p+i\\mathbf q$, the real and imaginary parts of $e^{\\lambda t}\\mathbf v$ are two real solutions: $e^{at}(\\mathbf p\\cos bt-\\mathbf q\\sin bt)$ and $e^{at}(\\mathbf p\\sin bt+\\mathbf q\\cos bt)$. They spiral if $a\\ne0$ and circle if $a=0$.",
        "**Repeated eigenvalues.** If $\\lambda$ has only one eigenvector $\\mathbf v$, find a generalized eigenvector $\\mathbf w$ with $(A-\\lambda I)\\mathbf w=\\mathbf v$; a second solution is $e^{\\lambda t}(t\\mathbf v+\\mathbf w)$.",
        "**The matrix exponential.** $\\mathbf x(t)=e^{At}\\mathbf x_0$ with $e^{At}=\\sum\\frac{(At)^k}{k!}$. If $A=PDP^{-1}$ then $e^{At}=Pe^{Dt}P^{-1}$, and $\\frac{d}{dt}e^{At}=Ae^{At}$.",
      ],
      theory: [
        "**Why the exponential works.** Substituting $\\mathbf x=e^{\\lambda t}\\mathbf v$ gives $\\lambda e^{\\lambda t}\\mathbf v=Ae^{\\lambda t}\\mathbf v$, which holds exactly when $A\\mathbf v=\\lambda\\mathbf v$. Linearity then lets any combination of such solutions solve the system. Independent eigenvectors give independent solutions, enough to match any initial condition.",
        "**Why complex roots give real solutions.** If $A$ is real, complex eigenvalues come in conjugate pairs and $\\overline{\\mathbf x(t)}$ is also a solution whenever $\\mathbf x(t)$ is. Real and imaginary parts of a solution are each solutions, because $A$ is real and the equation is linear.",
        "**Turning a higher-order equation into a system.** For $y''+3y'+2y=0$ let $x_1=y$, $x_2=y'$. Then $x_1'=x_2$ and $x_2'=-2x_1-3x_2$, so $\\mathbf x'=\\begin{pmatrix}0&1\\\\-2&-3\\end{pmatrix}\\mathbf x$, whose characteristic equation $\\lambda^2+3\\lambda+2=0$ is the usual one, with roots $-1,-2$.",
        "**Uniqueness and trace.** Given $\\mathbf x(0)$, the solution is unique. The determinant of the fundamental matrix satisfies $W'=(\\operatorname{tr}A)\\,W$, so volumes in phase space expand or shrink at rate $\\operatorname{tr}A=\\lambda_1+\\lambda_2$.",
      ],
      proofs: [
        "**Checking the saddle.** For $A=\\begin{pmatrix}1&1\\\\4&1\\end{pmatrix}$: $\\det(A-\\lambda I)=(1-\\lambda)^2-4=0$ gives $\\lambda=3,-1$. $A(1,2)=(3,6)=3(1,2)$ and $A(1,-2)=(-1,2)=-(1,-2)$. At $t=0.4$ the solution is about $(4.645,10.631)$, and $A\\mathbf x=(4.645,10.631)$ equals $\\mathbf x'$, as required.",
        "**A spiral.** $A=\\begin{pmatrix}-1&2\\\\-2&-1\\end{pmatrix}$ has $\\lambda=-1\\pm2i$. For $\\lambda=-1+2i$, $\\mathbf v=(1,i)$. Then $e^{\\lambda t}\\mathbf v=e^{-t}(\\cos2t+i\\sin2t)(1,i)$ has real part $e^{-t}(\\cos2t,-\\sin2t)$ and imaginary part $e^{-t}(\\sin2t,\\cos2t)$. With $\\mathbf x(0)=(1,0)$, $\\mathbf x=e^{-t}(\\cos2t,-\\sin2t)$, spiralling into the origin. Check at $t=0$: $\\mathbf x'(0)=(-1,-2)=A(1,0)$.",
        "**A repeated eigenvalue.** $A=\\begin{pmatrix}3&1\\\\-1&1\\end{pmatrix}$ has $\\lambda=2$ twice, eigenvector $\\mathbf v=(1,-1)$, and generalized eigenvector $\\mathbf w=(1,0)$ with $(A-2I)\\mathbf w=\\mathbf v$. The solutions are $e^{2t}\\mathbf v$ and $e^{2t}(t\\mathbf v+\\mathbf w)$, and $e^{At}=e^{2t}\\begin{pmatrix}1+t&t\\\\-t&1-t\\end{pmatrix}$.",
        "**A second-order equation.** $y''+3y'+2y=0$ with $y(0)=1$, $y'(0)=0$: $y=c_1e^{-t}+c_2e^{-2t}$ with $c_1+c_2=1$ and $-c_1-2c_2=0$, so $c_1=2$, $c_2=-1$ and $y=2e^{-t}-e^{-2t}$.",
        "**The matrix exponential of a diagonalizable matrix.** For the saddle matrix, $e^{At}=\\frac12\\begin{pmatrix}e^{3t}+e^{-t}&\\frac{e^{3t}-e^{-t}}2\\\\2(e^{3t}-e^{-t})&e^{3t}+e^{-t}\\end{pmatrix}$. At $t=0$ this is $I$, and its derivative at $0$ is $A$.",
        "**Growth rate.** In the saddle, the mode $e^{3t}$ dominates for large $t$, so almost every solution ends up pointing along $(1,2)$; only starting exactly on the line along $(1,-2)$ decays to the origin.",
      ],
      example: [
        "**Coupled springs and circuits.** Two masses joined by springs give a $4$-dimensional system (positions and velocities); its eigenvalues are $\\pm i\\omega_k$ for the normal-mode frequencies $\\omega_k$.",
        "**Interacting populations.** Near an equilibrium, predator and prey numbers follow a linear system whose eigenvalues say whether populations settle, spiral or oscillate.",
        "**Mixing tanks and compartment models.** The amount of a drug in the blood and in tissue satisfies $\\mathbf x'=A\\mathbf x$ with negative eigenvalues, and the slowest eigenvalue sets the long-run half-life.",
      ],
      mistakes: [
        "Forgetting that the general solution needs $n$ independent solutions and writing only one exponential.",
        "Writing the solution as $e^{\\lambda t}$ without the eigenvector, or putting the same constant on every term.",
        "For complex eigenvalues, using $e^{\\lambda t}\\mathbf v$ directly as a real solution instead of splitting into real and imaginary parts.",
        "For a repeated eigenvalue with one eigenvector, writing $te^{\\lambda t}\\mathbf v$ alone. The second solution needs the generalized eigenvector: $e^{\\lambda t}(t\\mathbf v+\\mathbf w)$.",
        "Mixing up $e^{At}$ with the matrix of entrywise exponentials $e^{a_{ij}t}$.",
      ],
      formulas: [
        "$\\mathbf x(t)=\\sum c_ie^{\\lambda_it}\\mathbf v_i$",
        "$\\lambda=a\\pm bi$: $e^{at}(\\mathbf p\\cos bt-\\mathbf q\\sin bt),\\ e^{at}(\\mathbf p\\sin bt+\\mathbf q\\cos bt)$",
        "repeated: $e^{\\lambda t}(t\\mathbf v+\\mathbf w)$, $(A-\\lambda I)\\mathbf w=\\mathbf v$",
        "$\\mathbf x(t)=e^{At}\\mathbf x_0$, $e^{At}=Pe^{Dt}P^{-1}$",
        "$y''+py'+qy=0\\to\\mathbf x'=\\begin{pmatrix}0&1\\\\-q&-p\\end{pmatrix}\\mathbf x$",
      ],
      deep: {
        intro: [
          "**Nonhomogeneous systems.** For $\\mathbf x'=A\\mathbf x+\\mathbf f(t)$, variation of parameters gives $\\mathbf x(t)=e^{At}\\mathbf x_0+\\int_0^te^{A(t-s)}\\mathbf f(s)\\,ds$. With $\\mathbf f$ constant and $A$ invertible, $\\mathbf x=\\mathbf x_p+e^{At}(\\mathbf x_0-\\mathbf x_p)$ with $\\mathbf x_p=-A^{-1}\\mathbf f$.",
          "**Trace and determinant.** For a $2\\times2$ system, the eigenvalues satisfy $\\lambda^2-\\tau\\lambda+\\Delta=0$ with $\\tau=\\operatorname{tr}A$ and $\\Delta=\\det A$. The saddle matrix has $\\tau=2$, $\\Delta=-3$; the spiral has $\\tau=-2$, $\\Delta=5$.",
          "**Normal modes.** For the undamped system $\\mathbf x''=-K\\mathbf x$ with symmetric positive definite $K$, the eigenvectors of $K$ are the modes and the frequencies are $\\sqrt{\\lambda_k}$; each mode oscillates alone like a single spring.",
        ],
        key: [
          "**Variation of parameters:** $e^{At}\\mathbf x_0+\\int e^{A(t-s)}\\mathbf f$.",
          "**Characteristic equation:** $\\lambda^2-\\tau\\lambda+\\Delta=0$.",
          "**Normal modes** have frequencies $\\sqrt{\\lambda_k(K)}$.",
        ],
        example: [
          "**Constant forcing.** $\\mathbf x'=-\\mathbf x+(2,0)$ has particular solution $(2,0)$.",
          "**Saddle.** $\\tau=2$, $\\Delta=-3$: $\\lambda^2-2\\lambda-3=0$ gives $3,-1$.",
          "**Modes.** $K=\\begin{pmatrix}2&-1\\\\-1&2\\end{pmatrix}$ has frequencies $1$ and $\\sqrt3$.",
        ],
        mistakes: [
          "Forgetting the lower limit and the $t-s$ in the convolution.",
          "Writing the characteristic equation with the wrong sign on the trace.",
          "Taking frequencies to be eigenvalues instead of their square roots.",
        ],
        formulas: [
          "$\\mathbf x_p=-A^{-1}\\mathbf f$",
          "$\\lambda^2-\\tau\\lambda+\\Delta=0$",
          "$\\omega_k=\\sqrt{\\lambda_k(K)}$",
        ],
      },
      quiz: [
        mc("Basics", "The system $\\mathbf x'=A\\mathbf x$ has solution $\\mathbf x=e^{\\lambda t}\\mathbf v$ when", "$A\\mathbf v=\\lambda\\mathbf v$", ["$\\mathbf v=0$", "$A\\mathbf v=\\mathbf v$ always", "$\\lambda=0$"], "Substitute into the equation."),
        mc("Basics", "For a $2\\times2$ system, the general solution contains", "two arbitrary constants", ["one constant", "three constants", "no constants"], "The solution space has dimension $2$."),
        mc("Key ideas", "For $A=\\begin{pmatrix}1&1\\\\4&1\\end{pmatrix}$ the eigenvalues are", "$3$ and $-1$", ["$1$ and $4$", "$5$ and $-3$", "$2$ and $0$"], "$(1-\\lambda)^2=4$."),
        mc("Key ideas", "If $\\lambda=a+bi$ with $b\\ne0$, the real solutions involve", "$e^{at}\\cos bt$ and $e^{at}\\sin bt$", ["$e^{bt}$ only", "$t\\,e^{at}$", "$\\cosh bt$ only"], "Real and imaginary parts of $e^{\\lambda t}\\mathbf v$."),
        mc("Worked examples", "For $\\mathbf x(0)=(1,0)$ in the saddle system, $\\mathbf x(t)$ equals", "$\\frac12e^{3t}(1,2)+\\frac12e^{-t}(1,-2)$", ["$e^{3t}(1,2)$", "$e^{-t}(1,-2)$", "$\\frac12e^{3t}(1,1)+\\frac12e^{-t}(1,1)$"], "$c_1=c_2=\\frac12$."),
        mc("Worked examples", "The solution of $\\mathbf x'=\\begin{pmatrix}-1&2\\\\-2&-1\\end{pmatrix}\\mathbf x$ with $\\mathbf x(0)=(1,0)$ is", "$e^{-t}(\\cos2t,-\\sin2t)$", ["$e^{t}(\\cos2t,\\sin2t)$", "$(\\cos2t,-\\sin2t)$", "$e^{-2t}(\\cos t,\\sin t)$"], "Eigenvalues $-1\\pm2i$: decaying spiral."),
        mc("Worked examples", "$y''+3y'+2y=0$, $y(0)=1$, $y'(0)=0$ has solution", "$2e^{-t}-e^{-2t}$", ["$e^{-t}+e^{-2t}$", "$e^{-t}-2e^{-2t}$", "$2e^{t}-e^{2t}$"], "$c_1+c_2=1$, $c_1+2c_2=0$.", true),
        mc("Theory and proofs", "Real and imaginary parts of a complex solution are", "each real solutions", ["both zero", "equal to each other", "not solutions"], "Because $A$ is real and the equation linear."),
        mc("Theory and proofs", "To turn $y''+py'+qy=0$ into a system set", "$x_1=y$, $x_2=y'$", ["$x_1=y$, $x_2=y$", "$x_1=y'$, $x_2=y'$", "$x_1=y''$, $x_2=y$"], "Then $x_2'=-qx_1-px_2$."),
        mc("Theory and proofs", "The solution of $\\mathbf x'=A\\mathbf x$, $\\mathbf x(0)=\\mathbf x_0$ can be written", "$e^{At}\\mathbf x_0$", ["$A^t\\mathbf x_0$", "$e^{A}\\mathbf x_0t$", "$\\mathbf x_0e^{t}$"], "The matrix exponential.", true),
        mc("Common mistakes", "With a repeated eigenvalue $\\lambda$ and only one eigenvector $\\mathbf v$, a second solution is", "$e^{\\lambda t}(t\\mathbf v+\\mathbf w)$ with $(A-\\lambda I)\\mathbf w=\\mathbf v$", ["$te^{\\lambda t}\\mathbf v$", "$e^{2\\lambda t}\\mathbf v$", "$e^{\\lambda t}\\mathbf w$ only"], "The generalized eigenvector is needed."),
        mc("Common mistakes", "$e^{At}$ is", "the series $\\sum(At)^k/k!$", ["the matrix with entries $e^{a_{ij}t}$", "$e^{a}t$", "$I+At$ exactly"], "It is not entrywise."),
        mc("Common mistakes", "The general solution of a $2\\times2$ system needs", "two independent solutions", ["one solution times a constant", "only the larger eigenvalue", "three solutions"], "To match any initial condition.", true),
        mc("Quick reference", "If $A=PDP^{-1}$ then $e^{At}=$", "$Pe^{Dt}P^{-1}$", ["$e^{P}e^{Dt}e^{P^{-1}}$", "$P^{-1}e^{Dt}P$", "$e^{D}$"], "Same as for powers."),
        mc("Quick reference", "The eigenvalues of a $2\\times2$ matrix satisfy", "$\\lambda^2-(\\operatorname{tr}A)\\lambda+\\det A=0$", ["$\\lambda^2+\\operatorname{tr}A=0$", "$\\lambda^2=\\det A$", "$\\lambda=\\operatorname{tr}A$"], "Sum and product of roots."),
      ],
    },
    {
      id: "laplace-transforms-solving-initial-value-problems-step-functions-convolution",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Laplace Transforms: Solving Initial Value Problems, Step Functions and Convolution",
      keywords: ["laplace transform", "laplace transforms", "inverse laplace transform", "solve an ode with laplace transform", "laplace transform of derivative", "unit step function laplace transform", "convolution theorem laplace", "transfer function of an ode", "partial fractions for inverse laplace", "dirac delta impulse response", "first shifting theorem"],
      intro: [
        "The **Laplace transform** turns a differential equation into an algebra problem. Define $F(s)=\\mathcal L\\{f\\}(s)=\\int_0^\\infty e^{-st}f(t)\\,dt$. Differentiation in $t$ becomes multiplication by $s$, so a linear ODE with constant coefficients becomes an ordinary equation for $F$ that you solve, then transform back.",
        "The method handles initial conditions automatically, and it copes with forcing that switches on and off (step functions) or hits instantly (impulses), which are awkward for the usual undetermined-coefficients approach.",
        "This guide covers the basic transforms, the derivative rule, partial fractions, shifting theorems, convolution and the transfer function.",
      ],
      key: [
        "**Definition and basic table.** $\\mathcal L\\{1\\}=\\frac1s$; $\\mathcal L\\{t^n\\}=\\frac{n!}{s^{n+1}}$; $\\mathcal L\\{e^{at}\\}=\\frac1{s-a}$; $\\mathcal L\\{\\sin\\omega t\\}=\\frac\\omega{s^2+\\omega^2}$; $\\mathcal L\\{\\cos\\omega t\\}=\\frac s{s^2+\\omega^2}$.",
        "**Derivatives.** $\\mathcal L\\{f'\\}=sF-f(0)$ and $\\mathcal L\\{f''\\}=s^2F-sf(0)-f'(0)$. Initial conditions enter automatically.",
        "**Solving an IVP.** Transform both sides, solve for $Y(s)$, use partial fractions, and invert with the table. For $y''+3y'+2y=0$, $y(0)=1$, $y'(0)=0$: $(s^2+3s+2)Y=s+3$, so $Y=\\frac{s+3}{(s+1)(s+2)}=\\frac2{s+1}-\\frac1{s+2}$ and $y=2e^{-t}-e^{-2t}$.",
        "**First shifting theorem.** $\\mathcal L\\{e^{at}f\\}=F(s-a)$. For example, $\\mathcal L\\{te^{-2t}\\}=\\frac1{(s+2)^2}$.",
        "**Step functions and delays.** With $u(t-a)$ the unit step, $\\mathcal L\\{u(t-a)f(t-a)\\}=e^{-as}F(s)$. For $y'+y=u(t-1)$, $y(0)=0$: $Y=\\frac{e^{-s}}{s(s+1)}$ and $y=\\left(1-e^{-(t-1)}\\right)u(t-1)$.",
        "**Convolution and the transfer function.** $\\mathcal L\\{f*g\\}=FG$ where $(f*g)(t)=\\int_0^tf(\\tau)g(t-\\tau)\\,d\\tau$. For a system with zero initial conditions, $Y=H(s)F(s)$ with transfer function $H(s)=\\frac1{as^2+bs+c}$ for $ay''+by'+cy=f$.",
      ],
      theory: [
        "**Why the derivative rule holds.** Integrating by parts, $\\int_0^\\infty e^{-st}f'(t)\\,dt=\\left[e^{-st}f(t)\\right]_0^\\infty+s\\int_0^\\infty e^{-st}f(t)\\,dt=-f(0)+sF(s)$, provided $e^{-st}f(t)\\to0$, which holds for functions of exponential order when $s$ is large enough.",
        "**Existence and uniqueness.** The transform exists for piecewise continuous functions of exponential order $|f|\\le Me^{ct}$, for $s>c$. A continuous function is determined by its transform, which is why inverse transforms read off from a table are legitimate.",
        "**Poles and behaviour.** The poles of $Y(s)$ (roots of the denominator) are the exponents in $y(t)$: a pole at $s=-1$ gives $e^{-t}$, poles at $\\pm i\\omega$ give oscillations, and a double pole gives a factor $t$. The solution decays exactly when all poles have negative real part.",
        "**Initial and final value theorems.** $f(0^+)=\\lim_{s\\to\\infty}sF(s)$, and if $f(t)$ has a limit as $t\\to\\infty$ it equals $\\lim_{s\\to0}sF(s)$. For $y'+y=1$, $Y=\\frac1{s(s+1)}$, so $\\lim_{s\\to0}sY=1$, the steady state.",
      ],
      proofs: [
        "**Transform of an exponential.** $\\int_0^\\infty e^{-st}e^{at}\\,dt=\\left[\\frac{e^{-(s-a)t}}{-(s-a)}\\right]_0^\\infty=\\frac1{s-a}$ for $s>a$.",
        "**The damped IVP.** $y''+3y'+2y=0$, $y(0)=1$, $y'(0)=0$: $s^2Y-s+3(sY-1)+2Y=0$ gives $(s^2+3s+2)Y=s+3$. Partial fractions: $\\frac{s+3}{(s+1)(s+2)}=\\frac{A}{s+1}+\\frac B{s+2}$ with $A=\\frac{-1+3}{1}=2$ and $B=\\frac{-2+3}{-1}=-1$. So $y=2e^{-t}-e^{-2t}$, with $y(0)=1$, $y'(0)=-2+2=0$ and $y(1)\\approx0.600$.",
        "**A constant forcing.** $y''+y=1$, $y(0)=y'(0)=0$: $(s^2+1)Y=\\frac1s$, so $Y=\\frac1{s(s^2+1)}=\\frac1s-\\frac s{s^2+1}$ and $y=1-\\cos t$.",
        "**A delayed step.** $y'+y=u(t-1)$, $y(0)=0$: $(s+1)Y=\\frac{e^{-s}}s$ and $\\frac1{s(s+1)}=\\frac1s-\\frac1{s+1}$, giving $y=(1-e^{-(t-1)})u(t-1)$. Nothing happens until $t=1$, and at $t=2$, $y=1-e^{-1}\\approx0.632$.",
        "**Convolution.** $\\frac1{s(s+1)}$ is the transform of $1*e^{-t}=\\int_0^te^{-\\tau}\\,d\\tau=1-e^{-t}$, matching partial fractions.",
        "**Initial and final values.** For $Y=\\frac{s+3}{(s+1)(s+2)}$, $\\lim_{s\\to\\infty}sY=1=y(0)$ and $\\lim_{s\\to0}sY=0$, matching $y\\to0$.",
      ],
      example: [
        "**Circuits and control.** The transfer function of an RLC circuit or a feedback controller is a ratio of polynomials in $s$; engineers read stability and response speed directly from its poles.",
        "**Switching forcing.** A thermostat or a valve that opens at a given time is a step function, and the delay theorem handles it in one line.",
        "**Impulses.** A hammer blow is modelled by the Dirac delta, with $\\mathcal L\\{\\delta(t-a)\\}=e^{-as}$; the response to $\\delta$ is the inverse of the transfer function, the impulse response.",
      ],
      mistakes: [
        "Forgetting the initial-condition terms in $\\mathcal L\\{f'\\}$ and $\\mathcal L\\{f''\\}$.",
        "Mis-solving partial fractions, then checking nothing: always test $y(0)$ and $y'(0)$ against the data.",
        "Omitting the step function $u(t-a)$ when inverting $e^{-as}F(s)$: the answer must be zero before $t=a$.",
        "Using $\\mathcal L\\{fg\\}=FG$. The product of transforms corresponds to the convolution, not the product, of the functions.",
        "Applying the final value theorem when $sF(s)$ has poles in the right half-plane or on the imaginary axis; the limit then does not exist.",
      ],
      formulas: [
        "$F(s)=\\int_0^\\infty e^{-st}f(t)\\,dt$",
        "$\\mathcal L\\{f'\\}=sF-f(0)$, $\\mathcal L\\{f''\\}=s^2F-sf(0)-f'(0)$",
        "$\\mathcal L\\{e^{at}f\\}=F(s-a)$, $\\mathcal L\\{u(t-a)f(t-a)\\}=e^{-as}F$",
        "$\\mathcal L\\{f*g\\}=F\\,G$",
        "$\\mathcal L\\{\\delta(t-a)\\}=e^{-as}$",
      ],
      deep: {
        intro: [
          "**Resonance.** For $y''+y=\\sin t$, $Y=\\frac{1}{(s^2+1)^2}$, whose inverse is $\\frac12(\\sin t-t\\cos t)$: the factor $t$ shows the amplitude growing without bound when the forcing frequency matches the natural frequency.",
          "**Periodic functions.** If $f$ has period $T$, $F(s)=\\frac1{1-e^{-sT}}\\int_0^Te^{-st}f(t)\\,dt$. For a square wave this gives a transfer-function analysis of switching circuits.",
          "**Bromwich inversion.** The inverse transform is $f(t)=\\frac1{2\\pi i}\\int_{c-i\\infty}^{c+i\\infty}e^{st}F(s)\\,ds$, evaluated with residues; the table method is a shortcut for rational $F$.",
        ],
        key: [
          "**Resonance** produces $t\\cos t$ terms.",
          "**Periodic:** $F=\\frac{1}{1-e^{-sT}}\\int_0^Te^{-st}f$.",
          "**Inverse:** the Bromwich integral and residues.",
        ],
        example: [
          "**Resonant forcing.** $y''+y=\\sin t$ gives $\\frac12(\\sin t-t\\cos t)$.",
          "**Half-wave check.** For $f=1$ on $[0,1)$ and $0$ on $[1,2)$ repeating, $F=\\frac{1-e^{-s}}{s(1-e^{-2s})}$.",
          "**Residues.** The pole of $\\frac{1}{s+1}$ at $-1$ has residue $e^{-t}$ after inversion.",
        ],
        mistakes: [
          "Using the table for a repeated factor without the extra power of $t$.",
          "Forgetting the denominator $1-e^{-sT}$ for periodic functions.",
          "Choosing a Bromwich line to the left of some poles.",
        ],
        formulas: [
          "$\\mathcal L^{-1}\\{(s^2+1)^{-2}\\}=\\frac12(\\sin t-t\\cos t)$",
          "$F=\\frac1{1-e^{-sT}}\\int_0^Te^{-st}f\\,dt$",
          "$f(t)=\\frac1{2\\pi i}\\int e^{st}F(s)\\,ds$",
        ],
      },
      quiz: [
        mc("Basics", "The Laplace transform of $f$ is", "$\\int_0^\\infty e^{-st}f(t)\\,dt$", ["$\\int_0^\\infty f(t)\\,dt$", "$\\int_{-\\infty}^\\infty e^{-st}f\\,dt$", "$f'(s)$"], "The definition."),
        mc("Basics", "The Laplace transform turns a linear ODE into", "an algebraic equation in $s$", ["a partial differential equation", "an integral equation always", "nothing simpler"], "Derivatives become multiplication by $s$."),
        mc("Key ideas", "$\\mathcal L\\{e^{at}\\}$ equals", "$\\frac1{s-a}$", ["$\\frac1{s+a}$", "$\\frac a s$", "$\\frac{1}{s^2-a}$"], "$\\int_0^\\infty e^{-(s-a)t}dt$."),
        mc("Key ideas", "$\\mathcal L\\{f''\\}$ equals", "$s^2F-sf(0)-f'(0)$", ["$s^2F$", "$s^2F-f(0)$", "$sF-f'(0)$"], "Apply the derivative rule twice."),
        mc("Worked examples", "$y''+3y'+2y=0$, $y(0)=1$, $y'(0)=0$ gives $Y(s)=$", "$\\frac{s+3}{(s+1)(s+2)}$", ["$\\frac1{(s+1)(s+2)}$", "$\\frac{s}{s^2+3s+2}$", "$\\frac{s+3}{s^2+2}$"], "$(s^2+3s+2)Y=s+3$."),
        mc("Worked examples", "The inverse transform of $\\frac1s-\\frac s{s^2+1}$ is", "$1-\\cos t$", ["$1+\\cos t$", "$1-\\sin t$", "$\\cos t$"], "Solution of $y''+y=1$ at rest."),
        mc("Worked examples", "For $y'+y=u(t-1)$, $y(0)=0$, the solution at $t=2$ is", "$1-e^{-1}\\approx0.632$", ["$0$", "$1$", "$e^{-1}$"], "$1-e^{-(t-1)}$ at $t=2$.", true),
        mc("Theory and proofs", "The derivative rule follows from", "integration by parts", ["the chain rule", "partial fractions", "the mean value theorem"], "$\\int e^{-st}f'$."),
        mc("Theory and proofs", "A pole of $Y(s)$ at $s=-1$ gives a term", "$e^{-t}$ in $y(t)$", ["$e^{t}$", "$t$", "$\\sin t$"], "Poles are the exponents."),
        mc("Theory and proofs", "The solution decays to $0$ exactly when all poles have", "negative real part", ["positive real part", "zero real part", "nonzero imaginary part"], "$e^{pt}\\to0$ iff $\\operatorname{Re}p<0$.", true),
        mc("Common mistakes", "$\\mathcal L\\{fg\\}$ is", "not $FG$; the product $FG$ is the transform of the convolution $f*g$", ["$FG$", "$F+G$", "$F/G$"], "Common confusion."),
        mc("Common mistakes", "Inverting $e^{-as}F(s)$ gives", "$u(t-a)f(t-a)$, which is $0$ before $t=a$", ["$f(t-a)$ for all $t$", "$e^{-at}f(t)$", "$f(t)+a$"], "The delay theorem."),
        mc("Common mistakes", "The final value theorem can fail when", "$sF(s)$ has poles in the right half-plane or on the imaginary axis", ["$F$ is rational", "$f$ is positive", "the ODE is first order"], "The limit does not exist.", true),
        mc("Quick reference", "The transfer function of $ay''+by'+cy=f$ is", "$\\frac1{as^2+bs+c}$", ["$as^2+bs+c$", "$\\frac1{a+bs+cs^2}$", "$\\frac s{as+b}$"], "$Y=HF$ at rest."),
        mc("Quick reference", "$\\mathcal L\\{t^n\\}$ equals", "$\\frac{n!}{s^{n+1}}$", ["$\\frac{1}{s^n}$", "$\\frac{n}{s^{n}}$", "$n!\\,s^{n}$"], "Repeated integration by parts."),
      ],
    },
    {
      id: "phase-planes-equilibria-stability-trace-determinant-classification-linearization",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Phase Planes and Stability: Equilibria, Classification and Linearization",
      keywords: ["phase plane", "stability of an equilibrium point", "classify equilibria saddle node spiral center", "phase portrait", "equilibrium points of a system", "stability of an equilibrium", "trace determinant plane", "classify equilibrium saddle node spiral center", "linearization at an equilibrium jacobian", "lyapunov function", "stable and unstable nodes", "hamiltonian system conserved energy phase plane", "nullclines"],
      intro: [
        "You often cannot solve a differential equation in a closed form, but you can still draw what its solutions do. A **phase plane** plots the state $(x,y)$ of a two-variable system and shows the trajectories as curves. The most important points are the **equilibria**, where the motion stops, and the question is what happens nearby: do trajectories fall in, spiral in, or run away?",
        "For a linear system $\\mathbf x'=A\\mathbf x$ the answer comes from the eigenvalues, and the trace and determinant of $A$ sort the picture into saddle, node, spiral or center. For a nonlinear system, linearizing at the equilibrium with the Jacobian matrix usually gives the same local picture.",
        "This guide classifies equilibria, shows how to linearize, and works two nonlinear examples, one with a conserved energy and one with a Lyapunov function.",
      ],
      key: [
        "**Equilibria.** A point where $\\mathbf f(\\mathbf x)=0$. It is **stable** if nearby solutions stay nearby, **asymptotically stable** if they also converge to it, and **unstable** otherwise.",
        "**Classification by eigenvalues.** For $\\mathbf x'=A\\mathbf x$ with $\\tau=\\operatorname{tr}A$, $\\Delta=\\det A$: $\\Delta<0$ saddle (unstable). $\\Delta>0$ and $\\tau^2>4\\Delta$: node, stable if $\\tau<0$, unstable if $\\tau>0$. $\\Delta>0$ and $\\tau^2<4\\Delta$: spiral, stable if $\\tau<0$, unstable if $\\tau>0$. $\\tau=0$, $\\Delta>0$: center (closed orbits).",
        "**Examples.** $\\begin{pmatrix}1&1\\\\4&1\\end{pmatrix}$: $\\tau=2$, $\\Delta=-3$, a saddle. $\\begin{pmatrix}-1&2\\\\-2&-1\\end{pmatrix}$: $\\tau=-2$, $\\Delta=5$, $\\tau^2=4<20$, a stable spiral. $\\begin{pmatrix}-3&1\\\\2&-2\\end{pmatrix}$: $\\tau=-5$, $\\Delta=4$, $\\tau^2=25>16$, a stable node with $\\lambda=-1,-4$.",
        "**Linearization.** At an equilibrium $\\mathbf x^*$ of $\\mathbf x'=\\mathbf f(\\mathbf x)$, replace the system by $\\mathbf u'=J\\mathbf u$ where $J$ is the Jacobian matrix $\\left(\\frac{\\partial f_i}{\\partial x_j}\\right)$ at $\\mathbf x^*$. If no eigenvalue has zero real part, the nonlinear stability matches the linear one.",
        "**Conserved quantities.** If $H(x,y)$ stays constant along trajectories, trajectories lie on level curves of $H$. For $x'=y$, $y'=x-x^3$, $H=\\frac{y^2}2-\\frac{x^2}2+\\frac{x^4}4$.",
        "**Lyapunov functions.** If a function $V\\ge0$, zero only at the equilibrium, has $V'<0$ along trajectories, the equilibrium is asymptotically stable. For $x'=-x+y$, $y'=-x-y$, $V=x^2+y^2$ gives $V'=-2V$.",
      ],
      theory: [
        "**Why the classification works.** The solution is a combination of $e^{\\lambda_1t}$ and $e^{\\lambda_2t}$ along eigenvectors. Both real parts negative means everything decays; a positive real part means there is a direction of growth. Complex eigenvalues $a\\pm bi$ rotate with rate $b$ while scaling by $e^{at}$. The trace is $\\lambda_1+\\lambda_2$ and the determinant $\\lambda_1\\lambda_2$, and the discriminant $\\tau^2-4\\Delta$ decides real versus complex.",
        "**When linearization is inconclusive.** If an eigenvalue has zero real part, as for a center, the nonlinear terms decide. For $x'=-y+x(x^2+y^2)$, $y'=x+y(x^2+y^2)$ the linearization is a center but the origin is unstable.",
        "**Why Lyapunov functions work.** $V$ measures the distance from the equilibrium in a generalized sense. If $V$ strictly decreases along trajectories and is bounded below by $0$, trajectories are forced down the level sets of $V$ to the point where $V=0$. No solution of the equation is needed.",
        "**Nullclines and structure.** The curves $x'=0$ and $y'=0$ are nullclines; trajectories cross them horizontally or vertically, and equilibria are their intersections. Together with the equilibria's types, they give a sketch of the whole phase portrait.",
      ],
      proofs: [
        "**The double-well system.** $x'=y$, $y'=x-x^3$. Equilibria: $y=0$ and $x(1-x^2)=0$, so $(0,0)$ and $(\\pm1,0)$. The Jacobian is $\\begin{pmatrix}0&1\\\\1-3x^2&0\\end{pmatrix}$. At $(0,0)$, $\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$ has $\\lambda=\\pm1$: a saddle. At $(\\pm1,0)$, $\\begin{pmatrix}0&1\\\\-2&0\\end{pmatrix}$ has $\\lambda=\\pm i\\sqrt2$: linear centers.",
        "**Conservation check.** With $H=\\frac{y^2}2-\\frac{x^2}2+\\frac{x^4}4$: $H'=yy'+(x^3-x)x'=y(x-x^3)+(x^3-x)y=0$. So trajectories lie on level curves of $H$ and the centers are genuine centers: closed orbits around $(\\pm1,0)$, where $H=-\\frac14$ is the minimum.",
        "**The separatrix.** The level $H=0$ gives $y^2=x^2-\\frac{x^4}2$, a figure eight through the saddle with $|x|\\le\\sqrt2$. Inside each loop are closed orbits, outside them orbits circle both wells; for $H=-0.125$ the orbit around $(1,0)$ runs from $x\\approx0.54$ to $x\\approx1.31$.",
        "**A Lyapunov function.** $x'=-x+y$, $y'=-x-y$ has eigenvalues $-1\\pm i$ (stable spiral). With $V=x^2+y^2$: $V'=2x(-x+y)+2y(-x-y)=-2x^2-2y^2=-2V<0$, so $V(t)=V(0)e^{-2t}$ and trajectories spiral in.",
        "**Linearization failing.** For $x'=-y+x(x^2+y^2)$, $y'=x+y(x^2+y^2)$, $r^2=x^2+y^2$ satisfies $\\frac{d}{dt}r^2=2r^4>0$, so every orbit spirals out. The linear part is a center, but the origin is unstable.",
        "**Trace-determinant check.** The three matrices above fall at $(\\tau,\\Delta)=(2,-3)$ (saddle), $(-2,5)$ (spiral, since $\\tau^2=4<20$) and $(-5,4)$ (node, since $\\tau^2=25>16$).",
      ],
      example: [
        "**Mechanical systems.** A pendulum's phase plane has centers at hanging-down equilibria, saddles at upright ones, and a separatrix between swinging and rotating motion; adding friction turns centers into stable spirals.",
        "**Ecology.** Predator-prey models have an interior equilibrium whose Jacobian is a center in the Lotka-Volterra model (populations cycle) and a stable spiral once crowding is included.",
        "**Engineering design.** A control system is stable when the real parts of all eigenvalues of the linearized dynamics are negative; Lyapunov functions certify stability without computing trajectories.",
      ],
      mistakes: [
        "Declaring an equilibrium a saddle just because one eigenvalue is negative; a saddle needs eigenvalues of opposite signs ($\\Delta<0$).",
        "Using $\\tau^2>4\\Delta$ to mean a saddle. It means real eigenvalues, and with $\\Delta>0$ a node.",
        "Trusting the linearization at a center. Zero real parts mean the nonlinear terms can change stability.",
        "Forgetting to evaluate the Jacobian at the equilibrium: the matrix depends on the point.",
        "Choosing a Lyapunov function that is not positive away from the equilibrium, so a decrease proves nothing.",
      ],
      formulas: [
        "$\\Delta<0$: saddle; $\\Delta>0$, $\\tau^2>4\\Delta$: node; $\\tau^2<4\\Delta$: spiral; $\\tau=0$: center",
        "stable if $\\tau<0$ and $\\Delta>0$",
        "$J=\\left(\\partial f_i/\\partial x_j\\right)$ at $\\mathbf x^*$",
        "$H'=0$ along trajectories: orbits on level curves",
        "$V>0$, $V'<0$: asymptotically stable",
      ],
      deep: {
        intro: [
          "**Limit cycles.** Some nonlinear systems have isolated closed orbits that attract or repel nearby trajectories, such as the van der Pol oscillator $x''-\\mu(1-x^2)x'+x=0$. They cannot occur in linear systems, where closed orbits come in continuous families around a center.",
          "**Poincare-Bendixson.** In the plane, a trajectory that stays in a bounded region and never reaches an equilibrium must approach a closed orbit. So planar flows have no chaos; chaos requires three or more dimensions.",
          "**Bifurcations.** When a parameter changes, an equilibrium's type can change suddenly. In a Hopf bifurcation a stable spiral becomes unstable and releases a small limit cycle as the real part of the eigenvalues crosses $0$.",
        ],
        key: [
          "**Limit cycles** are isolated closed orbits, impossible in linear systems.",
          "**Poincare-Bendixson:** no chaos in the plane.",
          "**Hopf bifurcation:** real part crosses zero.",
        ],
        example: [
          "**Van der Pol.** For $\\mu=0$ it is the linear harmonic oscillator; for $\\mu>0$ it has one attracting limit cycle.",
          "**Planar vs space.** The Lorenz system lives in $3$ dimensions and is chaotic.",
          "**Hopf.** $\\lambda=\\mu\\pm i$ changes from stable to unstable as $\\mu$ passes $0$.",
        ],
        mistakes: [
          "Expecting a linear system to have an isolated closed orbit.",
          "Expecting chaos in a two-dimensional autonomous system.",
          "Treating a bifurcation as a gradual change; it is a qualitative switch at a critical value.",
        ],
        formulas: [
          "$x''-\\mu(1-x^2)x'+x=0$",
          "bounded planar orbit without equilibria $\\to$ closed orbit",
          "Hopf: $\\operatorname{Re}\\lambda=0$ at the critical parameter",
        ],
      },
      quiz: [
        mc("Basics", "An equilibrium of $\\mathbf x'=\\mathbf f(\\mathbf x)$ is a point where", "$\\mathbf f(\\mathbf x)=0$", ["$\\mathbf x=0$ always", "$\\mathbf f'(\\mathbf x)=0$", "$\\mathbf x$ is largest"], "The motion stops."),
        mc("Basics", "A phase plane plots", "the state variables against each other, with trajectories as curves", ["the solution against time only", "the Jacobian", "the eigenvalues"], "Time is implicit along each curve."),
        mc("Key ideas", "A linear system with $\\Delta=\\det A<0$ has a", "saddle", ["node", "spiral", "center"], "Eigenvalues have opposite signs."),
        mc("Key ideas", "A linear system with $\\tau<0$, $\\Delta>0$ and $\\tau^2<4\\Delta$ has a", "stable spiral", ["unstable node", "saddle", "center"], "Complex eigenvalues with negative real part."),
        mc("Worked examples", "$\\begin{pmatrix}-3&1\\\\2&-2\\end{pmatrix}$ has", "a stable node with eigenvalues $-1$ and $-4$", ["a saddle", "a center", "an unstable spiral"], "$\\tau=-5$, $\\Delta=4$, $\\tau^2=25>16$."),
        mc("Worked examples", "$x'=y$, $y'=x-x^3$ has how many equilibria?", "three: $(0,0)$ and $(\\pm1,0)$", ["one", "two", "four"], "$x(1-x^2)=0$."),
        mc("Worked examples", "In that system the origin is a", "saddle", ["center", "stable node", "stable spiral"], "$\\lambda=\\pm1$.", true),
        mc("Theory and proofs", "Linearization at an equilibrium uses", "the Jacobian matrix evaluated there", ["the Hessian", "the determinant only", "the function value"], "First-order terms."),
        mc("Theory and proofs", "If a conserved $H$ exists, trajectories lie on", "level curves of $H$", ["straight lines", "the nullclines", "circles always"], "$H$ is constant along them."),
        mc("Theory and proofs", "A Lyapunov function proves asymptotic stability if it is positive away from the equilibrium and", "decreases along trajectories", ["increases along trajectories", "is constant", "is linear"], "$V'<0$.", true),
        mc("Common mistakes", "A matrix with eigenvalues $-1$ and $2$ is", "a saddle", ["a stable node", "a stable spiral", "a center"], "Opposite signs."),
        mc("Common mistakes", "If the linearization has a center, the nonlinear system's origin", "may be stable or unstable; the nonlinear terms decide", ["is always a center", "is always stable", "is always unstable"], "Zero real parts are inconclusive."),
        mc("Common mistakes", "For $\\Delta>0$, $\\tau^2>4\\Delta$ means", "real eigenvalues of the same sign (a node)", ["a saddle", "a spiral", "a center"], "The discriminant is positive."),
        mc("Quick reference", "$V=x^2+y^2$ with $x'=-x+y$, $y'=-x-y$ gives $V'=$", "$-2V$", ["$2V$", "$0$", "$-V^2$"], "$-2x^2-2y^2$.", true),
        mc("Quick reference", "$\\tau=0$ and $\\Delta>0$ gives", "a center", ["a saddle", "a node", "a stable spiral"], "Purely imaginary eigenvalues."),
      ],
    },
  );

  // ---- Systems: the saddle trajectory; the spiral. ----
  const saddleTrajectory = (() => {
    const ox = 130; const oy = 95; const s = 16;
    const P = (x, y) => [ox + x * s, oy - y * s];
    let inner = text(240, 14, "x' = A x, A = [1 1; 4 1]: solution with x(0) = (1, 0)", label("fg-ta", "middle", 12));
    inner += arrow(ox - 60, oy, ox + 80, oy, "fg-axis") + arrow(ox, oy + 62, ox, oy - 74, "fg-axis");
    inner += line(...P(-1.2, -2.4), ...P(1.8, 3.6), "fg-ink", true) + line(...P(-1.2, 2.4), ...P(1.4, -2.8), "fg-ink", true);
    inner += FG.path(trace((t) => 0.5 * Math.exp(3 * t) + 0.5 * Math.exp(-t), (t) => Math.exp(3 * t) - Math.exp(-t), -0.5, 0.5, P), "fg-a");
    inner += circle(...P(1, 0), 4, "fg-solid-a");
    inner += text(P(1.8, 3.6)[0] + 6, P(1.8, 3.6)[1] + 2, "(1, 2) mode e^3t", label("fg-tc", "start", 10)) + text(...P(1.45, -2.85), "(1, -2) mode e^-t", label("fg-td", "start", 10));
    inner += text(P(1, 0)[0] + 8, P(1, 0)[1] + 4, "start", label("fg-ta", "start", 11));
    inner += text(380, 56, "lambda = 3 and -1", label("fg-t", "middle", 12)) + text(380, 80, "x(t) = (1/2) e^3t (1, 2)", label("fg-t", "middle", 11)) + text(380, 100, "+ (1/2) e^-t (1, -2)", label("fg-t", "middle", 11)) + text(380, 128, "the e^3t mode wins", label("fg-tc", "middle", 12));
    return FG.svg(inner, "A phase plane showing the two eigen-lines of the matrix with rows 1 1 and 4 1, along 1 comma 2 and 1 comma minus 2, and the solution curve starting at 1 comma 0, which is pulled away along the growing eigen-direction 1 comma 2 because the eigenvalue 3 beats the eigenvalue minus 1", { w: 480, h: 176 });
  })();
  const spiralTrajectory = (() => {
    const ox = 130; const oy = 98; const s = 62;
    const P = (x, y) => [ox + x * s, oy - y * s];
    let inner = text(240, 14, "eigenvalues -1 plus or minus 2i: a stable spiral", label("fg-ta", "middle", 12));
    inner += arrow(ox - 78, oy, ox + 78, oy, "fg-axis") + arrow(ox, oy + 70, ox, oy - 70, "fg-axis");
    inner += FG.path(trace((t) => Math.exp(-t) * Math.cos(2 * t), (t) => -Math.exp(-t) * Math.sin(2 * t), 0, 4.5, P, 200), "fg-a");
    inner += circle(...P(1, 0), 4, "fg-solid-a") + circle(...P(0, 0), 3, "fg-solid-b");
    inner += text(P(1, 0)[0] + 8, P(1, 0)[1] - 6, "start (1, 0)", label("fg-ta", "start", 11));
    inner += text(380, 52, "A = [-1 2; -2 -1]", label("fg-t", "middle", 12)) + text(380, 76, "x(t) = e^-t (cos 2t, -sin 2t)", label("fg-t", "middle", 11)) + text(380, 100, "decay e^-t, turning rate 2", label("fg-tm", "middle", 11)) + text(380, 128, "tau = -2, det = 5", label("fg-tc", "middle", 12));
    return FG.svg(inner, "A curve starting at 1 comma 0 that spirals clockwise into the origin, the solution of the system with eigenvalues minus 1 plus or minus 2 i, shrinking by e to the minus t while rotating at rate 2", { w: 480, h: 176 });
  })();
  FIGURES["systems-of-linear-odes-eigenvalue-method-complex-repeated-roots-matrix-exponential"] = [
    { section: "Key ideas", caption: "The solution is pulled along the eigen-direction with the larger eigenvalue.", svg: saddleTrajectory },
    { section: "Worked examples", caption: "Complex eigenvalues with negative real part give a trajectory that rotates while shrinking.", svg: spiralTrajectory },
  ];

  // ---- Laplace: the solution method; the response curves. ----
  const laplaceFlow = (() => {
    let inner = text(240, 14, "Laplace transform: solve an ODE with algebra", label("fg-ta", "middle", 12));
    inner += rect(30, 30, 190, 30, "fg-fill-a", 6) + text(125, 50, "y'' + 3y' + 2y = 0", label("fg-ta", "middle", 13));
    inner += rect(30, 96, 190, 30, "fg-fill-b", 6) + text(125, 116, "(s^2 + 3s + 2) Y = s + 3", label("fg-tb", "middle", 12));
    inner += rect(260, 96, 190, 30, "fg-fill-b", 6) + text(355, 116, "Y = 2/(s+1) - 1/(s+2)", label("fg-tb", "middle", 12));
    inner += rect(260, 30, 190, 30, "fg-fill-c", 6) + text(355, 50, "y = 2e^-t - e^-2t", label("fg-tc", "middle", 13));
    inner += arrow(125, 62, 125, 94, "fg-ink") + text(135, 82, "L", label("fg-t", "start", 12));
    inner += arrow(222, 111, 258, 111, "fg-ink") + text(240, 104, "algebra", label("fg-tm", "middle", 9));
    inner += arrow(355, 94, 355, 62, "fg-ink") + text(365, 82, "inverse L", label("fg-t", "start", 11));
    inner += text(240, 156, "y(0) = 1 and y'(0) = 0 entered in the first step", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A flow with four boxes: the differential equation y double prime plus 3 y prime plus 2 y equals 0 is transformed to the algebraic equation s squared plus 3 s plus 2 times Y equals s plus 3, solved by partial fractions as Y equals 2 over s plus 1 minus 1 over s plus 2, and inverted to y equals 2 e to the minus t minus e to the minus 2 t", { w: 480, h: 176 });
  })();
  const laplaceResponses = (() => {
    const ox = 50; const oy = 150; const sx = 70; const sy = 100;
    const P = (x, y) => [ox + x * sx, oy - y * sy];
    let inner = text(240, 14, "free decay and a delayed step response", label("fg-ta", "middle", 12));
    inner += arrow(ox - 6, oy, ox + 290, oy, "fg-axis") + arrow(ox, oy + 6, ox, oy - 120, "fg-axis");
    inner += FG.path(curve((t) => 2 * Math.exp(-t) - Math.exp(-2 * t), 0, 4, P, 80), "fg-a");
    inner += FG.path(`M${P(0, 0)[0]},${P(0, 0)[1]} L${P(1, 0)[0]},${P(1, 0)[1]} ` + curve((t) => 1 - Math.exp(-(t - 1)), 1, 4, P, 80).replace("M", "L"), "fg-b");
    inner += circle(...P(1, 2 * Math.exp(-1) - Math.exp(-2)), 3, "fg-solid-a") + circle(...P(2, 1 - Math.exp(-1)), 3, "fg-solid-b");
    inner += text(...P(0.1, 1.12), "y = 2e^-t - e^-2t", label("fg-ta", "start", 11)) + text(...P(2.3, 0.45), "(1 - e^-(t-1)) u(t-1)", label("fg-tb", "start", 11));
    inner += text(P(1, 0)[0], oy + 14, "1", label("fg-tm", "middle", 11)) + text(P(2, 0)[0], oy + 14, "2", label("fg-tm", "middle", 11)) + text(P(3, 0)[0], oy + 14, "3", label("fg-tm", "middle", 11)) + text(P(4, 0)[0], oy + 14, "t", label("fg-tm", "middle", 11));
    inner += text(410, 64, "y(1) = 0.600", label("fg-ta", "middle", 11)) + text(410, 88, "step at t = 2:", label("fg-tm", "middle", 11)) + text(410, 108, "1 - e^-1 = 0.632", label("fg-tb", "middle", 11)) + text(410, 134, "poles -1, -2 mean decay", label("fg-tc", "middle", 11));
    return FG.svg(inner, "Two curves over time: the blue free response 2 e to the minus t minus e to the minus 2 t, starting at 1 and decaying to 0, passing 0.600 at t equals 1; and the orange response of y prime plus y equals a unit step at t equals 1, which stays at 0 until t equals 1 and then rises toward 1, reaching 0.632 at t equals 2", { w: 480, h: 176 });
  })();
  FIGURES["laplace-transforms-solving-initial-value-problems-step-functions-convolution"] = [
    { section: "Key ideas", caption: "The transform turns the differential equation into algebra, and the initial conditions go in at the first step.", svg: laplaceFlow },
    { section: "Worked examples", caption: "The blue curve decays with the poles, and the orange step response waits for the delay and then rises.", svg: laplaceResponses },
  ];

  // ---- Phase planes: the trace-determinant plane; the double-well portrait. ----
  const traceDeterminant = (() => {
    const ox = 130; const oy = 112; const sx = 18; const sy = 9;
    const P = (tau, det) => [ox + tau * sx, oy - det * sy];
    let inner = text(240, 14, "the trace-determinant plane", label("fg-ta", "middle", 12));
    inner += arrow(ox - 110, oy, ox + 110, oy, "fg-axis") + arrow(ox, oy + 60, ox, oy - 90, "fg-axis");
    inner += FG.path(curve((tau) => (tau * tau) / 4, -6, 6, P, 60), "fg-a");
    inner += text(ox + 112, oy + 14, "tau", label("fg-tm", "end", 11)) + text(ox + 6, oy - 90, "det", label("fg-tm", "start", 11));
    inner += text(...P(-2.6, -4.6), "saddle (det < 0)", label("fg-tb", "middle", 11));
    inner += text(...P(-3.2, 7), "stable spiral", label("fg-tc", "middle", 11)) + text(...P(3.2, 7), "unstable spiral", label("fg-tb", "middle", 11));
    inner += text(...P(-5.2, 1.5), "stable node", label("fg-tc", "middle", 10)) + text(...P(5.2, 1.5), "unstable node", label("fg-tb", "middle", 10));
    inner += text(P(0, 0)[0] + 4, P(0, 4)[1], "center", label("fg-td", "start", 10));
    inner += circle(...P(2, -3), 3, "fg-solid-b") + circle(...P(-2, 5), 3, "fg-solid-a") + circle(...P(-5, 4), 3, "fg-solid-c");
    inner += text(350, 50, "tau = trace A, det = det A", label("fg-t", "middle", 11)) + text(350, 76, "parabola: tau^2 = 4 det", label("fg-ta", "middle", 11)) + text(350, 106, "stable needs tau < 0, det > 0", label("fg-tc", "middle", 11)) + text(350, 130, "dots: the three examples", label("fg-tm", "middle", 11));
    return FG.svg(inner, "The trace determinant plane with the parabola determinant equals trace squared over 4; below the horizontal axis is the saddle region, above the parabola are spirals, between the parabola and the axis are nodes, and the positive determinant axis is the centers; the left half is stable and the right half unstable", { w: 480, h: 176 });
  })();
  const doubleWell = (() => {
    const ox = 130; const oy = 94; const sx = 50; const sy = 48;
    const P = (x, y) => [ox + x * sx, oy - y * sy];
    const loop = (H, a, b) => {
      let top = ""; let bottom = "";
      const steps = 80;
      for (let i = 0; i <= steps; i++) {
        const x = a + ((b - a) * i) / steps;
        const y2 = 2 * H + x * x - (x ** 4) / 2;
        const y = Math.sqrt(Math.max(y2, 0));
        top += `${i ? "L" : "M"}${P(x, y)[0].toFixed(1)},${P(x, y)[1].toFixed(1)}`;
        bottom = `L${P(x, -y)[0].toFixed(1)},${P(x, -y)[1].toFixed(1)}` + bottom;
      }
      return top + bottom + "Z";
    };
    const xr = (H, sign) => Math.sqrt(1 + sign * Math.sqrt(1 + 4 * H));
    let inner = text(240, 14, "x' = y, y' = x - x^3: level curves of H", label("fg-ta", "middle", 12));
    inner += arrow(ox - 90, oy, ox + 90, oy, "fg-axis") + arrow(ox, oy + 62, ox, oy - 70, "fg-axis");
    inner += FG.path(loop(0, -Math.sqrt(2), Math.sqrt(2)), "fg-b");
    inner += FG.path(loop(0.3, -1.57, 1.57), "fg-d");
    const lo = xr(-0.125, -1); const hi = xr(-0.125, 1);
    inner += FG.path(loop(-0.125, lo, hi), "fg-a") + FG.path(loop(-0.125, -hi, -lo), "fg-a");
    inner += circle(...P(0, 0), 3, "fg-solid-b") + circle(...P(1, 0), 3, "fg-solid-a") + circle(...P(-1, 0), 3, "fg-solid-a");
    inner += text(P(0, 0)[0] + 5, P(0, 0)[1] + 14, "saddle", label("fg-tb", "start", 10));
    inner += text(P(1, 0)[0] + 6, P(1, 0)[1] + 14, "center", label("fg-ta", "start", 10));
    inner += text(370, 52, "equilibria (0,0), (1,0), (-1,0)", label("fg-t", "middle", 11)) + text(370, 76, "J at (0,0): lambda = 1, -1", label("fg-t", "middle", 11)) + text(370, 98, "J at (+-1,0): +-i sqrt(2)", label("fg-t", "middle", 11)) + text(370, 124, "orange: H = 0 separatrix", label("fg-tb", "middle", 11));
    return FG.svg(inner, "The phase portrait of x prime equals y, y prime equals x minus x cubed: an orange figure-eight separatrix through the saddle at the origin, closed blue orbits around the centers at plus and minus 1, and a larger purple closed orbit encircling both", { w: 480, h: 176 });
  })();
  FIGURES["phase-planes-equilibria-stability-trace-determinant-classification-linearization"] = [
    { section: "Key ideas", caption: "The sign of the determinant and trace, and the discriminant, sort every linear equilibrium into a type.", svg: traceDeterminant },
    { section: "Worked examples", caption: "A saddle at the origin, centers at the two wells, and the figure-eight separatrix between them.", svg: doubleWell },
  ];
})();
