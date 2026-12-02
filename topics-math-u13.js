// Built-in topics (Mathematics, undergraduate, Multivariable and vector calculus, part 1): Lagrange multipliers;
// triple integrals and change of variables; line integrals.
(() => {
  const { text, line, arrow, circle, poly } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "lagrange-multipliers-constrained-optimization-gradient-condition",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Lagrange Multipliers: Optimizing Under a Constraint",
      keywords: ["method of lagrange multipliers", "constrained optimization with a gradient condition", "maximize xy subject to x plus y equals ten", "closest point on a plane to the origin", "lagrange multiplier as shadow price", "box of maximum volume with fixed surface area", "gradient of f parallel to gradient of g", "utility maximization with a budget constraint", "extreme values on a circle", "lagrange multiplier with two constraints", "tangent level curve at a constrained extremum"],
      intro: [
        "Many real optimization problems come with a **constraint**: maximize profit with a fixed budget, minimize material for a fixed volume, find the closest point on a surface. In one variable we substitute the constraint into the function. With several variables the constraint is often awkward to solve for one variable, and the **method of Lagrange multipliers** handles it directly.",
        "To optimize $f(x,y)$ subject to $g(x,y)=c$, look for points where the gradients are parallel: $\\nabla f=\\lambda\\nabla g$ together with the constraint $g=c$. The number $\\lambda$ is the **Lagrange multiplier**. Geometrically, the best level curve of $f$ just touches the constraint curve, so the two curves share a tangent line there.",
        "This guide explains why the condition works, gives a routine for solving the equations, works through geometry, box and economics examples, and shows that $\\lambda$ measures how fast the optimum changes when the constraint is relaxed.",
      ],
      key: [
        "**The method.** To find extremes of $f$ on $g=c$, solve $\\nabla f=\\lambda\\nabla g$ and $g=c$ together. Compare $f$ at every solution; the largest is the maximum and the smallest is the minimum (when the constraint set is closed and bounded).",
        "**Product with a fixed sum.** Maximize $xy$ subject to $x+y=10$: $(y,x)=\\lambda(1,1)$ gives $x=y$, so $x=y=5$, $\\lambda=5$ and the maximum is $25$.",
        "**Circle.** For $f=x+y$ on $x^2+y^2=1$: $(1,1)=\\lambda(2x,2y)$ gives $x=y=\\pm\\frac1{\\sqrt2}$, so the maximum is $\\sqrt2$ and the minimum is $-\\sqrt2$.",
        "**Closest point on a plane.** Minimize $x^2+y^2+z^2$ on $x+2y+2z=9$: $(2x,2y,2z)=\\lambda(1,2,2)$ gives the point $(1,2,2)$ with $\\lambda=2$, at distance $3$ from the origin.",
        "**Open box problem.** With surface area $2(xy+yz+zx)=24$, the volume $xyz$ is largest for the cube $x=y=z=2$, with volume $8$.",
        "**Meaning of $\\lambda$.** $\\lambda$ is the rate of change of the optimal value as the constraint constant $c$ increases. A budget of $40$ for utility $\\sqrt{xy}$ with prices $2$ and $4$ gives $U\\approx7.071$ and $\\lambda\\approx0.1768$; one extra unit of budget raises $U$ by about $0.1768$.",
      ],
      theory: [
        "**Why the gradients must be parallel.** Suppose $f$ has an extreme value at a point $P$ on the curve $g=c$. Walk along the curve with a parametrization $\\mathbf r(t)$ through $P$. The function $f(\\mathbf r(t))$ has an ordinary one-variable extreme at $P$, so its derivative is zero: $\\nabla f\\cdot\\mathbf r'(t)=0$. So $\\nabla f$ is perpendicular to every tangent direction of the curve. But $\\nabla g$ is also perpendicular to the curve, because $g$ is constant on it. In the plane (or any case with $\\nabla g\\neq\\mathbf0$) the only direction perpendicular to the tangent is a multiple of $\\nabla g$, so $\\nabla f=\\lambda\\nabla g$.",
        "**Picture with level curves.** The curves $f=k$ are the contour lines of $f$. As $k$ increases the contour sweeps across the plane. The largest $k$ that still meets the constraint curve is the one where the contour just touches it, tangent, and tangent curves have parallel normals. Contours that cross the constraint transversally are not yet extreme: sliding along the constraint toward one side raises $f$. This is also why a minimum is found the same way, with the contour touching from the other side.",
        "**A routine and its traps.** (1) Write $f$ and $g$. (2) Write the equations $f_x=\\lambda g_x$, $f_y=\\lambda g_y$ (and $f_z=\\lambda g_z$), plus $g=c$. (3) Eliminate $\\lambda$ by dividing or by solving for it, being careful not to divide by zero, which can lose solutions (check the case $x=0$ separately). (4) Evaluate $f$ at every candidate. (5) If the constraint set is closed and bounded, the largest and smallest values are the extremes; if it is not, justify why a maximum exists. The condition is necessary, not sufficient: it also finds saddle-like points, so comparison of values is required. Points where $\\nabla g=\\mathbf0$ must be checked separately.",
        "**The multiplier as a shadow price.** Let $M(c)$ be the maximum of $f$ on $g=c$. Then $M'(c)=\\lambda$. Informally, moving the constraint by a small $\\Delta c$ moves the optimal point so that $g$ changes by $\\Delta c$, and since $\\nabla f=\\lambda\\nabla g$ the change in $f$ is $\\lambda\\Delta c$. In economics $\\lambda$ is the **shadow price**: the value of one more unit of budget. For $U=\\sqrt{xy}$ with budget $m$ at prices $2$ and $4$ the optimum is $U=\\frac{m}{4\\sqrt2}$, whose derivative $\\frac1{4\\sqrt2}\\approx0.1768$ matches $\\lambda$.",
      ],
      proofs: [
        "**Product with fixed sum.** $\\nabla(xy)=(y,x)$ and $\\nabla(x+y)=(1,1)$. $y=\\lambda$ and $x=\\lambda$, so $x=y$; with $x+y=10$, $x=y=5$ and $xy=25$. Check by substitution: $x(10-x)$ has maximum $25$ at $x=5$.",
        "**Extremes on a circle.** $(1,1)=\\lambda(2x,2y)$ gives $x=y=\\frac1{2\\lambda}$. From $x^2+y^2=1$: $2x^2=1$, so $x=y=\\pm\\frac1{\\sqrt2}$. Then $f=\\pm\\frac2{\\sqrt2}=\\pm\\sqrt2\\approx\\pm1.414$. The circle is closed and bounded, so these are the maximum and minimum.",
        "**Nearest point on a plane.** $(2x,2y,2z)=\\lambda(1,2,2)$, so $x=\\frac\\lambda2$, $y=z=\\lambda$. The plane gives $\\frac\\lambda2+2\\lambda+2\\lambda=\\frac{9\\lambda}2=9$, so $\\lambda=2$ and the point is $(1,2,2)$. Its distance is $\\sqrt{1+4+4}=3$, matching the formula $\\frac{|9|}{\\sqrt{1+4+4}}=3$.",
        "**Box of maximal volume.** $\\nabla(xyz)=(yz,xz,xy)$ and $\\nabla g=(2(y+z),2(x+z),2(x+y))$. The equations say $yz=2\\lambda(y+z)$, $xz=2\\lambda(x+z)$ and $xy=2\\lambda(x+y)$. Eliminating $\\lambda$ from the first two gives $y(x+z)=x(y+z)$, so $yz=xz$ and $x=y$ (since $z\\neq0$); likewise $y=z$. Then $6x^2=24$, so $x=2$, $V=8$ and $\\lambda=\\frac12$. Another box with surface area $24$, such as $3\\times2\\times1.2$ (surface $2(6+2.4+3.6)=24$), has volume only $7.2<8$.",
        "**Utility under a budget.** Maximize $U=\\sqrt{xy}$ subject to $2x+4y=40$. $\\frac{y}{2\\sqrt{xy}}=2\\lambda$ and $\\frac{x}{2\\sqrt{xy}}=4\\lambda$ give $x=2y$. Then $8y=40$, so $y=5$, $x=10$, $U=\\sqrt{50}\\approx7.071$, and $\\lambda=\\frac14\\sqrt{\\frac yx}=\\frac1{4\\sqrt2}\\approx0.1768$. With budget $41$ the maximum is $7.2479$, up by $0.1768$ as predicted.",
        "**Two constraints.** To optimize $f$ subject to $g=c$ and $h=d$ in space, use $\\nabla f=\\lambda\\nabla g+\\mu\\nabla h$: the gradient of $f$ lies in the plane spanned by the two constraint normals, so it is perpendicular to the curve where the constraints meet.",
      ],
      example: [
        "**Economics.** A consumer chooses quantities of two goods to maximize utility under a budget. The condition says the ratio of marginal utilities equals the ratio of prices, and $\\lambda$ is the marginal utility of money.",
        "**Engineering design.** Minimizing the material of a container of a given volume, or the energy of a structure under fixed loads, are constrained optimization problems solved with multipliers.",
        "**Statistics and data science.** Maximum entropy distributions, principal component directions (maximize variance subject to length one) and many machine learning objectives with a constraint use Lagrange multipliers.",
      ],
      mistakes: [
        "Forgetting the constraint equation: the multiplier equations alone do not determine the point.",
        "Dividing by a variable that could be zero and silently losing solutions.",
        "Stopping at the critical points without comparing the values of $f$, or without checking that a maximum or minimum exists.",
        "Treating $\\nabla f=\\lambda\\nabla g$ as sufficient for a maximum: it only finds candidates.",
        "Mixing up the function and the constraint, so that $f$ is the constraint expression and $g$ the quantity to optimize.",
      ],
      formulas: [
        "optimize $f$ subject to $g=c$: $\\nabla f=\\lambda\\nabla g$, $g=c$",
        "with two constraints: $\\nabla f=\\lambda\\nabla g+\\mu\\nabla h$",
        "$M'(c)=\\lambda$ where $M(c)$ is the optimal value",
        "$xy$ with $x+y=s$: maximum $\\frac{s^2}4$ at $x=y=\\frac s2$",
        "distance from the origin to $ax+by+cz=d$: $\\frac{|d|}{\\sqrt{a^2+b^2+c^2}}$",
      ],
      deep: {
        intro: [
          "**The Lagrangian.** Define $\\mathcal L(x,y,\\lambda)=f(x,y)-\\lambda\\big(g(x,y)-c\\big)$. Setting all partial derivatives of $\\mathcal L$ to zero gives exactly $\\nabla f=\\lambda\\nabla g$ and $g=c$. This turns a constrained problem into an unconstrained search for a critical point of $\\mathcal L$, a trick that carries over to many variables and to economics and physics.",
          "**Second-order test.** A critical point of $\\mathcal L$ is a constrained minimum if the Hessian of $\\mathcal L$ is positive definite on the tangent directions of the constraint, and a maximum if it is negative definite there. The bordered Hessian packages this test; in practice, comparing values is usually easier.",
          "**Inequality constraints.** For constraints like $g\\le c$ the multiplier must be nonnegative and is zero when the constraint is not active. These are the Karush-Kuhn-Tucker conditions, the basis of modern optimization and of support vector machines.",
        ],
        key: [
          "**Lagrangian:** $\\mathcal L=f-\\lambda(g-c)$; set all partials to $0$.",
          "**Second-order test** on tangent directions.",
          "**Inequality constraints:** KKT conditions with $\\lambda\\ge0$.",
        ],
        example: [
          "**Principal component.** Maximize $\\mathbf x^T A\\mathbf x$ subject to $|\\mathbf x|=1$ to get $A\\mathbf x=\\lambda\\mathbf x$, an eigenvector.",
          "**Entropy.** Maximizing entropy of a distribution on a finite set with total probability $1$ gives the uniform distribution.",
          "**Budget not binding.** If the best point lies strictly inside $g\\le c$, then $\\lambda=0$.",
        ],
        mistakes: [
          "Forgetting that $\\lambda$ can be zero or negative in some problems.",
          "Using the Lagrangian trick but forgetting to enforce $g=c$ itself.",
          "Applying the equality method to an inequality constraint without checking if it is active.",
        ],
        formulas: [
          "$\\partial_{\\lambda}\\mathcal L=0\\Leftrightarrow g=c$",
          "constrained maximum of $\\mathbf x^TA\\mathbf x$ with $|\\mathbf x|=1$ is the largest eigenvalue",
          "KKT: $\\lambda\\ge0$ and $\\lambda(g-c)=0$",
        ],
      },
      quiz: [
        mc("Basics", "The method of Lagrange multipliers is used to", "optimize a function subject to a constraint", ["integrate over a region", "solve differential equations", "find limits"], "It handles constrained extremes."),
        mc("Basics", "The Lagrange condition is", "$\\nabla f=\\lambda\\nabla g$", ["$f=\\lambda g$", "$\\nabla f=0$", "$f_x=g_y$"], "The gradients are parallel."),
        mc("Key ideas", "The maximum of $xy$ subject to $x+y=10$ is", "$25$", ["$10$", "$50$", "$100$"], "$x=y=5$."),
        mc("Key ideas", "The maximum of $x+y$ on $x^2+y^2=1$ is", "$\\sqrt2$", ["$1$", "$2$", "$\\frac{1}{\\sqrt2}$"], "At $x=y=\\frac1{\\sqrt2}$."),
        mc("Worked examples", "The point on $x+2y+2z=9$ closest to the origin is", "$(1,2,2)$", ["$(3,3,3)$", "$(9,0,0)$", "$(1,1,1)$"], "$\\lambda=2$, distance $3$."),
        mc("Worked examples", "Maximum volume of a box with surface area $24$ is", "$8$", ["$4$", "$12$", "$16$"], "The cube of side $2$."),
        mc("Worked examples", "In the utility problem the optimum has $x:y$ equal to", "$2:1$", ["$1:2$", "$1:1$", "$4:1$"], "$x=2y$.", true),
        mc("Theory and proofs", "At a constrained extremum $\\nabla f$ is perpendicular to", "the constraint curve", ["the $x$-axis", "$\\nabla g$", "the level curve of $g$ only if $\\lambda=0$"], "Otherwise $f$ could still be increased along the curve."),
        mc("Theory and proofs", "The multiplier $\\lambda$ measures", "how the optimal value changes as $c$ changes", ["the maximum value", "the number of constraints", "the curvature"], "$M'(c)=\\lambda$."),
        mc("Theory and proofs", "The Lagrange condition on its own is", "necessary but not sufficient", ["sufficient but not necessary", "both", "neither"], "Candidates must be compared.", true),
        mc("Common mistakes", "After solving the multiplier equations, you should", "compare $f$ at all candidate points", ["pick the first solution", "set $\\lambda=1$", "ignore the constraint"], "The largest and smallest values are the extremes."),
        mc("Common mistakes", "Dividing both sides by $x$ can", "lose the solution with $x=0$", ["add solutions", "change $\\lambda$ to $0$", "change the constraint"], "Check $x=0$ separately."),
        mc("Common mistakes", "A critical point of the Lagrangian automatically gives", "a candidate, not necessarily a maximum", ["a maximum", "a minimum", "a saddle only"], "Candidates need comparison.", true),
        mc("Quick reference", "For two constraints $g$ and $h$ the condition is", "$\\nabla f=\\lambda\\nabla g+\\mu\\nabla h$", ["$\\nabla f=\\lambda\\nabla g\\cdot\\nabla h$", "$\\nabla f=\\lambda+\\mu$", "$\\nabla f=0$"], "$\\nabla f$ lies in the span of the normals."),
        mc("Quick reference", "The Lagrangian is", "$f-\\lambda(g-c)$", ["$f+g$", "$f\\cdot g$", "$\\nabla f-\\lambda$"], "Its partials give the conditions."),
      ],
    },
    {
      id: "triple-integrals-cylindrical-spherical-coordinates-jacobian-change-of-variables",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Triple Integrals, Cylindrical and Spherical Coordinates and the Jacobian",
      keywords: ["triple integral over a solid region", "cylindrical coordinates integral with r dz dr dtheta", "spherical coordinates integral rho squared sine phi", "volume of a sphere with a triple integral", "volume of a cone by cylindrical coordinates", "jacobian determinant change of variables", "area of an ellipse by change of variables", "gaussian integral by polar coordinates", "mass of a solid with variable density", "iterated integral order of integration", "average value over a solid"],
      intro: [
        "A **triple integral** $\\iiint_E f(x,y,z)\\,dV$ adds up $f$ over a solid region $E$. With $f=1$ it gives the volume; with $f$ a density it gives the mass; divided by the volume it gives an average. It is computed as an **iterated integral**, one variable at a time, by describing the solid as bounds on $z$ over a region in the $xy$-plane.",
        "For solids with circular or spherical symmetry, rectangular coordinates are painful. **Cylindrical coordinates** $(r,\\theta,z)$ and **spherical coordinates** $(\\rho,\\varphi,\\theta)$ turn the bounds into constants. The price is a **Jacobian** factor in the volume element: $dV=r\\,dz\\,dr\\,d\\theta$ in cylindrical and $dV=\\rho^2\\sin\\varphi\\,d\\rho\\,d\\varphi\\,d\\theta$ in spherical coordinates.",
        "This guide explains where those factors come from, gives a general change-of-variables rule, and works through the volumes of a cylinder, cone and sphere, a mass integral, and an elegant evaluation of the Gaussian integral.",
      ],
      key: [
        "**Iterated integral.** $\\iiint_Ef\\,dV=\\int\\!\\!\\int\\!\\!\\int f\\,dz\\,dy\\,dx$ with bounds taken from the shape of $E$; the order may be changed if the bounds are re-derived (Fubini).",
        "**Cylindrical.** $x=r\\cos\\theta$, $y=r\\sin\\theta$, $z=z$, $dV=r\\,dz\\,dr\\,d\\theta$. A cylinder of radius $a$ and height $h$ has volume $\\int_0^{2\\pi}\\int_0^a\\int_0^hr\\,dz\\,dr\\,d\\theta=\\pi a^2h$.",
        "**Spherical.** $x=\\rho\\sin\\varphi\\cos\\theta$, $y=\\rho\\sin\\varphi\\sin\\theta$, $z=\\rho\\cos\\varphi$, with $\\rho\\ge0$, $0\\le\\varphi\\le\\pi$, and $dV=\\rho^2\\sin\\varphi\\,d\\rho\\,d\\varphi\\,d\\theta$. A ball of radius $a$ has volume $\\frac43\\pi a^3$.",
        "**Cone.** The solid between $z=r$ and $z=1$ for $r\\le1$ has volume $\\int_0^{2\\pi}\\int_0^1\\int_r^1r\\,dz\\,dr\\,d\\theta=2\\pi\\left(\\frac12-\\frac13\\right)=\\frac\\pi3$.",
        "**Jacobian rule.** For $x=x(u,v)$, $y=y(u,v)$: $dA=\\left|\\frac{\\partial(x,y)}{\\partial(u,v)}\\right|du\\,dv$. For the ellipse $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}\\le1$ use $x=au$, $y=bv$: $J=ab$ and the area is $\\pi ab$.",
        "**Two more values.** $\\iiint z\\,dV$ over the upper unit half-ball is $\\frac\\pi4$; $\\iiint(x^2+y^2+z^2)\\,dV$ over the unit ball is $\\frac{4\\pi}5$.",
      ],
      theory: [
        "**Setting up bounds.** Sketch the solid and its shadow (projection) on the $xy$-plane. For each point of the shadow, $z$ runs from the bottom surface to the top surface; the shadow itself is described by bounds on $y$ in terms of $x$, then $x$ between constants. Choose the order that gives the simplest bounds. If the integrand does not depend on a variable, the integral over it is just the length of its range. A solid with a rectangular box shape gives constant bounds, and the integral separates into a product if the integrand is a product of one-variable functions.",
        "**Why the Jacobian appears.** A small box in $(u,v,w)$-space of volume $du\\,dv\\,dw$ is mapped to a small parallelepiped whose edges are the vectors $\\frac{\\partial\\mathbf x}{\\partial u}du$, $\\frac{\\partial\\mathbf x}{\\partial v}dv$, $\\frac{\\partial\\mathbf x}{\\partial w}dw$. Its volume is the absolute value of the triple product of these edges, which is the absolute value of the determinant of the Jacobian matrix $\\frac{\\partial(x,y,z)}{\\partial(u,v,w)}$ times $du\\,dv\\,dw$. In the plane the factor is the area scaling of the map. For polar coordinates the determinant is $\\begin{vmatrix}\\cos\\theta&-r\\sin\\theta\\\\\\sin\\theta&r\\cos\\theta\\end{vmatrix}=r$.",
        "**Cylindrical versus spherical.** Use cylindrical coordinates when the solid has an axis of symmetry (cylinders, cones, paraboloids) and spherical coordinates when it has a center of symmetry (balls, spherical shells, cones with the apex at the origin). The factor $\\rho^2\\sin\\varphi$ comes from a small spherical box with sides $d\\rho$, $\\rho\\,d\\varphi$ and $\\rho\\sin\\varphi\\,d\\theta$. Because a spherical box gets bigger far from the origin, the factor $\\rho^2$ appears; near the poles $\\sin\\varphi\\to0$ and the box is thin. Remember that $\\varphi$ is measured from the positive $z$-axis, and that $\\theta$ goes around the $z$-axis.",
        "**Mass, averages and a famous integral.** If the density is $\\delta(x,y,z)$ the mass is $\\iiint\\delta\\,dV$ and the center of mass uses $\\frac1m\\iiint x\\delta\\,dV$ and so on. The average value of $f$ over $E$ is $\\frac1{\\text{vol}(E)}\\iiint_Ef\\,dV$. Polar coordinates also evaluate the Gaussian integral: $I=\\int_{-\\infty}^\\infty e^{-x^2}dx$ satisfies $I^2=\\iint e^{-(x^2+y^2)}dA=\\int_0^{2\\pi}\\int_0^\\infty e^{-r^2}r\\,dr\\,d\\theta=2\\pi\\cdot\\frac12=\\pi$, so $I=\\sqrt\\pi$, which is the improper integral value used throughout probability.",
      ],
      proofs: [
        "**Cylinder.** $\\int_0^{2\\pi}d\\theta\\int_0^ar\\,dr\\int_0^hdz=2\\pi\\cdot\\frac{a^2}2\\cdot h=\\pi a^2h$.",
        "**Ball.** $\\int_0^{2\\pi}d\\theta\\int_0^\\pi\\sin\\varphi\\,d\\varphi\\int_0^a\\rho^2d\\rho=2\\pi\\cdot2\\cdot\\frac{a^3}3=\\frac43\\pi a^3$.",
        "**Cone.** For $0\\le r\\le1$ and $r\\le z\\le1$: $\\int_0^{2\\pi}\\int_0^1(1-r)\\,r\\,dr\\,d\\theta=2\\pi\\left(\\frac12-\\frac13\\right)=\\frac\\pi3$, one third of the cylinder of radius $1$ and height $1$ (volume $\\pi$), as the cone formula predicts.",
        "**A mass-type integral.** Over the upper half of the unit ball $\\iiint z\\,dV=\\int_0^{2\\pi}\\int_0^{\\pi/2}\\int_0^1\\rho\\cos\\varphi\\,\\rho^2\\sin\\varphi\\,d\\rho\\,d\\varphi\\,d\\theta=2\\pi\\cdot\\frac14\\cdot\\frac12=\\frac\\pi4$. Over the whole unit ball $\\iiint(x^2+y^2+z^2)\\,dV=\\int_0^{2\\pi}\\int_0^\\pi\\int_0^1\\rho^4\\sin\\varphi\\,d\\rho\\,d\\varphi\\,d\\theta=2\\pi\\cdot2\\cdot\\frac15=\\frac{4\\pi}5$.",
        "**Ellipse and a skewed region.** With $x=au$, $y=bv$ the ellipse becomes the unit disk, $dA=ab\\,du\\,dv$, and the area is $ab\\cdot\\pi=\\pi ab$. For the strip bounded by $x+y=1$, $x+y=3$, $x-y=0$, $x-y=2$ use $u=x+y$, $v=x-y$: $\\frac{\\partial(x,y)}{\\partial(u,v)}=\\frac12$, so the area is $\\frac12\\cdot2\\cdot2=2$.",
        "**Gaussian integral.** $\\left(\\int_{-\\infty}^\\infty e^{-x^2}dx\\right)^2=\\iint e^{-x^2-y^2}dA=\\int_0^{2\\pi}\\int_0^\\infty e^{-r^2}r\\,dr\\,d\\theta=2\\pi\\left[-\\frac12e^{-r^2}\\right]_0^\\infty=\\pi$, so the integral is $\\sqrt\\pi$ and $\\int_0^\\infty e^{-x^2}dx=\\frac{\\sqrt\\pi}2\\approx0.886$.",
      ],
      example: [
        "**Physics.** The mass of a planet with density depending on the distance from its center is a spherical integral $\\int_0^R\\delta(\\rho)4\\pi\\rho^2d\\rho$; for $\\delta=\\rho$ and $R=2$ it is $16\\pi$.",
        "**Engineering.** Moments of inertia of cylinders, cones and spheres, used to design wheels and flywheels, come from triple integrals in cylindrical or spherical coordinates.",
        "**Probability.** Normalizing a three-variable density and finding expectations means integrating over a solid; the Gaussian trick above is what makes the normal distribution's constant $\\frac1{\\sqrt{2\\pi}}$ appear.",
      ],
      mistakes: [
        "Forgetting the Jacobian factor ($r$ in cylindrical, $\\rho^2\\sin\\varphi$ in spherical coordinates).",
        "Confusing the angles in spherical coordinates: $\\varphi$ is from the $z$-axis, $\\theta$ is around it, and the symbols are swapped in some physics books.",
        "Taking bounds that do not describe the solid, such as using $\\varphi$ up to $2\\pi$ instead of $\\pi$.",
        "Changing the order of integration without re-deriving the bounds.",
        "Using the Jacobian without the absolute value, or inverted (it should be $\\frac{\\partial(x,y)}{\\partial(u,v)}$, from the new variables to the old).",
      ],
      formulas: [
        "cylindrical: $dV=r\\,dz\\,dr\\,d\\theta$; spherical: $dV=\\rho^2\\sin\\varphi\\,d\\rho\\,d\\varphi\\,d\\theta$",
        "$x=\\rho\\sin\\varphi\\cos\\theta$, $y=\\rho\\sin\\varphi\\sin\\theta$, $z=\\rho\\cos\\varphi$",
        "$dA=\\left|\\frac{\\partial(x,y)}{\\partial(u,v)}\\right|du\\,dv$",
        "mass $=\\iiint\\delta\\,dV$; average $=\\frac1{\\text{vol}}\\iiint f\\,dV$",
        "ball: $\\frac43\\pi a^3$; cone: $\\frac13\\pi r^2h$; ellipse area $\\pi ab$",
      ],
      deep: {
        intro: [
          "**General change of variables.** If $T:(u,v,w)\\mapsto(x,y,z)$ is one-to-one with continuous partial derivatives, then $\\iiint_Ef(x,y,z)\\,dV=\\iiint_Sf(T(u,v,w))\\left|\\frac{\\partial(x,y,z)}{\\partial(u,v,w)}\\right|du\\,dv\\,dw$. Choose $T$ to make the region or the integrand simple.",
          "**Center of mass and inertia.** With density $\\delta$, the center of mass is $\\bar x=\\frac1m\\iiint x\\delta\\,dV$, and similarly for $y$ and $z$; the moment of inertia about the $z$-axis is $\\iiint(x^2+y^2)\\delta\\,dV$. For a uniform solid ball of mass $m$ and radius $a$ this gives $\\frac25ma^2$.",
          "**Higher dimensions.** The volume of the unit ball in $n$ dimensions follows from repeated use of the Gaussian integral: $V_n=\\frac{\\pi^{n/2}}{\\Gamma(n/2+1)}$, giving $\\pi$ for $n=2$ and $\\frac43\\pi$ for $n=3$.",
        ],
        key: [
          "**General rule:** multiply by $\\left|\\frac{\\partial(x,y,z)}{\\partial(u,v,w)}\\right|$.",
          "**Inertia:** $I_z=\\iiint(x^2+y^2)\\delta\\,dV$.",
          "**Ball in $n$ dimensions:** $V_n=\\frac{\\pi^{n/2}}{\\Gamma(n/2+1)}$.",
        ],
        example: [
          "**Solid ball.** $I=\\frac25ma^2$.",
          "**Unit ball in 4 dimensions.** $V_4=\\frac{\\pi^2}2$.",
          "**Spherical shell.** Mass with $\\delta=\\rho$ on $0\\le\\rho\\le2$ is $16\\pi$.",
        ],
        mistakes: [
          "Applying the change of variables without checking that the map is one-to-one on the region.",
          "Using the Jacobian of the inverse map instead.",
          "Forgetting that the moment of inertia uses the squared distance from the axis, not from the origin.",
        ],
        formulas: [
          "$\\iiint f\\,dV=\\iiint f(T)\\,|J|\\,du\\,dv\\,dw$",
          "solid ball: $I=\\frac25ma^2$",
          "$V_n=\\frac{\\pi^{n/2}}{\\Gamma(\\frac n2+1)}$",
        ],
      },
      quiz: [
        mc("Basics", "The volume element in cylindrical coordinates is", "$r\\,dz\\,dr\\,d\\theta$", ["$dz\\,dr\\,d\\theta$", "$r^2\\,dz\\,dr\\,d\\theta$", "$\\rho^2\\sin\\varphi$"], "The Jacobian is $r$."),
        mc("Basics", "The volume element in spherical coordinates is", "$\\rho^2\\sin\\varphi\\,d\\rho\\,d\\varphi\\,d\\theta$", ["$\\rho\\,d\\rho\\,d\\varphi\\,d\\theta$", "$\\rho\\sin\\varphi$", "$\\sin\\varphi$"], "Sides $d\\rho$, $\\rho\\,d\\varphi$, $\\rho\\sin\\varphi\\,d\\theta$."),
        mc("Key ideas", "The volume of a ball of radius $a$ is", "$\\frac43\\pi a^3$", ["$4\\pi a^2$", "$\\frac23\\pi a^3$", "$\\pi a^3$"], "$2\\pi\\cdot2\\cdot\\frac{a^3}3$."),
        mc("Key ideas", "The cone between $z=r$ and $z=1$ ($r\\le1$) has volume", "$\\frac\\pi3$", ["$\\pi$", "$\\frac\\pi2$", "$\\frac{2\\pi}3$"], "One third of the cylinder."),
        mc("Worked examples", "The area of the ellipse $\\frac{x^2}{9}+\\frac{y^2}{4}\\le1$ is", "$6\\pi$", ["$36\\pi$", "$13\\pi$", "$12\\pi$"], "$\\pi ab$ with $a=3$, $b=2$."),
        mc("Worked examples", "$\\iiint(x^2+y^2+z^2)\\,dV$ over the unit ball is", "$\\frac{4\\pi}5$", ["$\\frac{4\\pi}3$", "$\\pi$", "$\\frac{2\\pi}5$"], "$4\\pi\\cdot\\frac15$."),
        mc("Worked examples", "$\\left(\\int_{-\\infty}^\\infty e^{-x^2}dx\\right)^2$ equals", "$\\pi$", ["$2\\pi$", "$1$", "$\\sqrt\\pi$"], "Polar coordinates.", true),
        mc("Theory and proofs", "The Jacobian factor is the", "absolute value of the determinant of the matrix of partials", ["trace of the matrix", "gradient", "transpose"], "It is the local volume scaling."),
        mc("Theory and proofs", "In spherical coordinates $\\varphi$ is measured from", "the positive $z$-axis", ["the positive $x$-axis", "the $xy$-plane", "the origin"], "Colatitude."),
        mc("Theory and proofs", "Use spherical coordinates for a solid with", "a center of symmetry such as a ball", ["a rectangular box shape", "an axis only", "a flat top"], "Spheres have constant $\\rho$ bounds.", true),
        mc("Common mistakes", "Forgetting the factor $r$ in cylindrical coordinates gives", "a wrong answer", ["the same answer", "a negative volume", "zero"], "Area scales with $r$."),
        mc("Common mistakes", "In spherical coordinates, $\\varphi$ ranges over", "$0$ to $\\pi$", ["$0$ to $2\\pi$", "$0$ to $\\frac\\pi2$", "$-\\pi$ to $\\pi$"], "Covering a full sphere."),
        mc("Common mistakes", "Reversing the order of integration requires", "re-deriving the bounds", ["no changes", "adding a Jacobian", "changing the integrand"], "The region description changes.", true),
        mc("Quick reference", "The ellipse area formula is", "$\\pi ab$", ["$2\\pi ab$", "$\\pi(a+b)$", "$\\pi a^2b^2$"], "$J=ab$."),
        mc("Quick reference", "$\\int_0^\\infty e^{-x^2}dx$ equals", "$\\frac{\\sqrt\\pi}2$", ["$\\sqrt\\pi$", "$1$", "$\\frac\\pi4$"], "Half of the full-line integral."),
      ],
    },
    {
      id: "line-integrals-scalar-and-vector-work-conservative-fields-path-independence",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Line Integrals: Scalar and Vector, Work, Conservative Fields and Path Independence",
      keywords: ["line integral of a scalar function with respect to arc length", "line integral of a vector field as work", "work done by a force along a curve", "conservative vector field and potential function", "fundamental theorem for line integrals", "path independence of line integrals", "circulation of a vector field around a closed curve", "testing whether a vector field is conservative with curl", "parametrizing a curve for a line integral", "length of a helix", "line integral orientation reversal"],
      intro: [
        "An ordinary integral adds up a function along an interval of the $x$-axis. A **line integral** adds up a function or a vector field along a **curve** in the plane or in space. There are two kinds. A **scalar line integral** $\\int_Cf\\,ds$ adds the values of $f$ weighted by arc length: it gives the mass of a wire with density $f$, or the length when $f=1$. A **vector line integral** $\\int_C\\mathbf F\\cdot d\\mathbf r$ adds the component of a force field along the direction of travel: it is the **work** done by the force.",
        "Both are computed by **parametrizing** the curve, $\\mathbf r(t)$ for $a\\le t\\le b$, and reducing to an ordinary integral in $t$. The vector integral depends on the direction of travel, and its remarkable special case is the **conservative field** $\\mathbf F=\\nabla\\varphi$, for which the work depends only on the endpoints.",
        "This guide gives the formulas, works through arc length of a helix, circulation, and work along two different paths, and shows how to test whether a field is conservative.",
      ],
      key: [
        "**Scalar line integral.** $\\int_Cf\\,ds=\\int_a^bf(\\mathbf r(t))\\,|\\mathbf r'(t)|\\,dt$. With $f=1$ it is the length: the helix $\\mathbf r=(\\cos t,\\sin t,t)$, $0\\le t\\le2\\pi$, has $|\\mathbf r'|=\\sqrt2$ and length $2\\pi\\sqrt2\\approx8.886$.",
        "**Vector line integral (work).** $\\int_C\\mathbf F\\cdot d\\mathbf r=\\int_a^b\\mathbf F(\\mathbf r(t))\\cdot\\mathbf r'(t)\\,dt$. For $\\mathbf F=(-y,x)$ around the unit circle counterclockwise: $\\int_0^{2\\pi}(\\sin^2t+\\cos^2t)\\,dt=2\\pi$.",
        "**Orientation.** Reversing the direction of $C$ changes the sign of $\\int_C\\mathbf F\\cdot d\\mathbf r$ but not of $\\int_Cf\\,ds$.",
        "**Conservative field.** $\\mathbf F=\\nabla\\varphi$. Then $\\int_C\\mathbf F\\cdot d\\mathbf r=\\varphi(B)-\\varphi(A)$ for a curve from $A$ to $B$. For $\\mathbf F=(2xy,x^2)=\\nabla(x^2y)$ from $(0,0)$ to $(1,2)$ the work is $2$.",
        "**Test in the plane.** For $\\mathbf F=(P,Q)$ on a region with no holes, $\\mathbf F$ is conservative if and only if $\\frac{\\partial Q}{\\partial x}=\\frac{\\partial P}{\\partial y}$. For $(2xy,x^2)$ both are $2x$; for $(-y,x)$ they are $1$ and $-1$.",
        "**Path dependence.** For $\\mathbf F=(-y,x)$ going from $(1,0)$ to $(0,1)$, the quarter circle gives $\\frac\\pi2$ while the straight segment gives $1$.",
      ],
      theory: [
        "**Why the factor $|\\mathbf r'(t)|$.** In a short time $dt$ the point moves along the curve a distance $ds=|\\mathbf r'(t)|\\,dt$, since speed is $|\\mathbf r'|$. So the scalar integral adds $f\\,ds$ over small pieces of length $ds$, which becomes an ordinary integral in $t$. The result does not depend on how fast we traverse the curve, only on the curve itself: reparametrizing, say with $t$ replaced by $2t$, changes $\\mathbf r'$ and $dt$ in a way that cancels. The curve must be traversed once; going around twice doubles the value.",
        "**Why work is $\\mathbf F\\cdot d\\mathbf r$.** Over a short displacement $d\\mathbf r=\\mathbf r'(t)\\,dt$ the force is nearly constant, and the work of a constant force is the dot product of the force and the displacement, that is, force along the direction of motion times distance. Summing gives the line integral. A force perpendicular to the path (such as a magnetic force) does no work. When $\\mathbf F=(P,Q)$ the integral is often written $\\int_CP\\,dx+Q\\,dy$. A closed curve gives the **circulation**, $\\oint_C\\mathbf F\\cdot d\\mathbf r$, which measures how much the field swirls along the loop.",
        "**The fundamental theorem for line integrals.** If $\\mathbf F=\\nabla\\varphi$ then along $\\mathbf r(t)$ the chain rule gives $\\nabla\\varphi\\cdot\\mathbf r'(t)=\\frac d{dt}\\varphi(\\mathbf r(t))$, so $\\int_a^b\\mathbf F\\cdot\\mathbf r'\\,dt=\\varphi(\\mathbf r(b))-\\varphi(\\mathbf r(a))$. This is path independent, and the integral around any closed loop is $0$. Gravity and the electrostatic field are conservative; friction is not, which is why the energy lost depends on the path.",
        "**Testing and finding a potential.** The condition $\\frac{\\partial Q}{\\partial x}=\\frac{\\partial P}{\\partial y}$ is necessary because mixed partials of $\\varphi$ agree: $\\varphi_{xy}=\\varphi_{yx}$. On a simply connected region (no holes) it is also sufficient. To find $\\varphi$, integrate $P$ with respect to $x$ and then fix the leftover function of $y$ using $Q$. For $(2xy,x^2)$: $\\varphi=x^2y+g(y)$ and $\\varphi_y=x^2+g'(y)=x^2$, so $g$ is a constant. The field $\\frac{(-y,x)}{x^2+y^2}$ passes the test everywhere it is defined but has circulation $2\\pi$ around the origin, because the origin is a hole.",
      ],
      proofs: [
        "**Length of a helix.** $\\mathbf r'=(-\\sin t,\\cos t,1)$ and $|\\mathbf r'|=\\sqrt{\\sin^2t+\\cos^2t+1}=\\sqrt2$. Length $=\\int_0^{2\\pi}\\sqrt2\\,dt=2\\pi\\sqrt2\\approx8.886$.",
        "**A scalar integral.** Let $f=xy$ on the unit circle's first quadrant, $\\mathbf r=(\\cos t,\\sin t)$, $0\\le t\\le\\frac\\pi2$, $|\\mathbf r'|=1$: $\\int_0^{\\pi/2}\\cos t\\sin t\\,dt=\\left[\\frac{\\sin^2t}2\\right]_0^{\\pi/2}=\\frac12$.",
        "**Circulation.** $\\mathbf F=(-y,x)$, $\\mathbf r=(\\cos t,\\sin t)$, $\\mathbf r'=(-\\sin t,\\cos t)$. $\\mathbf F\\cdot\\mathbf r'=\\sin^2t+\\cos^2t=1$, so $\\oint\\mathbf F\\cdot d\\mathbf r=\\int_0^{2\\pi}1\\,dt=2\\pi$, twice the enclosed area $\\pi$.",
        "**Path dependence.** From $(1,0)$ to $(0,1)$ for $\\mathbf F=(-y,x)$. Arc: $\\int_0^{\\pi/2}1\\,dt=\\frac\\pi2\\approx1.571$. Segment $\\mathbf r=(1-t,t)$, $\\mathbf r'=(-1,1)$, $\\mathbf F=(-t,1-t)$: $\\mathbf F\\cdot\\mathbf r'=t+1-t=1$, giving $\\int_0^11\\,dt=1$. Different values, so the field is not conservative (consistent with $\\frac{\\partial Q}{\\partial x}=1\\neq-1=\\frac{\\partial P}{\\partial y}$).",
        "**A conservative field.** $\\mathbf F=(2xy,x^2)$ has $P_y=2x=Q_x$. A potential is $\\varphi=x^2y$. Along any path from $(0,0)$ to $(1,2)$ the work is $\\varphi(1,2)-\\varphi(0,0)=2$. Along the straight line $\\mathbf r=(t,2t)$: $\\mathbf F=(4t^2,t^2)$, $\\mathbf r'=(1,2)$, $\\int_0^1(4t^2+2t^2)\\,dt=2$.",
        "**Orientation reversal.** Traversing the arc from $(0,1)$ back to $(1,0)$ gives $-\\frac\\pi2$ for $\\mathbf F=(-y,x)$: the dot product changes sign because $\\mathbf r'$ flips. The scalar integral $\\int xy\\,ds=\\frac12$ stays the same in both directions.",
      ],
      example: [
        "**Physics.** The work done by gravity on a falling mass, or by an electric field on a charge, depends only on endpoints because these fields are conservative; this is the basis for the idea of potential energy.",
        "**Engineering and fluids.** Circulation of a velocity field around a wing measures lift, and the mass of a curved wire or the center of mass of a curved rod comes from scalar line integrals.",
        "**Everyday.** The total length of a winding road or hiking trail is $\\int|\\mathbf r'|\\,dt$, and the work to push a cart along a hill depends on the force along the path.",
      ],
      mistakes: [
        "Forgetting the factor $|\\mathbf r'(t)|$ in a scalar line integral, or integrating without parametrizing the curve first.",
        "Using the wrong direction: the vector integral changes sign when the orientation is reversed.",
        "Claiming a field is conservative just because the integral along one path equals the potential difference; the test must hold for all paths.",
        "Applying the test $Q_x=P_y$ on a region with a hole and concluding the field is conservative (the swirl $\\frac{(-y,x)}{x^2+y^2}$).",
        "Mixing up $ds$ (length) and $d\\mathbf r$ (vector displacement).",
      ],
      formulas: [
        "$\\int_Cf\\,ds=\\int_a^bf(\\mathbf r(t))|\\mathbf r'(t)|\\,dt$",
        "$\\int_C\\mathbf F\\cdot d\\mathbf r=\\int_a^b\\mathbf F(\\mathbf r(t))\\cdot\\mathbf r'(t)\\,dt=\\int_CP\\,dx+Q\\,dy$",
        "$\\mathbf F=\\nabla\\varphi\\Rightarrow\\int_C\\mathbf F\\cdot d\\mathbf r=\\varphi(B)-\\varphi(A)$",
        "conservative in the plane (no holes): $\\frac{\\partial Q}{\\partial x}=\\frac{\\partial P}{\\partial y}$",
        "length $=\\int_a^b|\\mathbf r'(t)|\\,dt$",
      ],
      deep: {
        intro: [
          "**Green's theorem as a preview.** For a counterclockwise closed curve around a region $D$, $\\oint_C P\\,dx+Q\\,dy=\\iint_D\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)dA$. For $(-y,x)$ the integrand is $2$ and the circulation around the unit circle is $2\\cdot\\pi=2\\pi$, matching the direct computation above. The test for conservative fields is exactly the case when the integrand is $0$.",
          "**Flux of a plane field.** The flux of $\\mathbf F$ across a plane curve is $\\int_C\\mathbf F\\cdot\\mathbf n\\,ds$, where $\\mathbf n$ is the unit normal; for a parametrization this is $\\int_a^b(P\\,y'-Q\\,x')\\,dt$ up to orientation. It measures how much of a flow crosses the curve per unit time.",
          "**Curves in space and the curl test.** In space, $\\mathbf F$ is conservative on a region with no holes exactly when $\\nabla\\times\\mathbf F=\\mathbf0$. The planar test is the special case where only the $\\mathbf k$-component of the curl, $Q_x-P_y$, is nonzero.",
        ],
        key: [
          "**Green's theorem:** circulation equals the double integral of $Q_x-P_y$.",
          "**Flux across a curve** uses the normal.",
          "**Curl test in space:** conservative iff $\\nabla\\times\\mathbf F=\\mathbf0$ (no holes).",
        ],
        example: [
          "**Check.** $(-y,x)$: $Q_x-P_y=2$, area $\\pi$, circulation $2\\pi$.",
          "**Space.** $(y,x,0)$ has curl $\\mathbf0$; $(-y,x,0)$ has curl $2\\mathbf k$.",
          "**A hole.** $\\frac{(-y,x)}{x^2+y^2}$ has zero curl but circulation $2\\pi$ around the origin.",
        ],
        mistakes: [
          "Using Green's theorem for a clockwise curve without changing the sign.",
          "Applying the curl test across a hole in the domain.",
          "Mixing the flux formula and the work formula.",
        ],
        formulas: [
          "$\\oint P\\,dx+Q\\,dy=\\iint(Q_x-P_y)\\,dA$",
          "$\\nabla\\times\\mathbf F=\\mathbf0$ and no holes $\\Rightarrow$ conservative",
          "flux across a plane curve $=\\int_a^b(P\\,y'-Q\\,x')\\,dt$",
        ],
      },
      quiz: [
        mc("Basics", "The scalar line integral $\\int_Cf\\,ds$ with $f=1$ gives", "the length of $C$", ["the area under $C$", "the work", "zero"], "$ds$ is arc length."),
        mc("Basics", "The vector line integral $\\int_C\\mathbf F\\cdot d\\mathbf r$ represents", "the work done by $\\mathbf F$ along $C$", ["the length of $C$", "the area enclosed", "the curl"], "Force times displacement along the path."),
        mc("Key ideas", "The length of the helix $(\\cos t,\\sin t,t)$ for $0\\le t\\le2\\pi$ is", "$2\\pi\\sqrt2$", ["$2\\pi$", "$4\\pi$", "$\\sqrt2$"], "$|\\mathbf r'|=\\sqrt2$."),
        mc("Key ideas", "Reversing the direction of $C$ changes the vector line integral to", "its negative", ["the same value", "zero", "its square"], "$\\mathbf r'$ flips sign."),
        mc("Worked examples", "$\\oint\\mathbf F\\cdot d\\mathbf r$ for $\\mathbf F=(-y,x)$ around the unit circle counterclockwise is", "$2\\pi$", ["$\\pi$", "$0$", "$4\\pi$"], "The integrand equals $1$."),
        mc("Worked examples", "The work of $(2xy,x^2)$ from $(0,0)$ to $(1,2)$ is", "$2$", ["$1$", "$4$", "$0$"], "Potential $x^2y$."),
        mc("Worked examples", "For $(-y,x)$ from $(1,0)$ to $(0,1)$, the straight segment gives", "$1$", ["$\\frac\\pi2$", "$0$", "$2$"], "Different from the arc.", true),
        mc("Theory and proofs", "If $\\mathbf F=\\nabla\\varphi$ then the work along $C$ from $A$ to $B$ is", "$\\varphi(B)-\\varphi(A)$", ["$\\varphi(A)+\\varphi(B)$", "$0$ always", "$|\\nabla\\varphi|$"], "Chain rule."),
        mc("Theory and proofs", "The integral of a conservative field around a closed loop is", "$0$", ["$2\\pi$", "the area", "undefined"], "Start and end at the same point."),
        mc("Theory and proofs", "A planar field $(P,Q)$ with no holes is conservative when", "$Q_x=P_y$", ["$P=Q$", "$P_x=Q_y$", "$P+Q=0$"], "Equal mixed partials.", true),
        mc("Common mistakes", "A scalar line integral needs the factor", "$|\\mathbf r'(t)|$", ["$\\mathbf r'(t)$", "$\\mathbf F(\\mathbf r(t))$", "$t$"], "It converts $dt$ to arc length."),
        mc("Common mistakes", "The test $Q_x=P_y$ may fail to prove conservativeness if", "the region has a hole", ["the field is polynomial", "the curve is closed", "the region is a disk"], "The swirl field around the origin."),
        mc("Common mistakes", "The line integral of $\\mathbf F\\cdot d\\mathbf r$ along two different paths with different values means", "$\\mathbf F$ is not conservative", ["the paths have different lengths", "an arithmetic error is certain", "the field is zero"], "Path independence fails.", true),
        mc("Quick reference", "Green's theorem says $\\oint P\\,dx+Q\\,dy=$", "$\\iint(Q_x-P_y)\\,dA$", ["$\\iint(P_x+Q_y)\\,dA$", "$\\iint(P_y-Q_x)\\,dA$", "$\\iint PQ\\,dA$"], "Circulation is the double integral of the scalar curl."),
        mc("Quick reference", "A magnetic force perpendicular to the motion does", "no work", ["maximum work", "negative work", "infinite work"], "$\\mathbf F\\cdot d\\mathbf r=0$."),
      ],
    },
  );

  const curve = (f, a, b, P, steps = 60) => {
    let d = "";
    for (let i = 0; i <= steps; i++) {
      const x = a + ((b - a) * i) / steps;
      const [px, py] = P(x, f(x));
      d += (d ? " L" : "M") + px.toFixed(1) + "," + py.toFixed(1);
    }
    return d;
  };

  // ---- Lagrange: level curves of xy touching the line x + y = 10; extremes on a circle. ----
  const hyperbolas = (() => {
    const ox = 50; const oy = 150; const s = 12;
    const P = (x, y) => [ox + x * s, oy - y * s];
    let inner = text(240, 14, "maximize xy on x + y = 10", label("fg-ta", "middle", 12));
    inner += arrow(ox - 10, oy, ox + 190, oy, "fg-axis") + arrow(ox, oy + 8, ox, oy - 130, "fg-axis");
    [16, 25, 36].forEach((k, i) => {
      inner += FG.path(curve((x) => k / x, k / 10.5, 10.4, P, 80), i === 1 ? "fg-b" : "fg-d");
    });
    inner += line(...P(0, 10), ...P(10, 0), "fg-a");
    inner += circle(...P(5, 5), 5, "fg-solid-a");
    inner += arrow(...P(5, 5), ...P(6.5, 6.5), "fg-c");
    inner += text(...P(7.1, 7.2), "grad f", label("fg-tc", "start", 11));
    inner += text(...P(1.2, 11.2), "x + y = 10", label("fg-ta", "start", 11)) + text(...P(2.7, 8.5), "xy=16", label("fg-tm", "start", 10)) + text(...P(8.2, 3.7), "xy=25", label("fg-tb", "start", 10));
    inner += text(400, 56, "the best level curve", label("fg-t", "middle", 12)) + text(400, 76, "just touches the line", label("fg-t", "middle", 12)) + text(400, 104, "at (5, 5): max = 25", label("fg-tc", "middle", 13)) + text(400, 128, "grad f = lambda grad g", label("fg-tm", "middle", 11));
    return FG.svg(inner, "Level curves x y equals 16, 25 and 36 as hyperbolas with the constraint line x plus y equals 10; the level curve x y equals 25 just touches the line at the point 5 comma 5, where the gradient of f is parallel to the gradient of the constraint", { w: 480, h: 176 });
  })();
  const circleExtremes = (() => {
    const cx = 130; const cy = 98; const r = 62;
    const d = r / Math.SQRT2;
    let inner = text(240, 14, "extremes of x + y on the unit circle", label("fg-ta", "middle", 12));
    inner += arrow(cx - 90, cy, cx + 95, cy, "fg-axis") + arrow(cx, cy + 80, cx, cy - 80, "fg-axis");
    inner += circle(cx, cy, r, "fg-a");
    inner += line(cx + d - 40, cy - d - 40, cx + d + 40, cy - d + 40, "fg-b") + line(cx - d - 40, cy + d - 40, cx - d + 40, cy + d + 40, "fg-d");
    inner += circle(cx + d, cy - d, 4.5, "fg-solid-a") + circle(cx - d, cy + d, 4.5, "fg-solid-a");
    inner += arrow(cx + d, cy - d, cx + d + 18, cy - d - 18, "fg-c");
    inner += text(cx + d + 24, cy - d - 22, "max", label("fg-tb", "start", 11)) + text(cx - d + 6, cy + d + 30, "min", label("fg-tm", "start", 11));
    inner += text(350, 56, "(1,1) = lambda (2x, 2y)", label("fg-t", "middle", 12)) + text(350, 80, "x = y = +- 1/sqrt(2)", label("fg-t", "middle", 12)) + text(350, 108, "max =  sqrt(2) = 1.414", label("fg-tb", "middle", 12)) + text(350, 128, "min = -sqrt(2)", label("fg-tm", "middle", 12));
    return FG.svg(inner, "The unit circle with two parallel tangent lines of slope negative 1 at the points where x plus y is largest and smallest, with the gradient arrow of f at the maximum point; the maximum is root 2 and the minimum is negative root 2", { w: 480, h: 176 });
  })();
  FIGURES["lagrange-multipliers-constrained-optimization-gradient-condition"] = [
    { section: "Key ideas", caption: "At the constrained maximum the level curve of f is tangent to the constraint, so the gradients are parallel.", svg: hyperbolas },
    { section: "Worked examples", caption: "The contours x + y = k touch the circle at its highest and lowest points.", svg: circleExtremes },
  ];

  // ---- Triple integrals: spherical coordinates; the cone. ----
  const sphericalCoords = (() => {
    const ox = 140; const oy = 140;
    let inner = text(240, 14, "spherical coordinates (rho, phi, theta)", label("fg-ta", "middle", 12));
    inner += arrow(ox, oy, ox, oy - 120, "fg-axis") + arrow(ox, oy, ox + 130, oy, "fg-axis") + arrow(ox, oy, ox - 62, oy + 34, "fg-axis");
    inner += text(ox + 6, oy - 118, "z", label("fg-t", "start", 12)) + text(ox + 134, oy + 4, "y", label("fg-t", "start", 12)) + text(ox - 70, oy + 44, "x", label("fg-t", "end", 12));
    const Px = ox + 64; const Py = oy - 70; const Fx = ox + 64; const Fy = oy + 10;
    inner += line(ox, oy, Px, Py, "fg-b") + line(Px, Py, Fx, Fy, "fg-ink", true) + line(ox, oy, Fx, Fy, "fg-ink", true);
    inner += circle(Px, Py, 4.5, "fg-solid-a");
    inner += FG.path(`M${ox},${oy - 32} A32,32 0 0 1 ${ox + 21},${oy - 24}`, "fg-d");
    inner += text(ox - 6, oy - 42, "phi", label("fg-td", "end", 12));
    inner += text(Px + 8, Py - 6, "P", label("fg-t", "start", 12)) + text(ox + 34, oy - 46, "rho", label("fg-tb", "start", 12));
    inner += text(380, 52, "dV = rho^2 sin(phi) d rho d phi d theta", label("fg-t", "middle", 11));
    inner += text(380, 78, "ball of radius a:", label("fg-t", "middle", 12)) + text(380, 100, "2 pi . 2 . a^3/3", label("fg-t", "middle", 12)) + text(380, 124, "= 4 pi a^3 / 3", label("fg-tc", "middle", 13));
    return FG.svg(inner, "A point P in space with its distance rho from the origin, the angle phi measured down from the positive z axis, and the angle theta around the z axis; the volume element is rho squared sine phi, and a ball of radius a has volume four thirds pi a cubed", { w: 480, h: 176 });
  })();
  const coneFig = (() => {
    const ox = 80; const oy = 150; const s = 100;
    const P = (r, z) => [ox + r * s, oy - z * s];
    let inner = text(240, 14, "cone: z = r up to z = 1, r from 0 to 1", label("fg-ta", "middle", 12));
    inner += arrow(ox - 10, oy, ox + 140, oy, "fg-axis") + arrow(ox, oy + 8, ox, oy - 132, "fg-axis");
    inner += poly([P(0, 0), P(1, 1), P(0, 1)], "fg-fill-a");
    inner += line(...P(0, 0), ...P(1, 1), "fg-b") + line(...P(0, 1), ...P(1, 1), "fg-a");
    inner += text(...P(1.05, 1.02), "z = 1", label("fg-ta", "start", 11)) + text(...P(0.55, 0.38), "z = r", label("fg-tb", "start", 11));
    inner += text(...P(1, -0.15), "r = 1", label("fg-t", "middle", 11));
    inner += text(350, 56, "V = integral of", label("fg-t", "middle", 12)) + text(350, 76, "r (1 - r) dr d theta", label("fg-t", "middle", 12)) + text(350, 102, "= 2 pi (1/2 - 1/3)", label("fg-t", "middle", 12)) + text(350, 128, "= pi / 3", label("fg-tc", "middle", 14));
    return FG.svg(inner, "A triangle in the r z plane between the line z equals r, the line z equals 1 and the z axis, which spins around the z axis into a cone; its volume is two pi times one half minus one third, which is pi over 3", { w: 480, h: 176 });
  })();
  FIGURES["triple-integrals-cylindrical-spherical-coordinates-jacobian-change-of-variables"] = [
    { section: "Key ideas", caption: "Spherical coordinates give a distance and two angles; the volume element grows like rho squared.", svg: sphericalCoords },
    { section: "Worked examples", caption: "Spinning the shaded triangle about the z axis gives the cone, with volume one third of the cylinder.", svg: coneFig },
  ];

  // ---- Line integrals: a field along a quarter circle; two paths with different work. ----
  const fieldArc = (() => {
    const cx = 80; const cy = 150; const r = 110;
    let inner = text(240, 14, "work along a curve: F . r'(t) dt", label("fg-ta", "middle", 12));
    inner += arrow(cx - 10, cy, cx + 140, cy, "fg-axis") + arrow(cx, cy + 8, cx, cy - 135, "fg-axis");
    inner += FG.path(`M${cx + r},${cy} A${r},${r} 0 0 0 ${cx},${cy - r}`, "fg-a");
    for (let i = 1; i <= 3; i++) {
      const t = (i * Math.PI) / 8;
      const x = cx + r * Math.cos(t); const y = cy - r * Math.sin(t);
      inner += arrow(x, y, x - 26 * Math.sin(t), y - 26 * Math.cos(t), "fg-c");
    }
    inner += text(cx + r + 6, cy + 14, "(1, 0)", label("fg-t", "start", 10)) + text(cx + 8, cy - r - 4, "(0, 1)", label("fg-t", "start", 10));
    inner += text(380, 52, "F = (-y, x)", label("fg-tc", "middle", 13)) + text(380, 78, "r(t) = (cos t, sin t)", label("fg-t", "middle", 12)) + text(380, 102, "F . r' = sin^2 t + cos^2 t = 1", label("fg-t", "middle", 11)) + text(380, 128, "work = pi/2", label("fg-tc", "middle", 13));
    return FG.svg(inner, "A quarter circle of radius 1 from the point 1 comma 0 to 0 comma 1 with the field arrows pointing along the direction of travel; the field F equals negative y comma x has dot product 1 with the velocity, so the work along the arc is pi over 2", { w: 480, h: 176 });
  })();
  const twoPaths = (() => {
    const cx = 100; const cy = 150; const r = 110;
    let inner = text(240, 14, "same endpoints, different work: not conservative", label("fg-ta", "middle", 12));
    inner += arrow(cx - 10, cy, cx + 140, cy, "fg-axis") + arrow(cx, cy + 8, cx, cy - 135, "fg-axis");
    inner += FG.path(`M${cx + r},${cy} A${r},${r} 0 0 0 ${cx},${cy - r}`, "fg-a") + line(cx + r, cy, cx, cy - r, "fg-b");
    inner += circle(cx + r, cy, 5, "fg-solid-a") + circle(cx, cy - r, 5, "fg-solid-a");
    inner += text(cx + 64, cy - 88, "arc: pi/2", label("fg-ta", "start", 12)) + text(cx + 26, cy - 34, "segment: 1", label("fg-tb", "start", 12));
    inner += text(cx + r + 8, cy + 14, "A", label("fg-t", "start", 12)) + text(cx + 8, cy - r - 4, "B", label("fg-t", "start", 12));
    inner += text(390, 58, "F = (-y, x)", label("fg-tc", "middle", 13)) + text(390, 84, "Q_x = 1, P_y = -1", label("fg-t", "middle", 12)) + text(390, 108, "Q_x differs from P_y", label("fg-t", "middle", 12)) + text(390, 130, "so F is not conservative", label("fg-tb", "middle", 12));
    return FG.svg(inner, "Two paths from the point A at 1 comma 0 to the point B at 0 comma 1: the quarter circle arc with work pi over 2 and the straight segment with work 1; because the work differs, the field F equals negative y comma x is not conservative", { w: 480, h: 176 });
  })();
  FIGURES["line-integrals-scalar-and-vector-work-conservative-fields-path-independence"] = [
    { section: "Key ideas", caption: "The line integral adds up the part of the field that points along the direction of travel.", svg: fieldArc },
    { section: "Worked examples", caption: "Two paths with the same endpoints give different work, so this field is not conservative.", svg: twoPaths },
  ];
})();
