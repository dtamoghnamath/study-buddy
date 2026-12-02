// Free-response questions for guides added after the first library (batch 89: mathematics, undergraduate, Geometry).

(() => {
  Object.assign(FREE_RESPONSE, {
    "euclidean-spherical-hyperbolic-geometry-parallel-postulate-angle-sum-poincare-disk": [
      fr(
        "(a) State the parallel postulate in Playfair's form and its relation to the angle sum of a triangle. (b) Find the area and angle sum of a spherical triangle with three right angles. (c) Compute the great-circle distance between two equator points $90^\\circ$ apart on the Earth.",
        "**(a)** Through a point not on a line there is exactly one parallel to it; this is equivalent to every triangle having angle sum $180^\\circ$.",
        "**(b)** The angle sum is $270^\\circ$, the excess is $\\frac\\pi2$, and the area is $R^2\\cdot\\frac\\pi2=\\frac{4\\pi R^2}8$, one eighth of the sphere.",
        "**(c)** $R\\cdot\\frac\\pi2=6371\\times1.5708\\approx10{,}007$ km.",
      ),
      fr(
        "(a) Describe the Poincare disk model and compute the distance from the centre to the point at radius $0.5$. (b) Why is the area of a hyperbolic triangle always less than $\\pi$? (c) How do the circumference and area of a hyperbolic circle grow?",
        "**(a)** Points are inside the unit disk; lines are diameters and circular arcs meeting the boundary at right angles. $d(0,r)=\\ln\\frac{1+r}{1-r}$, so $d(0,0.5)=\\ln3\\approx1.0986$.",
        "**(b)** The area equals the angle defect $\\pi-(\\alpha+\\beta+\\gamma)$ (curvature $-1$), which is less than $\\pi$ since the angles are positive; an ideal triangle with all angles $0$ attains exactly $\\pi$.",
        "**(c)** Circumference $2\\pi\\sinh r$ and area $2\\pi(\\cosh r-1)$, both growing like $\\pi e^r$ (exponentially), unlike the Euclidean $2\\pi r$ and $\\pi r^2$.",
      ),
    ],
    "space-curves-arc-length-curvature-torsion-frenet-serret-osculating-circle": [
      fr(
        "(a) Give the formulas for arc length and curvature of a space curve. (b) Find the length of $y=x^2$ from $0$ to $1$ and its curvature at the vertex. (c) Find the curvature of an ellipse $(3\\cos t,2\\sin t)$ at $(3,0)$ and $(0,2)$.",
        "**(a)** $s=\\int|\\mathbf r'|\\,dt$ and $\\kappa=\\frac{|\\mathbf r'\\times\\mathbf r''|}{|\\mathbf r'|^3}$.",
        "**(b)** $L=\\frac{\\sqrt5}2+\\frac14\\ln(2+\\sqrt5)=1.4789$; $\\kappa=\\frac{f''}{(1+f'^2)^{3/2}}=2$ at $x=0$.",
        "**(c)** $\\kappa=\\frac{ab}{(a^2\\sin^2t+b^2\\cos^2t)^{3/2}}$: $\\frac a{b^2}=0.75$ at $(3,0)$ and $\\frac b{a^2}=0.222$ at $(0,2)$.",
      ),
      fr(
        "(a) State the Frenet-Serret equations. (b) Compute the curvature and torsion of the helix $(\\cos t,\\sin t,t)$. (c) What do curvature and torsion determine?",
        "**(a)** $\\mathbf T'=\\kappa\\mathbf N$, $\\mathbf N'=-\\kappa\\mathbf T+\\tau\\mathbf B$, $\\mathbf B'=-\\tau\\mathbf N$ (derivatives with respect to arc length).",
        "**(b)** $\\mathbf r'\\times\\mathbf r''=(\\sin t,-\\cos t,1)$ of length $\\sqrt2$, $|\\mathbf r'|^3=2\\sqrt2$, so $\\kappa=\\frac12$; $(\\mathbf r'\\times\\mathbf r'')\\cdot\\mathbf r'''=1$ gives $\\tau=\\frac12$.",
        "**(c)** A space curve (with $\\kappa>0$) up to a rigid motion; curvature alone determines a plane curve.",
      ),
    ],
    "surfaces-first-fundamental-form-gaussian-mean-curvature-theorema-egregium-gauss-bonnet": [
      fr(
        "(a) Define the first fundamental form and the area element and compute them for a sphere. (b) Define Gaussian and mean curvature. (c) Give $K$ and $H$ for a sphere, cylinder and the saddle $z=xy$ at the origin.",
        "**(a)** $E=\\mathbf r_u\\cdot\\mathbf r_u$, $F=\\mathbf r_u\\cdot\\mathbf r_v$, $G=\\mathbf r_v\\cdot\\mathbf r_v$, $dA=\\sqrt{EG-F^2}\\,du\\,dv$. For the sphere $E=R^2$, $F=0$, $G=R^2\\sin^2\\varphi$, $dA=R^2\\sin\\varphi\\,d\\varphi\\,d\\theta$.",
        "**(b)** $K=\\kappa_1\\kappa_2$ and $H=\\frac{\\kappa_1+\\kappa_2}2$ for the principal curvatures.",
        "**(c)** Sphere: $K=\\frac1{R^2}$, $H=\\frac1R$. Cylinder: $K=0$, $H=\\frac1{2R}$. Saddle at the origin: $K=-1$, $H=0$.",
      ),
      fr(
        "(a) State the Theorema Egregium and explain why a flat map of the sphere must distort. (b) State Gauss-Bonnet and verify it for the sphere. (c) Show the torus has total curvature $0$.",
        "**(a)** $K$ is determined by the first fundamental form, so it is preserved by bending without stretching. The sphere has $K=\\frac1{R^2}$ and the plane $0$, so no distance-preserving map exists.",
        "**(b)** For a closed surface $\\iint K\\,dA=2\\pi\\chi$. For the sphere $\\frac1{R^2}\\cdot4\\pi R^2=4\\pi=2\\pi\\cdot2$.",
        "**(c)** With $K=\\frac{\\cos\\theta}{r(R+r\\cos\\theta)}$ and $dA=r(R+r\\cos\\theta)\\,d\\theta\\,d\\phi$: $\\iint K\\,dA=\\iint\\cos\\theta\\,d\\theta\\,d\\phi=0=2\\pi\\chi$ for $\\chi=0$.",
      ),
    ],
    "projective-geometry-homogeneous-coordinates-points-at-infinity-duality-cross-ratio-homographies": [
      fr(
        "(a) Explain homogeneous coordinates and points at infinity. (b) Find where the lines $x+y=1$ and $x+y=3$ meet in the projective plane. (c) State the duality principle.",
        "**(a)** $(x,y)\\leftrightarrow[x:y:1]$, with $[x:y:z]=[\\lambda x:\\lambda y:\\lambda z]$; points with $z=0$ are points at infinity (directions).",
        "**(b)** The lines are $(1,1,-1)$ and $(1,1,-3)$; their cross product is $(-2,2,0)$, the point $[-1:1:0]$ at infinity.",
        "**(c)** Interchanging 'point' and 'line' (and 'lies on' with 'passes through') turns every theorem into another theorem, because $ax+by+cz=0$ is symmetric in the two triples.",
      ),
      fr(
        "(a) Define the cross-ratio and compute $(0,1;2,3)$. (b) Verify its invariance under $x\\mapsto\\frac{2x+1}{x+3}$. (c) What does the homography $H=\\begin{pmatrix}1&0&0\\\\0&1&0\\\\1&0&1\\end{pmatrix}$ do to the line $x=-1$?",
        "**(a)** $(a,b;c,d)=\\frac{(c-a)(d-b)}{(c-b)(d-a)}$, so $(0,1;2,3)=\\frac{2\\cdot2}{1\\cdot3}=\\frac43$.",
        "**(b)** The images are $\\frac13,\\frac34,1,\\frac76$ and $\\frac{(\\frac23)(\\frac5{12})}{(\\frac14)(\\frac56)}=\\frac43$.",
        "**(c)** $[x:y:1]\\mapsto[x:y:x+1]$, so points $(-1,y)$ go to $[-1:y:0]$: the line $x=-1$ is sent to the line at infinity.",
      ),
    ],
    "convex-sets-hulls-separation-caratheodory-helly-extreme-points-polytopes": [
      fr(
        "(a) Define convex sets and convex hulls. (b) Write $(1,1)$ as a convex combination of $(0,0),(4,0),(0,3)$. (c) Why is $(3,3)$ not in that triangle's hull?",
        "**(a)** $C$ is convex if it contains every segment between two of its points; the hull is the smallest convex set containing a set, equal to all convex combinations of its points.",
        "**(b)** $(1,1)=\\frac5{12}(0,0)+\\frac14(4,0)+\\frac13(0,3)$.",
        "**(c)** It would need $\\lambda_2=\\frac34$, $\\lambda_3=1$ and so $\\lambda_1=-\\frac34<0$; equivalently $3x+4y=21>12$.",
      ),
      fr(
        "(a) State and illustrate the separating hyperplane theorem. (b) State Caratheodory's and Helly's theorems in the plane. (c) Compute the area of the hull of $(0,0),(4,0),(0,3),(2,2)$ and of the parallel body of $[0,2]^2$ at distance $1$.",
        "**(a)** A point outside a closed convex set can be strictly separated from it by a hyperplane. For the triangle $(0,0),(4,0),(0,3)$ and $(3,3)$, the line $3x+4y=15$ separates them since $3x+4y\\le12$ on the triangle and equals $21$ at the point.",
        "**(b)** Caratheodory: every point of the hull is a combination of at most $3$ points. Helly: if every $3$ of a family of convex sets meet, all of them meet.",
        "**(c)** The hull has area $7$ (shoelace). The parallel body has area $4+8\\cdot1+\\pi=15.14$ by Steiner's formula.",
      ),
    ],
  });
})();
