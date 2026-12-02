// Built-in topics (Mathematics, undergraduate, Multivariable and vector calculus, part 2): Green's theorem;
// the divergence and Stokes' theorems; parametric surfaces.
(() => {
  const { text, line, arrow, circle, poly } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "greens-theorem-circulation-flux-area-formula-regions-with-holes",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Green's Theorem: Circulation, Flux, Area and Regions with Holes",
      keywords: ["greens theorem", "green's theorem circulation and curl", "green's theorem for flux and divergence", "area of a region as a line integral", "area of an ellipse by green's theorem", "green's theorem on the unit square", "positively oriented boundary curve", "green's theorem fails when the region has a hole", "converting a line integral to a double integral", "planimeter area measurement", "scalar curl q sub x minus p sub y", "interior loops cancel"],
      intro: [
        "**Green's theorem** connects two kinds of integrals: a line integral around a closed curve in the plane and a double integral over the region the curve encloses. It says that the total circulation around the boundary equals the sum, over the region, of the tiny local circulation at each point.",
        "In symbols, if $D$ is a region whose boundary $C$ is traversed counterclockwise, $\\oint_CP\\,dx+Q\\,dy=\\iint_D\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)dA$. This often turns a hard line integral into an easy area integral, or the reverse, and it gives a formula for area as a line integral. It is the two-dimensional case of both Stokes' theorem and the divergence theorem, and a higher-dimensional version of the fundamental theorem of calculus.",
        "This guide states the theorem in its circulation and flux forms, shows why it works by cancelling interior loops, uses it to compute areas, and warns what happens when the region has a hole.",
      ],
      key: [
        "**Circulation form.** $\\oint_CP\\,dx+Q\\,dy=\\iint_D\\left(Q_x-P_y\\right)dA$ for a counterclockwise (positively oriented) simple closed curve $C$ bounding $D$, when $P$ and $Q$ have continuous partial derivatives on $D$.",
        "**Flux form.** $\\oint_C\\mathbf F\\cdot\\mathbf n\\,ds=\\iint_D\\nabla\\cdot\\mathbf F\\,dA$ with outward normal $\\mathbf n$. For $\\mathbf F=(x,y)$ on the unit circle, the divergence is $2$, so the flux is $2\\cdot\\pi=2\\pi$, matching $\\mathbf F\\cdot\\mathbf n=1$ times the length $2\\pi$.",
        "**Area formulas.** $A=\\oint x\\,dy=-\\oint y\\,dx=\\frac12\\oint x\\,dy-y\\,dx$. The ellipse $(a\\cos t,b\\sin t)$ gives $\\frac12\\int_0^{2\\pi}ab\\,dt=\\pi ab$. The triangle with vertices $(0,0)$, $(4,0)$, $(0,3)$ gives area $6$.",
        "**Unit square.** For $\\mathbf F=(xy,x^2)$, $Q_x-P_y=2x-x=x$, so $\\oint=\\iint x\\,dA=\\frac12$. Directly: bottom $0$, right side $1$, top $-\\frac12$, left $0$, total $\\frac12$.",
        "**Circulation of a rotation.** For $(-y,x)$, $Q_x-P_y=2$, so the circulation around any region is twice its area; the unit circle gives $2\\pi$.",
        "**Holes.** The field $\\frac{(-y,x)}{x^2+y^2}$ has $Q_x-P_y=0$ everywhere defined, yet its circulation around the origin is $2\\pi$: Green's theorem does not apply to a region containing the singular point unless the inner boundary is included, oriented clockwise.",
      ],
      theory: [
        "**Why it works: cancelling interior loops.** Cut the region into tiny rectangles. Around one rectangle of size $dx\\times dy$ the circulation is, to first order, $\\left(Q_x-P_y\\right)dx\\,dy$: along the bottom and top the $P\\,dx$ terms differ by $-P_y\\,dy\\,dx$, and along the right and left sides the $Q\\,dy$ terms differ by $Q_x\\,dx\\,dy$. When we add the circulations of all the rectangles, every interior edge is traversed twice in opposite directions and cancels. Only the outer boundary survives. So the sum of the local circulations equals the circulation around the boundary. A rigorous proof treats regions that are simple in both the $x$ and $y$ directions by evaluating each integral with the fundamental theorem of calculus, then glues more general regions.",
        "**Orientation and conditions.** The boundary must be traversed with the region on the left (counterclockwise for an outer curve). Reversing the orientation changes the sign. The functions $P$ and $Q$ must have continuous first partial derivatives on the region and its boundary; a point where the field blows up inside breaks the theorem. For a region with holes the boundary consists of the outer curve counterclockwise and each inner curve clockwise, which makes the region lie on the left throughout.",
        "**Two uses: area and conservative fields.** Choosing $P,Q$ with $Q_x-P_y=1$, such as $(0,x)$, $(-y,0)$ or $\\left(-\\frac y2,\\frac x2\\right)$, turns the area into a boundary integral; a surveyor's planimeter and the shoelace formula for polygons are applications. Taking $Q_x=P_y$ shows the circulation of a field with equal cross partials is $0$ around every loop in a region without holes, which proves the test for conservative fields from the line integral guide. The curl $Q_x-P_y$ is the local swirl of the field.",
        "**The flux form and the bigger picture.** Applying the circulation form to the rotated field $(-Q,P)$ gives the flux version: the net outflow through the boundary equals the total divergence inside. Green's theorem is the plane case of Stokes' theorem (for the curl of a field in a flat surface) and the divergence theorem (for the flux). In every such theorem the integral of a derivative over a region equals the integral of the original quantity over the boundary, just as $\\int_a^bf'(x)\\,dx=f(b)-f(a)$.",
      ],
      proofs: [
        "**Rotation field on a disk.** $\\mathbf F=(-y,x)$, $D$ the unit disk. Left side: $\\oint\\mathbf F\\cdot d\\mathbf r=\\int_0^{2\\pi}(\\sin^2t+\\cos^2t)\\,dt=2\\pi$. Right side: $\\iint2\\,dA=2\\pi$. They agree.",
        "**Unit square.** $\\mathbf F=(xy,x^2)$. Bottom ($y=0$, $x:0\\to1$): $P\\,dx=0$. Right ($x=1$, $y:0\\to1$): $Q\\,dy=1^2\\,dy$, giving $1$. Top ($y=1$, $x:1\\to0$): $P\\,dx=x\\,dx$, giving $\\int_1^0x\\,dx=-\\frac12$. Left ($x=0$): $Q=0$. Total $\\frac12$, and $\\iint_0^1\\!\\!\\int_0^1x\\,dy\\,dx=\\frac12$.",
        "**Area of an ellipse.** $x=a\\cos t$, $y=b\\sin t$, $x\\,dy-y\\,dx=ab(\\cos^2t+\\sin^2t)\\,dt=ab\\,dt$. $A=\\frac12\\int_0^{2\\pi}ab\\,dt=\\pi ab$.",
        "**Area of a triangle.** Vertices $(0,0)$, $(4,0)$, $(0,3)$. Edge from $(0,0)$ to $(4,0)$: $x\\,dy-y\\,dx=0$. Edge from $(4,0)$ to $(0,3)$: $\\mathbf r=(4-4t,3t)$, $x\\,dy-y\\,dx=(4-4t)3\\,dt-3t(-4)\\,dt=12\\,dt$, giving $12$. Edge from $(0,3)$ to $(0,0)$: $0$. $A=\\frac12\\cdot12=6=\\frac12\\cdot4\\cdot3$.",
        "**Flux of a radial field.** $\\mathbf F=(x,y)$, the unit disk. $\\mathbf n=(x,y)$, so $\\mathbf F\\cdot\\mathbf n=1$ and the flux is the length $2\\pi$. The divergence is $1+1=2$, and $\\iint_D2\\,dA=2\\pi$.",
        "**The hole.** $\\mathbf F=\\frac{(-y,x)}{x^2+y^2}$ has $Q_x=\\frac{y^2-x^2}{(x^2+y^2)^2}=P_y$, so $Q_x-P_y=0$. The circulation around the unit circle is still $\\int_0^{2\\pi}1\\,dt=2\\pi$, not $0$. Green's theorem fails because $\\mathbf F$ is not defined at the origin inside the curve.",
      ],
      example: [
        "**Surveying and mapping.** A planimeter is a mechanical device that traces a boundary and reports the area inside, a physical line integral. The shoelace formula computes polygon areas from vertex coordinates by the same idea.",
        "**Fluid flow.** The circulation of the velocity around a loop equals the total vorticity inside it, and the net flow out of a region equals the total source strength inside; these facts underlie lift on a wing and conservation of mass.",
        "**Computing.** A hard line integral over a curve such as an ellipse can be traded for an easy double integral of a constant, and a messy area integral can be traded for a quick sum along the boundary.",
      ],
      mistakes: [
        "Using a clockwise curve without changing the sign of the answer.",
        "Applying the theorem when the field is undefined at a point inside the curve, as for the swirl around the origin.",
        "Swapping the order and writing $P_y-Q_x$ instead of $Q_x-P_y$ (a sign error).",
        "Forgetting that Green's theorem needs a closed curve; for an open curve add the missing edges or use another method.",
        "For a region with a hole, integrating only around the outer curve and forgetting the inner boundary, traversed clockwise.",
      ],
      formulas: [
        "$\\oint_CP\\,dx+Q\\,dy=\\iint_D\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)dA$",
        "$\\oint_C\\mathbf F\\cdot\\mathbf n\\,ds=\\iint_D\\nabla\\cdot\\mathbf F\\,dA$",
        "$A=\\frac12\\oint_Cx\\,dy-y\\,dx$",
        "ellipse: $A=\\pi ab$; circulation of $(-y,x)$ is $2A$",
        "outer boundary counterclockwise, inner boundaries clockwise",
      ],
      deep: {
        intro: [
          "**Shoelace formula.** For a polygon with vertices $(x_1,y_1),\\ldots,(x_n,y_n)$ in counterclockwise order, $A=\\frac12\\sum(x_iy_{i+1}-x_{i+1}y_i)$. Each edge contributes $\\frac12\\int x\\,dy-y\\,dx=\\frac12(x_iy_{i+1}-x_{i+1}y_i)$, so the formula is Green's theorem for polygons. For the triangle $(0,0),(4,0),(0,3)$ it gives $\\frac12(0+12+0)=6$.",
          "**Cauchy's theorem preview.** Writing a complex integral $\\oint f\\,dz$ with $f=u+iv$ in terms of real line integrals and applying Green's theorem shows that $\\oint f\\,dz=0$ when the Cauchy-Riemann equations hold, which is the start of complex analysis.",
          "**A point source.** Around the origin the field $\\frac{(x,y)}{x^2+y^2}$ has zero divergence away from the origin, yet its flux through any circle around the origin is $2\\pi$: the divergence is concentrated at the origin like a point source, which Green's theorem cannot see.",
        ],
        key: [
          "**Shoelace:** $A=\\frac12\\sum(x_iy_{i+1}-x_{i+1}y_i)$.",
          "**Complex analysis:** Cauchy's theorem follows from Green's theorem.",
          "**Point sources** are where the divergence theorem needs care.",
        ],
        example: [
          "**Triangle.** Shoelace gives $6$.",
          "**Square of side $2$.** Shoelace on $(0,0),(2,0),(2,2),(0,2)$ gives $4$.",
          "**Radial field.** Flux $2\\pi$ through every circle around the origin.",
        ],
        mistakes: [
          "Listing polygon vertices clockwise and reporting a negative area.",
          "Assuming zero divergence away from the origin means zero flux around it.",
          "Using the shoelace formula for a polygon whose edges cross itself.",
        ],
        formulas: [
          "$A=\\frac12\\left|\\sum(x_iy_{i+1}-x_{i+1}y_i)\\right|$",
          "$\\oint f\\,dz=0$ if $f$ is analytic inside",
          "flux of $\\frac{\\mathbf r}{|\\mathbf r|^2}$ through a circle around $0$ is $2\\pi$",
        ],
      },
      quiz: [
        mc("Basics", "Green's theorem relates", "a line integral around a closed curve to a double integral over the region", ["two line integrals along different curves", "a surface integral to a volume integral", "a derivative to an antiderivative only"], "Boundary circulation equals local circulation inside."),
        mc("Basics", "The boundary in Green's theorem should be traversed", "counterclockwise", ["clockwise", "in either direction", "along the $x$-axis"], "The region lies on the left."),
        mc("Key ideas", "For $\\mathbf F=(-y,x)$ the integrand $Q_x-P_y$ equals", "$2$", ["$0$", "$1$", "$-2$"], "$\\partial_x x-\\partial_y(-y)$."),
        mc("Key ideas", "The area of a region equals", "$\\frac12\\oint x\\,dy-y\\,dx$", ["$\\oint x\\,dx$", "$\\oint y\\,dy$", "$\\oint dx\\,dy$ around the curve"], "$Q_x-P_y=1$."),
        mc("Worked examples", "Around the unit square, $\\oint(xy)\\,dx+x^2\\,dy$ equals", "$\\frac12$", ["$0$", "$1$", "$2$"], "$\\iint x\\,dA$."),
        mc("Worked examples", "The area of the ellipse $x=a\\cos t$, $y=b\\sin t$ is", "$\\pi ab$", ["$\\pi(a+b)$", "$2\\pi ab$", "$\\pi a^2b^2$"], "$\\frac12\\int ab\\,dt$."),
        mc("Worked examples", "The area of the triangle $(0,0)$, $(4,0)$, $(0,3)$ by the boundary formula is", "$6$", ["$12$", "$7$", "$3$"], "$\\frac12\\cdot12$.", true),
        mc("Theory and proofs", "Adding the circulations of tiny rectangles, the interior edges", "cancel in pairs", ["double", "become zero length", "become the flux"], "Opposite orientations."),
        mc("Theory and proofs", "The flux form of Green's theorem equates outward flux with", "the integral of the divergence", ["the integral of the curl", "the area", "the circulation"], "The rotated field $(-Q,P)$."),
        mc("Theory and proofs", "Green's theorem is a plane case of", "Stokes' theorem and the divergence theorem", ["only the mean value theorem", "only the chain rule", "the intermediate value theorem"], "Integral of a derivative equals boundary values.", true),
        mc("Common mistakes", "For a clockwise curve, Green's theorem gives", "the negative of the double integral", ["the same value", "zero", "an error"], "The orientation sign flips."),
        mc("Common mistakes", "$\\frac{(-y,x)}{x^2+y^2}$ has $Q_x-P_y=0$ yet circulation $2\\pi$ around $0$ because", "it is not defined at the origin inside the curve", ["the curve is not closed", "$P=Q$", "the area is zero"], "The theorem needs smooth fields inside."),
        mc("Common mistakes", "For an annular region the inner boundary should be traversed", "clockwise", ["counterclockwise", "twice", "not at all"], "Keeps the region on the left.", true),
        mc("Quick reference", "$\\oint P\\,dx+Q\\,dy=$", "$\\iint(Q_x-P_y)\\,dA$", ["$\\iint(P_x+Q_y)\\,dA$", "$\\iint(P_y-Q_x)\\,dA$", "$\\iint PQ\\,dA$"], "Scalar curl."),
        mc("Quick reference", "The circulation of $(-y,x)$ around a region of area $A$ is", "$2A$", ["$A$", "$\\frac A2$", "$0$"], "Constant curl $2$."),
      ],
    },
    {
      id: "divergence-theorem-stokes-theorem-curl-flux-gauss-law",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "The Divergence Theorem and Stokes' Theorem: Flux, Curl and Gauss's Law",
      keywords: ["divergence theorem flux through a closed surface", "stokes theorem surface integral of curl", "gauss's divergence theorem for a cube", "flux of x y z through a sphere", "flux through a surface", "inverse square field flux four pi", "curl of a vector field", "divergence of a vector field", "stokes theorem on a triangle in a plane", "curl of a gradient is zero and divergence of a curl is zero", "fundamental theorem of vector calculus", "orientation of a surface and its boundary"],
      intro: [
        "Two theorems finish vector calculus in three dimensions. The **divergence theorem** says that the total outward flux of a field through a closed surface equals the integral of its **divergence** over the solid inside: $\\iint_S\\mathbf F\\cdot\\mathbf n\\,dS=\\iiint_E\\nabla\\cdot\\mathbf F\\,dV$. **Stokes' theorem** says that the circulation of a field around the boundary curve of a surface equals the flux of its **curl** through the surface: $\\oint_C\\mathbf F\\cdot d\\mathbf r=\\iint_S(\\nabla\\times\\mathbf F)\\cdot\\mathbf n\\,dS$.",
        "Both have the same shape as the fundamental theorem of calculus: an integral of a derivative over a region equals an integral of the original quantity over the region's boundary. They are the engine behind Gauss's law in electricity, Faraday's law, and the conservation laws of fluid flow and heat.",
        "This guide defines divergence and curl, states both theorems with their orientation rules, checks each on explicit examples (a sphere, a cube, a triangle in a plane), and explains the identities curl of a gradient is zero and divergence of a curl is zero.",
      ],
      key: [
        "**Divergence and curl.** For $\\mathbf F=(P,Q,R)$: $\\nabla\\cdot\\mathbf F=P_x+Q_y+R_z$ (the local outflow per unit volume) and $\\nabla\\times\\mathbf F=(R_y-Q_z,\\;P_z-R_x,\\;Q_x-P_y)$ (the local swirl).",
        "**Divergence theorem.** $\\iint_S\\mathbf F\\cdot\\mathbf n\\,dS=\\iiint_E\\nabla\\cdot\\mathbf F\\,dV$ with $S$ the closed boundary of $E$ and $\\mathbf n$ pointing outward.",
        "**Sphere check.** $\\mathbf F=(x,y,z)$ on the unit sphere: $\\mathbf F\\cdot\\mathbf n=1$, so the flux is the surface area $4\\pi$; the divergence is $3$ and the volume is $\\frac{4\\pi}3$, so $3\\cdot\\frac{4\\pi}3=4\\pi$.",
        "**Cube check.** $\\mathbf F=(x^2,y^2,z^2)$ on $[0,1]^3$: $\\nabla\\cdot\\mathbf F=2(x+y+z)$ and $\\iiint=2\\cdot3\\cdot\\frac12=3$. The three faces $x=1$, $y=1$, $z=1$ each carry flux $1$ and the other three faces carry $0$.",
        "**Stokes' theorem.** $\\oint_C\\mathbf F\\cdot d\\mathbf r=\\iint_S(\\nabla\\times\\mathbf F)\\cdot\\mathbf n\\,dS$, with $C$ oriented by the right-hand rule relative to $\\mathbf n$. For $\\mathbf F=(z,x,y)$ the curl is $(1,1,1)$; on the triangle with vertices $(1,0,0)$, $(0,1,0)$, $(0,0,1)$ both sides equal $\\frac32$.",
        "**Two identities.** $\\nabla\\times(\\nabla\\varphi)=\\mathbf0$ and $\\nabla\\cdot(\\nabla\\times\\mathbf F)=0$. Also, the flux of $\\frac{\\mathbf r}{|\\mathbf r|^3}$ through any closed surface around the origin is $4\\pi$ (Gauss's law for a point charge).",
      ],
      theory: [
        "**What divergence and curl measure.** The divergence at a point is the net outflow per unit volume from a tiny box around it: it is positive at a source, negative at a sink, and zero for an incompressible flow. The curl measures the rotation of the field near the point: its direction is the axis about which a tiny paddle wheel would spin fastest, and its magnitude is twice the angular speed. For a rotating fluid with angular velocity $\\boldsymbol\\omega$ the curl of the velocity is $2\\boldsymbol\\omega$; the field $(-y,x,0)$ has curl $(0,0,2)$. A field with zero curl is called **irrotational** and one with zero divergence **incompressible**.",
        "**Why the divergence theorem holds.** Divide the solid into tiny boxes. The flux out of one box is $\\nabla\\cdot\\mathbf F\\,dV$ to first order, since the difference of the flux through opposite faces is the partial derivative times the volume, and the three directions add. When we sum over all the boxes, the flux through every interior face cancels, because it leaves one box and enters its neighbour. Only the flux through the outer surface remains. This is exactly the cancellation idea behind Green's theorem, now in three dimensions, and it is the statement that net flux out is the total of the sources inside.",
        "**Why Stokes' theorem holds, and orientation.** Cover the surface with tiny patches. The circulation around a tiny patch with normal $\\mathbf n$ is $(\\nabla\\times\\mathbf F)\\cdot\\mathbf n\\,dS$, and when we add the patches the circulation along each interior edge cancels, leaving the boundary curve. The orientation rule: curl the fingers of your right hand along the boundary direction and your thumb points along $\\mathbf n$ (or equivalently, walking along $C$ with your head along $\\mathbf n$, the surface is on your left). Green's theorem is the special case of a flat surface in the $xy$-plane with $\\mathbf n=\\mathbf k$.",
        "**The identities and their meaning.** If $\\mathbf F=\\nabla\\varphi$ then its curl is $\\mathbf0$ because mixed partials are equal, so Stokes' theorem gives zero circulation around every loop: this is the line integral test for conservative fields. If $\\mathbf F=\\nabla\\times\\mathbf G$ then $\\nabla\\cdot\\mathbf F=0$, so the flux through every closed surface is $0$; magnetic fields have this form. **Gauss's law:** the field $\\mathbf E=\\frac{\\mathbf r}{|\\mathbf r|^3}$ of a point source has zero divergence away from the origin, yet the flux through a sphere around the origin is $\\mathbf E\\cdot\\mathbf n\\cdot4\\pi r^2=\\frac1{r^2}\\cdot4\\pi r^2=4\\pi$; by the theorem the flux through any closed surface around the origin is also $4\\pi$, because the difference is the integral of a zero divergence over the region between them.",
      ],
      proofs: [
        "**Flux through a sphere.** $\\mathbf F=(x,y,z)$, unit sphere, $\\mathbf n=(x,y,z)$: $\\mathbf F\\cdot\\mathbf n=x^2+y^2+z^2=1$ and the flux is the area $4\\pi$. The theorem: $\\nabla\\cdot\\mathbf F=3$, volume $\\frac{4\\pi}3$, giving $4\\pi$. For radius $a$ both sides are $4\\pi a^2\\cdot a=4\\pi a^3$.",
        "**Flux through a cube.** $\\mathbf F=(x^2,y^2,z^2)$ on $[0,1]^3$. On the face $x=1$: $\\mathbf n=(1,0,0)$, $\\mathbf F\\cdot\\mathbf n=1$ over area $1$, flux $1$. On the face $x=0$: $\\mathbf F\\cdot\\mathbf n=-x^2=0$. By symmetry the total is $3$. Divergence: $\\iiint2(x+y+z)\\,dV=2\\left(\\frac12+\\frac12+\\frac12\\right)=3$.",
        "**Gauss's law.** $\\mathbf E=\\frac{\\mathbf r}{|\\mathbf r|^3}$ has $\\nabla\\cdot\\mathbf E=0$ for $\\mathbf r\\neq0$. On the sphere of radius $r$, $\\mathbf E\\cdot\\mathbf n=\\frac1{r^2}$ and the area is $4\\pi r^2$, so the flux is $4\\pi$ for every $r$; the theorem cannot be applied to the ball directly because $\\mathbf E$ is not defined at the origin.",
        "**Stokes on a flat disk.** $\\mathbf F=(-y,x,0)$, $\\nabla\\times\\mathbf F=(0,0,2)$. The unit disk in the $xy$-plane with $\\mathbf n=\\mathbf k$ gives $\\iint2\\,dS=2\\pi$. The boundary circle gives $\\oint=\\int_0^{2\\pi}(\\sin^2t+\\cos^2t)\\,dt=2\\pi$.",
        "**Stokes on a triangle.** $\\mathbf F=(z,x,y)$ has curl $(1,1,1)$. The plane $x+y+z=1$ has unit normal $\\frac{(1,1,1)}{\\sqrt3}$ and $dS=\\sqrt3\\,dA$, so $(\\nabla\\times\\mathbf F)\\cdot\\mathbf n\\,dS=3\\,dA$; the projection to the $xy$-plane has area $\\frac12$, giving $\\frac32$. The boundary: each of the three edges contributes $\\int_0^1(1-t)\\,dt=\\frac12$ (for instance $\\mathbf r=(1-t,t,0)$, $\\mathbf F\\cdot\\mathbf r'=1-t$), total $\\frac32$.",
        "**The identities.** $\\nabla\\times\\nabla\\varphi=(\\varphi_{zy}-\\varphi_{yz},\\ldots)=\\mathbf0$ since mixed partials agree, and $\\nabla\\cdot(\\nabla\\times\\mathbf F)=(R_{yx}-Q_{zx})+(P_{zy}-R_{xy})+(Q_{xz}-P_{yz})=0$ for the same reason.",
      ],
      example: [
        "**Electricity.** Gauss's law $\\oint\\mathbf E\\cdot d\\mathbf S=\\frac{Q}{\\varepsilon_0}$ is the divergence theorem for the field of charges, and Faraday's law is Stokes' theorem applied to the electric field.",
        "**Fluid flow and heat.** A flow is incompressible when $\\nabla\\cdot\\mathbf v=0$, so the flux through any closed surface is $0$. The conservation of heat or mass in a volume leads, through the divergence theorem, to the continuity equation.",
        "**Gravity.** The flux of the gravitational field through a closed surface is $-4\\pi GM$ times the mass inside, so a uniform spherical shell exerts no force inside it, a result Newton proved with geometry.",
      ],
      mistakes: [
        "Using the divergence theorem on a surface that is not closed, or with an inward-pointing normal.",
        "Applying the theorem across a point where the field is not defined (the origin for the inverse-square field).",
        "Orienting the boundary curve wrongly in Stokes' theorem, which flips the sign.",
        "Confusing divergence (a scalar) with curl (a vector).",
        "Forgetting the factor $dS$ for a tilted surface: $dS=\\sqrt3\\,dA$ for $x+y+z=1$, not $dA$.",
      ],
      formulas: [
        "$\\nabla\\cdot\\mathbf F=P_x+Q_y+R_z$; $\\nabla\\times\\mathbf F=(R_y-Q_z,P_z-R_x,Q_x-P_y)$",
        "$\\iint_S\\mathbf F\\cdot\\mathbf n\\,dS=\\iiint_E\\nabla\\cdot\\mathbf F\\,dV$",
        "$\\oint_C\\mathbf F\\cdot d\\mathbf r=\\iint_S(\\nabla\\times\\mathbf F)\\cdot\\mathbf n\\,dS$",
        "$\\nabla\\times\\nabla\\varphi=\\mathbf0$; $\\nabla\\cdot(\\nabla\\times\\mathbf F)=0$",
        "flux of $\\frac{\\mathbf r}{|\\mathbf r|^3}$ through a closed surface around $0$: $4\\pi$",
      ],
      deep: {
        intro: [
          "**The fundamental theorem of vector calculus.** The theorems $\\int_a^bf'=f(b)-f(a)$, the line integral theorem, Green's, Stokes' and the divergence theorem are all instances of one idea: the integral of a derivative over a region equals the integral over its boundary. In differential forms this is the single formula $\\int_M d\\omega=\\int_{\\partial M}\\omega$.",
          "**The Laplacian.** $\\nabla\\cdot(\\nabla\\varphi)=\\varphi_{xx}+\\varphi_{yy}+\\varphi_{zz}$ is the divergence of the gradient. The divergence theorem turns $\\iiint\\nabla^2\\varphi\\,dV$ into the flux of the gradient through the boundary, which leads to Green's identities and to the heat and wave equations.",
          "**Helmholtz decomposition.** A smooth field decaying at infinity splits uniquely into an irrotational part $\\nabla\\varphi$ and an incompressible part $\\nabla\\times\\mathbf G$; the divergence and curl of the field together determine it.",
        ],
        key: [
          "**All the theorems:** derivative inside equals the quantity on the boundary.",
          "**Laplacian:** $\\nabla^2\\varphi=\\nabla\\cdot\\nabla\\varphi$.",
          "**Helmholtz:** field $=$ gradient part $+$ curl part.",
        ],
        example: [
          "**Harmonic functions.** If $\\nabla^2\\varphi=0$ in a region, the flux of $\\nabla\\varphi$ through its boundary is $0$.",
          "**Heat flow.** The rate of change of heat in a region equals the flux of heat through the boundary.",
          "**A point source.** Delta-function divergence $4\\pi\\delta$ for the field $\\frac{\\mathbf r}{|\\mathbf r|^3}$.",
        ],
        mistakes: [
          "Applying the divergence theorem to a harmonic function and assuming the function itself integrates to zero.",
          "Forgetting that the decomposition requires decay conditions at infinity.",
          "Treating $\\nabla^2$ as a vector rather than a scalar operator.",
        ],
        formulas: [
          "$\\int_Md\\omega=\\int_{\\partial M}\\omega$",
          "$\\nabla^2\\varphi=\\nabla\\cdot\\nabla\\varphi$",
          "$\\mathbf F=\\nabla\\varphi+\\nabla\\times\\mathbf G$",
        ],
      },
      quiz: [
        mc("Basics", "The divergence of $\\mathbf F=(P,Q,R)$ is", "$P_x+Q_y+R_z$", ["$(R_y-Q_z,\\ldots)$", "$PQR$", "$P+Q+R$"], "A scalar."),
        mc("Basics", "The curl of a vector field is", "a vector field", ["a scalar", "a number only", "a surface"], "It has three components."),
        mc("Key ideas", "The divergence theorem equates the flux through a closed surface with", "the integral of the divergence over the solid", ["the integral of the curl over the solid", "the line integral of $\\mathbf F$ over the surface", "the area of the surface"], "Net outflow equals total sources."),
        mc("Key ideas", "The flux of $(x,y,z)$ through the unit sphere is", "$4\\pi$", ["$\\frac{4\\pi}3$", "$12\\pi$", "$\\pi$"], "$3\\cdot\\frac{4\\pi}3$."),
        mc("Worked examples", "The flux of $(x^2,y^2,z^2)$ out of the unit cube is", "$3$", ["$1$", "$6$", "$0$"], "$\\iiint2(x+y+z)\\,dV$."),
        mc("Worked examples", "The curl of $(z,x,y)$ is", "$(1,1,1)$", ["$(0,0,0)$", "$(1,0,1)$", "$(z,x,y)$"], "$R_y-Q_z=1$, etc."),
        mc("Worked examples", "Stokes' theorem on the triangle $(1,0,0),(0,1,0),(0,0,1)$ for $(z,x,y)$ gives", "$\\frac32$", ["$\\frac12$", "$3$", "$\\sqrt3$"], "Three edges of $\\frac12$.", true),
        mc("Theory and proofs", "Stokes' theorem relates the circulation around $C$ to", "the flux of the curl through a surface bounded by $C$", ["the flux of $\\mathbf F$ through $C$", "the divergence inside $C$", "the length of $C$"], "Circulation equals total swirl."),
        mc("Theory and proofs", "$\\nabla\\times(\\nabla\\varphi)$ equals", "$\\mathbf0$", ["$\\nabla^2\\varphi$", "$\\varphi$", "$\\nabla\\varphi$"], "Mixed partials commute."),
        mc("Theory and proofs", "The flux of $\\frac{\\mathbf r}{|\\mathbf r|^3}$ through a closed surface around the origin is", "$4\\pi$", ["$0$", "$2\\pi$", "$\\frac{4\\pi}3$"], "Gauss's law.", true),
        mc("Common mistakes", "The divergence theorem requires the surface to be", "closed, with outward normal", ["open", "flat", "a sphere only"], "It bounds a solid."),
        mc("Common mistakes", "The theorem cannot be applied directly to $\\frac{\\mathbf r}{|\\mathbf r|^3}$ on a ball because", "the field is not defined at the origin", ["its divergence is infinite everywhere", "the ball is not closed", "the flux is zero"], "A point source sits at $0$."),
        mc("Common mistakes", "The surface element for the plane $x+y+z=1$ over a region in the $xy$-plane is", "$\\sqrt3\\,dA$", ["$dA$", "$3\\,dA$", "$\\frac{dA}{\\sqrt3}$"], "$dS=|\\mathbf n|/|n_z|\\,dA$.", true),
        mc("Quick reference", "$\\nabla\\cdot(\\nabla\\times\\mathbf F)$ equals", "$0$", ["$\\mathbf F$", "$\\nabla^2\\mathbf F$", "$1$"], "Mixed partials cancel."),
        mc("Quick reference", "Stokes' theorem on a flat region in the $xy$-plane is", "Green's theorem", ["the divergence theorem", "the chain rule", "Fubini's theorem"], "$\\mathbf n=\\mathbf k$."),
      ],
    },
    {
      id: "parametric-surfaces-normal-vectors-surface-area-surface-integrals",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Parametric Surfaces: Normal Vectors, Surface Area and Surface Integrals",
      keywords: ["parametric surface r of u and v", "normal vector as the cross product of partial derivatives", "surface area integral of the cross product magnitude", "surface area of a sphere by parametrization", "surface area of a paraboloid", "surface area of the graph of a function", "surface area of a torus", "parametrizing a cylinder and a cone", "surface integral of a scalar function", "flux through a parametric surface", "tangent plane to a parametric surface"],
      intro: [
        "A curve in space is described by one parameter: $\\mathbf r(t)$. A **surface** needs two: $\\mathbf r(u,v)=(x(u,v),y(u,v),z(u,v))$ for $(u,v)$ in some parameter region $D$. This is the natural way to describe spheres, cylinders, cones and tori, and it is the setting for surface area, surface integrals and flux.",
        "The key objects are the two tangent vectors $\\mathbf r_u$ and $\\mathbf r_v$, whose cross product $\\mathbf r_u\\times\\mathbf r_v$ is a normal vector to the surface. A small rectangle $du\\times dv$ in the parameter plane maps to a small parallelogram on the surface with area $|\\mathbf r_u\\times\\mathbf r_v|\\,du\\,dv$, so **surface area** is $\\iint_D|\\mathbf r_u\\times\\mathbf r_v|\\,dA$.",
        "This guide shows how to parametrize standard surfaces, derives and uses the area formula for a sphere, a cylinder, a paraboloid and a torus, and sets up surface integrals and flux, the tools that Stokes' and divergence theorems need.",
      ],
      key: [
        "**Tangent vectors and normal.** $\\mathbf r_u=\\frac{\\partial\\mathbf r}{\\partial u}$, $\\mathbf r_v=\\frac{\\partial\\mathbf r}{\\partial v}$, and $\\mathbf N=\\mathbf r_u\\times\\mathbf r_v$ is normal to the surface at each regular point (where $\\mathbf N\\neq\\mathbf0$).",
        "**Surface area.** $A=\\iint_D|\\mathbf r_u\\times\\mathbf r_v|\\,du\\,dv$. For a graph $z=f(x,y)$ this is $\\iint\\sqrt{1+f_x^2+f_y^2}\\,dA$.",
        "**Sphere.** $\\mathbf r=(a\\sin\\varphi\\cos\\theta,a\\sin\\varphi\\sin\\theta,a\\cos\\varphi)$ has $|\\mathbf r_\\varphi\\times\\mathbf r_\\theta|=a^2\\sin\\varphi$ and area $\\int_0^{2\\pi}\\int_0^\\pi a^2\\sin\\varphi\\,d\\varphi\\,d\\theta=4\\pi a^2$.",
        "**Cylinder.** $\\mathbf r=(a\\cos\\theta,a\\sin\\theta,z)$, $0\\le z\\le h$, has $|\\mathbf r_\\theta\\times\\mathbf r_z|=a$ and lateral area $2\\pi ah$. For $a=2$, $h=3$ it is $12\\pi\\approx37.70$.",
        "**Paraboloid and cone.** $z=x^2+y^2$ for $z\\le1$ has area $\\int_0^{2\\pi}\\int_0^1\\sqrt{1+4r^2}\\,r\\,dr\\,d\\theta=\\frac\\pi6(5\\sqrt5-1)\\approx5.330$. The cone $z=\\sqrt{x^2+y^2}$, $r\\le1$, has $\\sqrt2\\,\\pi\\approx4.443$.",
        "**Surface integrals and flux.** $\\iint_Sf\\,dS=\\iint_Df(\\mathbf r(u,v))|\\mathbf r_u\\times\\mathbf r_v|\\,dA$ and the flux of $\\mathbf F$ is $\\iint_D\\mathbf F(\\mathbf r)\\cdot(\\mathbf r_u\\times\\mathbf r_v)\\,dA$ (the sign depends on the orientation chosen).",
      ],
      theory: [
        "**Parametrizing common surfaces.** A plane through $\\mathbf r_0$ spanned by $\\mathbf a$ and $\\mathbf b$ is $\\mathbf r_0+u\\mathbf a+v\\mathbf b$. A graph $z=f(x,y)$ is $(x,y,f(x,y))$. A cylinder uses an angle and a height; a sphere uses two angles; a cone $z=r$ uses $(r\\cos\\theta,r\\sin\\theta,r)$; a torus with tube radius $r$ and center radius $R$ uses $((R+r\\cos\\varphi)\\cos\\theta,(R+r\\cos\\varphi)\\sin\\theta,r\\sin\\varphi)$. Choose parameters that make the region $D$ a rectangle, so that the bounds are constants.",
        "**Why the cross product gives area.** The partial derivatives $\\mathbf r_u$ and $\\mathbf r_v$ are tangent to the grid curves on the surface. A tiny parameter rectangle $[u,u+du]\\times[v,v+dv]$ maps to a tiny parallelogram with sides $\\mathbf r_u\\,du$ and $\\mathbf r_v\\,dv$. The area of a parallelogram spanned by two vectors is the length of their cross product, so $dS=|\\mathbf r_u\\times\\mathbf r_v|\\,du\\,dv$. This is the two-dimensional analogue of $ds=|\\mathbf r'|\\,dt$ for a curve and of the Jacobian for a change of variables. The area does not depend on the parametrization chosen, only on the surface.",
        "**Graphs, tangent planes and orientation.** For $\\mathbf r=(x,y,f)$: $\\mathbf r_x=(1,0,f_x)$, $\\mathbf r_y=(0,1,f_y)$ and $\\mathbf r_x\\times\\mathbf r_y=(-f_x,-f_y,1)$, whose length is $\\sqrt{1+f_x^2+f_y^2}$. The tangent plane at a point is the plane through it with normal $\\mathbf N$. A surface is **orientable** if a continuous choice of unit normal exists (a sphere, a plane); the Möbius strip is the standard non-orientable surface. The direction of $\\mathbf r_u\\times\\mathbf r_v$ gives one orientation, and swapping $u$ and $v$ reverses it.",
        "**Surface integrals and flux.** To integrate a scalar function over a surface, multiply by the area element: mass of a thin shell with density $\\delta$ is $\\iint\\delta\\,dS$. To compute the flux of a vector field, only the component along the normal counts, and $\\mathbf F\\cdot\\mathbf n\\,dS=\\mathbf F\\cdot(\\mathbf r_u\\times\\mathbf r_v)\\,du\\,dv$, so the length of the normal cancels. For a sphere of radius $a$ with outward normal and $\\mathbf F=(x,y,z)$ the flux is $a\\cdot4\\pi a^2=4\\pi a^3$. These integrals are exactly what the divergence and Stokes' theorems evaluate on one side.",
      ],
      proofs: [
        "**Sphere.** $\\mathbf r_\\varphi=(a\\cos\\varphi\\cos\\theta,a\\cos\\varphi\\sin\\theta,-a\\sin\\varphi)$, $\\mathbf r_\\theta=(-a\\sin\\varphi\\sin\\theta,a\\sin\\varphi\\cos\\theta,0)$. Their cross product has length $a^2\\sin\\varphi$ (for $0\\le\\varphi\\le\\pi$), so $A=a^2\\cdot2\\pi\\cdot[-\\cos\\varphi]_0^\\pi=4\\pi a^2$.",
        "**Cylinder.** $\\mathbf r_\\theta=(-a\\sin\\theta,a\\cos\\theta,0)$, $\\mathbf r_z=(0,0,1)$, cross product $(a\\cos\\theta,a\\sin\\theta,0)$ with length $a$. $A=\\int_0^{2\\pi}\\int_0^ha\\,dz\\,d\\theta=2\\pi ah$: a rolled-up rectangle of width $2\\pi a$ and height $h$.",
        "**Paraboloid $z=x^2+y^2$, $z\\le1$.** $f_x=2x$, $f_y=2y$, $\\sqrt{1+4r^2}$. $A=\\int_0^{2\\pi}\\int_0^1\\sqrt{1+4r^2}\\,r\\,dr\\,d\\theta=2\\pi\\cdot\\frac1{12}\\left(5^{3/2}-1\\right)=\\frac\\pi6(5\\sqrt5-1)\\approx5.330$. This exceeds the flat disk area $\\pi$ because the surface is tilted.",
        "**Cone $z=\\sqrt{x^2+y^2}$, $r\\le1$.** $f_x=\\frac xr$, $f_y=\\frac yr$, so $\\sqrt{1+f_x^2+f_y^2}=\\sqrt2$ and $A=\\sqrt2\\cdot\\pi\\approx4.443$, equal to $\\pi rs$ with slant height $s=\\sqrt2$.",
        "**Torus.** With center radius $R$ and tube radius $r$, $|\\mathbf r_\\varphi\\times\\mathbf r_\\theta|=r(R+r\\cos\\varphi)$, so $A=\\int_0^{2\\pi}\\int_0^{2\\pi}r(R+r\\cos\\varphi)\\,d\\varphi\\,d\\theta=4\\pi^2Rr$. For $R=3$, $r=1$ it is $12\\pi^2\\approx118.4$.",
        "**Flux through a sphere.** For $\\mathbf F=(x,y,z)$ on the sphere of radius $a$ with outward normal, $\\mathbf F\\cdot\\mathbf n=a$, so the flux is $a\\cdot4\\pi a^2=4\\pi a^3$, agreeing with the divergence theorem: $3\\cdot\\frac43\\pi a^3$.",
      ],
      example: [
        "**Manufacturing and design.** The amount of metal, paint or glass for a curved shell (a dome, a tank, a lampshade) is its surface area, and the heat lost through a surface depends on that area.",
        "**Physics.** The mass of a thin curved sheet, the flux of an electric field through a surface (Gauss's law) and the flow of a fluid through a membrane are all surface integrals.",
        "**Computer graphics.** Every smooth shape in a 3D model is a parametric surface, and normal vectors $\\mathbf r_u\\times\\mathbf r_v$ are used to compute lighting and shading.",
      ],
      mistakes: [
        "Using the area of the parameter region instead of $|\\mathbf r_u\\times\\mathbf r_v|$ times it.",
        "Taking the wrong parameter range, such as $\\varphi$ from $0$ to $2\\pi$, which covers the sphere twice.",
        "Forgetting to check that the cross product is not zero (the pole of a sphere is a singular point of the parametrization).",
        "Taking $|\\mathbf r_u\\times\\mathbf r_v|$ for a flux integral: for flux use the vector $\\mathbf r_u\\times\\mathbf r_v$ itself, with the correct orientation.",
        "Computing the area of a graph without the square-root factor, giving only the projected area.",
      ],
      formulas: [
        "$A=\\iint_D|\\mathbf r_u\\times\\mathbf r_v|\\,dA$; $\\mathbf N=\\mathbf r_u\\times\\mathbf r_v$",
        "graph: $A=\\iint\\sqrt{1+f_x^2+f_y^2}\\,dA$",
        "$\\iint_Sf\\,dS=\\iint_Df(\\mathbf r)|\\mathbf r_u\\times\\mathbf r_v|\\,dA$; flux $=\\iint_D\\mathbf F\\cdot(\\mathbf r_u\\times\\mathbf r_v)\\,dA$",
        "sphere $4\\pi a^2$; cylinder $2\\pi ah$; cone $\\pi rs$; torus $4\\pi^2Rr$",
        "tangent plane: through the point with normal $\\mathbf r_u\\times\\mathbf r_v$",
      ],
      deep: {
        intro: [
          "**Surfaces of revolution.** Revolving $y=f(x)$ about the $x$-axis is parametrized by $(x,f(x)\\cos\\theta,f(x)\\sin\\theta)$, and $|\\mathbf r_x\\times\\mathbf r_\\theta|=f\\sqrt{1+f'^2}$, giving $S=2\\pi\\int f\\sqrt{1+f'^2}\\,dx$, the formula from the single-variable guide. For $f=\\sqrt{r^2-x^2}$ this gives the sphere's area $4\\pi r^2$.",
          "**Curvature of surfaces.** A surface is also described by how it bends: the Gaussian curvature of a sphere of radius $a$ is $\\frac1{a^2}$, of a cylinder $0$ (it can be unrolled without stretching), and of a saddle negative. Gauss's remarkable theorem says curvature depends only on distances measured within the surface.",
          "**Parametrizations are not unique.** Two parametrizations of the same surface give the same area, because the Jacobian of the change of parameters cancels between $|\\mathbf r_u\\times\\mathbf r_v|$ and $du\\,dv$. The sphere also has the stereographic and the Mercator parametrizations, each distorting area in a different way.",
        ],
        key: [
          "**Revolution:** $S=2\\pi\\int f\\sqrt{1+f'^2}\\,dx$.",
          "**Gaussian curvature:** $\\frac1{a^2}$ for a sphere, $0$ for a cylinder.",
          "**Reparametrization:** area is independent of the parametrization.",
        ],
        example: [
          "**Sphere by revolution.** $S=2\\pi r\\cdot2r=4\\pi r^2$.",
          "**Map projections.** No flat map preserves both area and shape because the sphere has curvature.",
          "**Unrolling a cylinder.** A paper tube lies flat without stretching.",
        ],
        mistakes: [
          "Assuming two parametrizations give different areas.",
          "Treating a cylinder as curved in the Gaussian sense.",
          "Using the sphere's area formula for a spheroid.",
        ],
        formulas: [
          "$S=2\\pi\\int f\\sqrt{1+f'^2}\\,dx$",
          "Gaussian curvature of a sphere $=\\frac1{a^2}$",
          "area is invariant under reparametrization",
        ],
      },
      quiz: [
        mc("Basics", "A parametric surface needs", "two parameters", ["one parameter", "three parameters", "no parameters"], "$\\mathbf r(u,v)$."),
        mc("Basics", "A normal vector to the surface is", "$\\mathbf r_u\\times\\mathbf r_v$", ["$\\mathbf r_u\\cdot\\mathbf r_v$", "$\\mathbf r_u+\\mathbf r_v$", "$\\mathbf r(u,v)$"], "Perpendicular to both tangent vectors."),
        mc("Key ideas", "Surface area is", "$\\iint_D|\\mathbf r_u\\times\\mathbf r_v|\\,dA$", ["$\\iint_D\\mathbf r_u\\,dA$", "$\\iint_D dA$", "$\\iint_D|\\mathbf r|\\,dA$"], "Area of a small parallelogram."),
        mc("Key ideas", "The area of a sphere of radius $a$ is", "$4\\pi a^2$", ["$\\frac43\\pi a^3$", "$2\\pi a^2$", "$\\pi a^2$"], "$\\int a^2\\sin\\varphi$."),
        mc("Worked examples", "The lateral area of a cylinder of radius $2$ and height $3$ is", "$12\\pi$", ["$6\\pi$", "$24\\pi$", "$4\\pi$"], "$2\\pi ah$."),
        mc("Worked examples", "The area of a graph $z=f(x,y)$ uses the factor", "$\\sqrt{1+f_x^2+f_y^2}$", ["$1+f_x+f_y$", "$f_xf_y$", "$\\sqrt{f_x^2+f_y^2}$"], "The length of $(-f_x,-f_y,1)$."),
        mc("Worked examples", "The area of the cone $z=\\sqrt{x^2+y^2}$ with $r\\le1$ is", "$\\sqrt2\\,\\pi$", ["$\\pi$", "$2\\pi$", "$\\frac{\\pi}{\\sqrt2}$"], "The factor is $\\sqrt2$.", true),
        mc("Theory and proofs", "A small parameter rectangle $du\\times dv$ maps to a parallelogram of area", "$|\\mathbf r_u\\times\\mathbf r_v|\\,du\\,dv$", ["$du\\,dv$", "$|\\mathbf r_u||\\mathbf r_v|$", "$\\mathbf r_u\\cdot\\mathbf r_v$"], "Cross product gives parallelogram area."),
        mc("Theory and proofs", "Swapping $u$ and $v$ in the parametrization", "reverses the orientation of the normal", ["changes the area", "makes the normal zero", "does nothing"], "The cross product changes sign."),
        mc("Theory and proofs", "The area of a surface is", "independent of the parametrization", ["different for each parametrization", "always the parameter area", "zero for a closed surface"], "Jacobians cancel.", true),
        mc("Common mistakes", "Taking $\\varphi$ from $0$ to $2\\pi$ on a sphere", "covers it twice", ["covers it once", "gives a hemisphere", "gives the torus"], "$\\varphi$ ranges over $[0,\\pi]$."),
        mc("Common mistakes", "At the north pole of the standard sphere parametrization $\\mathbf r_\\varphi\\times\\mathbf r_\\theta$ is", "zero", ["maximal", "infinite", "unit"], "$\\sin\\varphi=0$."),
        mc("Common mistakes", "For flux through a surface one integrates", "$\\mathbf F\\cdot(\\mathbf r_u\\times\\mathbf r_v)$", ["$|\\mathbf F|\\,|\\mathbf r_u\\times\\mathbf r_v|$", "$\\mathbf F\\times\\mathbf r_u$", "$\\mathbf F\\cdot\\mathbf r_u$"], "Only the normal component counts.", true),
        mc("Quick reference", "The surface area of a torus with radii $R$ and $r$ is", "$4\\pi^2Rr$", ["$2\\pi^2Rr$", "$4\\pi Rr$", "$\\pi^2R^2r$"], "$\\int\\int r(R+r\\cos\\varphi)$."),
        mc("Quick reference", "The flux of $(x,y,z)$ through a sphere of radius $a$ (outward) is", "$4\\pi a^3$", ["$4\\pi a^2$", "$\\frac43\\pi a^3$", "$0$"], "$\\mathbf F\\cdot\\mathbf n=a$."),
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

  // ---- Green's theorem: interior loops cancel; the unit square contributions. ----
  const loops = (() => {
    const ox = 40; const oy = 30; const w = 36; const n = 4; const m = 3;
    let inner = text(240, 14, "interior edges cancel, only the boundary remains", label("fg-ta", "middle", 12));
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < m; j++) {
        inner += poly([[ox + i * w, oy + j * w], [ox + (i + 1) * w, oy + j * w], [ox + (i + 1) * w, oy + (j + 1) * w], [ox + i * w, oy + (j + 1) * w]], "fg-fill-a");
      }
    }
    inner += line(ox, oy, ox + n * w, oy, "fg-ink") + line(ox + n * w, oy, ox + n * w, oy + m * w, "fg-ink") + line(ox + n * w, oy + m * w, ox, oy + m * w, "fg-ink") + line(ox, oy + m * w, ox, oy, "fg-ink");
    for (let i = 1; i < n; i++) inner += line(ox + i * w, oy, ox + i * w, oy + m * w, "fg-axis");
    for (let j = 1; j < m; j++) inner += line(ox, oy + j * w, ox + n * w, oy + j * w, "fg-axis");
    inner += arrow(ox + 50, oy + m * w, ox + 100, oy + m * w, "fg-b") + arrow(ox + n * w, oy + m * w - 20, ox + n * w, oy + 20, "fg-b");
    inner += arrow(ox + 100, oy, ox + 50, oy, "fg-b") + arrow(ox, oy + 20, ox, oy + m * w - 20, "fg-b");
    inner += text(350, 56, "each small loop:", label("fg-t", "middle", 12)) + text(350, 76, "(Q_x - P_y) dA", label("fg-ta", "middle", 12)) + text(350, 104, "sum over all loops =", label("fg-t", "middle", 12)) + text(350, 124, "circulation on the edge", label("fg-tc", "middle", 12));
    return FG.svg(inner, "A rectangular region divided into small square cells, each with a circulation of Q sub x minus P sub y times its area; the inner edges are traversed twice in opposite directions and cancel, leaving only the outer boundary, traversed counterclockwise", { w: 480, h: 176 });
  })();
  const squareEdges = (() => {
    const ox = 60; const oy = 150; const s = 110;
    const P = (x, y) => [ox + x * s, oy - y * s];
    let inner = text(240, 14, "F = (xy, x^2) around the unit square", label("fg-ta", "middle", 12));
    inner += poly([P(0, 0), P(1, 0), P(1, 1), P(0, 1)], "fg-fill-a");
    inner += arrow(...P(0.3, 0), ...P(0.7, 0), "fg-b") + arrow(...P(1, 0.3), ...P(1, 0.7), "fg-b") + arrow(...P(0.7, 1), ...P(0.3, 1), "fg-b") + arrow(...P(0, 0.7), ...P(0, 0.3), "fg-b");
    inner += text(...P(0.5, -0.12), "bottom: 0", label("fg-t", "middle", 11)) + text(...P(1.08, 0.5), "right: 1", label("fg-tc", "start", 11)) + text(...P(0.5, 1.1), "top: -1/2", label("fg-tb", "middle", 11)) + text(...P(-0.08, 0.5), "left: 0", label("fg-t", "end", 11));
    inner += text(400, 56, "line integral = 0 + 1 - 1/2 + 0", label("fg-t", "middle", 11)) + text(400, 80, "= 1/2", label("fg-tc", "middle", 14)) + text(400, 108, "Q_x - P_y = 2x - x = x", label("fg-t", "middle", 12)) + text(400, 130, "double integral of x = 1/2", label("fg-tc", "middle", 12));
    return FG.svg(inner, "The unit square traversed counterclockwise with the contributions of the four edges for the field F equals x y comma x squared: bottom 0, right 1, top negative one half, left 0, total one half, which matches the double integral of x over the square", { w: 480, h: 176 });
  })();
  FIGURES["greens-theorem-circulation-flux-area-formula-regions-with-holes"] = [
    { section: "Key ideas", caption: "Adding the tiny loops cancels every interior edge and leaves the circulation around the boundary.", svg: loops },
    { section: "Worked examples", caption: "Both sides of Green's theorem equal one half on the unit square.", svg: squareEdges },
  ];

  // ---- Divergence and Stokes: outward flux from a sphere; the triangle with its boundary. ----
  const radialFlux = (() => {
    const cx = 130; const cy = 92; const r = 50;
    let inner = text(240, 14, "F = (x, y, z) flows out of the unit sphere", label("fg-ta", "middle", 12));
    inner += circle(cx, cy, r, "fg-a");
    for (let k = 0; k < 8; k++) {
      const t = (k * Math.PI) / 4 + 0.2;
      inner += arrow(cx + r * Math.cos(t), cy - r * Math.sin(t), cx + (r + 22) * Math.cos(t), cy - (r + 22) * Math.sin(t), "fg-c");
    }
    inner += circle(cx, cy, 3, "fg-solid-a");
    inner += text(350, 52, "div F = 1 + 1 + 1 = 3", label("fg-t", "middle", 12)) + text(350, 76, "volume = 4 pi / 3", label("fg-t", "middle", 12)) + text(350, 100, "flux = 3 . 4 pi / 3", label("fg-t", "middle", 12)) + text(350, 126, "= 4 pi", label("fg-tc", "middle", 14));
    return FG.svg(inner, "A sphere with arrows pointing outward from its surface, representing the field F equals x comma y comma z; its divergence is 3, the volume of the ball is four thirds pi, and the outward flux is 4 pi, equal to the surface area because F dot n is 1", { w: 480, h: 176 });
  })();
  const stokesTriangle = (() => {
    const A = [110, 140]; const B = [230, 120]; const C = [150, 30];
    let inner = text(240, 14, "Stokes: F = (z, x, y) on the triangle x + y + z = 1", label("fg-ta", "middle", 12));
    inner += poly([A, B, C], "fg-fill-a");
    inner += arrow(A[0] + 20, A[1] - 3, B[0] - 20, B[1] + 3, "fg-b") + arrow(B[0] - 14, B[1] - 14, C[0] + 26, C[1] + 18, "fg-b") + arrow(C[0] - 4, C[1] + 26, A[0] + 6, A[1] - 28, "fg-b");
    inner += circle(...A, 4, "fg-solid-a") + circle(...B, 4, "fg-solid-a") + circle(...C, 4, "fg-solid-a");
    inner += text(A[0] - 6, A[1] + 14, "(1,0,0)", label("fg-t", "end", 10)) + text(B[0] + 6, B[1] + 14, "(0,1,0)", label("fg-t", "start", 10)) + text(C[0] + 8, C[1] - 4, "(0,0,1)", label("fg-t", "start", 10));
    inner += text(380, 56, "each edge: 1/2", label("fg-tb", "middle", 12)) + text(380, 76, "circulation = 3/2", label("fg-tc", "middle", 12)) + text(380, 102, "curl F = (1, 1, 1)", label("fg-t", "middle", 12)) + text(380, 122, "flux of curl = 3 . (1/2)", label("fg-t", "middle", 11)) + text(380, 144, "= 3/2", label("fg-tc", "middle", 13));
    return FG.svg(inner, "The triangle with vertices 1 0 0, 0 1 0 and 0 0 1, its boundary traversed once with arrows, each edge contributing one half to the circulation of F equals z comma x comma y, for a total of three halves, which equals the flux of the curl 1 comma 1 comma 1 through the triangle", { w: 480, h: 176 });
  })();
  FIGURES["divergence-theorem-stokes-theorem-curl-flux-gauss-law"] = [
    { section: "Key ideas", caption: "The outward flux through the sphere equals the total divergence inside it.", svg: radialFlux },
    { section: "Worked examples", caption: "The three edge integrals add to the same 3/2 as the flux of the curl through the triangle.", svg: stokesTriangle },
  ];

  // ---- Parametric surfaces: tangent vectors and normal; profile of the paraboloid. ----
  const patch = (() => {
    const ox = 110; const oy = 130;
    let inner = text(240, 14, "tangent vectors r_u and r_v span a tiny parallelogram", label("fg-ta", "middle", 12));
    inner += FG.path(`M30,${oy + 14} Q${ox},${oy - 40} 250,${oy - 14}`, "fg-a");
    inner += poly([[ox, oy], [ox + 70, oy - 12], [ox + 100, oy - 40], [ox + 30, oy - 28]], "fg-fill-a");
    inner += arrow(ox, oy, ox + 70, oy - 12, "fg-b") + arrow(ox, oy, ox + 30, oy - 28, "fg-d") + arrow(ox + 15, oy - 14, ox + 10, oy - 78, "fg-c");
    inner += text(ox + 72, oy - 4, "r_u du", label("fg-tb", "start", 11)) + text(ox - 4, oy - 30, "r_v dv", label("fg-td", "end", 11)) + text(ox + 16, oy - 84, "N = r_u x r_v", label("fg-tc", "start", 11));
    inner += text(390, 56, "dS = |r_u x r_v| du dv", label("fg-t", "middle", 12)) + text(390, 82, "sphere: |N| = a^2 sin(phi)", label("fg-t", "middle", 11)) + text(390, 106, "area = 4 pi a^2", label("fg-tc", "middle", 13));
    return FG.svg(inner, "A curved surface with a small parallelogram on it spanned by the tangent vectors r sub u and r sub v, and the normal vector equal to their cross product pointing out of the surface; the area element is the length of that cross product", { w: 480, h: 176 });
  })();
  const paraboloid = (() => {
    const ox = 130; const oy = 150; const sx = 90; const sy = 110;
    const P = (r, z) => [ox + r * sx, oy - z * sy];
    let inner = text(240, 14, "paraboloid z = x^2 + y^2, z up to 1", label("fg-ta", "middle", 12));
    inner += arrow(ox - 110, oy, ox + 120, oy, "fg-axis") + arrow(ox, oy + 6, ox, oy - 130, "fg-axis");
    inner += FG.path(curve((r) => r * r, -1, 1, P, 60), "fg-a");
    inner += line(...P(-1, 1), ...P(1, 1), "fg-ink", true);
    inner += text(...P(0, 0.55), "tilted surface", label("fg-tm", "middle", 11));
    inner += text(...P(1, -0.12), "r = 1", label("fg-t", "middle", 11));
    inner += text(390, 56, "factor sqrt(1 + 4 r^2)", label("fg-t", "middle", 12)) + text(390, 80, "A = 2 pi integral of", label("fg-t", "middle", 12)) + text(390, 100, "sqrt(1+4r^2) r dr", label("fg-t", "middle", 12)) + text(390, 126, "= (pi/6)(5 sqrt5 - 1)", label("fg-t", "middle", 11)) + text(390, 146, "= 5.330", label("fg-tc", "middle", 14));
    return FG.svg(inner, "A cross-section of the paraboloid z equals x squared plus y squared up to height 1, which is steeper than a flat disk; its surface area is pi over 6 times 5 root 5 minus 1, about 5.330, larger than the flat disk area pi", { w: 480, h: 176 });
  })();
  FIGURES["parametric-surfaces-normal-vectors-surface-area-surface-integrals"] = [
    { section: "Key ideas", caption: "A tiny rectangle in the parameters becomes a parallelogram whose area is the length of the cross product.", svg: patch },
    { section: "Worked examples", caption: "A tilted surface has more area than its flat shadow; the square root factor measures the tilt.", svg: paraboloid },
  ];
})();
