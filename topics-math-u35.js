// Built-in topics (Mathematics, undergraduate, Geometry, part 1): Euclidean and non-Euclidean geometry; space curves and
// curvature; surfaces in space.
(() => {
  const { text, line, arrow, circle, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const curve = (f, a, b, P, steps = 100) => {
    let d = "";
    for (let i = 0; i <= steps; i++) {
      const x = a + ((b - a) * i) / steps;
      const [px, py] = P(x, f(x));
      d += `${i ? "L" : "M"}${px.toFixed(1)},${py.toFixed(1)}`;
    }
    return d;
  };

  TOPICS.push(
    {
      id: "euclidean-spherical-hyperbolic-geometry-parallel-postulate-angle-sum-poincare-disk",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Euclidean, Spherical and Hyperbolic Geometry: The Parallel Postulate, Angle Sums and the Poincare Disk",
      keywords: ["parallel postulate and its negations", "spherical geometry great circles", "hyperbolic geometry poincare disk", "angle sum of a spherical triangle", "triangle area equals angle excess", "euclid's postulates", "euclids postulates", "playfair axiom", "non euclidean geometry models", "geodesics on a sphere", "great circle distance between two points", "hyperbolic triangles have angle sum less than 180 degrees"],
      intro: [
        "Euclid built geometry from five postulates. Four are simple and self-evident; the fifth, the **parallel postulate**, is longer and was suspected for two thousand years of being a consequence of the others. In the nineteenth century Gauss, Bolyai and Lobachevsky showed that it is not: replacing it gives perfectly consistent **non-Euclidean geometries**.",
        "There are three geometries of constant curvature. In **Euclidean** geometry the plane is flat and triangles have angles adding to $180^\\circ$. On a **sphere**, where 'lines' are great circles, there are no parallels and triangle angles add to *more* than $180^\\circ$. In **hyperbolic** geometry there are infinitely many parallels through a point and triangle angles add to *less* than $180^\\circ$.",
        "This guide states the parallel postulate and its equivalents, works out spherical geometry (great circles, angle excess and area, distances), describes hyperbolic geometry through the Poincare disk model, and shows how curvature unifies the three.",
      ],
      key: [
        "**Euclid's postulates.** (1) Two points determine a segment; (2) segments extend indefinitely; (3) circles exist with any centre and radius; (4) all right angles are equal; (5) the parallel postulate. In Playfair's form: through a point not on a line there is **exactly one** line parallel to it.",
        "**What the fifth postulate gives.** It is equivalent to the statement that the angles of every triangle sum to $180^\\circ$ (and to the Pythagorean theorem and similar triangles of different sizes). Euclidean geometry is the geometry where all of these hold.",
        "**Spherical geometry.** On a sphere of radius $R$ the straight lines are great circles. Any two meet (in two antipodal points), so there are **no parallels**. Triangle angles sum to more than $180^\\circ$, and the excess is $\\alpha+\\beta+\\gamma-\\pi=\\frac{\\text{Area}}{R^2}$. A triangle with three right angles (an octant) has angle sum $270^\\circ$ and area $\\frac{4\\pi R^2}8=\\frac{\\pi R^2}2$.",
        "**Another spherical triangle.** The north pole and two equator points $60^\\circ$ apart form a triangle with angles $90^\\circ,90^\\circ,60^\\circ$, sum $240^\\circ$, excess $\\frac\\pi3$, so its area is $\\frac{\\pi R^2}3$: one sixth of a hemisphere.",
        "**Distances on a sphere.** The great-circle distance between points with latitudes $\\varphi_1,\\varphi_2$ and longitude difference $\\Delta\\lambda$ is $R\\arccos\\left(\\sin\\varphi_1\\sin\\varphi_2+\\cos\\varphi_1\\cos\\varphi_2\\cos\\Delta\\lambda\\right)$. Two equator points $90^\\circ$ apart are $\\frac{\\pi R}2$ apart: $10{,}007$ km on the Earth ($R=6371$ km).",
        "**Hyperbolic geometry.** Through a point not on a line there are **infinitely many** parallels. Triangle angles sum to less than $180^\\circ$; the **defect** $\\pi-(\\alpha+\\beta+\\gamma)$ equals the area (for curvature $-1$), so every hyperbolic triangle has area less than $\\pi$, and an ideal triangle (all three vertices at infinity, all angles $0$) has area exactly $\\pi$.",
        "**The Poincare disk.** Points are the points inside the unit disk; lines are diameters and circular arcs meeting the boundary at right angles. Distance: $d(z,w)=\\operatorname{arccosh}\\left(1+\\frac{2|z-w|^2}{(1-|z|^2)(1-|w|^2)}\\right)$. From the centre to a point at radius $r$ it is $\\ln\\frac{1+r}{1-r}$: $1.0986$ for $r=0.5$, $2.944$ for $r=0.9$, $5.293$ for $r=0.99$, and unbounded as $r\\to1$.",
        "**Circles in hyperbolic space.** A hyperbolic circle of radius $r$ has circumference $2\\pi\\sinh r$ and area $2\\pi(\\cosh r-1)$, which grow exponentially: for $r=1$, circumference $7.38$ against Euclidean $6.28$ and area $3.41$ against $3.14$.",
        "**Curvature unifies the three.** The constant curvature $K=0,+\\frac1{R^2},-\\frac1{R^2}$ distinguishes Euclidean, spherical and hyperbolic geometry, and the angle excess of a geodesic triangle is $\\iint K\\,dA$. Models such as the sphere and the Poincare disk show non-Euclidean geometry is as consistent as Euclid's.",
      ],
      theory: [
        "**Why the angle sum is $180^\\circ$ in the plane.** Through a vertex of a triangle draw the line parallel to the opposite side (unique by the fifth postulate). Alternate interior angles are equal, so the three angles of the triangle fit along a straight line at that vertex and add to $180^\\circ$. If more than one parallel exists, or none, the argument breaks.",
        "**Spherical area from lunes.** A lune with angle $\\alpha$ (the region between two great semicircles) has area $2\\alpha R^2$. The three lunes with the triangle's angles $\\alpha,\\beta,\\gamma$ cover the sphere, covering the triangle three times and its antipodal triangle once, so $2R^2(\\alpha+\\beta+\\gamma)=4\\pi R^2+4A$, giving $A=R^2(\\alpha+\\beta+\\gamma-\\pi)$.",
        "**Why a model proves consistency.** The Poincare disk is built inside Euclidean geometry, and each hyperbolic axiom becomes a true statement about disks and circular arcs. So if Euclidean geometry is consistent, hyperbolic geometry is too: the parallel postulate is independent of the other four.",
        "**The disk is conformal.** Angles in the Poincare disk are the Euclidean angles, but lengths are distorted by a factor $\\frac2{1-|z|^2}$ that blows up at the boundary, which is why the boundary is infinitely far away and equal-sized hyperbolic shapes look smaller near the edge.",
      ],
      proofs: [
        "**The octant triangle.** Take the north pole and two equator points $90^\\circ$ apart. Each angle is $90^\\circ$, sum $270^\\circ$, excess $\\frac\\pi2$, so $A=\\frac{\\pi R^2}2$. The three coordinate planes cut the sphere into $8$ congruent triangles, each $\\frac{4\\pi R^2}8$: consistent.",
        "**The pole triangle.** With equator points $60^\\circ$ apart the triangle is a slice of the hemisphere: its angle at the pole is $60^\\circ$, a $\\frac{60}{360}=\\frac16$ fraction of the hemisphere's area $2\\pi R^2$, i.e. $\\frac{\\pi R^2}3$. The excess formula gives $R^2\\left(\\frac\\pi2+\\frac\\pi2+\\frac\\pi3-\\pi\\right)=\\frac{\\pi R^2}3$.",
        "**Great-circle distance.** For $\\varphi_1=\\varphi_2=0$ and $\\Delta\\lambda=90^\\circ$: $R\\arccos(0+1\\cdot1\\cdot0)=R\\cdot\\frac\\pi2=6371\\times1.5708=10{,}007$ km. The straight-line (chord) distance through the Earth is shorter, $R\\sqrt2=9{,}010$ km.",
        "**A Poincare distance.** From $0$ to $0.5$: $\\operatorname{arccosh}\\left(1+\\frac{2(0.25)}{1\\cdot0.75}\\right)=\\operatorname{arccosh}(1.6667)=1.0986=\\ln3$. From $0.5$ to $-0.5$: $\\operatorname{arccosh}\\left(1+\\frac{2\\cdot1}{0.75\\cdot0.75}\\right)=2.197=2\\ln3$, exactly twice, so the points lie on one geodesic through the centre.",
        "**A hyperbolic circle.** For $r=1$: circumference $2\\pi\\sinh1=2\\pi(1.1752)=7.384$ and area $2\\pi(\\cosh1-1)=2\\pi(0.5431)=3.412$. As $r$ grows, both are about $\\pi e^r$, exponential rather than linear or quadratic.",
        "**The ideal triangle.** Letting the three vertices of a hyperbolic triangle go to the boundary sends each angle to $0$, so the defect is $\\pi-0=\\pi$ and the area is $\\pi$, the maximum possible. Three boundary points at $90^\\circ,210^\\circ,330^\\circ$ are joined by three circular arcs, each of radius $\\sqrt3$ centred at distance $2$ from the origin.",
      ],
      example: [
        "**Navigation and aviation.** Flight paths follow great circles, which look curved on a flat map but are the shortest routes on the sphere; the great-circle formula is used in every flight planner.",
        "**Relativity and cosmology.** Space-time in general relativity is curved; the large-scale shape of the universe may be flat, spherical or hyperbolic according to its total energy content, and observers can in principle tell by measuring angle sums of huge triangles.",
        "**Networks and data.** Hyperbolic space is used to embed tree-like hierarchies and social networks, because the exponential growth of circles in the hyperbolic plane matches the exponential growth of a tree.",
      ],
      mistakes: [
        "Assuming the angle sum of a triangle is always $180^\\circ$, regardless of the surface.",
        "Treating a spherical 'line' as a straight line in the plane. Straight lines on a sphere are great circles, and any two meet.",
        "Forgetting the factor $R^2$: the angle excess is $\\frac{\\text{Area}}{R^2}$, so area equals $R^2\\times$ excess.",
        "Reading Poincare-disk lengths from the Euclidean picture; objects near the boundary are enormous.",
        "Confusing independence of the parallel postulate with its being false: Euclidean geometry is still valid, just not the only geometry.",
      ],
      formulas: [
        "spherical triangle: $\\alpha+\\beta+\\gamma-\\pi=\\frac{A}{R^2}$",
        "great circle: $d=R\\arccos(\\sin\\varphi_1\\sin\\varphi_2+\\cos\\varphi_1\\cos\\varphi_2\\cos\\Delta\\lambda)$",
        "hyperbolic triangle: $\\pi-(\\alpha+\\beta+\\gamma)=A$ (for $K=-1$)",
        "Poincare disk: $d(0,r)=\\ln\\frac{1+r}{1-r}$",
        "hyperbolic circle: $C=2\\pi\\sinh r$, $A=2\\pi(\\cosh r-1)$",
      ],
      deep: {
        intro: [
          "**Models of the hyperbolic plane.** Besides the Poincare disk there are the upper half-plane (lines are vertical rays and semicircles centred on the real axis, with metric $\\frac{dx^2+dy^2}{y^2}$) and the Klein disk (lines are straight chords, but angles are distorted). All describe the same geometry, related by isometries.",
          "**Isometries and Moebius transformations.** The orientation-preserving isometries of the upper half-plane are $z\\mapsto\\frac{az+b}{cz+d}$ with real $a,b,c,d$ and $ad-bc=1$. This connects hyperbolic geometry to complex analysis and to the group $SL_2(\\mathbb R)$.",
          "**Elliptic geometry and Riemannian geometry.** Identifying antipodal points of the sphere gives elliptic geometry, where any two lines meet in exactly one point. Riemann's general framework lets curvature vary from point to point, which is the mathematics of general relativity.",
        ],
        key: [
          "**Upper half-plane model:** metric $\\frac{dx^2+dy^2}{y^2}$.",
          "**Isometries** are Moebius maps with real coefficients.",
          "**Elliptic geometry** identifies antipodal points.",
        ],
        example: [
          "**Half-plane distance.** From $i$ to $ie$ the distance is $\\int_1^e\\frac{dy}y=1$.",
          "**Isometry.** $z\\mapsto z+1$ and $z\\mapsto\\frac{-1}z$ are isometries.",
          "**Elliptic lines.** Any two great circles share exactly one point once antipodes are identified.",
        ],
        mistakes: [
          "Using the Euclidean metric in the half-plane model.",
          "Assuming all models give the same picture; they differ in how they show angles and lines.",
          "Confusing elliptic geometry with the geometry of ellipses.",
        ],
        formulas: [
          "$ds^2=\\frac{dx^2+dy^2}{y^2}$",
          "$z\\mapsto\\frac{az+b}{cz+d}$, $a,b,c,d\\in\\mathbb R$, $ad-bc=1$",
          "elliptic: sphere with antipodes identified",
        ],
      },
      quiz: [
        mc("Basics", "Playfair's form of the parallel postulate says that through a point not on a line there is", "exactly one parallel to the line", ["no parallel", "infinitely many parallels", "at least two parallels"], "Euclidean geometry."),
        mc("Basics", "The parallel postulate is equivalent to the angles of a triangle adding to", "$180^\\circ$", ["$360^\\circ$", "less than $180^\\circ$", "more than $180^\\circ$"], "Euclidean triangles."),
        mc("Key ideas", "On a sphere, 'straight lines' are", "great circles", ["small circles", "meridians only", "parallels of latitude"], "They are geodesics."),
        mc("Key ideas", "The angle sum of a spherical triangle is", "more than $180^\\circ$", ["exactly $180^\\circ$", "less than $180^\\circ$", "$0^\\circ$"], "The excess is $\\frac{A}{R^2}$."),
        mc("Worked examples", "A spherical triangle with three right angles has area", "$\\frac{\\pi R^2}2$", ["$\\pi R^2$", "$\\frac{\\pi R^2}4$", "$4\\pi R^2$"], "One eighth of the sphere."),
        mc("Worked examples", "The great-circle distance between two equator points $90^\\circ$ apart on the Earth is about", "$10{,}000$ km", ["$6{,}371$ km", "$20{,}000$ km", "$9{,}010$ km"], "$\\frac{\\pi R}2$."),
        mc("Worked examples", "In the Poincare disk the distance from the centre to $r=0.5$ is", "$\\ln3\\approx1.0986$", ["$0.5$", "$\\ln2$", "$1$"], "$\\ln\\frac{1.5}{0.5}$.", true),
        mc("Theory and proofs", "Spherical triangle area follows from", "the area of lunes: $A=R^2(\\alpha+\\beta+\\gamma-\\pi)$", ["the Pythagorean theorem", "similar triangles", "Heron's formula"], "Three lunes cover the sphere."),
        mc("Theory and proofs", "The Poincare disk model shows that", "hyperbolic geometry is consistent if Euclidean geometry is", ["the parallel postulate is true", "the sphere is flat", "Euclid was wrong"], "It is a model built inside Euclidean geometry."),
        mc("Theory and proofs", "Hyperbolic triangle area equals", "the angle defect $\\pi-(\\alpha+\\beta+\\gamma)$ (for $K=-1$)", ["the angle sum", "$\\frac12bh$", "$\\pi$ always"], "Always less than $\\pi$.", true),
        mc("Common mistakes", "In the Poincare disk lengths near the boundary are", "hugely stretched compared with the picture", ["the same as in the picture", "smaller than in the picture", "zero"], "The boundary is infinitely far away."),
        mc("Common mistakes", "Two lines on a sphere", "always meet (in two antipodal points)", ["never meet", "meet only if parallel", "meet in exactly one point"], "There are no parallels."),
        mc("Common mistakes", "A hyperbolic triangle's angle sum is", "less than $180^\\circ$", ["more than $180^\\circ$", "exactly $180^\\circ$", "at least $360^\\circ$"], "The defect is its area.", true),
        mc("Quick reference", "The three constant-curvature geometries have $K=$", "$0$ (Euclidean), $>0$ (spherical), $<0$ (hyperbolic)", ["all $0$", "all positive", "$1,2,3$"], "Curvature classifies them."),
        mc("Quick reference", "A hyperbolic circle's area grows like", "$\\pi e^r$ (exponentially)", ["$\\pi r^2$", "$2\\pi r$", "$r$"], "$2\\pi(\\cosh r-1)$."),
      ],
    },
    {
      id: "space-curves-arc-length-curvature-torsion-frenet-serret-osculating-circle",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Space Curves: Arc Length, Curvature, Torsion, the Frenet-Serret Frame and the Osculating Circle",
      keywords: ["curvature of a plane curve formula", "curvature of a curve", "torsion of a space curve", "frenet serret frame", "osculating circle and radius of curvature", "curvature of a helix", "unit tangent normal binormal", "reparametrization by arc length", "curvature of an ellipse", "curvature of the graph of a function", "fundamental theorem of space curves", "total curvature of a closed curve"],
      intro: [
        "A curve in the plane or in space can be described by a position vector $\\mathbf r(t)$ that changes with time. Two geometric questions arise: how far have you travelled (**arc length**), and how sharply is the path bending (**curvature**)? In space a curve can also twist out of the plane in which it is bending, and **torsion** measures that.",
        "These quantities do not depend on how fast the curve is traced or on where it sits in space: they are properties of the shape. Together, curvature and torsion form a complete description: they determine the curve up to a rigid motion. Along the curve, three perpendicular unit vectors (tangent, normal, binormal) form the **Frenet-Serret frame**, whose rotation is governed by $\\kappa$ and $\\tau$.",
        "This guide derives the arc length, curvature and torsion formulas, computes them for circles, parabolas, ellipses and helices, introduces the osculating circle, and states the Frenet-Serret equations.",
      ],
      key: [
        "**Velocity, speed, arc length.** For $\\mathbf r(t)$, the velocity is $\\mathbf r'(t)$, the speed $|\\mathbf r'(t)|$, and the arc length from $t=a$ is $s(t)=\\int_a^t|\\mathbf r'(u)|\\,du$. The parabola $y=x^2$ from $x=0$ to $1$ has length $\\frac{\\sqrt5}2+\\frac14\\ln(2+\\sqrt5)=1.4789$.",
        "**Curvature.** With unit tangent $\\mathbf T=\\frac{\\mathbf r'}{|\\mathbf r'|}$, the curvature is $\\kappa=\\left|\\frac{d\\mathbf T}{ds}\\right|=\\frac{|\\mathbf r'\\times\\mathbf r''|}{|\\mathbf r'|^3}$. A straight line has $\\kappa=0$ and a circle of radius $R$ has $\\kappa=\\frac1R$. The radius of curvature is $\\frac1\\kappa$.",
        "**Graphs.** For $y=f(x)$: $\\kappa=\\frac{|f''|}{(1+f'^2)^{3/2}}$. For the parabola $y=x^2$: $\\kappa=\\frac2{(1+4x^2)^{3/2}}$, so $\\kappa=2$ at the vertex (radius $0.5$) and $\\kappa=0.179$ at $x=1$.",
        "**An ellipse.** For $(a\\cos t,b\\sin t)$ with $a=3$, $b=2$: $\\kappa=\\frac{ab}{(a^2\\sin^2t+b^2\\cos^2t)^{3/2}}$. At $(3,0)$, $\\kappa=\\frac a{b^2}=0.75$ (the tightest bend); at $(0,2)$, $\\kappa=\\frac b{a^2}=0.222$ (the flattest).",
        "**The Frenet-Serret frame.** The principal normal $\\mathbf N=\\frac{d\\mathbf T/ds}{|d\\mathbf T/ds|}$ points toward the centre of curvature, and the binormal $\\mathbf B=\\mathbf T\\times\\mathbf N$ completes a right-handed orthonormal frame. The equations are $\\mathbf T'=\\kappa\\mathbf N$, $\\mathbf N'=-\\kappa\\mathbf T+\\tau\\mathbf B$, $\\mathbf B'=-\\tau\\mathbf N$ (derivatives with respect to arc length).",
        "**Torsion.** $\\tau=\\frac{(\\mathbf r'\\times\\mathbf r'')\\cdot\\mathbf r'''}{|\\mathbf r'\\times\\mathbf r''|^2}$ measures how fast the curve twists out of its osculating plane. A plane curve has $\\tau=0$.",
        "**The helix.** For $\\mathbf r(t)=(a\\cos t,a\\sin t,bt)$: $\\kappa=\\frac a{a^2+b^2}$ and $\\tau=\\frac b{a^2+b^2}$, both constant. For $a=b=1$: $\\kappa=\\tau=\\frac12$, and one full turn has length $2\\pi\\sqrt2=8.886$.",
        "**The osculating circle.** The circle of radius $\\frac1\\kappa$ in the osculating plane, centred at $\\mathbf r+\\frac1\\kappa\\mathbf N$, fits the curve to second order. At the vertex of $y=x^2$ it has radius $0.5$ and centre $(0,0.5)$.",
        "**Global facts.** A simple closed plane curve has total curvature $\\int\\kappa\\,ds=2\\pi$ (its tangent turns once). Curvature and torsion, as functions of arc length with $\\kappa>0$, determine a space curve up to a rigid motion (the fundamental theorem of curves).",
      ],
      theory: [
        "**Why the curvature formula holds.** Write $\\mathbf r'=v\\mathbf T$ with $v=|\\mathbf r'|$. Then $\\mathbf r''=v'\\mathbf T+v\\mathbf T'=v'\\mathbf T+v^2\\kappa\\mathbf N$ (since $\\mathbf T'=\\frac{d\\mathbf T}{dt}=v\\kappa\\mathbf N$). So $\\mathbf r'\\times\\mathbf r''=v^3\\kappa\\,\\mathbf T\\times\\mathbf N$, whose length is $v^3\\kappa$, giving $\\kappa=\\frac{|\\mathbf r'\\times\\mathbf r''|}{v^3}$.",
        "**Invariance.** Curvature and torsion do not change under reparametrization (traversing the same curve faster or slower) or under rigid motions (rotations and translations), because they are defined by the rate at which the tangent turns per unit of arc length. Reflections can change the sign of torsion.",
        "**Where the Frenet-Serret equations come from.** $\\mathbf T$ is a unit vector, so $\\mathbf T'\\perp\\mathbf T$, defining $\\kappa$ and $\\mathbf N$. The derivative $\\mathbf N'$ has components along $\\mathbf T$ (equal to $-\\kappa$ by orthogonality of $\\mathbf T,\\mathbf N$) and along $\\mathbf B$ (defining $\\tau$). The frame is orthonormal at all times, so the matrix of derivatives is skew-symmetric, which forces the form above.",
        "**Curvature as turning rate.** For a plane curve with tangent angle $\\theta(s)$, $\\kappa=\\frac{d\\theta}{ds}$ (signed). A closed simple curve's tangent turns by $\\oint\\kappa\\,ds=2\\pi$; this is the turning tangent theorem (Hopf's Umlaufsatz).",
      ],
      proofs: [
        "**Arc length of the parabola.** $\\mathbf r=(x,x^2)$, $|\\mathbf r'|=\\sqrt{1+4x^2}$, so $L=\\int_0^1\\sqrt{1+4x^2}\\,dx=\\left[\\frac x2\\sqrt{1+4x^2}+\\frac14\\ln(2x+\\sqrt{1+4x^2})\\right]_0^1=\\frac{\\sqrt5}2+\\frac14\\ln(2+\\sqrt5)=1.1180+0.3609=1.4789$. A numerical integral confirms $1.47894$.",
        "**A circle has $\\kappa=\\frac1R$.** For $\\mathbf r=R(\\cos t,\\sin t,0)$: $\\mathbf r'=R(-\\sin t,\\cos t,0)$, $\\mathbf r''=-R(\\cos t,\\sin t,0)$, $|\\mathbf r'\\times\\mathbf r''|=R^2$ and $|\\mathbf r'|^3=R^3$, so $\\kappa=\\frac1R$.",
        "**The parabola.** $f=x^2$, $f'=2x$, $f''=2$. At $x=0$, $\\kappa=\\frac{2}{1}=2$. At $x=1$, $\\kappa=\\frac2{5^{3/2}}=\\frac2{11.18}=0.179$. The curve straightens as it climbs.",
        "**The ellipse.** $\\mathbf r'=(-a\\sin t,b\\cos t)$, $\\mathbf r''=(-a\\cos t,-b\\sin t)$, so the cross product magnitude is $ab(\\sin^2t+\\cos^2t)=ab$ and $|\\mathbf r'|^3=(a^2\\sin^2t+b^2\\cos^2t)^{3/2}$. At $t=0$: $\\frac{ab}{b^3}=\\frac a{b^2}=\\frac34$; at $t=\\frac\\pi2$: $\\frac{ab}{a^3}=\\frac b{a^2}=\\frac29$.",
        "**The helix.** With $a=b=1$: $\\mathbf r'=(-\\sin t,\\cos t,1)$, $\\mathbf r''=(-\\cos t,-\\sin t,0)$, $\\mathbf r'''=(\\sin t,-\\cos t,0)$. Then $\\mathbf r'\\times\\mathbf r''=(\\sin t,-\\cos t,1)$, of length $\\sqrt2$, and $|\\mathbf r'|^3=2\\sqrt2$, so $\\kappa=\\frac{\\sqrt2}{2\\sqrt2}=\\frac12$. Also $(\\mathbf r'\\times\\mathbf r'')\\cdot\\mathbf r'''=\\sin^2t+\\cos^2t=1$, so $\\tau=\\frac1{(\\sqrt2)^2}=\\frac12$.",
        "**The osculating circle at the vertex.** The circle $x^2+\\left(y-\\frac12\\right)^2=\\frac14$ has lower branch $y=\\frac12-\\sqrt{\\frac14-x^2}=x^2+x^4+\\cdots$, which agrees with $y=x^2$ through the second-order term and differs only at order $x^4$. A circle of any other radius through the origin would differ at order $x^2$.",
      ],
      example: [
        "**Road and railway design.** Highway and railway curves are designed with gradually changing curvature (clothoid or Euler spirals) so that the lateral acceleration $v^2\\kappa$ on a vehicle changes smoothly rather than jumping.",
        "**Computer graphics and CAD.** Curve and surface design (splines, Bezier curves) is judged by curvature continuity; 'fair' curves minimize the integral of $\\kappa^2$, as a bent elastic rod does.",
        "**Molecules and DNA.** The backbone of a protein or the double helix of DNA is described by curvature and torsion along its path, and the constant-curvature, constant-torsion helix is the basic model.",
      ],
      mistakes: [
        "Using $\\kappa=|\\mathbf r''|$, which is the magnitude of the acceleration, not the curvature, unless the speed is $1$.",
        "Forgetting the cube $|\\mathbf r'|^3$ in the denominator of the curvature formula.",
        "Computing arc length with $\\int|\\mathbf r''|$ or without the square root: the integrand is the speed $|\\mathbf r'|$.",
        "Thinking torsion is nonzero for every curve in space: a planar curve has $\\tau=0$.",
        "Confusing the osculating circle (second-order contact) with any circle through the point.",
      ],
      formulas: [
        "$s=\\int|\\mathbf r'|\\,dt$",
        "$\\kappa=\\frac{|\\mathbf r'\\times\\mathbf r''|}{|\\mathbf r'|^3}$; graph: $\\frac{|f''|}{(1+f'^2)^{3/2}}$",
        "$\\tau=\\frac{(\\mathbf r'\\times\\mathbf r'')\\cdot\\mathbf r'''}{|\\mathbf r'\\times\\mathbf r''|^2}$",
        "$\\mathbf T'=\\kappa\\mathbf N$, $\\mathbf N'=-\\kappa\\mathbf T+\\tau\\mathbf B$, $\\mathbf B'=-\\tau\\mathbf N$",
        "helix $(a\\cos t,a\\sin t,bt)$: $\\kappa=\\frac a{a^2+b^2}$, $\\tau=\\frac b{a^2+b^2}$",
      ],
      deep: {
        intro: [
          "**Evolutes and involutes.** The set of centres of the osculating circles of a curve is its evolute; for an ellipse it is the astroid-like curve with four cusps at the points of extreme curvature. Unwinding a taut string from the evolute traces the original curve (the involute).",
          "**The four vertex theorem.** A simple closed convex plane curve has at least four vertices, points where the curvature has a local maximum or minimum. An ellipse has exactly four (the ends of its axes).",
          "**Signed curvature and rotation index.** For plane curves one can give $\\kappa$ a sign (positive when turning left). The rotation index, $\\frac1{2\\pi}\\oint\\kappa\\,ds$, equals $\\pm1$ for a simple closed curve and counts how many times the tangent winds around, for example $2$ for a figure with a small loop inside.",
        ],
        key: [
          "**Evolute:** locus of centres of curvature.",
          "**Four vertex theorem:** at least four curvature extrema.",
          "**Rotation index** counts tangent turns.",
        ],
        example: [
          "**Ellipse.** Four vertices at $(\\pm3,0)$ and $(0,\\pm2)$.",
          "**Circle.** Every point is a vertex (constant curvature).",
          "**Limacon with a loop.** Rotation index $2$.",
        ],
        mistakes: [
          "Assuming the evolute of a circle is a curve; it degenerates to its centre.",
          "Forgetting convexity in the four vertex theorem hypothesis.",
          "Confusing the rotation index with the number of self-crossings.",
        ],
        formulas: [
          "evolute $=\\mathbf r+\\frac1\\kappa\\mathbf N$",
          "$\\frac1{2\\pi}\\oint\\kappa\\,ds=$ rotation index",
          "at least $4$ vertices for simple closed convex curves",
        ],
      },
      quiz: [
        mc("Basics", "The arc length of $\\mathbf r(t)$ from $a$ to $b$ is", "$\\int_a^b|\\mathbf r'(t)|\\,dt$", ["$\\int|\\mathbf r''|\\,dt$", "$|\\mathbf r(b)-\\mathbf r(a)|$", "$\\int\\mathbf r'\\,dt$"], "Integrate the speed."),
        mc("Basics", "A circle of radius $R$ has curvature", "$\\frac1R$", ["$R$", "$2\\pi R$", "$\\frac1{R^2}$"], "Constant."),
        mc("Key ideas", "The curvature of a space curve is", "$\\frac{|\\mathbf r'\\times\\mathbf r''|}{|\\mathbf r'|^3}$", ["$|\\mathbf r''|$", "$\\frac{|\\mathbf r'|}{|\\mathbf r''|}$", "$|\\mathbf r'\\cdot\\mathbf r''|$"], "Independent of the speed."),
        mc("Key ideas", "The curvature of the parabola $y=x^2$ at its vertex is", "$2$", ["$1$", "$\\frac12$", "$0$"], "$\\frac{f''}{(1+f'^2)^{3/2}}$ at $x=0$."),
        mc("Worked examples", "The ellipse $(3\\cos t,2\\sin t)$ has curvature $0.75$ at", "$(3,0)$", ["$(0,2)$", "$(0,0)$", "every point"], "The end of the long axis bends the most."),
        mc("Worked examples", "The helix $(\\cos t,\\sin t,t)$ has curvature and torsion", "both $\\frac12$", ["both $1$", "$1$ and $0$", "$0$ and $1$"], "$\\frac a{a^2+b^2}$ and $\\frac b{a^2+b^2}$."),
        mc("Worked examples", "One turn of the helix $(\\cos t,\\sin t,t)$ has length", "$2\\pi\\sqrt2\\approx8.886$", ["$2\\pi$", "$4\\pi$", "$\\pi\\sqrt2$"], "Speed $\\sqrt2$ over $2\\pi$.", true),
        mc("Theory and proofs", "Writing $\\mathbf r'=v\\mathbf T$ gives $\\mathbf r'\\times\\mathbf r''=$", "$v^3\\kappa\\,\\mathbf T\\times\\mathbf N$", ["$v\\kappa\\mathbf N$", "$v^2\\mathbf T$", "$0$"], "Since $\\mathbf r''=v'\\mathbf T+v^2\\kappa\\mathbf N$."),
        mc("Theory and proofs", "The Frenet-Serret equation for $\\mathbf T'$ is", "$\\mathbf T'=\\kappa\\mathbf N$", ["$\\mathbf T'=\\tau\\mathbf B$", "$\\mathbf T'=0$", "$\\mathbf T'=\\mathbf N'$"], "With respect to arc length."),
        mc("Theory and proofs", "Curvature and torsion determine a space curve up to", "a rigid motion", ["nothing", "a scaling only", "a reparametrization only"], "The fundamental theorem of curves.", true),
        mc("Common mistakes", "The torsion of a plane curve is", "$0$", ["$\\kappa$", "$1$", "undefined"], "It never leaves the plane."),
        mc("Common mistakes", "$\\kappa=|\\mathbf r''|$ holds only when", "the speed is $1$ (arc length parametrization)", ["always", "the curve is a circle only", "never"], "Otherwise use the cross product."),
        mc("Common mistakes", "The osculating circle at a point has radius", "$\\frac1\\kappa$", ["$\\kappa$", "$\\frac1{\\kappa^2}$", "$2\\pi\\kappa$"], "The radius of curvature.", true),
        mc("Quick reference", "The total curvature of a simple closed plane curve is", "$2\\pi$", ["$0$", "$\\pi$", "$4\\pi$"], "The tangent turns once."),
        mc("Quick reference", "A helix has", "constant curvature and constant torsion", ["zero curvature", "zero torsion", "varying curvature"], "Both are constant."),
      ],
    },
    {
      id: "surfaces-first-fundamental-form-gaussian-mean-curvature-theorema-egregium-gauss-bonnet",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Surfaces in Space: The First Fundamental Form, Gaussian and Mean Curvature, the Theorema Egregium and Gauss-Bonnet",
      keywords: ["first fundamental form of a surface", "gaussian curvature and mean curvature", "principal curvatures of a surface", "theorema egregium", "gauss bonnet theorem", "curvature of a sphere cylinder and saddle", "curvature of a torus", "minimal surfaces zero mean curvature", "developable surfaces and unrolling a cylinder", "intrinsic versus extrinsic geometry of surfaces", "euler characteristic and total curvature"],
      intro: [
        "A surface in space can be measured in two ways. From the **inside**, an ant crawling on it measures lengths and angles along the surface, which is captured by the **first fundamental form**. From the **outside**, we see how the surface bends in the surrounding space, captured by the **curvatures**. The central surprise of the subject is that one of these curvatures can be computed purely from the ant's measurements.",
        "At each point, a surface bends differently in different directions. The extreme bends are the **principal curvatures** $\\kappa_1,\\kappa_2$; their product is the **Gaussian curvature** $K$ and their average the **mean curvature** $H$. Gauss's **Theorema Egregium** (remarkable theorem) says $K$ is intrinsic: it does not change if you bend the surface without stretching. This explains why a flat map of the Earth must distort.",
        "This guide defines the first fundamental form and the area element, computes curvatures of the sphere, cylinder, saddle and torus, states the Theorema Egregium, and proves the Gauss-Bonnet relation between total curvature and topology.",
      ],
      key: [
        "**Parametrized surface.** $\\mathbf r(u,v)$ with tangent vectors $\\mathbf r_u,\\mathbf r_v$, unit normal $\\mathbf n=\\frac{\\mathbf r_u\\times\\mathbf r_v}{|\\mathbf r_u\\times\\mathbf r_v|}$ and area element $dA=|\\mathbf r_u\\times\\mathbf r_v|\\,du\\,dv$.",
        "**First fundamental form.** $E=\\mathbf r_u\\cdot\\mathbf r_u$, $F=\\mathbf r_u\\cdot\\mathbf r_v$, $G=\\mathbf r_v\\cdot\\mathbf r_v$, so that $ds^2=E\\,du^2+2F\\,du\\,dv+G\\,dv^2$ and $dA=\\sqrt{EG-F^2}\\,du\\,dv$. For the sphere of radius $R$ with $\\varphi$ the polar angle: $E=R^2$, $F=0$, $G=R^2\\sin^2\\varphi$, so $dA=R^2\\sin\\varphi\\,d\\varphi\\,d\\theta$ and the total area is $4\\pi R^2$.",
        "**Normal curvature and principal curvatures.** Slicing the surface by a plane containing the normal gives a curve whose curvature is the normal curvature. The maximum and minimum over directions are the principal curvatures $\\kappa_1,\\kappa_2$. Then $K=\\kappa_1\\kappa_2$ and $H=\\frac{\\kappa_1+\\kappa_2}2$.",
        "**Examples.** A sphere of radius $R$: $\\kappa_1=\\kappa_2=\\frac1R$, $K=\\frac1{R^2}$, $H=\\frac1R$. A cylinder of radius $R$: $\\kappa_1=\\frac1R$, $\\kappa_2=0$, so $K=0$, $H=\\frac1{2R}$. A plane: $K=H=0$. The saddle $z=xy$ at the origin: $\\kappa_{1,2}=\\pm1$, $K=-1$, $H=0$.",
        "**Types of points.** $K>0$ (elliptic, dome-like), $K=0$ (parabolic, like a cylinder), $K<0$ (hyperbolic, saddle-like). A torus with radii $R=3$, $r=1$ has $K=\\frac{\\cos\\theta}{r(R+r\\cos\\theta)}$: $+0.25$ on the outer equator, $-0.5$ on the inner equator, and $0$ on top.",
        "**Theorema Egregium.** The Gaussian curvature depends only on $E,F,G$ and their derivatives: it is preserved by isometries, deformations that bend a surface without stretching. A cylinder and a cone have $K=0$ because they unroll onto the plane; a sphere has $K=\\frac1{R^2}\\ne0$, so it cannot be flattened without distortion.",
        "**Geodesics and minimal surfaces.** Geodesics are the locally shortest paths on a surface: great circles on a sphere, straight lines in an unrolled cylinder (helices on the cylinder). Surfaces with $H=0$ are minimal surfaces, the shapes soap films take (the catenoid and the helicoid).",
        "**Gauss-Bonnet.** For a compact surface without boundary, $\\iint K\\,dA=2\\pi\\chi$, where $\\chi$ is the Euler characteristic ($2$ for a sphere, $0$ for a torus, $2-2g$ for $g$ holes). The sphere: $\\frac1{R^2}\\cdot4\\pi R^2=4\\pi=2\\pi\\cdot2$. The torus: $0$, because the positive and negative curvature cancel. For a geodesic triangle, the angle excess is $\\iint K\\,dA$.",
      ],
      theory: [
        "**The second fundamental form.** With $L=\\mathbf r_{uu}\\cdot\\mathbf n$, $M=\\mathbf r_{uv}\\cdot\\mathbf n$, $N=\\mathbf r_{vv}\\cdot\\mathbf n$, the curvatures are $K=\\frac{LN-M^2}{EG-F^2}$ and $H=\\frac{EN-2FM+GL}{2(EG-F^2)}$. The first form measures lengths and angles; the second measures how the surface leaves its tangent plane.",
        "**Why the Egregium is surprising.** The definition of $K$ uses the normal and the second fundamental form, which look extrinsic (they depend on how the surface sits in space). Gauss showed that the combination $LN-M^2$ can be rewritten using only $E,F,G$ and their derivatives. An intrinsic observer, with no knowledge of the surrounding space, can compute $K$ by measuring triangles.",
        "**Consequence for maps.** A map of the sphere onto the plane that preserves distances would be an isometry, forcing equal $K$ at corresponding points; but $K=\\frac1{R^2}$ on the sphere and $0$ on the plane. So every map distorts lengths, angles or areas (Mercator preserves angles, the Lambert projection preserves areas).",
        "**Why Gauss-Bonnet relates geometry to topology.** Locally, the angle excess of a small geodesic triangle is $\\iint K\\,dA$. Cutting a compact surface into triangles, summing the excesses and using the combinatorial count of vertices, edges and faces gives $\\iint K\\,dA=2\\pi\\chi$. The total curvature cannot change under smooth deformations, even though $K$ does at each point.",
      ],
      proofs: [
        "**Area of the sphere.** $\\mathbf r=R(\\sin\\varphi\\cos\\theta,\\sin\\varphi\\sin\\theta,\\cos\\varphi)$. Then $E=R^2$, $G=R^2\\sin^2\\varphi$, $F=0$, so $\\sqrt{EG-F^2}=R^2\\sin\\varphi$ and $A=\\int_0^{2\\pi}\\int_0^\\pi R^2\\sin\\varphi\\,d\\varphi\\,d\\theta=4\\pi R^2$.",
        "**The cylinder is flat.** Parametrize $\\mathbf r(\\theta,z)=(R\\cos\\theta,R\\sin\\theta,z)$: $E=R^2$, $F=0$, $G=1$, constants. The substitution $x=R\\theta$ turns the metric into $dx^2+dz^2$, the plane's metric, so the cylinder is isometric to a region of the plane and $K=0$. Indeed $\\kappa_2=0$ along the vertical lines.",
        "**The saddle.** For $z=xy$ at the origin, $\\mathbf r=(x,y,xy)$ has $E=G=1$, $F=0$ at $(0,0)$ and $L=N=0$, $M=1$, so $K=\\frac{0\\cdot0-1}1=-1$ and $H=\\frac{1\\cdot0-0+1\\cdot0}2=0$. The principal directions are the diagonals, with curvatures $\\pm1$.",
        "**The torus.** With $\\mathbf r=((R+r\\cos\\theta)\\cos\\phi,(R+r\\cos\\theta)\\sin\\phi,r\\sin\\theta)$ the area element is $r(R+r\\cos\\theta)\\,d\\theta\\,d\\phi$ and $K=\\frac{\\cos\\theta}{r(R+r\\cos\\theta)}$. Then $\\iint K\\,dA=\\int_0^{2\\pi}\\int_0^{2\\pi}\\cos\\theta\\,d\\theta\\,d\\phi=0$, matching $2\\pi\\chi=0$: for $R=3,r=1$ the positive curvature on the outside is exactly cancelled by the negative curvature on the inside.",
        "**Gauss-Bonnet for the sphere.** $\\iint K\\,dA=\\frac1{R^2}\\cdot4\\pi R^2=4\\pi=2\\pi\\cdot2$ for every radius, so total curvature does not depend on size.",
        "**The octant triangle.** Its angle excess is $270^\\circ-180^\\circ=90^\\circ=\\frac\\pi2$, and $\\iint K\\,dA=\\frac1{R^2}\\cdot\\frac{\\pi R^2}2=\\frac\\pi2$: the Gauss-Bonnet statement for a geodesic triangle.",
      ],
      example: [
        "**Maps and projections.** Because $K\\ne0$ on the Earth, every flat map distorts something; cartographers choose which property to keep (angles for navigation, areas for statistics).",
        "**Architecture and engineering.** Developable surfaces ($K=0$) such as cylinders and cones can be made from flat sheets without stretching, while domes ($K>0$) and saddle roofs ($K<0$) need stretching, cutting or a doubly-curved structure.",
        "**Physics and biology.** Soap films and cell membranes minimize area subject to constraints (minimal surfaces, $H=0$ for a free film); Gauss-Bonnet constrains the shapes of membranes of given topology.",
      ],
      mistakes: [
        "Believing $K$ depends on how the surface sits in space. It is intrinsic (Theorema Egregium); $H$ is not.",
        "Calling a cylinder curved with $K\\ne0$: its Gaussian curvature is $0$ even though it bends in one direction.",
        "Using $\\iint K\\,dA=2\\pi\\chi$ for a surface with boundary without adding boundary terms.",
        "Confusing mean curvature with Gaussian curvature: a saddle can have $H=0$ with $K<0$.",
        "Forgetting the area factor $\\sqrt{EG-F^2}$ when integrating over a parametrized surface.",
      ],
      formulas: [
        "$dA=\\sqrt{EG-F^2}\\,du\\,dv$, $ds^2=E\\,du^2+2F\\,du\\,dv+G\\,dv^2$",
        "$K=\\kappa_1\\kappa_2=\\frac{LN-M^2}{EG-F^2}$, $H=\\frac{\\kappa_1+\\kappa_2}2$",
        "sphere $K=\\frac1{R^2}$; cylinder $K=0$; saddle $K=-1$",
        "$\\iint K\\,dA=2\\pi\\chi$ (compact, no boundary)",
        "geodesic triangle: angle excess $=\\iint K\\,dA$",
      ],
      deep: {
        intro: [
          "**Riemannian geometry.** The intrinsic point of view is formalized by a Riemannian metric on an abstract manifold, with curvature defined from the metric alone (the Riemann curvature tensor). Surfaces are the two-dimensional case, where all the curvature is the single number $K$.",
          "**Uniformization.** Every compact orientable surface of genus $g\\ge2$ admits a metric of constant curvature $-1$ (a hyperbolic structure), and the sphere and torus have constant curvature metrics $+1$ and $0$. The Gauss-Bonnet theorem forces the sign of the curvature from the topology.",
          "**Mean curvature flow and Willmore energy.** The mean curvature measures the first variation of area: moving a surface along $H\\mathbf n$ decreases its area fastest. The Willmore energy $\\iint H^2\\,dA$ is minimized by round spheres, with value $4\\pi$, and is a measure of how far a surface is from round.",
        ],
        key: [
          "**Riemannian geometry** defines curvature intrinsically.",
          "**Uniformization:** the topology picks the curvature sign.",
          "**Willmore energy** $\\iint H^2\\,dA\\ge4\\pi$.",
        ],
        example: [
          "**Genus $2$.** A double torus has $\\chi=-2$, so $\\iint K\\,dA=-4\\pi$: net negative curvature.",
          "**Sphere energy.** For radius $R$: $\\iint H^2\\,dA=\\frac1{R^2}\\cdot4\\pi R^2=4\\pi$.",
          "**Area decrease.** A sphere under mean curvature flow shrinks to a point.",
        ],
        mistakes: [
          "Expecting every genus-$2$ surface to have $K<0$ at every point (only the total is fixed).",
          "Assuming Willmore energy depends on size (it is scale invariant).",
          "Confusing the Riemann curvature tensor with the Gaussian curvature in higher dimensions.",
        ],
        formulas: [
          "genus $g$: $\\chi=2-2g$, $\\iint K\\,dA=4\\pi(1-g)$",
          "Willmore: $\\iint H^2\\,dA\\ge4\\pi$",
          "mean curvature flow: $\\partial_t\\mathbf r=-H\\mathbf n$",
        ],
      },
      quiz: [
        mc("Basics", "The first fundamental form $E\\,du^2+2F\\,du\\,dv+G\\,dv^2$ measures", "lengths of curves on the surface", ["how the surface bends in space", "its volume", "its colour"], "It encodes the intrinsic metric."),
        mc("Basics", "The Gaussian curvature is", "the product of the principal curvatures $\\kappa_1\\kappa_2$", ["their sum", "their difference", "their quotient"], "$K=\\kappa_1\\kappa_2$."),
        mc("Key ideas", "A sphere of radius $R$ has Gaussian curvature", "$\\frac1{R^2}$", ["$\\frac1R$", "$0$", "$R^2$"], "Both principal curvatures are $\\frac1R$."),
        mc("Key ideas", "A cylinder has Gaussian curvature", "$0$", ["$\\frac1{R^2}$", "$\\frac1R$", "negative"], "$\\kappa_2=0$."),
        mc("Worked examples", "The area element on a sphere is", "$R^2\\sin\\varphi\\,d\\varphi\\,d\\theta$", ["$R\\,d\\varphi\\,d\\theta$", "$\\sin\\varphi\\,d\\varphi$", "$R^2\\,d\\varphi\\,d\\theta$"], "$\\sqrt{EG-F^2}$."),
        mc("Worked examples", "The saddle $z=xy$ at the origin has $K$ equal to", "$-1$", ["$1$", "$0$", "$2$"], "Principal curvatures $\\pm1$."),
        mc("Worked examples", "The torus total curvature $\\iint K\\,dA$ equals", "$0$", ["$4\\pi$", "$2\\pi$", "$-4\\pi$"], "$2\\pi\\chi$ with $\\chi=0$.", true),
        mc("Theory and proofs", "The Theorema Egregium says $K$ is", "intrinsic, determined by the first fundamental form", ["extrinsic", "always zero", "equal to $H$"], "Unchanged by bending without stretching."),
        mc("Theory and proofs", "A distance-preserving flat map of the sphere is impossible because", "$K=\\frac1{R^2}$ on the sphere but $0$ on the plane", ["the sphere is bigger", "$H$ differs", "the sphere has a boundary"], "Isometries preserve $K$."),
        mc("Theory and proofs", "Gauss-Bonnet for a closed surface says $\\iint K\\,dA=$", "$2\\pi\\chi$", ["$4\\pi R^2$", "$\\chi$", "$0$ always"], "$\\chi=2-2g$.", true),
        mc("Common mistakes", "A saddle with $H=0$ has $K$", "negative", ["zero", "positive", "undefined"], "Principal curvatures of opposite signs."),
        mc("Common mistakes", "Which is NOT preserved by bending without stretching?", "mean curvature $H$", ["Gaussian curvature $K$", "lengths of curves", "area"], "Rolling a plane into a cylinder changes $H$ from $0$ to $\\frac1{2R}$."),
        mc("Common mistakes", "When integrating over a parametrized surface you must include", "the factor $\\sqrt{EG-F^2}$", ["nothing", "$E+G$", "$F$ only"], "The area element.", true),
        mc("Quick reference", "A minimal surface has", "$H=0$", ["$K=0$", "$K=1$", "$\\kappa_1=\\kappa_2$"], "Soap films."),
        mc("Quick reference", "The Euler characteristic of a torus is", "$0$", ["$1$", "$2$", "$-2$"], "$2-2g$ with $g=1$."),
      ],
    },
  );

  // ---- Non-Euclidean: the octant triangle on the sphere; the ideal triangle in the Poincare disk. ----
  const octant = (() => {
    const cx = 150; const cy = 96; const R = 62; const f = 0.32;
    let inner = text(240, 14, "a spherical triangle with three right angles", label("fg-ta", "middle", 12));
    inner += circle(cx, cy, R, "fg-a") + FG.ellipse(cx, cy, R, R * f, "fg-ink");
    const pts = [];
    pts.push([cx, cy - R], [cx, cy + R * f]);
    for (let i = 1; i <= 20; i++) { const t = Math.PI / 2 - (i / 20) * (Math.PI / 2); pts.push([cx + R * Math.cos(t) * 1, cy + R * f * Math.sin(t)]); }
    for (let i = 1; i <= 20; i++) { const t = (i / 20) * (Math.PI / 2); pts.push([cx + R * Math.cos(t), cy - R * Math.sin(t)]); }
    inner += FG.poly(pts.slice(0, -1), "fg-fill-b");
    inner += line(cx, cy - R, cx, cy + R * f, "fg-b") + circle(cx, cy - R, 3, "fg-solid-b") + circle(cx, cy + R * f, 3, "fg-solid-b") + circle(cx + R, cy, 3, "fg-solid-b");
    inner += text(cx + 10, cy - R + 14, "90", label("fg-tb", "start", 10)) + text(cx - 6, cy + R * f + 14, "90", label("fg-tb", "end", 10)) + text(cx + R - 4, cy + 14, "90", label("fg-tb", "end", 10));
    inner += text(350, 54, "angle sum 270 degrees", label("fg-tb", "middle", 12)) + text(350, 76, "excess = 90 degrees = pi/2", label("fg-t", "middle", 11)) + text(350, 98, "area = R^2 pi/2", label("fg-t", "middle", 11)) + text(350, 120, "= 1/8 of the sphere", label("fg-tc", "middle", 11)) + text(350, 144, "(Euclid: always 180)", label("fg-tm", "middle", 10));
    return FG.svg(inner, "A sphere with its equator and a triangle bounded by the north pole, a point on the equator in front and a point on the equator at the right edge, with a right angle at every vertex; the angle sum is 270 degrees, the excess of 90 degrees equals pi over 2, and the area is one eighth of the sphere, R squared times pi over 2", { w: 480, h: 176 });
  })();
  const idealTriangle = (() => {
    const cx = 150; const cy = 96; const R = 70;
    let inner = text(240, 14, "the Poincare disk: an ideal triangle", label("fg-ta", "middle", 12));
    inner += circle(cx, cy, R, "fg-a");
    const ang = [90, 210, 330].map((a) => (a * Math.PI) / 180);
    const D = 2; const rho = Math.sqrt(3);
    for (let i = 0; i < 3; i++) {
      const a = ang[i]; const b = ang[i] + (2 * Math.PI) / 3; const phi = (a + b) / 2;
      const C = [D * Math.cos(phi), D * Math.sin(phi)];
      const P0 = [Math.cos(a), Math.sin(a)]; const P1 = [Math.cos(b), Math.sin(b)];
      const t0 = Math.atan2(P0[1] - C[1], P0[0] - C[0]); let t1 = Math.atan2(P1[1] - C[1], P1[0] - C[0]);
      let dt = t1 - t0; while (dt > Math.PI) dt -= 2 * Math.PI; while (dt < -Math.PI) dt += 2 * Math.PI;
      let d = "";
      for (let k = 0; k <= 40; k++) { const t = t0 + (dt * k) / 40; const x = C[0] + rho * Math.cos(t); const y = C[1] + rho * Math.sin(t); d += `${k ? "L" : "M"}${(cx + R * x).toFixed(1)},${(cy - R * y).toFixed(1)}`; }
      inner += FG.path(d, "fg-b");
    }
    ang.forEach((t) => { inner += circle(cx + R * Math.cos(t), cy - R * Math.sin(t), 3.2, "fg-solid-b"); });
    inner += text(350, 54, "all three vertices on", label("fg-t", "middle", 11)) + text(350, 70, "the boundary (infinitely far)", label("fg-t", "middle", 11)) + text(350, 94, "angles 0, 0, 0: sum 0", label("fg-tb", "middle", 12)) + text(350, 116, "defect = pi - 0 = pi", label("fg-tb", "middle", 12)) + text(350, 138, "area = pi (the maximum)", label("fg-tc", "middle", 11));
    return FG.svg(inner, "The Poincare disk with an ideal triangle: three points on the boundary circle joined by circular arcs that meet the boundary at right angles; all three angles are 0 so the angle sum is 0, the defect is pi, and the area is exactly pi, the maximum area of any hyperbolic triangle", { w: 480, h: 176 });
  })();
  FIGURES["euclidean-spherical-hyperbolic-geometry-parallel-postulate-angle-sum-poincare-disk"] = [
    { section: "Key ideas", caption: "On a sphere a triangle can have three right angles, so the angle sum exceeds 180 degrees.", svg: octant },
    { section: "Worked examples", caption: "In the hyperbolic plane triangles are thin: even an ideal triangle with zero angles has finite area.", svg: idealTriangle },
  ];

  // ---- Curves: osculating circles of an ellipse and a parabola. ----
  const osculating = (() => {
    const ox = 150; const oy = 96;
    let inner = text(240, 14, "the ellipse 3 x 2: curvature 0.75 at the end, 0.22 on top", label("fg-ta", "middle", 12));
    inner += arrow(ox - 90, oy, ox + 90, oy, "fg-axis") + arrow(ox, oy + 70, ox, oy - 78, "fg-axis");
    const s = 25;
    let d = ""; for (let i = 0; i <= 120; i++) { const t = (2 * Math.PI * i) / 120; d += `${i ? "L" : "M"}${(ox + 3 * s * Math.cos(t)).toFixed(1)},${(oy - 2 * s * Math.sin(t)).toFixed(1)}`; }
    inner += FG.path(d + "Z", "fg-a");
    inner += circle(ox + (3 - 4 / 3) * s, oy, (4 / 3) * s, "fg-b") + circle(ox + 3 * s, oy, 3, "fg-solid-b");
    inner += text(ox + 3 * s + 6, oy - 8, "kappa 0.75", label("fg-tb", "start", 10)) + text(ox + 3 * s + 6, oy + 6, "radius 1.33", label("fg-tb", "start", 10));
    inner += circle(ox, oy - 2 * s, 3, "fg-solid-c") + text(ox + 6, oy - 2 * s - 6, "kappa 0.22", label("fg-tc", "start", 10)) + text(ox + 6, oy - 2 * s + 8, "radius 4.5", label("fg-tc", "start", 10));
    inner += text(392, 56, "osculating circle:", label("fg-t", "middle", 11)) + text(392, 72, "radius 1/kappa,", label("fg-t", "middle", 11)) + text(392, 88, "touches to 2nd order", label("fg-t", "middle", 11)) + text(392, 114, "tight bend: small circle", label("fg-tb", "middle", 10)) + text(392, 130, "flat part: huge circle", label("fg-tc", "middle", 10));
    return FG.svg(inner, "An ellipse with semi-axes 3 and 2 and the small osculating circle of radius 1.33 at the end of the long axis, where the curvature is 0.75, the highest on the curve; at the top of the ellipse the curvature is only 0.22 and the osculating circle has radius 4.5, much larger than the ellipse itself", { w: 480, h: 176 });
  })();
  const helixFigure = (() => {
    const ox = 60; const oy = 150;
    let inner = text(240, 14, "the helix (cos t, sin t, t): curvature 1/2 and torsion 1/2", label("fg-ta", "middle", 12));
    inner += arrow(ox - 20, oy, ox + 20, oy, "fg-axis");
    const pt = (t) => [ox + 70 + 30 * Math.cos(t), oy - 8 - (t / (4 * Math.PI)) * 112 - 10 * Math.sin(t)];
    let front = ""; let back = ""; let prev = null;
    for (let i = 0; i <= 240; i++) {
      const t = (i / 240) * 4 * Math.PI; const [x, y] = pt(t); const isFront = Math.sin(t) <= 0;
      const piece = `${prev === isFront ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`;
      if (isFront) front += piece; else back += piece;
      prev = isFront;
    }
    inner += FG.path(back, "fg-a") + FG.path(front, "fg-b");
    inner += text(392, 52, "kappa = a / (a^2 + b^2)", label("fg-t", "middle", 11)) + text(392, 74, "tau = b / (a^2 + b^2)", label("fg-t", "middle", 11)) + text(392, 100, "a = b = 1: both 1/2", label("fg-tb", "middle", 12)) + text(392, 124, "one turn: 2 pi sqrt 2", label("fg-tc", "middle", 11)) + text(392, 140, "= 8.886", label("fg-tc", "middle", 11));
    return FG.svg(inner, "A helix winding upward around a vertical axis for two turns; its curvature and torsion are both constant, equal to a over a squared plus b squared and b over a squared plus b squared; for a circular radius 1 and rise 1 per radian both equal one half, and one turn has length 2 pi root 2, about 8.886", { w: 480, h: 176 });
  })();
  FIGURES["space-curves-arc-length-curvature-torsion-frenet-serret-osculating-circle"] = [
    { section: "Key ideas", caption: "The osculating circle at a point has radius 1/kappa: small where the curve bends sharply, large where it is flat.", svg: osculating },
    { section: "Worked examples", caption: "A helix bends and twists at constant rates, so its curvature and torsion are constants.", svg: helixFigure },
  ];

  // ---- Surfaces: the three curvature types; the torus. ----
  const curvatureTypes = (() => {
    let inner = text(240, 14, "three kinds of point on a surface", label("fg-ta", "middle", 12));
    const cards = [["sphere / dome", "K = 1/R^2 > 0", "both bends the same way", "fg-tc", "fg-fill-c"], ["cylinder / cone", "K = 0", "bends one way, flat the other", "fg-ta", "fg-fill-a"], ["saddle", "K = -1 < 0", "bends opposite ways", "fg-tb", "fg-fill-b"]];
    cards.forEach(([t, k, d, c, f], i) => {
      const x = 12 + i * 156;
      inner += rect(x, 30, 148, 130, f, 8) + text(x + 74, 50, t, label(c, "middle", 12)) + text(x + 74, 140, k, label(c, "middle", 12)) + text(x + 74, 154, d, label("fg-tm", "middle", 8));
    });
    inner += circle(86, 94, 26, "fg-c");
    inner += FG.path("M190,72 Q242,62 292,72 M190,118 Q242,108 292,118 M190,72 L190,118 M292,72 L292,118", "fg-a");
    inner += FG.path("M346,100 Q390,56 434,100", "fg-b") + FG.path("M346,84 Q390,128 434,84", "fg-b");
    return FG.svg(inner, "Three cards for the types of surface point: a sphere or dome with positive Gaussian curvature where both principal bends go the same way, a cylinder or cone with zero curvature that bends one way and is flat the other, and a saddle with negative curvature that bends up in one direction and down in the other", { w: 480, h: 176 });
  })();
  const torusCurvature = (() => {
    const cx = 150; const cy = 98;
    let inner = text(240, 14, "a torus: positive curvature outside, negative inside", label("fg-ta", "middle", 12));
    inner += circle(cx, cy, 66, "fg-fill-c") + circle(cx, cy, 66, "fg-c") + circle(cx, cy, 34, "fg-box") + circle(cx, cy, 34, "fg-b");
    inner += circle(cx, cy, 50, "fg-ink");
    inner += text(cx - 74, cy, "outer:", label("fg-tc", "end", 10)) + text(cx - 74, cy + 12, "K = +0.25", label("fg-tc", "end", 10)) + text(cx, cy - 2, "inner:", label("fg-tb", "middle", 10)) + text(cx, cy + 10, "K = -0.5", label("fg-tb", "middle", 10));
    inner += text(372, 52, "K = cos(t) / (r (R + r cos t))", label("fg-t", "middle", 10)) + text(372, 76, "R = 3, r = 1", label("fg-t", "middle", 11)) + text(372, 102, "positive and negative", label("fg-t", "middle", 11)) + text(372, 118, "parts cancel exactly:", label("fg-t", "middle", 11)) + text(372, 138, "integral of K = 0 = 2 pi chi", label("fg-tc", "middle", 11));
    return FG.svg(inner, "A top view of a torus as a ring: the outer part of the ring has positive Gaussian curvature, 0.25 at the outer equator for radii R equal 3 and r equal 1, the inner part has negative curvature, minus 0.5 at the inner equator, and the top has zero curvature; the integral of the curvature over the whole torus is exactly 0, which equals 2 pi times the Euler characteristic 0", { w: 480, h: 176 });
  })();
  FIGURES["surfaces-first-fundamental-form-gaussian-mean-curvature-theorema-egregium-gauss-bonnet"] = [
    { section: "Key ideas", caption: "The sign of the Gaussian curvature separates dome-like, cylinder-like and saddle-like points.", svg: curvatureTypes },
    { section: "Worked examples", caption: "The positive curvature on the outside of a torus exactly cancels the negative curvature on the inside.", svg: torusCurvature },
  ];
})();
