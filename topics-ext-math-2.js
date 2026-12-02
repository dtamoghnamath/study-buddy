// Built-in topics: differential equations, multivariable calculus, vector spaces, number theory, graph theory.
(() => {
  const { chart, text, line, arrow, circle, rect, poly, path } = FG;
  const PI = Math.PI;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "differential-equations",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Ordinary Differential Equations",
      keywords: ["differential equation", "differential equations", "ode", "separable equations", "integrating factor", "initial value problem", "slope field", "characteristic equation", "exponential growth", "logistic equation", "newton's law of cooling", "second order differential equations", "damped oscillator"],
      intro: [
        "A **differential equation** relates a function to its derivatives, such as $y'=ky$. The **order** is the highest derivative that appears.",
        "A **solution** is a function that satisfies the equation. The **general solution** has arbitrary constants, and an **initial condition** like $y(0)=5$ picks one **particular solution**.",
        "A **slope field** draws the slope $y'=f(x,y)$ as a tiny line at each point, showing how solutions flow.",
      ],
      key: [
        "**Separable equations** $\\frac{dy}{dx}=g(x)h(y)$: move all $y$'s to one side and integrate, $\\int\\frac{dy}{h(y)}=\\int g(x)\\,dx$.",
        "**First-order linear** $y'+p(x)y=q(x)$: multiply by the **integrating factor** $\\mu=e^{\\int p\\,dx}$, which makes the left side $(\\mu y)'$.",
        "**Exponential growth and decay:** $y'=ky$ has solution $y=Ce^{kt}$.",
        "**Second-order, constant coefficients** $ay''+by'+cy=0$: try $y=e^{rx}$ to get the characteristic equation $ar^2+br+c=0$.",
        "**Logistic growth:** $P'=rP\\left(1-\\frac PK\\right)$ levels off at the carrying capacity $K$.",
      ],
      theory: [
        "**Existence and uniqueness (Picard-Lindelof).** If $f$ and $\\frac{\\partial f}{\\partial y}$ are continuous near $(x_0,y_0)$, then $y'=f(x,y)$, $y(x_0)=y_0$ has exactly one solution near $x_0$.",
        "**Superposition.** For a linear homogeneous equation, any combination $C_1y_1+C_2y_2$ of solutions is a solution.",
        "**Equilibria and stability.** Solutions of $y'=f(y)$ at zeros of $f$ are constant. An equilibrium is stable if nearby solutions move toward it.",
        "**Numerical methods.** Euler's method steps along the slope field: $y_{n+1}=y_n+h\\,f(x_n,y_n)$.",
      ],
      proofs: [
        "**Solving $y'=ky$.** Separate: $\\frac{dy}{y}=k\\,dt$. Integrate: $\\ln|y|=kt+c$, so $y=Ce^{kt}$.",
        "**The integrating factor.** With $\\mu=e^{\\int p}$ we have $\\mu'=p\\mu$, so $(\\mu y)'=\\mu y'+p\\mu y=\\mu(y'+py)=\\mu q$. Integrating gives $\\mu y=\\int\\mu q$.",
        "**Checking an answer.** For $y'+y=x$ the integrating factor is $e^x$, giving $y=x-1+Ce^{-x}$. Check: $y'=1-Ce^{-x}$, and $y'+y=x$. ✓",
        "**Characteristic equation.** Substituting $y=e^{rx}$ into $ay''+by'+cy=0$ gives $e^{rx}(ar^2+br+c)=0$, so $r$ must solve $ar^2+br+c=0$.",
        "**Complex roots.** For $r=\\alpha\\pm\\beta i$, Euler's formula turns $e^{(\\alpha\\pm\\beta i)x}$ into the real solutions $e^{\\alpha x}\\cos\\beta x$ and $e^{\\alpha x}\\sin\\beta x$.",
        "**Why logistic levels off.** At $P=K$ the factor $1-\\frac PK$ is $0$, so $P'=0$ there, and for $0<P<K$ the right side is positive, so $P$ rises toward $K$.",
      ],
      example: [
        "Solve $\\frac{dy}{dx}=2xy$: $\\frac{dy}{y}=2x\\,dx$ gives $\\ln|y|=x^2+c$, so $y=Ce^{x^2}$.",
        "Solve $y'=-3y$ with $y(0)=5$: $y=5e^{-3t}$.",
        "For $y''-3y'+2y=0$, the roots of $r^2-3r+2=0$ are $1$ and $2$, so $y=C_1e^x+C_2e^{2x}$. For $y''+4y=0$, $r=\\pm2i$, so $y=A\\cos2x+B\\sin2x$.",
      ],
      mistakes: [
        "Forgetting the constant of integration $C$, which loses the whole family of solutions.",
        "Dividing by $y$ without noting that $y=0$ may be a solution too.",
        "Using the wrong sign in the integrating factor, or forgetting to multiply the right side by $\\mu$.",
      ],
      formulas: [
        "$y'=ky\\Rightarrow y=Ce^{kt}$",
        "$\\mu=e^{\\int p\\,dx}$",
        "$ar^2+br+c=0$",
        "$y=e^{\\alpha x}(A\\cos\\beta x+B\\sin\\beta x)$ for $r=\\alpha\\pm\\beta i$",
        "$y_{n+1}=y_n+h\\,f(x_n,y_n)$",
      ],
      deep: {
        intro: [
          "**Why they matter.** Population growth, cooling, circuits, springs, and chemical reactions are all described by differential equations.",
          "**Order and linearity.** $y''+y=0$ is second-order and linear. $y'=y^2$ is first-order and nonlinear.",
          "**Direction of solutions.** Solutions never cross where uniqueness holds, so the slope field neatly layers the solution curves.",
        ],
        key: [
          "**Newton's law of cooling:** $T'=-k(T-T_{\\text{room}})$, so the temperature difference decays exponentially.",
          "**Spring with damping:** $my''+cy'+ky=0$. The sign of $c^2-4mk$ gives overdamped, critically damped, or underdamped motion.",
          "**Mixing and other models:** set rate of change = rate in $-$ rate out.",
        ],
        example: [
          "**Cooling.** Coffee at $90^\\circ$C in a $20^\\circ$C room: $T=20+70e^{-kt}$. If $k=0.1$ per minute, after $10$ minutes $T=20+70e^{-1}\\approx45.8^\\circ$C.",
          "**Damped spring.** $y''+0.6y'+4.09y=0$ has $r=-0.3\\pm2i$, so it oscillates while shrinking like $e^{-0.3x}$.",
          "**Equilibrium.** For $y'=y(1-y)$ the equilibria are $y=0$ (unstable) and $y=1$ (stable).",
        ],
        mistakes: [
          "Treating a repeated root $r$ by writing only $e^{rx}$. The second solution is $xe^{rx}$.",
          "Assuming every nonlinear equation can be solved in closed form. Most cannot.",
          "Forgetting to apply the initial condition after finding the general solution.",
        ],
        formulas: [
          "$T'=-k(T-T_{\\text{room}})$",
          "repeated root: $y=(C_1+C_2x)e^{rx}$",
          "logistic solution: $P=\\frac{K}{1+Ae^{-rt}}$",
        ],
      },
      quiz: [
        mc("Basics", "The order of $y''+3y'+2y=0$ is", "$2$", ["$1$", "$3$", "$0$"], "The highest derivative is the second."),
        mc("Basics", "An initial condition is used to", "pick one particular solution", ["find the order", "make the equation linear", "remove the derivative"], "It fixes the constants."),
        mc("Key ideas", "The solution of $y'=ky$ is", "$y=Ce^{kt}$", ["$y=kt+C$", "$y=C\\ln t$", "$y=Ct^k$"], "Exponential growth or decay."),
        mc("Key ideas", "The integrating factor for $y'+p(x)y=q(x)$ is", "$e^{\\int p\\,dx}$", ["$\\int p\\,dx$", "$p(x)$", "$e^{q(x)}$"], "It makes the left side $(\\mu y)'$."),
        mc("Worked examples", "The solution of $\\frac{dy}{dx}=2xy$ is", "$y=Ce^{x^2}$", ["$y=Cx^2$", "$y=e^{2x}$", "$y=x^2+C$"], "Separate and integrate."),
        mc("Worked examples", "For $y''-3y'+2y=0$ the general solution is", "$C_1e^x+C_2e^{2x}$", ["$C_1e^{-x}+C_2e^{-2x}$", "$C_1\\cos x+C_2\\sin x$", "$C_1e^{3x}$"], "The roots of $r^2-3r+2$ are $1,2$."),
        mc("Worked examples", "Coffee at $90^\\circ$C in a $20^\\circ$C room with $k=0.1$/min is about what temperature after $10$ min?", "$46^\\circ$C", ["$20^\\circ$C", "$70^\\circ$C", "$55^\\circ$C"], "$20+70e^{-1}$.", true),
        mc("Theory and proofs", "Uniqueness of solutions holds when", "$f$ and $\\partial f/\\partial y$ are continuous", ["$f$ is zero", "$y=0$", "the equation is linear only"], "Picard-Lindelof."),
        mc("Theory and proofs", "For $y''+4y=0$ the characteristic roots are", "$\\pm2i$", ["$\\pm2$", "$4$", "$-4$"], "$r^2+4=0$."),
        mc("Theory and proofs", "In the logistic equation, the population levels off at", "the carrying capacity $K$", ["$r$", "zero", "infinity"], "$P'=0$ at $P=K$.", true),
        mc("Common mistakes", "Dropping the constant $C$ when integrating", "loses the family of solutions", ["is always fine", "makes it linear", "gives the particular solution"], "The general solution needs $C$."),
        mc("Common mistakes", "A repeated root $r$ gives the solutions", "$e^{rx}$ and $xe^{rx}$", ["$e^{rx}$ only", "$e^{rx}$ and $e^{2rx}$", "$\\cos rx$ and $\\sin rx$"], "A second independent solution is needed."),
        mc("Common mistakes", "After finding the general solution of an initial value problem you must", "apply the initial condition", ["differentiate it", "square it", "ignore the constants"], "To determine $C$.", true),
        mc("Quick reference", "Euler's method updates with", "$y_{n+1}=y_n+hf(x_n,y_n)$", ["$y_{n+1}=y_n$", "$y_{n+1}=hf$", "$y_{n+1}=y_nf$"], "A step along the slope."),
        mc("Quick reference", "Characteristic equation for $ay''+by'+cy=0$:", "$ar^2+br+c=0$", ["$ar+b=0$", "$a+br+cr^2=y$", "$ay+by+cy=0$"], "From trying $e^{rx}$."),
      ],
    },
    {
      id: "multivariable-calculus",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Multivariable Calculus: Gradients and Double Integrals",
      keywords: ["multivariable calculus", "partial derivative", "partial derivatives", "gradient", "directional derivative", "double integral", "lagrange multipliers", "critical points", "saddle point", "level curves", "calculus 3", "calculus iii", "polar coordinates"],
      intro: [
        "A function of two variables $z=f(x,y)$ is a surface. **Level curves** $f(x,y)=c$ show where the surface has height $c$, like contour lines on a map.",
        "A **partial derivative** $\\frac{\\partial f}{\\partial x}$ differentiates with respect to $x$ while treating $y$ as a constant.",
        "The **gradient** collects them: $\\nabla f=\\left(\\frac{\\partial f}{\\partial x},\\frac{\\partial f}{\\partial y}\\right)$.",
      ],
      key: [
        "**The gradient** points in the direction of steepest increase, and is perpendicular to the level curve through the point. Its length is the steepest slope.",
        "**Directional derivative:** the slope in the unit direction $\\mathbf u$ is $D_{\\mathbf u}f=\\nabla f\\cdot\\mathbf u$.",
        "**Critical points** have $\\nabla f=\\mathbf 0$. The **second derivative test** uses $D=f_{xx}f_{yy}-f_{xy}^2$: if $D>0$ and $f_{xx}>0$ it is a minimum, if $D>0$ and $f_{xx}<0$ a maximum, and if $D<0$ a saddle.",
        "**Lagrange multipliers:** to optimize $f$ subject to $g=c$, solve $\\nabla f=\\lambda\\nabla g$.",
        "**Double integrals:** $\\iint_R f\\,dA$ is the volume under the surface, computed as an iterated integral.",
      ],
      theory: [
        "**Clairaut's theorem.** For smooth $f$, mixed partials agree: $f_{xy}=f_{yx}$.",
        "**Tangent plane.** At $(a,b)$, $z\\approx f(a,b)+f_x(a,b)(x-a)+f_y(a,b)(y-b)$, the multivariable linear approximation.",
        "**Polar coordinates.** Over circular regions, use $x=r\\cos\\theta$, $y=r\\sin\\theta$ and $dA=r\\,dr\\,d\\theta$.",
        "**Fubini's theorem.** For continuous $f$ on a rectangle, the order of integration does not matter.",
      ],
      proofs: [
        "**The gradient is perpendicular to level curves.** Along a level curve $\\mathbf r(t)$, $f(\\mathbf r(t))=c$. Differentiating by the chain rule gives $\\nabla f\\cdot\\mathbf r'(t)=0$.",
        "**Why the gradient is steepest.** $D_{\\mathbf u}f=\\nabla f\\cdot\\mathbf u=|\\nabla f|\\cos\\theta$, which is largest ($|\\nabla f|$) when $\\theta=0$, that is when $\\mathbf u$ points along $\\nabla f$.",
        "**A saddle.** For $f=x^2-y^2$: $\\nabla f=(2x,-2y)=\\mathbf 0$ at the origin, and $D=(2)(-2)-0=-4<0$, so it is a saddle.",
        "**Lagrange example.** Maximize $xy$ with $x+y=10$. $\\nabla(xy)=(y,x)=\\lambda(1,1)$ forces $x=y$, so $x=y=5$ and the maximum is $25$.",
        "**Area of a disk by polar integration.** $\\int_0^{2\\pi}\\int_0^R r\\,dr\\,d\\theta=2\\pi\\cdot\\frac{R^2}{2}=\\pi R^2$.",
        "**Volume under a paraboloid.** Over the unit disk, $\\iint(x^2+y^2)\\,dA=\\int_0^{2\\pi}\\int_0^1r^2\\cdot r\\,dr\\,d\\theta=2\\pi\\cdot\\frac14=\\frac\\pi2$.",
      ],
      example: [
        "For $f=x^2y$: $f_x=2xy$ and $f_y=x^2$, so $\\nabla f(1,2)=(4,1)$. The slope toward $(1,0)$ is $4$.",
        "For $f=x^2+y^2-2x$, $\\nabla f=(2x-2,2y)=\\mathbf 0$ at $(1,0)$, a minimum with value $-1$.",
        "$\\iint_{[0,1]\\times[0,2]}xy\\,dA=\\int_0^1x\\,dx\\int_0^2y\\,dy=\\frac12\\cdot2=1$.",
      ],
      mistakes: [
        "Differentiating with respect to $x$ without treating $y$ as a constant.",
        "Forgetting the factor $r$ in $dA=r\\,dr\\,d\\theta$ when using polar coordinates.",
        "Concluding a critical point is a minimum without computing $D$. It might be a saddle.",
      ],
      formulas: [
        "$\\nabla f=(f_x,f_y)$",
        "$D_{\\mathbf u}f=\\nabla f\\cdot\\mathbf u$",
        "$D=f_{xx}f_{yy}-f_{xy}^2$",
        "$\\nabla f=\\lambda\\nabla g$",
        "$dA=r\\,dr\\,d\\theta$",
      ],
      deep: {
        intro: [
          "**Visualizing.** A hill has a peak (maximum), a valley (minimum), and mountain passes (saddles) where it goes up in one direction and down in another.",
          "**Notation.** $f_x$ and $f_{xy}$ mean $\\frac{\\partial f}{\\partial x}$ and $\\frac{\\partial^2f}{\\partial y\\,\\partial x}$.",
          "**Three variables.** The same ideas extend to $f(x,y,z)$, where level sets are surfaces and the gradient has three components.",
        ],
        key: [
          "**Chain rule:** if $z=f(x,y)$ and $x,y$ depend on $t$, then $\\frac{dz}{dt}=f_x\\frac{dx}{dt}+f_y\\frac{dy}{dt}$.",
          "**Setting up a double integral:** sketch the region, choose the order, and write limits so the inner limits can depend on the outer variable.",
          "**Change of variables:** $dA=|J|\\,du\\,dv$ where $J$ is the Jacobian determinant. In polar coordinates $|J|=r$.",
        ],
        example: [
          "**Chain rule.** If $z=x^2y$ with $x=t$ and $y=t^2$, then $\\frac{dz}{dt}=2xy\\cdot1+x^2\\cdot2t=2t^3+2t^3=4t^3$, matching $z=t^4$.",
          "**Non-rectangular region.** $\\int_0^1\\int_0^x y\\,dy\\,dx=\\int_0^1\\frac{x^2}{2}dx=\\frac16$.",
          "**Tangent plane.** At $(1,2)$ on $f=x^2y$ ($f=2$, $f_x=4$, $f_y=1$): $z\\approx2+4(x-1)+(y-2)$.",
        ],
        mistakes: [
          "Using constant limits for the inner integral over a triangular region.",
          "Mixing up $\\nabla f$ (a vector) with the directional derivative (a number).",
          "Skipping the check that a Lagrange candidate is actually a maximum or minimum.",
        ],
        formulas: [
          "$\\frac{dz}{dt}=f_x\\dot x+f_y\\dot y$",
          "tangent plane: $z=f+f_x\\Delta x+f_y\\Delta y$",
          "$|J|=r$ for polar coordinates",
        ],
      },
      quiz: [
        mc("Basics", "A partial derivative with respect to $x$ treats $y$ as", "a constant", ["a variable", "zero", "infinite"], "Only $x$ changes."),
        mc("Basics", "Level curves of a function $f(x,y)$ are", "curves where $f$ is constant", ["curves of steepest slope", "the graph of $f$", "its derivatives"], "Like contour lines."),
        mc("Key ideas", "The gradient points in the direction of", "steepest increase", ["steepest decrease", "no change", "the $x$-axis"], "Its length is the steepest slope."),
        mc("Key ideas", "At a critical point, if $D<0$ the point is a", "saddle point", ["minimum", "maximum", "inflection point"], "From the second derivative test."),
        mc("Worked examples", "For $f=x^2y$, $\\nabla f(1,2)=$", "$(4,1)$", ["$(2,1)$", "$(4,2)$", "$(1,4)$"], "$f_x=2xy=4$, $f_y=x^2=1$."),
        mc("Worked examples", "The maximum of $xy$ subject to $x+y=10$ is", "$25$", ["$10$", "$50$", "$100$"], "At $x=y=5$."),
        mc("Worked examples", "$\\int_0^1\\int_0^x y\\,dy\\,dx=$", "$\\frac16$", ["$\\frac12$", "$\\frac13$", "$1$"], "$\\int_0^1\\frac{x^2}{2}dx$.", true),
        mc("Theory and proofs", "The gradient is perpendicular to", "level curves", ["the $x$-axis", "the surface normal always", "itself"], "Proved by the chain rule."),
        mc("Theory and proofs", "In polar coordinates, $dA=$", "$r\\,dr\\,d\\theta$", ["$dr\\,d\\theta$", "$r^2\\,dr\\,d\\theta$", "$\\frac1r\\,dr\\,d\\theta$"], "The Jacobian is $r$."),
        mc("Theory and proofs", "The volume under $x^2+y^2$ over the unit disk is", "$\\frac\\pi2$", ["$\\pi$", "$2\\pi$", "$\\frac\\pi4$"], "$2\\pi\\int_0^1r^3dr$.", true),
        mc("Common mistakes", "In polar double integrals you must include", "the factor $r$", ["the factor $\\theta$", "nothing extra", "a factor of $2$"], "It is the Jacobian."),
        mc("Common mistakes", "A critical point where $D>0$ and $f_{xx}>0$ is a", "local minimum", ["local maximum", "saddle point", "undefined"], "Part of the second derivative test."),
        mc("Common mistakes", "Over a triangular region the inner limits", "depend on the outer variable", ["are always constants", "are always $0$ and $1$", "are not needed"], "The boundary is slanted.", true),
        mc("Quick reference", "$D_{\\mathbf u}f=$", "$\\nabla f\\cdot\\mathbf u$", ["$\\nabla f\\times\\mathbf u$", "$|\\nabla f|$", "$f\\mathbf u$"], "A dot product with a unit vector."),
        mc("Quick reference", "Lagrange multipliers solve", "$\\nabla f=\\lambda\\nabla g$", ["$f=\\lambda g$", "$\\nabla f=0$", "$\\nabla g=0$"], "Gradients are parallel at an optimum."),
      ],
    },
    {
      id: "vector-spaces",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Vector Spaces, Bases and Rank-Nullity",
      keywords: ["vector space", "vector spaces", "linear independence", "basis", "dimension", "span", "subspace", "linear transformation", "kernel", "rank nullity", "linear algebra theory", "null space", "change of basis"],
      intro: [
        "A **vector space** is a set where you can add elements and multiply them by numbers (scalars) with the usual rules. Examples: $\\mathbb R^n$, polynomials, continuous functions, and matrices of a fixed size.",
        "A **subspace** is a subset that is itself a vector space. The **span** of vectors is the set of all their linear combinations.",
        "Vectors are **linearly independent** if the only way to combine them to get $\\mathbf 0$ is with all coefficients $0$.",
      ],
      key: [
        "A **basis** is an independent set that spans the space. Every vector has a unique expression in a basis, and the coefficients are its **coordinates**.",
        "The **dimension** is the number of vectors in any basis.",
        "A **linear transformation** satisfies $T(a\\mathbf u+b\\mathbf v)=aT(\\mathbf u)+bT(\\mathbf v)$. Its **kernel** is $\\{\\mathbf v:T\\mathbf v=\\mathbf 0\\}$ and its **image** is the set of outputs.",
        "**Rank-nullity theorem:**",
        "$$\\dim V=\\dim\\ker T+\\dim\\operatorname{im}T$$",
        "**Subspace test:** a nonempty subset is a subspace if it is closed under addition and scalar multiplication.",
      ],
      theory: [
        "**All bases have the same size.** This is why dimension is well defined (the Steinitz exchange lemma).",
        "**Isomorphism.** Every $n$-dimensional real vector space looks like $\\mathbb R^n$ once a basis is chosen.",
        "**Change of basis.** The same vector has different coordinates in different bases, related by an invertible matrix.",
        "**Inner product spaces** add a notion of length and angle, giving orthogonal bases and projections.",
      ],
      proofs: [
        "**The kernel is a subspace.** If $T\\mathbf u=\\mathbf 0$ and $T\\mathbf v=\\mathbf 0$ then $T(a\\mathbf u+b\\mathbf v)=a\\mathbf 0+b\\mathbf 0=\\mathbf 0$, so the kernel is closed under combinations.",
        "**A dependent set.** $(1,0,1)$, $(0,1,1)$, $(1,1,2)$ are dependent, since $(1,1,2)=(1,0,1)+(0,1,1)$.",
        "**Rank-nullity example.** The matrix $\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}$ has rank $1$ and kernel spanned by $(-2,1)$, so nullity is $1$, and $1+1=2$ (the number of columns).",
        "**A subspace.** $W=\\{(x,y):x+y=0\\}$ is closed under addition and scaling and contains $\\mathbf 0$. It is the line spanned by $(1,-1)$, of dimension $1$.",
        "**Unique coordinates.** If $\\mathbf v=\\sum a_i\\mathbf b_i=\\sum a_i'\\mathbf b_i$ then $\\sum(a_i-a_i')\\mathbf b_i=\\mathbf 0$, and independence forces $a_i=a_i'$.",
        "**Why dimension is well defined.** If a space had bases of sizes $m<n$, the $n$ vectors in the larger basis would be forced to be dependent by the exchange lemma, a contradiction.",
      ],
      example: [
        "A basis of polynomials of degree at most $2$ is $\\{1,x,x^2\\}$, so the dimension is $3$.",
        "The span of $(1,2)$ and $(2,4)$ is the line $y=2x$, of dimension $1$, because the vectors are dependent.",
        "In the basis $\\{(1,1),(1,-1)\\}$, the vector $(3,5)$ has coordinates $(4,-1)$, since $4(1,1)-1(1,-1)=(3,5)$.",
      ],
      mistakes: [
        "Thinking any $n$ vectors in $\\mathbb R^n$ form a basis. They must also be independent.",
        "Forgetting that a subspace must contain the zero vector.",
        "Confusing the kernel (inputs sent to $\\mathbf 0$) with the image (outputs).",
      ],
      formulas: [
        "independent: $\\sum c_i\\mathbf v_i=\\mathbf 0\\Rightarrow$ all $c_i=0$",
        "$\\dim V=\\dim\\ker T+\\dim\\operatorname{im}T$",
        "$T(a\\mathbf u+b\\mathbf v)=aT\\mathbf u+bT\\mathbf v$",
        "$\\dim\\mathbb R^n=n$",
        "$\\operatorname{rank}A=\\dim\\operatorname{col}(A)$",
      ],
      deep: {
        intro: [
          "**Why abstract?** The same ideas apply to geometric vectors, polynomials, and functions, so one theory covers all of them.",
          "**The axioms** include commutativity, associativity, a zero vector, additive inverses, and compatible scalar multiplication.",
          "**Not every set is a vector space.** The first quadrant of the plane is closed under addition but not under multiplying by $-1$.",
        ],
        key: [
          "**Testing independence in $\\mathbb R^n$:** put the vectors in the columns of a matrix. They are independent when the matrix has full column rank.",
          "**Spanning sets:** any spanning set contains a basis, and any independent set can be extended to a basis.",
          "**Row, column, and null spaces:** for an $m\\times n$ matrix, $\\operatorname{rank}+\\operatorname{nullity}=n$.",
        ],
        example: [
          "**Independence test.** The columns $(1,1)$ and $(1,-1)$ give $\\det=-2\\neq0$, so they are independent and form a basis of $\\mathbb R^2$.",
          "**Dimension count.** The $2\\times2$ matrices form a space of dimension $4$ with basis the four matrices with a single $1$.",
          "**Rank-nullity.** A $3\\times5$ matrix of rank $2$ has nullity $5-2=3$.",
        ],
        mistakes: [
          "Assuming a set with more vectors than the dimension can be independent.",
          "Forgetting that the same vector has different coordinates in different bases.",
          "Treating the kernel as a set of vectors in the output space. It lives in the input space.",
        ],
        formulas: [
          "$\\operatorname{rank}+\\operatorname{nullity}=n$ (number of columns)",
          "more than $\\dim V$ vectors $\\Rightarrow$ dependent",
          "$\\dim M_{m\\times n}=mn$",
        ],
      },
      quiz: [
        mc("Basics", "The span of a set of vectors is", "all their linear combinations", ["their sum only", "their dot products", "their lengths"], "Every combination of the vectors."),
        mc("Basics", "Vectors are linearly independent if", "only the all-zero combination gives $\\mathbf 0$", ["they are perpendicular", "they have equal length", "they are unit vectors"], "That is the definition."),
        mc("Key ideas", "The dimension of a vector space is", "the number of vectors in a basis", ["the length of a vector", "the number of subspaces", "the determinant"], "Any basis has the same size."),
        mc("Key ideas", "Rank-nullity says $\\dim V=$", "$\\dim\\ker T+\\dim\\operatorname{im}T$", ["$\\dim\\ker T-\\dim\\operatorname{im}T$", "$\\dim\\ker T\\cdot\\dim\\operatorname{im}T$", "$\\dim\\operatorname{im}T$"], "The two pieces add up."),
        mc("Worked examples", "The dimension of polynomials of degree at most $2$ is", "$3$", ["$2$", "$4$", "$1$"], "Basis $1,x,x^2$."),
        mc("Worked examples", "In the basis $\\{(1,1),(1,-1)\\}$, the vector $(3,5)$ has coordinates", "$(4,-1)$", ["$(3,5)$", "$(5,3)$", "$(1,4)$"], "$4(1,1)-1(1,-1)=(3,5)$."),
        mc("Worked examples", "A $3\\times5$ matrix of rank $2$ has nullity", "$3$", ["$2$", "$5$", "$1$"], "$5-2$.", true),
        mc("Theory and proofs", "Coordinates with respect to a basis are", "unique", ["not unique", "always zero", "always integers"], "Independence forces uniqueness."),
        mc("Theory and proofs", "The kernel of a linear transformation is", "a subspace of the domain", ["a subspace of the codomain", "empty", "always $\\{\\mathbf 0\\}$"], "It is closed under combinations."),
        mc("Theory and proofs", "Two bases of the same space have", "the same number of vectors", ["different sizes", "no common vectors", "different spans"], "The exchange lemma.", true),
        mc("Common mistakes", "A subspace must contain", "the zero vector", ["a unit vector", "a basis of the whole space", "only positive vectors"], "Take the scalar $0$."),
        mc("Common mistakes", "Any $n$ vectors in $\\mathbb R^n$ form a basis", "only if they are independent", ["always", "never", "only if they are unit vectors"], "Independent and spanning."),
        mc("Common mistakes", "The kernel consists of inputs that map to", "the zero vector", ["every vector", "the identity", "the basis"], "$T\\mathbf v=\\mathbf 0$.", true),
        mc("Quick reference", "$\\dim\\mathbb R^n=$", "$n$", ["$n^2$", "$n-1$", "$2n$"], "The standard basis has $n$ vectors."),
        mc("Quick reference", "A linear map satisfies", "$T(a\\mathbf u+b\\mathbf v)=aT\\mathbf u+bT\\mathbf v$", ["$T(\\mathbf u+\\mathbf v)=T\\mathbf uT\\mathbf v$", "$T(\\mathbf 0)=\\mathbf 1$", "$T(a\\mathbf u)=a+T\\mathbf u$"], "It preserves combinations."),
      ],
    },
    {
      id: "number-theory",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Number Theory: Primes and Modular Arithmetic",
      keywords: ["number theory", "prime numbers", "primes", "gcd", "greatest common divisor", "euclidean algorithm", "modular arithmetic", "congruence", "fermat's little theorem", "chinese remainder theorem", "rsa", "bezout", "divisibility", "modulo"],
      intro: [
        "**Number theory** studies the integers. $a$ **divides** $b$, written $a\\mid b$, if $b=ak$ for some integer $k$. A **prime** has exactly two positive divisors, $1$ and itself.",
        "**Modular arithmetic** works with remainders. $a\\equiv b\\pmod n$ means $n\\mid(a-b)$, so $a$ and $b$ have the same remainder when divided by $n$.",
        "Clock arithmetic is a familiar example: $9+5\\equiv2\\pmod{12}$.",
      ],
      key: [
        "**Fundamental theorem of arithmetic:** every integer greater than $1$ factors into primes in exactly one way (apart from order).",
        "**Euclidean algorithm:** $\\gcd(a,b)=\\gcd(b,\\,a\\bmod b)$, repeated until the remainder is $0$.",
        "**Bézout's identity:** $\\gcd(a,b)=ax+by$ for some integers $x,y$.",
        "**Modular inverse:** $a$ has an inverse mod $n$ exactly when $\\gcd(a,n)=1$.",
        "**Fermat's little theorem:** for a prime $p$ not dividing $a$, $a^{p-1}\\equiv1\\pmod p$.",
        "**Chinese remainder theorem:** congruences mod pairwise coprime moduli can be solved simultaneously, with a unique solution mod the product.",
      ],
      theory: [
        "**Infinitely many primes.** Euclid's argument shows there is no largest prime.",
        "**Prime number theorem.** The number of primes up to $n$ is about $\\frac{n}{\\ln n}$.",
        "**Euler's theorem.** If $\\gcd(a,n)=1$ then $a^{\\varphi(n)}\\equiv1\\pmod n$, where $\\varphi(n)$ counts integers up to $n$ coprime to $n$.",
        "**RSA cryptography.** Multiplying two large primes is easy but factoring the product is hard. Encryption raises messages to a power mod $n$, and Euler's theorem makes decryption work.",
      ],
      proofs: [
        "**The Euclidean algorithm is correct.** A number divides both $a$ and $b$ exactly when it divides both $b$ and $r=a-qb$, so the pairs $(a,b)$ and $(b,r)$ have the same common divisors and the same gcd.",
        "**Fermat's little theorem.** The numbers $a,2a,\\dots,(p-1)a$ are distinct nonzero residues mod $p$, so they are a rearrangement of $1,\\dots,p-1$. Multiplying: $a^{p-1}(p-1)!\\equiv(p-1)!$, and cancelling $(p-1)!$ (coprime to $p$) gives $a^{p-1}\\equiv1$.",
        "**A modular inverse.** $3\\cdot5=15\\equiv1\\pmod7$, so $3^{-1}\\equiv5$.",
        "**Chinese remainder example.** $x\\equiv2\\pmod3$ and $x\\equiv3\\pmod5$: checking $x=8$ gives $8=2\\cdot3+2$ and $8=1\\cdot5+3$, so $x\\equiv8\\pmod{15}$.",
        "**Euclid's infinitude of primes.** If $p_1,\\dots,p_n$ were all the primes, $N=p_1\\cdots p_n+1$ leaves remainder $1$ on division by each $p_i$, so a prime factor of $N$ is a new prime.",
        "**Congruences respect arithmetic.** If $a\\equiv b$ and $c\\equiv d$ then $a+c\\equiv b+d$ and $ac\\equiv bd$, because $ac-bd=a(c-d)+d(a-b)$ is divisible by $n$.",
      ],
      example: [
        "$\\gcd(48,18)$: $48=2\\cdot18+12$, $18=1\\cdot12+6$, $12=2\\cdot6+0$, so the gcd is $6$.",
        "$2^{10}=1024\\equiv1\\pmod{11}$, as Fermat's little theorem predicts.",
        "The last digit of $3^{100}$: the last digits of powers of $3$ cycle $3,9,7,1$ with period $4$, and $100\\equiv0\\pmod4$, so it is $1$.",
      ],
      mistakes: [
        "Dividing both sides of a congruence by a number that is not coprime to the modulus.",
        "Treating $1$ as a prime. A prime has exactly two positive divisors.",
        "Forgetting that remainders are nonnegative: $-3\\equiv4\\pmod7$.",
      ],
      formulas: [
        "$\\gcd(a,b)=\\gcd(b,a\\bmod b)$",
        "$ax+by=\\gcd(a,b)$",
        "$a^{p-1}\\equiv1\\pmod p$",
        "$a^{\\varphi(n)}\\equiv1\\pmod n$",
        "$a\\equiv b\\pmod n\\iff n\\mid(a-b)$",
      ],
      deep: {
        intro: [
          "**Why study it.** Number theory underlies cryptography, error-correcting codes, and hash functions.",
          "**Even and odd** is arithmetic mod $2$. Divisibility tests for $3$ and $9$ come from arithmetic mod $9$ (the digit sum).",
          "**Coprime** integers share no prime factor, meaning $\\gcd=1$.",
        ],
        key: [
          "**Prime factorization** gives $\\gcd$ and $\\operatorname{lcm}$: take the smaller or larger exponent of each prime. Also $\\gcd(a,b)\\operatorname{lcm}(a,b)=ab$.",
          "**Solving $ax\\equiv b\\pmod n$:** if $\\gcd(a,n)=1$, multiply by the inverse of $a$.",
          "**Totient:** $\\varphi(p)=p-1$ for prime $p$, and $\\varphi$ is multiplicative on coprime numbers.",
        ],
        example: [
          "**Divisibility by 9.** $4752$ has digit sum $4+7+5+2=18$, a multiple of $9$, so $9\\mid4752$.",
          "**LCM.** $\\operatorname{lcm}(12,18)=\\frac{12\\cdot18}{6}=36$.",
          "**Solving a congruence.** $3x\\equiv4\\pmod7$: multiply by $5$ (the inverse of $3$) to get $x\\equiv20\\equiv6$.",
        ],
        mistakes: [
          "Using Fermat's little theorem when the modulus is not prime.",
          "Forgetting to reduce numbers mod $n$ before multiplying large powers.",
          "Believing every odd number is prime. $9=3\\cdot3$ is not.",
        ],
        formulas: [
          "$\\gcd(a,b)\\cdot\\operatorname{lcm}(a,b)=ab$",
          "$\\varphi(p)=p-1$",
          "digit sum mod $9$ equals the number mod $9$",
        ],
      },
      quiz: [
        mc("Basics", "Which number is prime?", "$17$", ["$15$", "$21$", "$1$"], "$17$ has only two positive divisors."),
        mc("Basics", "$17\\equiv2\\pmod5$ because", "$5\\mid(17-2)$", ["$17=2\\cdot5$", "$17<5$", "$2\\mid17$"], "Same remainder when divided by $5$."),
        mc("Key ideas", "$\\gcd(48,18)=$", "$6$", ["$3$", "$12$", "$9$"], "From the Euclidean algorithm."),
        mc("Key ideas", "$a$ has an inverse mod $n$ exactly when", "$\\gcd(a,n)=1$", ["$a<n$", "$n$ is prime", "$a$ is even"], "They must be coprime."),
        mc("Worked examples", "The inverse of $3$ modulo $7$ is", "$5$", ["$2$", "$4$", "$3$"], "$3\\cdot5=15\\equiv1$."),
        mc("Worked examples", "The last digit of $3^{100}$ is", "$1$", ["$3$", "$7$", "$9$"], "The pattern $3,9,7,1$ repeats every $4$."),
        mc("Worked examples", "$x\\equiv2\\pmod3$ and $x\\equiv3\\pmod5$ give", "$x\\equiv8\\pmod{15}$", ["$x\\equiv5\\pmod{15}$", "$x\\equiv6\\pmod{15}$", "$x\\equiv1\\pmod{15}$"], "Check $8$ in both.", true),
        mc("Theory and proofs", "Fermat's little theorem says $a^{p-1}\\equiv$", "$1\\pmod p$", ["$0\\pmod p$", "$a\\pmod p$", "$p\\pmod a$"], "For prime $p$ not dividing $a$."),
        mc("Theory and proofs", "How many primes are there?", "infinitely many", ["exactly $100$", "a finite number", "none above $1000$"], "Euclid's proof."),
        mc("Theory and proofs", "RSA's security rests on", "the difficulty of factoring large numbers", ["the difficulty of adding", "secret formulas", "the size of the alphabet"], "Multiplying primes is easy, factoring is hard.", true),
        mc("Common mistakes", "Is $1$ a prime number?", "No", ["Yes", "Only in modular arithmetic", "Only when positive"], "A prime has exactly two positive divisors."),
        mc("Common mistakes", "$-3\\bmod7$ equals", "$4$", ["$3$", "$-4$", "$7$"], "$-3+7=4$."),
        mc("Common mistakes", "Fermat's little theorem needs the modulus to be", "prime", ["even", "a power of two", "any integer"], "Euler's theorem handles the general case.", true),
        mc("Quick reference", "$\\gcd(a,b)=$", "$\\gcd(b,a\\bmod b)$", ["$\\gcd(a+b,b)$", "$a\\bmod b$", "$ab$"], "The Euclidean algorithm."),
        mc("Quick reference", "$\\gcd(a,b)\\cdot\\operatorname{lcm}(a,b)=$", "$ab$", ["$a+b$", "$a/b$", "$\\gcd(a,b)^2$"], "A standard identity."),
      ],
    },
    {
      id: "graph-theory",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Graph Theory: Paths, Trees and Euler Circuits",
      keywords: ["graph theory", "graphs", "vertices", "edges", "tree", "trees", "euler circuit", "euler path", "hamiltonian", "bipartite graph", "planar graph", "graph coloring", "degree", "handshaking lemma", "konigsberg", "shortest path", "discrete math"],
      intro: [
        "A **graph** $G=(V,E)$ is a set of **vertices** joined by **edges**. Graphs model networks: roads, friendships, computer links, and dependencies.",
        "The **degree** of a vertex is the number of edges at it. A **path** is a sequence of edges joining vertices, a **cycle** is a path that returns to its start, and a graph is **connected** if every two vertices are joined by a path.",
        "A **tree** is a connected graph with no cycles.",
      ],
      key: [
        "**Handshaking lemma:** the sum of all degrees is $2|E|$, so the number of odd-degree vertices is even.",
        "**Trees:** a tree with $n$ vertices has exactly $n-1$ edges.",
        "**Euler circuit:** a closed walk using every edge exactly once exists iff the graph is connected and every vertex has even degree.",
        "**Complete graph** $K_n$ has every pair of vertices joined, so $\\frac{n(n-1)}{2}$ edges.",
        "**Bipartite** graphs can be split into two groups with edges only between groups, exactly when they have no odd cycle.",
      ],
      theory: [
        "**Euler path** (not necessarily closed) exists iff the graph is connected and has $0$ or $2$ odd-degree vertices.",
        "**Planar graphs** can be drawn without crossings, and then $V-E+F=2$ (Euler's formula), where $F$ counts faces including the outer one.",
        "**Coloring.** The chromatic number is the fewest colors needed so adjacent vertices differ. Every planar graph needs at most $4$ (the Four Color Theorem).",
        "**Hamiltonian cycles** visit every vertex once. Unlike Euler circuits, no simple test is known, and the problem is NP-complete.",
      ],
      proofs: [
        "**Handshaking lemma.** Each edge has two ends, so it adds $1$ to the degree of each of two vertices. Summing degrees counts each edge twice: $\\sum\\deg(v)=2|E|$.",
        "**A tree has $n-1$ edges.** By induction: a tree with $n\\ge2$ vertices has a leaf (degree $1$). Removing it leaves a tree with $n-1$ vertices and, by induction, $n-2$ edges, so the original had $n-1$.",
        "**Even degrees are necessary for an Euler circuit.** Each time the walk enters a vertex it leaves by a different edge, so the edges at each vertex pair up, forcing even degree.",
        "**Euler's formula check.** A cube has $V=8$, $E=12$, $F=6$, and $8-12+6=2$.",
        "**Bipartite means no odd cycle (one direction).** In a bipartite graph the vertices alternate between the two groups along a cycle, so a cycle returning to its start has even length.",
        "**Königsberg.** The seven bridges give degrees $5,3,3,3$, four odd vertices. An Euler path needs at most $2$, so crossing every bridge exactly once is impossible.",
      ],
      example: [
        "$K_4$ has $6$ edges and every vertex has degree $3$, and the sum of degrees $4\\cdot3=12=2\\cdot6$.",
        "A tree with $7$ vertices has $6$ edges.",
        "A square (cycle $C_4$) is bipartite, but a triangle (cycle $C_3$) is not, because it is an odd cycle.",
      ],
      mistakes: [
        "Confusing Euler circuits (every edge once) with Hamiltonian cycles (every vertex once).",
        "Forgetting that the number of odd-degree vertices is always even.",
        "Counting the outer region when applying $V-E+F=2$ and then forgetting it, or the reverse.",
      ],
      formulas: [
        "$\\sum\\deg(v)=2|E|$",
        "tree: $|E|=|V|-1$",
        "$|E(K_n)|=\\frac{n(n-1)}{2}$",
        "$V-E+F=2$ (planar)",
        "Euler circuit: connected, all degrees even",
      ],
      deep: {
        intro: [
          "**Types of graphs.** Directed graphs give edges a direction, weighted graphs attach numbers (like distances), and multigraphs allow repeated edges.",
          "**Representations.** A graph can be stored as an adjacency list (each vertex's neighbors) or an adjacency matrix ($1$ if joined).",
          "**Subgraphs and components.** A disconnected graph splits into connected components.",
        ],
        key: [
          "**Searching:** breadth-first search explores level by level and finds shortest paths in unweighted graphs, while depth-first search goes as deep as possible first.",
          "**Shortest paths in weighted graphs:** Dijkstra's algorithm repeatedly finalizes the nearest unvisited vertex.",
          "**Spanning trees:** a tree that connects all vertices. A minimum spanning tree has least total weight.",
        ],
        example: [
          "**Adjacency matrix.** For a path on $3$ vertices $a$-$b$-$c$, the matrix has $1$ at $(a,b)$, $(b,a)$, $(b,c)$, $(c,b)$.",
          "**Spanning tree.** A connected graph with $5$ vertices and $7$ edges needs $7-4=3$ edges removed to become a spanning tree.",
          "**Cayley's formula.** There are $n^{n-2}$ labeled trees on $n$ vertices, so $4^2=16$ for $n=4$.",
        ],
        mistakes: [
          "Using depth-first search to find shortest paths. Breadth-first search does that for unweighted graphs.",
          "Applying Dijkstra's algorithm with negative edge weights, where it can fail.",
          "Assuming a graph with $n-1$ edges is a tree. It must also be connected.",
        ],
        formulas: [
          "spanning tree: $n-1$ edges",
          "Cayley: $n^{n-2}$ labeled trees",
          "BFS finds shortest paths in unweighted graphs",
        ],
      },
      quiz: [
        mc("Basics", "The degree of a vertex is", "the number of edges at it", ["the number of vertices", "its distance from another vertex", "its color"], "Edges incident to the vertex."),
        mc("Basics", "A tree is a connected graph with", "no cycles", ["no vertices", "every vertex of degree $1$", "all edges equal"], "Connected and acyclic."),
        mc("Key ideas", "The sum of all degrees in a graph equals", "$2|E|$", ["$|E|$", "$|V|$", "$|E|^2$"], "Each edge is counted at both ends."),
        mc("Key ideas", "An Euler circuit exists in a connected graph iff", "every vertex has even degree", ["every vertex has odd degree", "it is a tree", "it is complete"], "Edges pair up at each vertex."),
        mc("Worked examples", "$K_4$ has how many edges?", "$6$", ["$4$", "$8$", "$12$"], "$\\frac{4\\cdot3}{2}$."),
        mc("Worked examples", "A tree with $7$ vertices has how many edges?", "$6$", ["$7$", "$5$", "$8$"], "$n-1$."),
        mc("Worked examples", "A triangle graph is", "not bipartite", ["bipartite", "a tree", "disconnected"], "It is an odd cycle.", true),
        mc("Theory and proofs", "A planar graph satisfies", "$V-E+F=2$", ["$V+E+F=2$", "$V-E-F=2$", "$V\\cdot E=F$"], "Euler's formula."),
        mc("Theory and proofs", "The Königsberg bridges problem is impossible because", "four vertices have odd degree", ["there are too many bridges", "the graph is a tree", "the graph is bipartite"], "An Euler path needs at most $2$ odd vertices."),
        mc("Theory and proofs", "The number of colors needed for any planar graph is at most", "$4$", ["$2$", "$3$", "$5$ at least"], "The Four Color Theorem.", true),
        mc("Common mistakes", "A Hamiltonian cycle visits every", "vertex exactly once", ["edge exactly once", "face once", "color once"], "Euler circuits use edges."),
        mc("Common mistakes", "The number of odd-degree vertices is always", "even", ["odd", "zero", "equal to $|E|$"], "From the handshaking lemma."),
        mc("Common mistakes", "A graph with $n-1$ edges is a tree only if it is also", "connected", ["complete", "bipartite", "planar"], "Otherwise it may have a cycle and be disconnected.", true),
        mc("Quick reference", "$|E(K_n)|=$", "$\\frac{n(n-1)}{2}$", ["$n^2$", "$n-1$", "$2n$"], "Every pair is joined."),
        mc("Quick reference", "Breadth-first search finds", "shortest paths in unweighted graphs", ["minimum spanning trees", "Euler circuits", "colorings"], "It explores level by level."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const slopeField = (() => {
    const c = chart({ x: [-1, 5], y: [-3, 4], pad: { l: 30, r: 16, t: 16, b: 30 } });
    let marks = "";
    for (let x = -0.5; x <= 4.6; x += 0.5) for (let y = -2.6; y <= 3.6; y += 0.5) {
      const m = x - y, len = 0.16, d = Math.hypot(1, m), dx = len / d, dy = (len * m) / d;
      marks += c.line(x - dx, y - dy, x + dx, y + dy, "fg-grid");
    }
    return c.wrap(c.axes({ xlabel: "x", ylabel: "y" }) + marks + c.curve((x) => x - 1 + 3 * Math.exp(-x), "fg-a", { from: -0.5, to: 4.8 }) + c.curve((x) => x - 1 - 2 * Math.exp(-x), "fg-b", { from: -0.5, to: 4.8 }) +
      c.text(-0.9, 3.65, "y′ = x − y", label("fg-t", "start", 13)) + c.text(4.9, 3.6, "solutions follow the slopes", label("fg-tm", "end", 11)) + c.text(4.9, -2.2, "y = x − 1 + Ce⁻ˣ", label("fg-ta", "end", 12)),
      "A slope field for y prime equals x minus y with two solution curves following the little line segments");
  })();
  const oscill = (() => {
    const c = chart({ x: [0, 10], y: [-1.3, 1.4], pad: { l: 30, r: 16, t: 16, b: 30 } });
    return c.wrap(c.axes({ xlabel: "t" }) + c.curve((t) => Math.exp(-0.3 * t) * (Math.cos(2 * t) + 0.15 * Math.sin(2 * t)), "fg-a") + c.curve((t) => Math.exp(-t) * (1 + t), "fg-c") + c.curve((t) => 2 * Math.exp(-t) - Math.exp(-2 * t), "fg-b") +
      c.text(9.9, 1.2, "underdamped: oscillates, shrinking", label("fg-ta", "end", 12)) + c.text(9.9, 0.92, "critically damped: fastest return", label("fg-tc", "end", 12)) + c.text(9.9, 0.64, "overdamped: slow return", label("fg-tb", "end", 12)),
      "Three solutions of a damped spring equation: underdamped oscillation, critical damping and overdamping");
  })();
  FIGURES["differential-equations"] = [
    { section: "Key ideas", caption: "A slope field shows the slope at every point; each solution curve follows the little segments.", svg: slopeField },
    { section: "Worked examples", caption: "The sign of c² − 4mk decides whether a damped spring oscillates or just creeps back.", svg: oscill },
  ];

  const contour = (() => {
    const cx = 170, cy = 125, u = 60;
    let inner = line(cx - 150, cy, cx + 160, cy, "fg-axis") + line(cx, cy + 105, cx, cy - 110, "fg-axis");
    [0.4, 1.0, 2.0].forEach((c) => { inner += FG.ellipse(cx, cy, Math.sqrt(c) * u, Math.sqrt(c / 2) * u, "fg-grid"); });
    [[0.9, 0.5], [-0.7, 0.6], [0.5, -0.8]].forEach(([a, b]) => {
      const x = cx + a * u, y = cy - b * u, gx = 2 * a, gy = -4 * b, n = Math.hypot(gx, gy);
      inner += circle(x, y, 3.5, "fg-solid-b") + arrow(x, y, x + (30 * gx) / n, y + (30 * gy) / n, "fg-a");
    });
    inner += text(350, 60, "f(x, y) = x² + 2y²", label("fg-ta", "end", 13)) + text(350, 84, "ellipses are level curves", label("fg-tm", "end", 12)) + text(350, 108, "∇f points uphill,", label("fg-tb", "end", 12)) + text(350, 126, "perpendicular to the level curve", label("fg-tb", "end", 12)) + text(cx + 6, cy + 14, "min", label("fg-tm", "start", 11));
    return FG.svg(inner, "Elliptical level curves of a bowl-shaped function with gradient arrows pointing outward, perpendicular to the curves", { w: 480, h: 250 });
  })();
  const critPoints = (() => {
    const panels = [
      { t: "minimum", n: "D > 0, fxx > 0", draw: (c) => [0.6, 1.1, 1.6].map((k) => FG.ellipse(c.X(0), c.Y(0), (c.X(1) - c.X(0)) * k, (c.Y(0) - c.Y(1)) * k, "fg-a")).join("") },
      { t: "maximum", n: "D > 0, fxx < 0", draw: (c) => [0.6, 1.1, 1.6].map((k) => FG.ellipse(c.X(0), c.Y(0), (c.X(1) - c.X(0)) * k, (c.Y(0) - c.Y(1)) * k, "fg-b")).join("") + "" },
      { t: "saddle", n: "D < 0", draw: (c) => [0.5, 1.2].map((k) => c.curve((x) => Math.sqrt(x * x + k), "fg-c", { from: -2, to: 2 }) + c.curve((x) => -Math.sqrt(x * x + k), "fg-c", { from: -2, to: 2 }) + c.curve((x) => Math.sqrt(Math.max(x * x - k, 0)) * (Math.abs(x) >= Math.sqrt(k) ? 1 : NaN), "fg-d", { from: -2, to: 2 }) + c.curve((x) => -Math.sqrt(Math.max(x * x - k, 0)) * (Math.abs(x) >= Math.sqrt(k) ? 1 : NaN), "fg-d", { from: -2, to: 2 })).join("") },
    ];
    let inner = "";
    panels.forEach((p, i) => {
      const c = chart({ w: 150, h: 210, x: [-2, 2], y: [-2, 2], pad: { l: 8, r: 8, t: 30, b: 40 } });
      inner += `<g transform="translate(${i * 160},0)">` + c.axes() + p.draw(c) + c.point(0, 0, "fg-dot", 4) + FG.text(75, 18, p.t, { cls: "fg-ta", size: 13 }) + FG.text(75, 202, p.n, { cls: "fg-tm", size: 11 }) + "</g>";
    });
    return FG.svg(inner, "Level curves around a minimum, a maximum and a saddle point, with the second derivative test conditions", { w: 480, h: 214 });
  })();
  FIGURES["multivariable-calculus"] = [
    { section: "Key ideas", caption: "The gradient points straight uphill, crossing every level curve at a right angle.", svg: contour },
    { section: "Worked examples", caption: "Level curves near a critical point: closed loops for a minimum or maximum, crossing branches for a saddle.", svg: critPoints },
  ];

  const spanFig = (() => {
    const ox = 190, oy = 130, s = 40;
    const P = (a, b, u, v) => [ox + (a * u[0] + b * v[0]) * s, oy - (a * u[1] + b * v[1]) * s];
    const u = [2, 1], v = [-1, 1];
    let lat = "";
    for (let a = -2; a <= 2; a++) { const p = P(a, -2, u, v), q = P(a, 2, u, v); lat += line(p[0], p[1], q[0], q[1], "fg-grid"); const p2 = P(-2, a, u, v), q2 = P(2, a, u, v); lat += line(p2[0], p2[1], q2[0], q2[1], "fg-grid"); }
    const t = P(1, 1, u, v);
    return FG.svg(
      line(ox - 150, oy, ox + 150, oy, "fg-axis") + line(ox, oy + 110, ox, oy - 110, "fg-axis") + lat +
      arrow(ox, oy, P(1, 0, u, v)[0], P(1, 0, u, v)[1], "fg-a") + arrow(ox, oy, P(0, 1, u, v)[0], P(0, 1, u, v)[1], "fg-b") + arrow(ox, oy, t[0], t[1], "fg-c") +
      text(P(1, 0, u, v)[0] + 8, P(1, 0, u, v)[1] + 14, "b₁ = (2, 1)", label("fg-ta", "start", 12)) + text(P(0, 1, u, v)[0] - 8, P(0, 1, u, v)[1] - 8, "b₂ = (−1, 1)", label("fg-tb", "end", 12)) + text(t[0] + 8, t[1] - 6, "b₁ + b₂", label("fg-tc", "start", 12)) +
      text(360, 60, "A basis gives every point", label("fg-t", "end", 12)) + text(360, 78, "unique coordinates (a, b):", label("fg-t", "end", 12)) + text(360, 100, "v = a b₁ + b b₂", label("fg-ta", "end", 13)) + text(360, 124, "the grid lines show", label("fg-tm", "end", 11)) + text(360, 138, "the new coordinate system", label("fg-tm", "end", 11)),
      "A skewed grid built from two basis vectors, showing that every point has unique coordinates in that basis");
  })();
  const rankNullity = FG.svg(
    rect(30, 60, 160, 110, "fg-fill-a", 10) + text(110, 52, "domain V (dim 5)", label("fg-ta", "middle", 13)) + rect(42, 72, 136, 40, "fg-fill-b", 6) + text(110, 97, "kernel: dim 3", label("fg-tb", "middle", 12)) + rect(42, 120, 136, 40, "fg-fill-c", 6) + text(110, 145, "complement: dim 2", label("fg-tc", "middle", 12)) +
    arrow(192, 92, 288, 92, "fg-ink") + text(240, 84, "T sends to 0", label("fg-tm", "middle", 10)) + arrow(192, 140, 288, 140, "fg-ink") + text(240, 132, "T is one-to-one", label("fg-tm", "middle", 10)) +
    rect(290, 70, 150, 90, "fg-fill-d", 10) + text(365, 62, "codomain W", label("fg-ta", "middle", 13)) + circle(320, 95, 5, "fg-solid-b") + text(332, 99, "0", label("fg-t", "start", 12)) + rect(305, 118, 120, 34, "fg-fill-c", 6) + text(365, 140, "image: dim 2", label("fg-tc", "middle", 12)) +
    text(240, 205, "dim V = dim ker T + dim im T", label("fg-ta", "middle", 15)) + text(240, 228, "5 = 3 + 2", label("fg-t", "middle", 14)),
    "A diagram of the rank-nullity theorem: the kernel collapses to zero and the rest maps one-to-one onto the image", { w: 480, h: 242 });
  FIGURES["vector-spaces"] = [
    { section: "Key ideas", caption: "Any two independent vectors define a coordinate grid for the plane.", svg: spanFig },
    { section: "Worked examples", caption: "Rank-nullity: whatever the map collapses to zero plus what it keeps equals the whole dimension.", svg: rankNullity },
  ];

  const clock = (() => {
    const cx = 130, cy = 125, r = 80;
    let inner = circle(cx, cy, r + 10, "fg-ink");
    for (let k = 0; k < 5; k++) {
      const a = PI / 2 - (2 * PI * k) / 5, x = cx + r * Math.cos(a), y = cy - r * Math.sin(a);
      inner += circle(x, y, 17, k === 3 ? "fg-fill-b" : "fg-fill-a") + text(x, y + 5, String(k), label("fg-t", "middle", 15));
    }
    inner += arrow(cx + 80 * Math.cos(PI / 2 - 2 * PI * 3 / 5) * 0.55 + 20, cy - 80 * Math.sin(PI / 2 - 2 * PI * 3 / 5) * 0.55 - 8, cx + 80 * Math.cos(PI / 2 - 2 * PI * 3 / 5) * 0.9, cy - 80 * Math.sin(PI / 2 - 2 * PI * 3 / 5) * 0.9, "fg-ink") +
      text(300, 70, "Arithmetic mod 5", label("fg-ta", "middle", 14)) + text(300, 96, "3 + 4 = 7 ≡ 2", label("fg-t", "middle", 13)) + text(300, 120, "3 × 4 = 12 ≡ 2", label("fg-t", "middle", 13)) + text(300, 144, "3⁻¹ ≡ 2  (3 × 2 = 6 ≡ 1)", label("fg-t", "middle", 12)) + text(300, 176, "wrap around after 4", label("fg-tm", "middle", 12));
    return FG.svg(inner, "A clock with the numbers 0 to 4 showing arithmetic modulo 5 wrapping around", { w: 480, h: 250 });
  })();
  const euclid = (() => {
    const s = 6, x0 = 40, y0 = 40;
    let inner = rect(x0, y0, 48 * s, 18 * s, "fg-ink") + rect(x0, y0, 18 * s, 18 * s, "fg-fill-a") + rect(x0 + 18 * s, y0, 18 * s, 18 * s, "fg-fill-a") + rect(x0 + 36 * s, y0, 12 * s, 12 * s, "fg-fill-b") + rect(x0 + 36 * s, y0 + 12 * s, 6 * s, 6 * s, "fg-fill-c") + rect(x0 + 42 * s, y0 + 12 * s, 6 * s, 6 * s, "fg-fill-c");
    inner += text(x0 + 9 * s, y0 + 9 * s + 4, "18×18", label("fg-t", "middle", 12)) + text(x0 + 27 * s, y0 + 9 * s + 4, "18×18", label("fg-t", "middle", 12)) + text(x0 + 42 * s, y0 + 6 * s + 4, "12×12", label("fg-t", "middle", 12)) + text(x0 + 39 * s, y0 + 15 * s + 4, "6×6", label("fg-t", "middle", 11)) + text(x0 + 45 * s, y0 + 15 * s + 4, "6×6", label("fg-t", "middle", 11)) +
      text(240, y0 + 18 * s + 28, "48 = 2·18 + 12,   18 = 1·12 + 6,   12 = 2·6 + 0", label("fg-ta", "middle", 13)) + text(240, y0 + 18 * s + 50, "tile a 48 × 18 rectangle with the largest squares that fit: gcd = 6", label("fg-tm", "middle", 12)) + text(240, 24, "Euclidean algorithm as square tiling", label("fg-t", "middle", 13));
    return FG.svg(inner, "A 48 by 18 rectangle tiled by squares of decreasing size, ending with 6 by 6 squares, which shows the greatest common divisor is 6", { w: 480, h: 250 });
  })();
  FIGURES["number-theory"] = [
    { section: "Key ideas", caption: "Modular arithmetic is clock arithmetic: numbers wrap around after the modulus.", svg: clock },
    { section: "Worked examples", caption: "The Euclidean algorithm repeatedly removes the biggest squares; the last square size is the gcd.", svg: euclid },
  ];

  const graphFig = (() => {
    const V = { A: [90, 60], B: [230, 40], C: [170, 140], D: [300, 130], E: [70, 170] };
    const E = [["A", "B"], ["A", "C"], ["B", "C"], ["C", "D"], ["B", "D"], ["A", "E"], ["C", "E"]];
    const deg = {};
    E.forEach(([a, b]) => { deg[a] = (deg[a] || 0) + 1; deg[b] = (deg[b] || 0) + 1; });
    let inner = "";
    E.forEach(([a, b]) => { inner += line(V[a][0], V[a][1], V[b][0], V[b][1], "fg-ink"); });
    Object.entries(V).forEach(([k, [x, y]]) => { inner += circle(x, y, 17, "fg-fill-a") + text(x, y + 5, k, label("fg-t", "middle", 14)) + text(x + 22, y - 16, `deg ${deg[k]}`, label("fg-tb", "start", 11)); });
    inner += text(360, 70, "Degrees: 3, 3, 4, 2, 2", label("fg-t", "start", 12)) + text(360, 92, "Sum = 14 = 2 × 7 edges", label("fg-ta", "start", 12)) + text(360, 118, "(handshaking lemma)", label("fg-tm", "start", 11));
    return FG.svg(inner, "A graph with five vertices and seven edges with each vertex's degree labeled, showing the degrees sum to twice the number of edges", { w: 480, h: 230 });
  })();
  const konigsberg = (() => {
    const N = { A: [180, 125], B: [180, 40], C: [180, 210], D: [330, 125] };
    let inner = path("M180,125 C150,80 150,70 180,40", "fg-a") + path("M180,125 C210,80 210,70 180,40", "fg-a") + path("M180,125 C150,170 150,180 180,210", "fg-a") + path("M180,125 C210,170 210,180 180,210", "fg-a") + line(180, 125, 330, 125, "fg-a") + line(180, 40, 330, 125, "fg-a") + line(180, 210, 330, 125, "fg-a");
    Object.entries(N).forEach(([k, [x, y]]) => { inner += circle(x, y, 17, "fg-fill-b") + text(x, y + 5, k, label("fg-t", "middle", 14)); });
    inner += text(60, 50, "A: degree 5", label("fg-t", "start", 12)) + text(60, 72, "B, C, D: degree 3", label("fg-t", "start", 12)) + text(60, 110, "4 odd vertices", label("fg-tb", "start", 13)) + text(60, 132, "⇒ no walk crosses every", label("fg-ta", "start", 12)) + text(60, 150, "bridge exactly once", label("fg-ta", "start", 12)) + text(380, 215, "Königsberg bridges", label("fg-tm", "end", 12));
    return FG.svg(inner, "The Konigsberg bridge graph with four land masses and seven bridges, with three vertices of degree three and one of degree five", { w: 480, h: 236 });
  })();
  FIGURES["graph-theory"] = [
    { section: "Key ideas", caption: "Adding up the degrees counts every edge twice, so the total is always even.", svg: graphFig },
    { section: "Worked examples", caption: "Euler's Königsberg graph: four odd-degree vertices means no walk can use every bridge once.", svg: konigsberg },
  ];
})();
