// Free-response questions for guides added after the first library (batch 73: mathematics, high school, trigonometry and precalculus completion).

(() => {
  Object.assign(FREE_RESPONSE, {
    "polar-coordinates-conversion-polar-curves": [
      fr(
        "(a) Convert $(4,\\frac\\pi3)$ to rectangular coordinates. (b) Convert $(-3,3)$ to polar coordinates and explain the quadrant check. (c) Show $(-2,\\frac\\pi6)$ and $(2,\\frac{7\\pi}6)$ are the same point. (d) Convert $x^2+y^2=2y$ to polar form.",
        "**(a)** $x=4\\cos60^\\circ=2$, $y=4\\sin60^\\circ=2\\sqrt3\\approx3.46$.",
        "**(b)** $r=\\sqrt{18}=3\\sqrt2$; $\\tan^{-1}(-1)=-45^\\circ$ points into quadrant IV, but $(-3,3)$ is in quadrant II, so $\\theta=135^\\circ=\\frac{3\\pi}4$.",
        "**(c)** A negative $r$ means going backwards along the ray, equivalent to turning $\\pi$ more and going forwards: $(2,\\frac\\pi6+\\pi)$. Both are $(-\\sqrt3,-1)$.",
        "**(d)** $r^2=2r\\sin\\theta$, so $r=2\\sin\\theta$ (circle of radius $1$ centered at $(0,1)$).",
      ),
      fr(
        "(a) Describe the graphs of $r=2$, $\\theta=\\frac\\pi4$ and $r=2\\cos\\theta$. (b) Tabulate $r=1+\\cos\\theta$ at $0,\\frac\\pi2,\\pi,\\frac{3\\pi}2$ and describe the curve. (c) How many petals does $r=\\cos2\\theta$ have? (d) Why is polar form convenient for orbits and radar?",
        "**(a)** A circle of radius $2$ about the pole; a line through the pole at $45^\\circ$; a circle of radius $1$ centered at $(1,0)$ (since $x^2+y^2=2x$).",
        "**(b)** $r=2,1,0,1$: a heart-shaped cardioid with a cusp at the pole, symmetric about the polar axis.",
        "**(c)** $4$ (for $r=\\cos n\\theta$, even $n$ gives $2n$ petals).",
        "**(d)** Those situations are organized around a center, so distance and direction are the natural measurements, and the equations become simple.",
      ),
    ],
    "vectors-in-the-plane-components-dot-product-projection": [
      fr(
        "For $\\mathbf u=\\langle3,4\\rangle$ and $\\mathbf v=\\langle1,-2\\rangle$: (a) find $\\mathbf u+\\mathbf v$, $2\\mathbf u-\\mathbf v$ and $|\\mathbf u|$. (b) Find $\\mathbf u\\cdot\\mathbf v$ and the angle between them. (c) Find the projection of $\\mathbf u$ onto $\\mathbf v$. (d) Find a vector perpendicular to $\\mathbf u$.",
        "**(a)** $\\langle4,2\\rangle$; $\\langle5,10\\rangle$; $5$.",
        "**(b)** $3-8=-5$; $\\cos\\theta=\\frac{-5}{5\\sqrt5}=-\\frac1{\\sqrt5}$, $\\theta\\approx116.6^\\circ$.",
        "**(c)** $\\frac{-5}5\\langle1,-2\\rangle=\\langle-1,2\\rangle$.",
        "**(d)** $\\langle-4,3\\rangle$, since $\\langle3,4\\rangle\\cdot\\langle-4,3\\rangle=0$.",
      ),
      fr(
        "(a) A plane flies $100$ mph east in a $30$ mph north wind: find the resultant speed and direction. (b) Find the components of a vector of length $10$ at $30^\\circ$. (c) Find the work done by $\\mathbf F=\\langle3,4\\rangle$ over $\\mathbf d=\\langle5,0\\rangle$. (d) Why does the component formula for the dot product equal $|\\mathbf u||\\mathbf v|\\cos\\theta$?",
        "**(a)** $\\sqrt{10000+900}\\approx104.4$ mph at $\\tan^{-1}0.3\\approx16.7^\\circ$ north of east.",
        "**(b)** $\\langle5\\sqrt3,5\\rangle\\approx\\langle8.66,5\\rangle$.",
        "**(c)** $\\mathbf F\\cdot\\mathbf d=15$.",
        "**(d)** Compare the law of cosines for the triangle with sides $\\mathbf u,\\mathbf v,\\mathbf u-\\mathbf v$ with the expansion of $|\\mathbf u-\\mathbf v|^2$ in components; the cross terms give $u_1v_1+u_2v_2=|\\mathbf u||\\mathbf v|\\cos\\theta$.",
      ),
    ],
    "matrices-first-look-arithmetic-determinants-transformations": [
      fr(
        "For $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$ and $B=\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$: (a) compute $A+B$, $AB$ and $BA$. (b) What does this show? (c) Find $\\det A$ and $A^{-1}$ and verify one entry of $AA^{-1}$.",
        "**(a)** $A+B=\\begin{pmatrix}1&3\\\\4&4\\end{pmatrix}$; $AB=\\begin{pmatrix}2&1\\\\4&3\\end{pmatrix}$; $BA=\\begin{pmatrix}3&4\\\\1&2\\end{pmatrix}$.",
        "**(b)** Matrix multiplication is not commutative: $AB\\neq BA$.",
        "**(c)** $\\det A=4-6=-2$; $A^{-1}=\\begin{pmatrix}-2&1\\\\1.5&-0.5\\end{pmatrix}$; entry $(1,1)$ of $AA^{-1}$ is $1\\cdot(-2)+2\\cdot1.5=1$.",
      ),
      fr(
        "(a) Solve $2x+y=5$, $x+3y=10$ with an inverse matrix. (b) Why does $\\begin{pmatrix}2&4\\\\1&2\\end{pmatrix}$ have no inverse? (c) What does the determinant of $\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$ tell you geometrically? (d) What does $\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}$ do to $\\langle3,2\\rangle$?",
        "**(a)** $\\det=5$; $\\mathbf x=\\frac15\\begin{pmatrix}3&-1\\\\-1&2\\end{pmatrix}\\begin{pmatrix}5\\\\10\\end{pmatrix}=\\begin{pmatrix}1\\\\3\\end{pmatrix}$. Check $2+3=5$, $1+9=10$.",
        "**(b)** $\\det=4-4=0$: it squashes the plane onto a line, so different inputs share an output and nothing can undo it.",
        "**(c)** The unit square becomes the parallelogram spanned by $\\langle2,1\\rangle$ and $\\langle1,2\\rangle$ with area $3$, so areas are multiplied by $3$.",
        "**(d)** It rotates the vector $90^\\circ$ counterclockwise: $\\langle-2,3\\rangle$.",
      ),
    ],
  });
})();
