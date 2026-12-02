// Free-response questions for guides added after the first library (batch 77: mathematics, undergraduate, Multivariable and vector calculus, part 1).

(() => {
  Object.assign(FREE_RESPONSE, {
    "lagrange-multipliers-constrained-optimization-gradient-condition": [
      fr(
        "(a) State the Lagrange condition for optimizing $f$ subject to $g=c$. (b) Maximize $xy$ subject to $x+y=10$. (c) Find the extreme values of $x+y$ on the unit circle. (d) Explain geometrically why the gradients are parallel.",
        "**(a)** Solve $\\nabla f=\\lambda\\nabla g$ together with $g=c$, then compare $f$ at all solutions.",
        "**(b)** $(y,x)=\\lambda(1,1)$ gives $x=y=5$, so the maximum is $25$ (with $\\lambda=5$).",
        "**(c)** $(1,1)=\\lambda(2x,2y)$ gives $x=y=\\pm\\frac1{\\sqrt2}$; the maximum is $\\sqrt2$ and the minimum is $-\\sqrt2$.",
        "**(d)** The best level curve of $f$ just touches the constraint curve, so they share a tangent line there; gradients are perpendicular to the tangent, so $\\nabla f$ and $\\nabla g$ are parallel.",
      ),
      fr(
        "(a) Find the point on $x+2y+2z=9$ closest to the origin. (b) Maximize $\\sqrt{xy}$ subject to $2x+4y=40$ and interpret $\\lambda$. (c) Why must you compare values and not just solve the equations?",
        "**(a)** $(2x,2y,2z)=\\lambda(1,2,2)$ with the plane gives $\\lambda=2$ and the point $(1,2,2)$, at distance $3$.",
        "**(b)** $x=2y$, so $y=5$, $x=10$, $U=\\sqrt{50}\\approx7.071$ and $\\lambda=\\frac1{4\\sqrt2}\\approx0.1768$: one more unit of budget raises the maximum utility by about $0.1768$ (shadow price).",
        "**(c)** The condition is necessary, not sufficient: it also finds minima, saddles or other critical points, and one must check that an extreme exists (for example, the constraint set is closed and bounded).",
      ),
    ],
    "triple-integrals-cylindrical-spherical-coordinates-jacobian-change-of-variables": [
      fr(
        "(a) Write the volume elements in cylindrical and spherical coordinates and explain where each extra factor comes from. (b) Find the volume of a ball of radius $a$. (c) Find the volume between $z=r$ and $z=1$.",
        "**(a)** Cylindrical: $dV=r\\,dz\\,dr\\,d\\theta$ (a small box has width $r\\,d\\theta$). Spherical: $dV=\\rho^2\\sin\\varphi\\,d\\rho\\,d\\varphi\\,d\\theta$ (sides $d\\rho$, $\\rho\\,d\\varphi$, $\\rho\\sin\\varphi\\,d\\theta$).",
        "**(b)** $2\\pi\\cdot2\\cdot\\frac{a^3}3=\\frac43\\pi a^3$.",
        "**(c)** $\\int_0^{2\\pi}\\int_0^1(1-r)r\\,dr\\,d\\theta=2\\pi\\left(\\frac12-\\frac13\\right)=\\frac\\pi3$.",
      ),
      fr(
        "(a) Use $x=au$, $y=bv$ to find the area of $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}\\le1$. (b) Evaluate $\\iiint(x^2+y^2+z^2)\\,dV$ over the unit ball. (c) Show $\\int_{-\\infty}^\\infty e^{-x^2}dx=\\sqrt\\pi$ using polar coordinates.",
        "**(a)** $J=ab$ and the region becomes the unit disk: area $=ab\\cdot\\pi=\\pi ab$.",
        "**(b)** $\\int_0^{2\\pi}\\int_0^\\pi\\int_0^1\\rho^4\\sin\\varphi\\,d\\rho\\,d\\varphi\\,d\\theta=2\\pi\\cdot2\\cdot\\frac15=\\frac{4\\pi}5$.",
        "**(c)** $I^2=\\iint e^{-(x^2+y^2)}dA=\\int_0^{2\\pi}\\int_0^\\infty e^{-r^2}r\\,dr\\,d\\theta=2\\pi\\cdot\\frac12=\\pi$, so $I=\\sqrt\\pi$.",
      ),
    ],
    "line-integrals-scalar-and-vector-work-conservative-fields-path-independence": [
      fr(
        "(a) Find the length of the helix $(\\cos t,\\sin t,t)$, $0\\le t\\le2\\pi$. (b) Compute $\\oint\\mathbf F\\cdot d\\mathbf r$ for $\\mathbf F=(-y,x)$ around the unit circle counterclockwise. (c) What happens to each integral if the direction is reversed?",
        "**(a)** $|\\mathbf r'|=\\sqrt2$, so $L=2\\pi\\sqrt2\\approx8.886$.",
        "**(b)** $\\mathbf F\\cdot\\mathbf r'=\\sin^2t+\\cos^2t=1$, so the integral is $\\int_0^{2\\pi}1\\,dt=2\\pi$.",
        "**(c)** The vector line integral changes sign (so $-2\\pi$); the scalar integral $\\int f\\,ds$ and the length do not change.",
      ),
      fr(
        "(a) For $\\mathbf F=(-y,x)$ compute the work from $(1,0)$ to $(0,1)$ along the quarter circle and along the straight segment. What does the difference show? (b) Show that $(2xy,x^2)$ is conservative, find a potential and compute the work from $(0,0)$ to $(1,2)$. (c) Why can the test $Q_x=P_y$ fail around a hole?",
        "**(a)** Arc: $\\int_0^{\\pi/2}1\\,dt=\\frac\\pi2$. Segment $\\mathbf r=(1-t,t)$: $\\mathbf F\\cdot\\mathbf r'=1$, so the work is $1$. The values differ, so the field is not conservative ($Q_x=1\\neq-1=P_y$).",
        "**(b)** $P_y=2x=Q_x$; $\\varphi=x^2y$. Work $=\\varphi(1,2)-\\varphi(0,0)=2$.",
        "**(c)** The test only proves a field is conservative on a region with no holes. The field $\\frac{(-y,x)}{x^2+y^2}$ satisfies $Q_x=P_y$ everywhere it is defined, but its circulation around the origin is $2\\pi$, because the origin is missing from the domain.",
      ),
    ],
  });
})();
