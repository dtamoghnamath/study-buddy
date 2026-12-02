// Built-in topics (Mathematics, high school, Trigonometry and precalculus completion): polar
// coordinates; vectors in the plane; matrices (first look).
(() => {
  const { text, line, arrow, rect, circle, poly } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "polar-coordinates-conversion-polar-curves",
      subject: "Mathematics",
      stage: "High school",
      title: "Polar Coordinates and Polar Curves",
      keywords: ["polar coordinates and polar curves", "convert polar to rectangular coordinates", "convert rectangular to polar coordinates", "polar equation of a circle", "cardioid and rose curves", "graphing polar equations", "r and theta", "negative r in polar coordinates", "polar graphs", "polar versus cartesian coordinates", "distance and angle coordinates"],
      intro: [
        "**Polar coordinates** locate a point by how far it is from the origin and in which direction, instead of by horizontal and vertical steps. A point is written $(r,\\theta)$, where $r$ is the distance from the **pole** (the origin) and $\\theta$ is the angle measured counterclockwise from the positive $x$-axis, called the **polar axis**.",
        "They are natural whenever something is organized around a center: a radar screen, a lighthouse beam, the orbit of a planet, a sound's directional pattern. Some curves that need complicated equations in $x$ and $y$ are very simple in polar form: the circle $x^2+y^2=4$ is just $r=2$, and a spiral is $r=\\theta$.",
        "The essential skill is **converting** between the two systems with right-triangle trigonometry, and recognizing what simple polar equations look like: circles, cardioids, roses and spirals.",
      ],
      key: [
        "**Polar to rectangular:** $x=r\\cos\\theta$, $y=r\\sin\\theta$. So $(4,\\frac\\pi3)\\mapsto(2,2\\sqrt3)\\approx(2,3.46)$.",
        "**Rectangular to polar:** $r=\\sqrt{x^2+y^2}$ and $\\tan\\theta=\\frac yx$, **choosing the quadrant by the signs of $x$ and $y$**: $(-3,3)$ has $r=3\\sqrt2\\approx4.243$ and $\\theta=\\frac{3\\pi}4$ ($135^\\circ$), not $-\\frac\\pi4$.",
        "**Non-unique:** $(r,\\theta)$, $(r,\\theta+2\\pi)$ and $(-r,\\theta+\\pi)$ are the same point; $(-2,\\frac\\pi6)=(2,\\frac{7\\pi}6)$.",
        "**Basic curves:** $r=a$ is a circle of radius $a$ centered at the pole; $\\theta=c$ is a line through the pole; $r=2a\\cos\\theta$ is a circle through the pole centered at $(a,0)$.",
        "**Cardioid** $r=1+\\cos\\theta$ (heart shape); **rose** $r=\\cos2\\theta$ has $4$ petals ($r=\\cos n\\theta$ has $n$ petals for odd $n$ and $2n$ for even $n$); **spiral** $r=\\theta$.",
        "**Converting equations:** $x^2+y^2=2y$ becomes $r^2=2r\\sin\\theta$, i.e. $r=2\\sin\\theta$; use $r^2=x^2+y^2$, $x=r\\cos\\theta$, $y=r\\sin\\theta$.",
      ],
      theory: [
        "**Why the conversion formulas hold.** Drop a perpendicular from the point to the $x$-axis: a right triangle with hypotenuse $r$ and angle $\\theta$. The adjacent side is $r\\cos\\theta=x$ and the opposite side is $r\\sin\\theta=y$, so $x^2+y^2=r^2(\\cos^2\\theta+\\sin^2\\theta)=r^2$. This is the unit-circle definition of cosine and sine scaled by $r$.",
        "**Why the quadrant matters.** $\\tan\\theta=\\frac yx$ has the same value for $(3,-3)$ and $(-3,3)$, but they are opposite points. A calculator's inverse tangent returns an angle between $-90^\\circ$ and $90^\\circ$, so for $(-3,3)$ it gives $-45^\\circ$, which points into the fourth quadrant. Add $180^\\circ$ when $x<0$ to get $135^\\circ$. Always sketch the point to check.",
        "**Why points have many names.** Turning by a full circle returns to the same direction, so $\\theta$ and $\\theta+2\\pi$ are equivalent. A negative $r$ means going backwards from the pole along the ray, which is the same as turning $\\pi$ and going forward. The pole itself is $(0,\\theta)$ for every $\\theta$. This non-uniqueness explains why a polar curve can pass through the same point for several $\\theta$ values.",
        "**Why polar graphs look the way they do.** For $r=1+\\cos\\theta$ the distance from the pole is largest ($2$) when $\\theta=0$ and shrinks to $0$ at $\\theta=\\pi$, producing a heart with a cusp at the pole. For $r=2\\cos\\theta$ multiply by $r$: $r^2=2r\\cos\\theta$ gives $x^2+y^2=2x$, i.e. $(x-1)^2+y^2=1$, a circle of radius $1$ centered at $(1,0)$. The roses $r=\\cos n\\theta$ oscillate $n$ times per turn, so the petal count depends on $n$.",
      ],
      proofs: [
        "**Polar to rectangular.** $(4,\\frac\\pi3)$: $x=4\\cos60^\\circ=2$, $y=4\\sin60^\\circ=2\\sqrt3\\approx3.464$. Check: $r=\\sqrt{4+12}=4$. And $(2,\\pi)\\mapsto(-2,0)$, $(5,\\frac\\pi2)\\mapsto(0,5)$.",
        "**Rectangular to polar.** $(-3,3)$: $r=\\sqrt{9+9}=3\\sqrt2\\approx4.243$; the point is in quadrant II, so $\\theta=135^\\circ=\\frac{3\\pi}4$. And $(1,-1)$: $r=\\sqrt2$, quadrant IV, $\\theta=-\\frac\\pi4$ (or $\\frac{7\\pi}4$).",
        "**Equal names.** $(-2,\\frac\\pi6)$: go $2$ backwards along the ray at $30^\\circ$, which is $2$ forwards along the ray at $210^\\circ$: $(2,\\frac{7\\pi}6)$. In rectangular coordinates both are $(-\\sqrt3,-1)$.",
        "**Converting equations.** $x^2+y^2=2y$: replace $x^2+y^2$ by $r^2$ and $y$ by $r\\sin\\theta$ to get $r^2=2r\\sin\\theta$, so $r=2\\sin\\theta$ (a circle of radius $1$ centered at $(0,1)$). Conversely $r=2\\cos\\theta$ gives $x^2+y^2=2x$. And $r=4$ is $x^2+y^2=16$.",
        "**Graphing a cardioid.** For $r=1+\\cos\\theta$: $\\theta=0$ gives $r=2$; $\\frac\\pi2$ gives $1$; $\\pi$ gives $0$; $\\frac{3\\pi}2$ gives $1$; back to $2$ at $2\\pi$. Plot these and connect them smoothly. The curve is symmetric about the polar axis because $\\cos(-\\theta)=\\cos\\theta$.",
        "**Rose petals.** $r=\\cos2\\theta$ has maximum $|r|=1$ at $\\theta=0,\\frac\\pi2,\\pi,\\frac{3\\pi}2$, giving $4$ petals; $r=\\cos3\\theta$ has $3$ petals. An area in polar form uses $\\frac12\\int r^2\\,d\\theta$.",
      ],
      example: [
        "**Radar and navigation.** A ship at distance $12$ km bearing $40^\\circ$ from the station is given naturally in polar form.",
        "**Physics.** Planetary orbits are $r=\\frac{p}{1+e\\cos\\theta}$, the conic sections of the previous section in polar coordinates with the Sun at the pole.",
        "**Microphones.** The directional pattern of a cardioid microphone is the curve $r=1+\\cos\\theta$.",
      ],
      mistakes: [
        "Using $\\tan^{-1}\\frac yx$ without checking the quadrant.",
        "Treating $(r,\\theta)$ as unique, so missing that $(-2,\\frac\\pi6)$ and $(2,\\frac{7\\pi}6)$ coincide.",
        "Forgetting that $\\theta$ must be in radians if the formulas use radians (and consistent in degrees).",
        "Reading $r=2\\cos\\theta$ as a circle centered at the pole of radius $2$.",
        "Plotting $r<0$ on the same ray as $\\theta$ rather than on the opposite ray.",
      ],
      formulas: [
        "$x=r\\cos\\theta$, $y=r\\sin\\theta$",
        "$r^2=x^2+y^2$, $\\tan\\theta=\\frac yx$ (check quadrant)",
        "$(r,\\theta)=(r,\\theta+2\\pi)=(-r,\\theta+\\pi)$",
        "circle $r=2a\\cos\\theta$; cardioid $r=a(1+\\cos\\theta)$",
        "rose $r=\\cos n\\theta$: $n$ petals ($n$ odd), $2n$ ($n$ even)",
      ],
      deep: {
        intro: [
          "**Area in polar coordinates.** A thin sector of angle $d\\theta$ and radius $r$ has area $\\frac12r^2d\\theta$, so the area enclosed by $r=f(\\theta)$ is $\\frac12\\int r^2\\,d\\theta$. For the cardioid $r=1+\\cos\\theta$ it is $\\frac12\\int_0^{2\\pi}(1+\\cos\\theta)^2d\\theta=\\frac{3\\pi}2$, and for a circle $r=a$ it gives $\\pi a^2$.",
          "**Complex numbers in polar form.** The complex number $a+bi$ is the point $(a,b)$, so it has polar form $r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Multiplication multiplies the moduli and adds the angles, which turns powers and roots into easy computations (De Moivre's theorem).",
          "**Other coordinate systems.** Cylindrical coordinates $(r,\\theta,z)$ and spherical coordinates $(\\rho,\\theta,\\varphi)$ extend the idea to three dimensions, the right choice when a problem has a symmetry axis or center (a pipe, a planet).",
        ],
        key: [
          "**Polar area** is $\\frac12\\int r^2\\,d\\theta$.",
          "**Polar form** of complex numbers: $re^{i\\theta}$.",
          "**Cylindrical and spherical** coordinates generalize polar.",
        ],
        example: [
          "**Cardioid area.** $\\frac{3\\pi}2\\approx4.71$.",
          "**Complex product.** $(2e^{i\\pi/6})(3e^{i\\pi/3})=6e^{i\\pi/2}=6i$.",
          "**Sphere.** $\\rho=3$ is a sphere of radius $3$.",
        ],
        mistakes: [
          "Using $\\int r\\,d\\theta$ for area.",
          "Adding moduli instead of multiplying them for complex products.",
          "Thinking spherical coordinates use one angle.",
        ],
        formulas: [
          "area $=\\frac12\\int r^2\\,d\\theta$",
          "$re^{i\\alpha}\\cdot se^{i\\beta}=rse^{i(\\alpha+\\beta)}$",
          "cylindrical $(r,\\theta,z)$",
        ],
      },
      quiz: [
        mc("Basics", "The polar point $(4,\\frac\\pi3)$ in rectangular coordinates is", "$(2,2\\sqrt3)$", ["$(2\\sqrt3,2)$", "$(4,\\sqrt3)$", "$(\\frac12,\\frac{\\sqrt3}2)$"], "$x=4\\cos60^\\circ$, $y=4\\sin60^\\circ$."),
        mc("Basics", "In polar coordinates $r$ is", "the distance from the origin", ["the angle", "the slope", "the $y$-coordinate"], "Distance to the pole."),
        mc("Key ideas", "$(-3,3)$ in polar form has $\\theta=$", "$\\frac{3\\pi}4$", ["$-\\frac\\pi4$", "$\\frac\\pi4$", "$\\frac{5\\pi}4$"], "Quadrant II."),
        mc("Key ideas", "$r=2$ is", "a circle of radius $2$ about the pole", ["a vertical line", "a spiral", "a point"], "Constant distance."),
        mc("Worked examples", "$(-2,\\frac\\pi6)$ is the same point as", "$(2,\\frac{7\\pi}6)$", ["$(2,\\frac\\pi6)$", "$(2,-\\frac\\pi6)$", "$(-2,\\frac{7\\pi}6)$"], "Negative $r$ reverses direction."),
        mc("Worked examples", "$x^2+y^2=2y$ in polar form is", "$r=2\\sin\\theta$", ["$r=2\\cos\\theta$", "$r=2$", "$r=\\sin\\theta$"], "$r^2=2r\\sin\\theta$."),
        mc("Worked examples", "$r=\\cos2\\theta$ has how many petals?", "$4$", ["$2$", "$3$", "$8$"], "Even $n$ gives $2n$.", true),
        mc("Theory and proofs", "$r^2=x^2+y^2$ holds because", "$\\cos^2\\theta+\\sin^2\\theta=1$", ["$\\tan\\theta=1$", "$r=\\theta$", "$x=y$"], "$x^2+y^2=r^2(\\cos^2+\\sin^2)$."),
        mc("Theory and proofs", "A calculator's inverse tangent of $\\frac3{-3}$ gives $-45^\\circ$, so for $(-3,3)$ you must", "add $180^\\circ$", ["subtract $180^\\circ$", "do nothing", "double it"], "Quadrant II."),
        mc("Theory and proofs", "$r=2\\cos\\theta$ is a circle", "of radius $1$ centered at $(1,0)$", ["of radius $2$ at the pole", "of radius $2$ centered at $(2,0)$", "of radius $1$ at the pole"], "$x^2+y^2=2x$.", true),
        mc("Common mistakes", "A polar point has", "infinitely many names", ["exactly one name", "two names", "no valid name"], "Add $2\\pi$ or flip $r$."),
        mc("Common mistakes", "Negative $r$ is plotted", "on the opposite ray", ["on the same ray", "above the axis", "not allowed"], "Go backwards."),
        mc("Common mistakes", "$(1,-1)$ has polar $r=$", "$\\sqrt2$", ["$0$", "$2$", "$1$"], "$\\sqrt{1+1}$.", true),
        mc("Quick reference", "$x=$", "$r\\cos\\theta$", ["$r\\sin\\theta$", "$\\frac r{\\cos\\theta}$", "$r\\tan\\theta$"], "Adjacent side."),
        mc("Quick reference", "The cardioid $r=1+\\cos\\theta$ has largest $r$ equal to", "$2$", ["$1$", "$0$", "$\\pi$"], "At $\\theta=0$."),
      ],
    },
    {
      id: "vectors-in-the-plane-components-dot-product-projection",
      subject: "Mathematics",
      stage: "High school",
      title: "Vectors in the Plane: Components, Dot Product and Projection",
      keywords: ["vectors in the plane", "vector addition and scalar multiplication", "dot product of two vectors", "angle between two vectors", "magnitude and direction of a vector", "projection of one vector onto another", "resultant of two forces", "component form of a vector", "work as a dot product", "perpendicular vectors and the dot product"],
      intro: [
        "A **vector** is a quantity with both **magnitude** (size) and **direction**: a velocity, a force, a displacement. It is drawn as an arrow and written in **component form** $\\langle a,b\\rangle$ (or $(a,b)$), meaning $a$ units in the $x$-direction and $b$ in the $y$-direction. Two vectors are equal if they have the same components, wherever they are drawn.",
        "Vectors add **tip to tail** (or component by component) and can be **scaled** by numbers. Their lengths come from the Pythagorean theorem, $|\\langle a,b\\rangle|=\\sqrt{a^2+b^2}$. The **dot product** $\\mathbf u\\cdot\\mathbf v$ multiplies two vectors into a number that measures how much they point the same way; it gives the angle between vectors and detects perpendicularity.",
        "Vectors are the language of physics and computing: forces on a bridge, wind and airspeed, motion in games, and (as lists of numbers) data in machine learning.",
      ],
      key: [
        "**Operations by components:** for $\\mathbf u=\\langle3,4\\rangle$, $\\mathbf v=\\langle1,-2\\rangle$: $\\mathbf u+\\mathbf v=\\langle4,2\\rangle$, $\\mathbf u-\\mathbf v=\\langle2,6\\rangle$, $2\\mathbf u=\\langle6,8\\rangle$.",
        "**Magnitude:** $|\\mathbf u|=\\sqrt{9+16}=5$. A **unit vector** has length $1$: $\\frac{\\mathbf u}{|\\mathbf u|}=\\langle0.6,0.8\\rangle$.",
        "**From magnitude and direction:** a vector of length $10$ at $30^\\circ$ is $\\langle10\\cos30^\\circ,10\\sin30^\\circ\\rangle=\\langle5\\sqrt3,5\\rangle\\approx\\langle8.66,5\\rangle$.",
        "**Dot product:** $\\mathbf u\\cdot\\mathbf v=u_1v_1+u_2v_2=|\\mathbf u||\\mathbf v|\\cos\\theta$. Here $3\\cdot1+4\\cdot(-2)=-5$. Perpendicular vectors have dot product $0$: $\\langle3,4\\rangle\\cdot\\langle-4,3\\rangle=0$.",
        "**Angle between vectors:** $\\cos\\theta=\\frac{\\mathbf u\\cdot\\mathbf v}{|\\mathbf u||\\mathbf v|}=\\frac{-5}{5\\sqrt5}=-\\frac1{\\sqrt5}$, so $\\theta\\approx116.6^\\circ$.",
        "**Projection of $\\mathbf u$ onto $\\mathbf v$:** $\\frac{\\mathbf u\\cdot\\mathbf v}{|\\mathbf v|^2}\\mathbf v=\\frac{-5}{5}\\langle1,-2\\rangle=\\langle-1,2\\rangle$.",
      ],
      theory: [
        "**Why add component by component.** Place the tail of $\\mathbf v$ at the tip of $\\mathbf u$. Walking $\\langle3,4\\rangle$ and then $\\langle1,-2\\rangle$ takes you $3+1=4$ to the right and $4-2=2$ up, so the resultant is $\\langle4,2\\rangle$ from the starting point. This is why forces add as arrows: a plane flying $100$ mph east in a $30$ mph north wind has resultant velocity $\\langle100,30\\rangle$ with speed $\\sqrt{10000+900}\\approx104.4$ mph at angle $\\tan^{-1}0.3\\approx16.7^\\circ$ north of east.",
        "**Why the two dot product formulas agree.** By the law of cosines on the triangle with sides $\\mathbf u$, $\\mathbf v$ and $\\mathbf u-\\mathbf v$: $|\\mathbf u-\\mathbf v|^2=|\\mathbf u|^2+|\\mathbf v|^2-2|\\mathbf u||\\mathbf v|\\cos\\theta$. Expanding the left side in components gives $|\\mathbf u|^2+|\\mathbf v|^2-2(u_1v_1+u_2v_2)$. Comparing, $u_1v_1+u_2v_2=|\\mathbf u||\\mathbf v|\\cos\\theta$. In particular the dot product is $0$ exactly when $\\cos\\theta=0$, i.e. the vectors are perpendicular.",
        "**Why projection has that formula.** The shadow of $\\mathbf u$ on the line along $\\mathbf v$ has length $|\\mathbf u|\\cos\\theta=\\frac{\\mathbf u\\cdot\\mathbf v}{|\\mathbf v|}$ (negative if the angle is obtuse) and points along $\\frac{\\mathbf v}{|\\mathbf v|}$. Multiplying gives $\\frac{\\mathbf u\\cdot\\mathbf v}{|\\mathbf v|^2}\\mathbf v$. What is left, $\\mathbf u-\\text{proj}$, is perpendicular to $\\mathbf v$: $\\langle3,4\\rangle-\\langle-1,2\\rangle=\\langle4,2\\rangle$, and $\\langle4,2\\rangle\\cdot\\langle1,-2\\rangle=0$.",
        "**Work and other uses of the dot product.** The work done by a force $\\mathbf F$ moving an object through displacement $\\mathbf d$ is $\\mathbf F\\cdot\\mathbf d$: only the component of the force along the motion does work. With $\\mathbf F=\\langle3,4\\rangle$ N and $\\mathbf d=\\langle5,0\\rangle$ m the work is $15$ J. In data science, the dot product (cosine similarity) measures how alike two lists of numbers are.",
      ],
      proofs: [
        "**Operations.** $\\mathbf u=\\langle3,4\\rangle$, $\\mathbf v=\\langle1,-2\\rangle$: $\\mathbf u+\\mathbf v=\\langle4,2\\rangle$; $\\mathbf u-\\mathbf v=\\langle2,6\\rangle$; $3\\mathbf v=\\langle3,-6\\rangle$; $2\\mathbf u-\\mathbf v=\\langle5,10\\rangle$. Lengths: $|\\mathbf u|=5$, $|\\mathbf v|=\\sqrt5\\approx2.236$.",
        "**Unit vector and components.** $\\frac{\\mathbf u}5=\\langle0.6,0.8\\rangle$ has length $\\sqrt{0.36+0.64}=1$. A vector of length $10$ at $30^\\circ$: $\\langle8.66,5\\rangle$; check $\\sqrt{75+25}=10$.",
        "**Dot product and angle.** $\\mathbf u\\cdot\\mathbf v=3-8=-5$, $|\\mathbf u||\\mathbf v|=5\\sqrt5$, so $\\cos\\theta=-\\frac1{\\sqrt5}\\approx-0.4472$ and $\\theta\\approx116.57^\\circ$, obtuse because the dot product is negative. $\\langle3,4\\rangle\\cdot\\langle-4,3\\rangle=-12+12=0$: perpendicular.",
        "**Projection.** $\\text{proj}_{\\mathbf v}\\mathbf u=\\frac{-5}{5}\\langle1,-2\\rangle=\\langle-1,2\\rangle$. Its length is $\\sqrt5$, equal to $|\\mathbf u||\\cos\\theta|=5\\cdot\\frac1{\\sqrt5}$. The remainder $\\langle4,2\\rangle$ is perpendicular to $\\mathbf v$.",
        "**Resultant velocity.** A plane flies $100$ mph east in a $30$ mph north wind: $\\langle100,30\\rangle$, speed $\\sqrt{10900}\\approx104.4$ mph, direction $\\tan^{-1}\\frac{30}{100}\\approx16.7^\\circ$ north of east. To fly due east the pilot must head slightly south of east to cancel the wind.",
        "**Equilibrium and work.** Forces $\\langle3,4\\rangle$ and $\\langle-3,-4\\rangle$ cancel (sum $\\langle0,0\\rangle$), so an object under them is in equilibrium. Work: $\\langle3,4\\rangle\\cdot\\langle5,0\\rangle=15$.",
      ],
      example: [
        "**Navigation and flight.** Heading and wind combine as vectors to give the actual path over the ground.",
        "**Computer graphics.** Surface brightness uses the dot product of the light direction and the surface normal: facing the light gives $\\cos0=1$ (bright), perpendicular gives $0$ (dark).",
        "**Recommendation systems.** Two users' ratings are vectors; a large cosine similarity means similar tastes.",
      ],
      mistakes: [
        "Multiplying vectors component by component and calling it the dot product without adding the products.",
        "Treating the dot product as a vector rather than a number.",
        "Adding magnitudes ($5+\\sqrt5$) instead of adding components for a resultant.",
        "Forgetting that a negative dot product means an obtuse angle.",
        "Using the wrong quadrant for direction angles of vectors.",
      ],
      formulas: [
        "$|\\langle a,b\\rangle|=\\sqrt{a^2+b^2}$; unit vector $\\frac{\\mathbf u}{|\\mathbf u|}$",
        "$\\mathbf u\\cdot\\mathbf v=u_1v_1+u_2v_2=|\\mathbf u||\\mathbf v|\\cos\\theta$",
        "$\\cos\\theta=\\frac{\\mathbf u\\cdot\\mathbf v}{|\\mathbf u||\\mathbf v|}$; perpendicular iff $\\mathbf u\\cdot\\mathbf v=0$",
        "$\\text{proj}_{\\mathbf v}\\mathbf u=\\frac{\\mathbf u\\cdot\\mathbf v}{|\\mathbf v|^2}\\mathbf v$",
        "work $=\\mathbf F\\cdot\\mathbf d$",
      ],
      deep: {
        intro: [
          "**Vectors in any dimension.** The same formulas work for $\\langle a,b,c\\rangle$ in space and for lists of $n$ numbers: $|\\mathbf u|=\\sqrt{\\sum u_i^2}$ and $\\mathbf u\\cdot\\mathbf v=\\sum u_iv_i$. The angle formula still defines a notion of angle, which is how \"similarity\" of data is measured in dimensions far beyond what we can draw.",
          "**The Cauchy-Schwarz inequality.** Since $|\\cos\\theta|\\le1$, we have $|\\mathbf u\\cdot\\mathbf v|\\le|\\mathbf u||\\mathbf v|$ with equality only when the vectors are parallel. It implies the **triangle inequality** $|\\mathbf u+\\mathbf v|\\le|\\mathbf u|+|\\mathbf v|$: the straight path is the shortest.",
          "**The cross product.** In three dimensions $\\mathbf u\\times\\mathbf v$ is a vector perpendicular to both with length $|\\mathbf u||\\mathbf v|\\sin\\theta$, the area of the parallelogram they span. It gives torque and the direction of magnetic force.",
        ],
        key: [
          "**Cauchy-Schwarz:** $|\\mathbf u\\cdot\\mathbf v|\\le|\\mathbf u||\\mathbf v|$.",
          "**Triangle inequality** follows.",
          "**Cross product** (3D) has length equal to parallelogram area.",
        ],
        example: [
          "**Inequality.** $|-5|\\le5\\sqrt5\\approx11.2$.",
          "**Triangle inequality.** $|\\langle4,2\\rangle|=4.47\\le5+2.236$.",
          "**Cross product.** $\\langle1,0,0\\rangle\\times\\langle0,1,0\\rangle=\\langle0,0,1\\rangle$.",
        ],
        mistakes: [
          "Using a cross product in two dimensions as if it were a vector.",
          "Assuming $|\\mathbf u+\\mathbf v|=|\\mathbf u|+|\\mathbf v|$ always.",
          "Believing angles only exist in two or three dimensions.",
        ],
        formulas: [
          "$|\\mathbf u+\\mathbf v|\\le|\\mathbf u|+|\\mathbf v|$",
          "$|\\mathbf u\\times\\mathbf v|=|\\mathbf u||\\mathbf v|\\sin\\theta$",
          "$\\mathbf u\\cdot\\mathbf v=\\sum u_iv_i$",
        ],
      },
      quiz: [
        mc("Basics", "$\\langle3,4\\rangle+\\langle1,-2\\rangle$ equals", "$\\langle4,2\\rangle$", ["$\\langle2,6\\rangle$", "$\\langle3,-8\\rangle$", "$\\langle4,6\\rangle$"], "Add components."),
        mc("Basics", "The magnitude of $\\langle3,4\\rangle$ is", "$5$", ["$7$", "$25$", "$1$"], "$\\sqrt{9+16}$."),
        mc("Key ideas", "$\\langle3,4\\rangle\\cdot\\langle1,-2\\rangle$ equals", "$-5$", ["$11$", "$\\langle3,-8\\rangle$", "$5$"], "$3-8$."),
        mc("Key ideas", "A unit vector in the direction of $\\langle3,4\\rangle$ is", "$\\langle0.6,0.8\\rangle$", ["$\\langle3,4\\rangle$", "$\\langle1,1\\rangle$", "$\\langle0.3,0.4\\rangle$"], "Divide by $5$."),
        mc("Worked examples", "The angle between $\\langle3,4\\rangle$ and $\\langle1,-2\\rangle$ is about", "$116.6^\\circ$", ["$63.4^\\circ$", "$90^\\circ$", "$0^\\circ$"], "$\\cos\\theta=-\\frac1{\\sqrt5}$."),
        mc("Worked examples", "The projection of $\\langle3,4\\rangle$ onto $\\langle1,-2\\rangle$ is", "$\\langle-1,2\\rangle$", ["$\\langle1,-2\\rangle$", "$\\langle-5,10\\rangle$", "$\\langle3,4\\rangle$"], "$\\frac{-5}{5}\\mathbf v$."),
        mc("Worked examples", "A plane flies $100$ mph east in a $30$ mph north wind. Its ground speed is about", "$104.4$ mph", ["$130$ mph", "$70$ mph", "$100$ mph"], "$\\sqrt{10900}$.", true),
        mc("Theory and proofs", "Two vectors are perpendicular exactly when their dot product is", "$0$", ["$1$", "$-1$", "equal"], "$\\cos90^\\circ=0$."),
        mc("Theory and proofs", "Vectors add component by component because", "walking one displacement after another adds the horizontal and vertical steps", ["magnitudes always add", "directions are ignored", "it is a definition with no reason"], "Tip to tail."),
        mc("Theory and proofs", "A negative dot product means the angle between the vectors is", "obtuse", ["acute", "zero", "right"], "$\\cos\\theta<0$.", true),
        mc("Common mistakes", "The dot product of two vectors is", "a number", ["a vector", "a matrix", "an angle"], "A scalar."),
        mc("Common mistakes", "Adding two vectors of lengths $5$ and $\\sqrt5$ gives length", "at most $5+\\sqrt5$, generally less", ["exactly $5+\\sqrt5$", "exactly $5\\sqrt5$", "exactly $\\sqrt{30}$"], "Triangle inequality."),
        mc("Common mistakes", "A vector of length $10$ at $30^\\circ$ has $x$-component", "$5\\sqrt3\\approx8.66$", ["$5$", "$10$", "$3$"], "$10\\cos30^\\circ$.", true),
        mc("Quick reference", "Work done by force $\\langle3,4\\rangle$ over displacement $\\langle5,0\\rangle$ is", "$15$", ["$20$", "$25$", "$35$"], "Dot product."),
        mc("Quick reference", "$\\langle3,4\\rangle\\cdot\\langle-4,3\\rangle$ equals", "$0$", ["$24$", "$-24$", "$7$"], "Perpendicular."),
      ],
    },
    {
      id: "matrices-first-look-arithmetic-determinants-transformations",
      subject: "Mathematics",
      stage: "High school",
      title: "Matrices: First Look",
      keywords: ["matrices first look", "multiplying matrices row by column", "adding and multiplying matrices", "determinant of a 2 by 2 matrix", "inverse of a 2 by 2 matrix", "solving a system with matrices", "matrices as transformations", "matrix multiplication is not commutative", "identity matrix", "rows and columns of a matrix"],
      intro: [
        "A **matrix** is a rectangular array of numbers arranged in **rows** and **columns**. A $2\\times2$ matrix such as $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$ has $2$ rows and $2$ columns. Matrices store data (a table of prices, a grid of pixels), represent systems of linear equations, and, most importantly for geometry, describe **transformations** of the plane.",
        "Matrices can be added, scaled and **multiplied**, but multiplication has surprising rules: it is **not commutative** ($AB\\neq BA$ in general) and it works as \"row times column\". A square matrix may have an **inverse** (the matrix that undoes it) exactly when its **determinant** is not zero.",
        "Matrices matter because they let one symbol do the work of many equations: the system $2x+y=5$, $x+3y=10$ becomes the single equation $M\\mathbf x=\\mathbf b$, and rotating or scaling a picture becomes multiplying every point by a matrix.",
      ],
      key: [
        "**Add/subtract and scale** entry by entry (same size): $\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}+\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}=\\begin{pmatrix}1&3\\\\4&4\\end{pmatrix}$.",
        "**Multiply:** entry $(i,j)$ of $AB$ is **row $i$ of $A$ dotted with column $j$ of $B$**. $AB=\\begin{pmatrix}2&1\\\\4&3\\end{pmatrix}$ but $BA=\\begin{pmatrix}3&4\\\\1&2\\end{pmatrix}$ for $B=\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$: order matters.",
        "**Identity** $I=\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}$ satisfies $AI=IA=A$.",
        "**Determinant** of $\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}$ is $ad-bc$; for $A$ it is $1\\cdot4-2\\cdot3=-2$.",
        "**Inverse:** $A^{-1}=\\frac1{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}$, exists only if $ad-bc\\neq0$. For $A$: $\\begin{pmatrix}-2&1\\\\1.5&-0.5\\end{pmatrix}$.",
        "**Transformations:** $\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}\\begin{pmatrix}3\\\\2\\end{pmatrix}=\\begin{pmatrix}-2\\\\3\\end{pmatrix}$ is a $90^\\circ$ rotation; $\\begin{pmatrix}2&0\\\\0&2\\end{pmatrix}$ doubles every vector.",
      ],
      theory: [
        "**Why multiplication is row times column.** A matrix is a rule that turns vectors into vectors: $A\\mathbf x$ has entries (row $i$ of $A$)$\\cdot\\mathbf x$. Multiplying $AB$ means \"first apply $B$, then $A$\" ($(AB)\\mathbf x=A(B\\mathbf x)$), and working out the combined rule gives the row-by-column recipe. Because applying transformations in a different order gives a different result (rotate then stretch is not stretch then rotate), $AB\\neq BA$ in general.",
        "**Why the determinant measures area.** The columns of a matrix are where the unit vectors $\\langle1,0\\rangle$ and $\\langle0,1\\rangle$ go. For $M=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$ the unit square becomes the parallelogram spanned by $\\langle2,1\\rangle$ and $\\langle1,2\\rangle$ with area $2\\cdot2-1\\cdot1=3$. So $|\\det M|$ is the factor by which areas change; a negative determinant means the orientation flips (a reflection); and $\\det=0$ means the square is squashed onto a line, which loses information, so no inverse exists.",
        "**Why the inverse formula works.** Multiply $\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}=\\begin{pmatrix}ad-bc&0\\\\0&ad-bc\\end{pmatrix}=(ad-bc)I$. Dividing by $ad-bc$ yields $I$. If $ad-bc=0$ that division is impossible: the matrix $\\begin{pmatrix}2&4\\\\1&2\\end{pmatrix}$ squashes the plane onto a line, so it is **singular** (not invertible).",
        "**Solving systems.** The system $2x+y=5$, $x+3y=10$ is $\\begin{pmatrix}2&1\\\\1&3\\end{pmatrix}\\begin{pmatrix}x\\\\y\\end{pmatrix}=\\begin{pmatrix}5\\\\10\\end{pmatrix}$. With determinant $5$, multiply by the inverse $\\frac15\\begin{pmatrix}3&-1\\\\-1&2\\end{pmatrix}$ to get $\\begin{pmatrix}x\\\\y\\end{pmatrix}=\\frac15\\begin{pmatrix}5\\\\15\\end{pmatrix}=\\begin{pmatrix}1\\\\3\\end{pmatrix}$. A zero determinant means the lines are parallel (no solution) or the same (infinitely many).",
      ],
      proofs: [
        "**Addition and product.** $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$, $B=\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$: $A+B=\\begin{pmatrix}1&3\\\\4&4\\end{pmatrix}$. $AB$: entry $(1,1)=1\\cdot0+2\\cdot1=2$, $(1,2)=1\\cdot1+2\\cdot0=1$, $(2,1)=3\\cdot0+4\\cdot1=4$, $(2,2)=3\\cdot1+4\\cdot0=3$, so $AB=\\begin{pmatrix}2&1\\\\4&3\\end{pmatrix}$ (columns of $A$ swapped).",
        "**Not commutative.** $BA=\\begin{pmatrix}0\\cdot1+1\\cdot3&0\\cdot2+1\\cdot4\\\\1\\cdot1+0\\cdot3&1\\cdot2+0\\cdot4\\end{pmatrix}=\\begin{pmatrix}3&4\\\\1&2\\end{pmatrix}$ (rows of $A$ swapped), different from $AB$.",
        "**Determinant and inverse.** $\\det A=1\\cdot4-2\\cdot3=-2$; $A^{-1}=\\frac1{-2}\\begin{pmatrix}4&-2\\\\-3&1\\end{pmatrix}=\\begin{pmatrix}-2&1\\\\1.5&-0.5\\end{pmatrix}$. Check: $AA^{-1}$ has first row $(1\\cdot(-2)+2\\cdot1.5,\;1\\cdot1+2\\cdot(-0.5))=(1,0)$ and second row $(3\\cdot(-2)+4\\cdot1.5,\;3\\cdot1+4\\cdot(-0.5))=(0,1)$.",
        "**Solving a system.** $2x+y=5$, $x+3y=10$: $\\det=6-1=5$; $\\mathbf x=\\frac15\\begin{pmatrix}3&-1\\\\-1&2\\end{pmatrix}\\begin{pmatrix}5\\\\10\\end{pmatrix}=\\begin{pmatrix}1\\\\3\\end{pmatrix}$. Check: $2+3=5$ and $1+9=10$.",
        "**Transformations.** Rotation by $90^\\circ$: $\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}\\langle3,2\\rangle=\\langle-2,3\\rangle$. Scaling $\\begin{pmatrix}3&0\\\\0&2\\end{pmatrix}$ has determinant $6$: it stretches areas six-fold. $\\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix}$ reflects over the $x$-axis (determinant $-1$).",
        "**A singular matrix.** $\\begin{pmatrix}2&4\\\\1&2\\end{pmatrix}$ has $\\det=4-4=0$; it sends $\\langle x,y\\rangle$ to $(x+2y)\\langle2,1\\rangle$, a multiple of one vector, so many inputs share an output and nothing can undo it.",
      ],
      example: [
        "**Computer graphics.** Every move, rotation and zoom in a game or photo editor is a matrix multiplied by the coordinates of the points.",
        "**Data tables.** Quantities of $3$ items sold on $4$ days and the prices form matrices whose product gives daily revenue.",
        "**Networks and search.** Page ranking and population models repeatedly multiply a vector by a matrix.",
      ],
      mistakes: [
        "Multiplying matrices entry by entry instead of row by column.",
        "Assuming $AB=BA$.",
        "Using the inverse formula when the determinant is $0$.",
        "Mixing the order of $ad-bc$ (writing $bc-ad$) or the signs in the inverse.",
        "Adding matrices of different sizes.",
      ],
      formulas: [
        "$(AB)_{ij}=\\sum_kA_{ik}B_{kj}$; $AB\\neq BA$ in general",
        "$\\det\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}=ad-bc$",
        "$A^{-1}=\\frac1{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}$",
        "$AI=IA=A$; $AA^{-1}=I$",
        "rotation $\\begin{pmatrix}\\cos\\theta&-\\sin\\theta\\\\\\sin\\theta&\\cos\\theta\\end{pmatrix}$",
      ],
      deep: {
        intro: [
          "**Eigenvectors.** For some special vectors $\\mathbf v$, a matrix acts as a pure stretch: $A\\mathbf v=\\lambda\\mathbf v$. The number $\\lambda$ is an **eigenvalue**. For $\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$ the vector $\\langle1,1\\rangle$ has $\\lambda=3$ and $\\langle1,-1\\rangle$ has $\\lambda=1$; their product $3\\cdot1=3$ is the determinant. Eigenvalues describe long-run behavior, vibration frequencies and principal directions of data.",
          "**Products of determinants.** $\\det(AB)=\\det A\\det B$: composing transformations multiplies the area scale factors. It also shows $(AB)^{-1}=B^{-1}A^{-1}$, with the order reversed (to undo \"put on socks then shoes\" you take off shoes first).",
          "**Beyond $2\\times2$.** The same ideas hold for larger matrices. Computers solve systems with thousands of unknowns by matrix methods (Gaussian elimination), and machine learning models are largely products of matrices.",
        ],
        key: [
          "**Eigenvalue:** $A\\mathbf v=\\lambda\\mathbf v$.",
          "**$\\det(AB)=\\det A\\det B$** and $(AB)^{-1}=B^{-1}A^{-1}$.",
          "**Large systems** are solved by matrix algorithms.",
        ],
        example: [
          "**Eigenvalues.** $\\lambda=3,1$ for $\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$.",
          "**Reverse order.** $(AB)^{-1}=B^{-1}A^{-1}$.",
          "**Scale.** Rotation then scaling by $2$ multiplies area by $4$.",
        ],
        mistakes: [
          "Writing $(AB)^{-1}=A^{-1}B^{-1}$.",
          "Thinking only square matrices appear in applications.",
          "Forgetting that eigenvalues can be complex (a rotation has none that are real).",
        ],
        formulas: [
          "$A\\mathbf v=\\lambda\\mathbf v$, $\\det(A-\\lambda I)=0$",
          "$\\det(AB)=\\det A\\det B$",
          "$(AB)^{-1}=B^{-1}A^{-1}$",
        ],
      },
      quiz: [
        mc("Basics", "$\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}+\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$ equals", "$\\begin{pmatrix}1&3\\\\4&4\\end{pmatrix}$", ["$\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$", "$\\begin{pmatrix}2&1\\\\4&3\\end{pmatrix}$", "$\\begin{pmatrix}0&2\\\\3&0\\end{pmatrix}$"], "Add entry by entry."),
        mc("Basics", "The determinant of $\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$ is", "$-2$", ["$2$", "$10$", "$-10$"], "$4-6$."),
        mc("Key ideas", "Matrix multiplication is", "not commutative in general", ["always commutative", "entry by entry", "only for square matrices of size $1$"], "$AB\\neq BA$."),
        mc("Key ideas", "A matrix has an inverse exactly when its determinant is", "not $0$", ["$0$", "$1$", "positive"], "Divide by $ad-bc$."),
        mc("Worked examples", "For $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$, $B=\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$, $AB$ equals", "$\\begin{pmatrix}2&1\\\\4&3\\end{pmatrix}$", ["$\\begin{pmatrix}3&4\\\\1&2\\end{pmatrix}$", "$\\begin{pmatrix}0&2\\\\3&0\\end{pmatrix}$", "$A$"], "Columns of $A$ swap."),
        mc("Worked examples", "The solution of $2x+y=5$, $x+3y=10$ is", "$x=1,y=3$", ["$x=2,y=1$", "$x=3,y=1$", "$x=5,y=0$"], "$2+3=5$, $1+9=10$."),
        mc("Worked examples", "$\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}\\begin{pmatrix}3\\\\2\\end{pmatrix}$ equals", "$\\begin{pmatrix}-2\\\\3\\end{pmatrix}$", ["$\\begin{pmatrix}2\\\\-3\\end{pmatrix}$", "$\\begin{pmatrix}3\\\\2\\end{pmatrix}$", "$\\begin{pmatrix}-3\\\\-2\\end{pmatrix}$"], "A $90^\\circ$ rotation.", true),
        mc("Theory and proofs", "$|\\det M|$ tells you", "the factor by which areas are scaled", ["the rotation angle", "the number of rows", "the trace"], "Unit square to parallelogram."),
        mc("Theory and proofs", "$\\begin{pmatrix}2&4\\\\1&2\\end{pmatrix}$ has no inverse because", "its determinant is $0$", ["it is too small", "it has positive entries", "it is not square"], "$4-4=0$."),
        mc("Theory and proofs", "$AA^{-1}$ equals", "the identity matrix", ["the zero matrix", "$A$", "$A^2$"], "By definition."),
        mc("Common mistakes", "Multiplying matrices entry by entry is", "wrong: use row times column", ["correct", "correct only for $2\\times2$", "the definition"], "Row times column."),
        mc("Common mistakes", "A negative determinant means the transformation", "flips orientation", ["shrinks to a point", "is a rotation", "is the identity"], "A reflection."),
        mc("Common mistakes", "$(AB)^{-1}$ equals", "$B^{-1}A^{-1}$", ["$A^{-1}B^{-1}$", "$A^{-1}+B^{-1}$", "$(BA)$"], "Reverse the order.", true),
        mc("Quick reference", "The identity matrix $I$ satisfies", "$AI=IA=A$", ["$AI=0$", "$AI=I^2A$", "$AI=2A$"], "It does nothing."),
        mc("Quick reference", "$\\begin{pmatrix}3&0\\\\0&2\\end{pmatrix}$ multiplies areas by", "$6$", ["$5$", "$3$", "$2$"], "Determinant."),
      ],
    },
  );

  // ---- Polar: a point and its two descriptions; cardioid and circle. ----
  const pol = (() => {
    const ox = 80; const oy = 130; const s = 30;
    const px = ox + 2 * s; const py = oy - 2 * Math.sqrt(3) * s;
    let inner = text(240, 14, "the point (r, theta) = (4, 60 degrees)", label("fg-ta", "middle", 13));
    inner += arrow(ox - 20, oy, ox + 230, oy, "fg-axis") + arrow(ox, oy + 10, ox, oy - 125, "fg-axis");
    inner += line(ox, oy, px, py, "fg-a") + line(px, py, px, oy, "fg-ink", true) + line(ox, oy, px, oy, "fg-ink");
    inner += circle(px, py, 5, "fg-fill-b") + `<path d="M ${ox + 30},${oy} A 30,30 0 0,0 ${ox + 15},${oy - 26}" class="fg-c"/>`;
    inner += text(ox + 42, oy - 8, "60", label("fg-tc", "start", 11)) + text(px + 10, py + 4, "(2, 3.46)", label("fg-tb", "start", 11)) + text(ox + 22, oy - 62, "r = 4", label("fg-ta", "end", 12));
    inner += text(ox + s, oy + 16, "x = 2", label("fg-t", "middle", 11)) + text(px + 10, (py + oy) / 2, "y = 3.46", label("fg-t", "start", 11));
    inner += text(370, 70, "x = r cos(theta) = 2", label("fg-t", "middle", 12)) + text(370, 94, "y = r sin(theta) = 3.46", label("fg-t", "middle", 12)) + text(370, 124, "r = sqrt(x^2 + y^2) = 4", label("fg-tb", "middle", 12)) + text(370, 148, "check the quadrant!", label("fg-tm", "middle", 11));
    return FG.svg(inner, "The point with polar coordinates r equals 4 and angle 60 degrees, whose rectangular coordinates are (2, 3.46), with the right triangle showing x equals r cosine theta and y equals r sine theta", { w: 480, h: 176 });
  })();
  const curves = (() => {
    const mk = (cx, cy, s, f) => { let d = ""; for (let t = 0; t <= 2 * Math.PI + 0.01; t += 0.05) { const r = f(t); d += (d ? " L" : "M") + (cx + r * Math.cos(t) * s).toFixed(1) + "," + (cy - r * Math.sin(t) * s).toFixed(1); } return d; };
    let inner = text(240, 14, "polar curves", label("fg-ta", "middle", 13));
    inner += line(20, 100, 220, 100, "fg-axis") + line(70, 30, 70, 180, "fg-axis");
    inner += FG.path(mk(70, 100, 55, (t) => 1 + Math.cos(t)), "fg-a");
    inner += text(70, 190, "cardioid r = 1 + cos(theta)", label("fg-ta", "middle", 10));
    inner += line(260, 100, 460, 100, "fg-axis") + line(360, 30, 360, 180, "fg-axis");
    inner += FG.path(mk(360, 100, 60, (t) => Math.cos(2 * t)), "fg-c");
    inner += text(360, 190, "rose r = cos(2 theta): 4 petals", label("fg-tc", "middle", 10));
    return FG.svg(inner, "Two polar curves: a cardioid r equals 1 plus cosine theta, and a four-petal rose r equals cosine of 2 theta", { w: 480, h: 202 });
  })();
  FIGURES["polar-coordinates-conversion-polar-curves"] = [
    { section: "Key ideas", caption: "Distance and angle versus horizontal and vertical steps.", svg: pol },
    { section: "Worked examples", caption: "A cardioid and a four-petal rose.", svg: curves },
  ];

  // ---- Vectors: addition and the angle/projection picture. ----
  const vadd = (() => {
    const ox = 60; const oy = 160; const s = 24;
    const P = (x, y) => [ox + x * s, oy - y * s];
    let inner = text(240, 14, "u = <3,4> and v = <1,-2>: u + v = <4,2>", label("fg-ta", "middle", 12));
    inner += line(ox - 10, oy, ox + 160, oy, "fg-axis") + line(ox, oy + 10, ox, oy - 120, "fg-axis");
    inner += arrow(...P(0, 0), ...P(3, 4), "fg-a") + arrow(...P(3, 4), ...P(4, 2), "fg-b") + arrow(...P(0, 0), ...P(4, 2), "fg-c");
    inner += text(...P(1.2, 2.6), "u", label("fg-ta", "end", 13)) + text(...P(3.8, 3.4), "v", label("fg-tb", "start", 13)) + text(...P(2.6, 0.6), "u + v", label("fg-tc", "middle", 12));
    inner += text(330, 66, "|u| = sqrt(9 + 16) = 5", label("fg-t", "middle", 12)) + text(330, 90, "u + v = <3+1, 4-2> = <4,2>", label("fg-t", "middle", 12)) + text(330, 120, "plane: 100 east + 30 north", label("fg-tm", "middle", 11)) + text(330, 138, "speed = sqrt(10900) = 104.4", label("fg-tm", "middle", 11));
    return FG.svg(inner, "Vector u equals (3,4) drawn from the origin, vector v equals (1,-2) drawn from its tip, and the resultant u plus v equals (4,2) from the origin", { w: 480, h: 176 });
  })();
  const proj = (() => {
    const ox = 130; const oy = 138; const s = 22;
    const P = (x, y) => [ox + x * s, oy - y * s];
    let inner = text(240, 14, "projection of u = <3,4> onto v = <1,-2>", label("fg-ta", "middle", 12));
    inner += line(ox - 60, oy, ox + 140, oy, "fg-axis") + line(ox, oy + 56, ox, oy - 100, "fg-axis");
    inner += arrow(...P(0, 0), ...P(3, 4), "fg-a") + arrow(...P(0, 0), ...P(1, -2), "fg-b") + line(...P(-1, 2), ...P(1, -2), "fg-b", true) + arrow(...P(0, 0), ...P(-1, 2), "fg-c") + line(...P(3, 4), ...P(-1, 2), "fg-ink", true);
    inner += text(...P(3.2, 4.1), "u", label("fg-ta", "start", 13)) + text(...P(1.2, -2), "v", label("fg-tb", "start", 13)) + text(...P(-1.1, 2.2), "proj = <-1,2>", label("fg-tc", "end", 11));
    inner += text(350, 60, "u . v = 3 - 8 = -5", label("fg-t", "middle", 12)) + text(350, 84, "cos(theta) = -5 / (5 sqrt 5)", label("fg-t", "middle", 11)) + text(350, 108, "theta = 116.6 degrees (obtuse)", label("fg-tb", "middle", 12)) + text(350, 134, "proj = (u.v / |v|^2) v = -1 x v", label("fg-tc", "middle", 11));
    return FG.svg(inner, "Vector u equals (3,4) and vector v equals (1,-2) with the projection of u onto v equal to (-1,2), pointing opposite to v because the angle between them is obtuse, about 116.6 degrees", { w: 480, h: 194 });
  })();
  FIGURES["vectors-in-the-plane-components-dot-product-projection"] = [
    { section: "Key ideas", caption: "Vectors add tip to tail, component by component.", svg: vadd },
    { section: "Worked examples", caption: "The dot product gives the angle and the projection.", svg: proj },
  ];

  // ---- Matrices: unit square to parallelogram; solving a system. ----
  const unit = (() => {
    const ox = 70; const oy = 150; const s = 40;
    const P = (x, y) => [ox + x * s, oy - y * s];
    let inner = text(240, 14, "M = [[2,1],[1,2]]: columns are where i and j go", label("fg-ta", "middle", 12));
    inner += line(ox - 20, oy, ox + 160, oy, "fg-axis") + line(ox, oy + 10, ox, oy - 120, "fg-axis");
    inner += poly([P(0, 0), P(1, 0), P(1, 1), P(0, 1)], "fg-fill-a") + poly([P(0, 0), P(2, 1), P(3, 3), P(1, 2)], "fg-fill-b");
    inner += text(...P(0.2, 0.5), "area 1", label("fg-t", "start", 10)) + text(...P(1.4, 1.5), "area 3", label("fg-tb", "middle", 12));
    inner += text(...P(2.2, 0.8), "(2,1)", label("fg-tb", "start", 11)) + text(...P(0.1, 2.3), "(1,2)", label("fg-tb", "end", 11));
    inner += text(350, 70, "det M = 2x2 - 1x1 = 3", label("fg-tb", "middle", 13)) + text(350, 98, "areas are multiplied by 3", label("fg-t", "middle", 12)) + text(350, 124, "det = 0: square is flattened,", label("fg-tm", "middle", 11)) + text(350, 140, "no inverse", label("fg-tm", "middle", 11));
    return FG.svg(inner, "The unit square and its image under the matrix with rows (2,1) and (1,2), a parallelogram spanned by (2,1) and (1,2) with area equal to the determinant 3", { w: 480, h: 176 });
  })();
  const sys = (() => {
    const ox = 60; const oy = 160; const s = 24;
    const P = (x, y) => [ox + x * s, oy - y * s];
    let inner = text(240, 14, "2x + y = 5 and x + 3y = 10", label("fg-ta", "middle", 13));
    inner += line(ox - 10, oy, ox + 220, oy, "fg-axis") + line(ox, oy + 10, ox, oy - 130, "fg-axis");
    inner += line(...P(0, 5), ...P(3, -1), "fg-a") + line(...P(0, 10 / 3), ...P(9, 0.33), "fg-b");
    inner += circle(...P(1, 3), 5, "fg-fill-c") + text(...P(1.3, 3.3), "(1, 3)", label("fg-tc", "start", 12));
    inner += text(350, 56, "M x = b", label("fg-ta", "middle", 13)) + text(350, 82, "det M = 6 - 1 = 5", label("fg-t", "middle", 12)) + text(350, 106, "x = M^-1 b = (1/5)[[3,-1],[-1,2]] (5,10)", label("fg-t", "middle", 10)) + text(350, 130, "= (1, 3)", label("fg-tc", "middle", 13)) + text(350, 152, "check: 2+3 = 5, 1+9 = 10", label("fg-tm", "middle", 11));
    return FG.svg(inner, "The lines 2x plus y equals 5 and x plus 3y equals 10 crossing at (1,3), the solution found by multiplying by the inverse matrix", { w: 480, h: 180 });
  })();
  FIGURES["matrices-first-look-arithmetic-determinants-transformations"] = [
    { section: "Key ideas", caption: "A matrix moves the unit square; the determinant is the area scale.", svg: unit },
    { section: "Worked examples", caption: "Solving a system with the inverse matrix.", svg: sys },
  ];
})();
