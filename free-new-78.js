// Free-response questions for guides added after the first library (batch 78: mathematics, undergraduate, Multivariable and vector calculus, part 2).

(() => {
  Object.assign(FREE_RESPONSE, {
    "greens-theorem-circulation-flux-area-formula-regions-with-holes": [
      fr(
        "(a) State Green's theorem in circulation form and the orientation it requires. (b) Verify it for $\\mathbf F=(-y,x)$ on the unit disk. (c) Explain why interior edges cancel.",
        "**(a)** $\\oint_CP\\,dx+Q\\,dy=\\iint_D(Q_x-P_y)\\,dA$ with $C$ the boundary of $D$ traversed counterclockwise (region on the left).",
        "**(b)** Line integral: $\\int_0^{2\\pi}(\\sin^2t+\\cos^2t)\\,dt=2\\pi$. Double integral: $Q_x-P_y=2$, so $2\\cdot\\pi=2\\pi$.",
        "**(c)** Each tiny loop has circulation $(Q_x-P_y)\\,dA$. A shared edge between neighbouring loops is traversed in opposite directions, so its contributions cancel; only the outer boundary remains.",
      ),
      fr(
        "(a) Compute $\\oint(xy)\\,dx+x^2\\,dy$ around the unit square both ways. (b) Use $\\frac12\\oint x\\,dy-y\\,dx$ to find the area of the ellipse $(a\\cos t,b\\sin t)$. (c) Why does Green's theorem fail for $\\frac{(-y,x)}{x^2+y^2}$ around the unit circle?",
        "**(a)** Double integral: $Q_x-P_y=2x-x=x$, so $\\iint x\\,dA=\\frac12$. Line integral: bottom $0$, right side $1$, top $-\\frac12$, left $0$; total $\\frac12$.",
        "**(b)** $x\\,dy-y\\,dx=ab\\,dt$, so $A=\\frac12\\cdot2\\pi ab=\\pi ab$.",
        "**(c)** The field is undefined at the origin inside the curve. Its $Q_x-P_y=0$ elsewhere, so the double integral would be $0$, yet the circulation is $2\\pi$. The theorem needs a field that is smooth throughout the region.",
      ),
    ],
    "divergence-theorem-stokes-theorem-curl-flux-gauss-law": [
      fr(
        "(a) State the divergence theorem. (b) Verify it for $\\mathbf F=(x,y,z)$ on the unit ball. (c) Verify it for $\\mathbf F=(x^2,y^2,z^2)$ on the unit cube.",
        "**(a)** $\\iint_S\\mathbf F\\cdot\\mathbf n\\,dS=\\iiint_E\\nabla\\cdot\\mathbf F\\,dV$ for a closed surface with outward normal.",
        "**(b)** $\\mathbf F\\cdot\\mathbf n=1$, so the flux is the area $4\\pi$. $\\nabla\\cdot\\mathbf F=3$ and the volume is $\\frac{4\\pi}3$, giving $4\\pi$.",
        "**(c)** $\\nabla\\cdot\\mathbf F=2(x+y+z)$, and $\\iiint=2\\cdot3\\cdot\\frac12=3$. Directly, the faces $x=1$, $y=1$, $z=1$ each give $1$ and the other three give $0$.",
      ),
      fr(
        "(a) State Stokes' theorem and the orientation rule. (b) Verify it for $\\mathbf F=(z,x,y)$ on the triangle with vertices $(1,0,0)$, $(0,1,0)$, $(0,0,1)$. (c) Explain why the flux of $\\frac{\\mathbf r}{|\\mathbf r|^3}$ through any closed surface around the origin is $4\\pi$ even though its divergence is $0$.",
        "**(a)** $\\oint_C\\mathbf F\\cdot d\\mathbf r=\\iint_S(\\nabla\\times\\mathbf F)\\cdot\\mathbf n\\,dS$, with $C$ oriented so that the right-hand thumb points along $\\mathbf n$.",
        "**(b)** The curl is $(1,1,1)$; with $\\mathbf n=\\frac{(1,1,1)}{\\sqrt3}$ and $dS=\\sqrt3\\,dA$ the integrand is $3\\,dA$ over a projected area $\\frac12$, giving $\\frac32$. The three edges each contribute $\\int_0^1(1-t)\\,dt=\\frac12$, total $\\frac32$.",
        "**(c)** The field has divergence $0$ away from the origin, so the flux through a sphere and through any surface around it are equal (the region between has zero divergence). On a sphere of radius $r$ the flux is $\\frac1{r^2}\\cdot4\\pi r^2=4\\pi$. The origin is a point source, which the theorem cannot be applied across.",
      ),
    ],
    "parametric-surfaces-normal-vectors-surface-area-surface-integrals": [
      fr(
        "(a) Explain why a small parameter rectangle $du\\times dv$ has surface area $|\\mathbf r_u\\times\\mathbf r_v|\\,du\\,dv$. (b) Derive the area of a sphere of radius $a$. (c) Find the lateral area of a cylinder of radius $2$ and height $3$.",
        "**(a)** It maps to a parallelogram with sides $\\mathbf r_u\\,du$ and $\\mathbf r_v\\,dv$, whose area is the length of their cross product.",
        "**(b)** $|\\mathbf r_\\varphi\\times\\mathbf r_\\theta|=a^2\\sin\\varphi$, so $A=\\int_0^{2\\pi}\\int_0^\\pi a^2\\sin\\varphi\\,d\\varphi\\,d\\theta=4\\pi a^2$.",
        "**(c)** $|\\mathbf r_\\theta\\times\\mathbf r_z|=a=2$, so $A=2\\cdot2\\pi\\cdot3=12\\pi\\approx37.7$.",
      ),
      fr(
        "(a) Find the area of the paraboloid $z=x^2+y^2$ for $z\\le1$. (b) Find the area of the cone $z=\\sqrt{x^2+y^2}$ for $r\\le1$. (c) Why does the sphere parametrization need $0\\le\\varphi\\le\\pi$, and where does $\\mathbf r_\\varphi\\times\\mathbf r_\\theta$ vanish?",
        "**(a)** $\\sqrt{1+4r^2}$ factor: $A=2\\pi\\int_0^1\\sqrt{1+4r^2}\\,r\\,dr=\\frac\\pi6(5\\sqrt5-1)\\approx5.330$.",
        "**(b)** $f_x^2+f_y^2=1$, so the factor is $\\sqrt2$ and $A=\\sqrt2\\,\\pi\\approx4.443$.",
        "**(c)** With $\\varphi$ up to $2\\pi$ the sphere would be covered twice. The cross product has length $a^2\\sin\\varphi$, which is $0$ at the poles $\\varphi=0,\\pi$ (singular points of the parametrization).",
      ),
    ],
  });
})();
