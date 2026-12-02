// Built-in topics (Mathematics, high school, Geometry completion): coordinate geometry;
// transformations; volume and surface area; geometric proofs.
(() => {
  const { text, line, arrow, rect, circle, poly } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "coordinate-geometry-distance-midpoint-slope-area",
      subject: "Mathematics",
      stage: "High school",
      title: "Coordinate Geometry: Distance, Midpoint, Slope and Area",
      keywords: ["coordinate geometry", "distance formula", "finding the midpoint of a segment", "slope of parallel and perpendicular lines", "distance from a point to a line", "area of a triangle from coordinates", "proving a quadrilateral is a parallelogram with coordinates", "centroid of a triangle", "collinear points", "analytic geometry", "equation of a perpendicular bisector"],
      intro: [
        "**Coordinate geometry** places shapes on a grid so that geometry questions become algebra. With points as pairs $(x,y)$ you can **compute** lengths, midpoints and slopes, and **prove** things about shapes by calculation: whether a quadrilateral is a parallelogram, whether three points lie on a line, or how far a point is from a line.",
        "Three formulas do most of the work. The **distance formula** (the Pythagorean theorem in coordinates) gives lengths; the **midpoint formula** averages coordinates; and **slope** $\\frac{y_2-y_1}{x_2-x_1}$ describes direction, with parallel lines having equal slopes and perpendicular lines having slopes that are negative reciprocals.",
        "The method is always the same: translate the geometric condition into an equation about coordinates (equal lengths, equal slopes, product of slopes $-1$), compute, and read off the conclusion.",
      ],
      key: [
        "**Distance:** $d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$. From $(1,2)$ to $(7,10)$: $\\sqrt{36+64}=10$.",
        "**Midpoint:** $\\left(\\frac{x_1+x_2}2,\\frac{y_1+y_2}2\\right)$; the midpoint of $(1,2)$ and $(7,10)$ is $(4,6)$.",
        "**Slope:** $m=\\frac{y_2-y_1}{x_2-x_1}$, here $\\frac86=\\frac43$. **Parallel:** equal slopes. **Perpendicular:** $m_1m_2=-1$, so the perpendicular slope is $-\\frac34$.",
        "**Triangle area** from vertices: $\\frac12|x_1(y_2-y_3)+x_2(y_3-y_1)+x_3(y_1-y_2)|$. For $(0,0),(6,0),(2,5)$ the area is $\\frac12\\cdot6\\cdot5=15$.",
        "**Distance from a point to a line** $Ax+By+C=0$: $\\frac{|Ax_0+By_0+C|}{\\sqrt{A^2+B^2}}$. From $(3,4)$ to $3x+4y-5=0$: $\\frac{|9+16-5|}5=4$.",
        "**Centroid** of a triangle is the average of its vertices: $(0,0),(6,0),(3,9)$ gives $(3,3)$.",
      ],
      theory: [
        "**Why the distance formula works.** The horizontal and vertical differences $\\Delta x=x_2-x_1$ and $\\Delta y=y_2-y_1$ are the legs of a right triangle whose hypotenuse is the segment. The Pythagorean theorem gives $d^2=\\Delta x^2+\\Delta y^2$. Squaring removes the signs, so the order of the points does not matter. The equation of a circle $(x-h)^2+(y-k)^2=r^2$ says exactly \"distance to $(h,k)$ equals $r$\".",
        "**Why perpendicular slopes multiply to $-1$.** Rotating a direction vector $(a,b)$ by $90^\\circ$ gives $(-b,a)$. The first has slope $\\frac ba$ and the second $\\frac a{-b}=-\\frac ab$, and the product is $\\frac ba\\cdot\\left(-\\frac ab\\right)=-1$. So a line of slope $\\frac43$ is perpendicular to one of slope $-\\frac34$. (A horizontal line is perpendicular to a vertical one, where slope is undefined.)",
        "**Proving shapes with coordinates.** A quadrilateral is a parallelogram if both pairs of opposite sides have equal slopes, or if its diagonals have the same midpoint. For $A(0,0),B(4,1),C(5,4),D(1,3)$: slope $AB=\\frac14$ and $DC=\\frac{4-3}{5-1}=\\frac14$; slope $AD=3$ and $BC=\\frac{3}{1}=3$. The diagonals $AC$ and $BD$ both have midpoint $(2.5,2)$. It is a parallelogram, but not a rectangle since $\\frac14\\cdot3\\neq-1$.",
        "**Why the point-line distance formula has that form.** The distance from $(x_0,y_0)$ to the line is measured along the perpendicular. The vector $(A,B)$ is perpendicular to the line, so projecting the displacement from any point on the line onto the unit vector $\\frac{(A,B)}{\\sqrt{A^2+B^2}}$ gives $\\frac{|Ax_0+By_0+C|}{\\sqrt{A^2+B^2}}$. Parallel lines $y=2x+1$ and $y=2x-4$ are therefore $\\frac{|-4-1|}{\\sqrt5}=\\sqrt5\\approx2.236$ apart.",
      ],
      proofs: [
        "**Distance, midpoint and slope.** For $A(1,2)$, $B(7,10)$: $AB=\\sqrt{6^2+8^2}=10$; midpoint $(4,6)$; slope $\\frac{8}{6}=\\frac43$. The perpendicular bisector passes through $(4,6)$ with slope $-\\frac34$: $y-6=-\\frac34(x-4)$.",
        "**Collinear points.** For $(1,1),(3,5),(5,9)$ the slope from the first to the second is $\\frac{5-1}{3-1}=2$ and from the second to the third is $\\frac{9-5}{5-3}=2$. Equal slopes through a shared point mean the three points lie on one line.",
        "**Triangle area.** Vertices $(0,0),(6,0),(2,5)$: base $6$ along the $x$-axis and height $5$, area $15$. By the formula $\\frac12|0+6(5-0)+2(0-0)|=15$.",
        "**Parallelogram test.** $A(0,0),B(4,1),C(5,4),D(1,3)$: both pairs of opposite sides have equal slopes ($\\frac14$ and $3$) and the diagonal midpoints agree, so $ABCD$ is a parallelogram. Its sides are $\\sqrt{17}$ and $\\sqrt{10}$, unequal, so it is not a rhombus.",
        "**Centroid and a circle.** The medians of triangle $(0,0),(6,0),(3,9)$ meet at the centroid $(3,3)$. The circle with diameter from $(1,2)$ to $(7,10)$ has center $(4,6)$ and radius $5$: $(x-4)^2+(y-6)^2=25$.",
        "**Point to line.** The distance from $(3,4)$ to $3x+4y-5=0$ is $\\frac{|3\\cdot3+4\\cdot4-5|}{\\sqrt{9+16}}=\\frac{20}5=4$. The foot of the perpendicular is $(3,4)-4\\cdot\\frac{(3,4)}5=(0.6,0.8)$, which lies on the line since $1.8+3.2-5=0$.",
      ],
      example: [
        "**Maps and GPS.** Distances on a city grid use the distance formula; the midpoint is the fair meeting point of two friends.",
        "**Games and graphics.** Collision detection checks whether the distance between two centers is less than the sum of their radii.",
        "**Surveying and design.** Land areas are computed from the corner coordinates with the shoelace formula.",
      ],
      mistakes: [
        "Using $\\frac{x_2-x_1}{y_2-y_1}$ for slope (rise over run is $\\frac{\\Delta y}{\\Delta x}$).",
        "Forgetting to square root in the distance formula, or subtracting in different orders inside a coordinate.",
        "Taking the perpendicular slope as the plain negative $-m$ rather than $-\\frac1m$.",
        "Adding coordinates instead of averaging them for a midpoint.",
        "Concluding \"parallelogram\" after checking only one pair of sides.",
      ],
      formulas: [
        "$d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$",
        "midpoint $\\left(\\frac{x_1+x_2}2,\\frac{y_1+y_2}2\\right)$",
        "$m=\\frac{y_2-y_1}{x_2-x_1}$; parallel $m_1=m_2$; perpendicular $m_1m_2=-1$",
        "point to line $\\frac{|Ax_0+By_0+C|}{\\sqrt{A^2+B^2}}$",
        "centroid $\\left(\\frac{x_1+x_2+x_3}3,\\frac{y_1+y_2+y_3}3\\right)$",
      ],
      deep: {
        intro: [
          "**Vectors make it cleaner.** A displacement is a vector $(\\Delta x,\\Delta y)$; its length is the distance and two vectors are perpendicular exactly when their **dot product** $a_1b_1+a_2b_2=0$. This avoids dividing by zero for vertical lines and works the same in three dimensions.",
          "**The shoelace formula.** The area of a polygon with vertices $(x_i,y_i)$ in order is $\\frac12\\left|\\sum(x_iy_{i+1}-x_{i+1}y_i)\\right|$. It comes from adding signed areas of triangles from the origin.",
          "**Other distances.** The straight-line (Euclidean) distance is not the only one: on a city grid the **taxicab distance** $|\\Delta x|+|\\Delta y|$ is more realistic, and the \"circle\" of radius $r$ in it is a diamond.",
        ],
        key: [
          "**Dot product $=0$** means perpendicular.",
          "**Shoelace** gives polygon area.",
          "**Taxicab distance** has diamond-shaped circles.",
        ],
        example: [
          "**Dot product.** $(3,4)\\cdot(-4,3)=0$.",
          "**Shoelace.** The square $(0,0),(2,0),(2,2),(0,2)$ gives $4$.",
          "**Taxicab.** From $(0,0)$ to $(3,4)$ is $7$, not $5$.",
        ],
        mistakes: [
          "Applying the slope test to vertical lines.",
          "Listing polygon vertices out of order in the shoelace formula.",
          "Assuming all distance notions give the same circles.",
        ],
        formulas: [
          "$\\mathbf a\\cdot\\mathbf b=0\\iff\\mathbf a\\perp\\mathbf b$",
          "shoelace: $\\frac12\\left|\\sum(x_iy_{i+1}-x_{i+1}y_i)\\right|$",
          "taxicab $|\\Delta x|+|\\Delta y|$",
        ],
      },
      quiz: [
        mc("Basics", "The distance from $(1,2)$ to $(7,10)$ is", "$10$", ["$14$", "$8$", "$100$"], "$\\sqrt{36+64}$."),
        mc("Basics", "The midpoint of $(1,2)$ and $(7,10)$ is", "$(4,6)$", ["$(8,12)$", "$(3,4)$", "$(6,8)$"], "Average each coordinate."),
        mc("Key ideas", "A line perpendicular to a line of slope $\\frac43$ has slope", "$-\\frac34$", ["$-\\frac43$", "$\\frac34$", "$\\frac43$"], "Negative reciprocal."),
        mc("Key ideas", "The area of the triangle $(0,0),(6,0),(2,5)$ is", "$15$", ["$30$", "$11$", "$12$"], "Half base times height."),
        mc("Worked examples", "The distance from $(3,4)$ to $3x+4y-5=0$ is", "$4$", ["$20$", "$5$", "$\\frac45$"], "$20/5$."),
        mc("Worked examples", "The centroid of $(0,0),(6,0),(3,9)$ is", "$(3,3)$", ["$(3,9)$", "$(6,9)$", "$(2,3)$"], "Average the vertices."),
        mc("Worked examples", "$A(0,0),B(4,1),C(5,4),D(1,3)$ is a parallelogram because", "opposite sides have equal slopes and the diagonals share a midpoint", ["all sides are equal", "all angles are right angles", "it has a diagonal of length $5$"], "Slopes $\\frac14$ and $3$.", true),
        mc("Theory and proofs", "The distance formula is the", "Pythagorean theorem in coordinates", ["law of sines", "quadratic formula", "slope formula"], "Legs $\\Delta x$, $\\Delta y$."),
        mc("Theory and proofs", "Perpendicular slopes multiply to", "$-1$", ["$1$", "$0$", "$2$"], "Rotating $(a,b)$ gives $(-b,a)$."),
        mc("Theory and proofs", "The distance between $y=2x+1$ and $y=2x-4$ is", "$\\sqrt5$", ["$5$", "$3$", "$\\frac5{\\sqrt2}$"], "$\\frac{|{-4}-1|}{\\sqrt5}$.", true),
        mc("Common mistakes", "Slope is", "rise over run, $\\frac{\\Delta y}{\\Delta x}$", ["$\\frac{\\Delta x}{\\Delta y}$", "$\\Delta x\\Delta y$", "$\\Delta y-\\Delta x$"], "Vertical change per horizontal change."),
        mc("Common mistakes", "To find a midpoint you", "average the coordinates", ["add the coordinates", "multiply them", "subtract them"], "Halfway."),
        mc("Common mistakes", "Checking only one pair of opposite sides is parallel proves", "only a trapezoid", ["a parallelogram", "a rectangle", "a square"], "Need both pairs.", true),
        mc("Quick reference", "$(1,1),(3,5),(5,9)$ are", "collinear (all slopes $2$)", ["a right triangle", "vertices of a square", "on a circle"], "Same slope between neighbors."),
        mc("Quick reference", "A circle with diameter from $(1,2)$ to $(7,10)$ has radius", "$5$", ["$10$", "$25$", "$\\sqrt{50}$"], "Half the diameter $10$."),
      ],
    },
    {
      id: "transformations-reflections-rotations-translations-dilations",
      subject: "Mathematics",
      stage: "High school",
      title: "Transformations: Reflections, Rotations, Translations and Dilations",
      keywords: ["transformations reflections rotations dilations", "rigid motions and congruence", "reflect a point over the x axis", "rotating a point 90 degrees about the origin", "dilation and scale factor", "translation vectors", "composition of transformations", "effect of dilation on area", "symmetry of shapes", "transformations in the coordinate plane", "isometry"],
      intro: [
        "A **transformation** moves every point of the plane according to a rule. Four basic ones appear in geometry: a **translation** slides every point the same way, a **reflection** flips across a line, a **rotation** turns about a point, and a **dilation** scales distances from a center.",
        "The first three are **rigid motions** (isometries): they preserve distances and angles, so the image is **congruent** to the original. A dilation preserves angles and shape but multiplies all lengths by the **scale factor** $k$, so the image is **similar**. This gives a clean definition: two figures are congruent when a rigid motion maps one onto the other, and similar when a rigid motion followed by a dilation does.",
        "In coordinates every transformation is a simple formula, such as reflecting over the $x$-axis $(x,y)\\mapsto(x,-y)$ or rotating $90^\\circ$ counterclockwise $(x,y)\\mapsto(-y,x)$, and **compositions** (doing one after another) describe more complicated motions.",
      ],
      key: [
        "**Translation** by $(a,b)$: $(x,y)\\mapsto(x+a,y+b)$.",
        "**Reflections:** over the $x$-axis $(x,y)\\mapsto(x,-y)$; over the $y$-axis $(-x,y)$; over $y=x$ swap: $(y,x)$. So $(3,2)\\mapsto(3,-2),(-3,2),(2,3)$.",
        "**Rotations about the origin (counterclockwise):** $90^\\circ$: $(x,y)\\mapsto(-y,x)$; $180^\\circ$: $(-x,-y)$; $270^\\circ$ (or $90^\\circ$ clockwise): $(y,-x)$. So $(3,2)\\mapsto(-2,3),(-3,-2),(2,-3)$.",
        "**Dilation** with center the origin and scale factor $k$: $(x,y)\\mapsto(kx,ky)$; $(3,2)\\mapsto(6,4)$ when $k=2$. Lengths scale by $k$, **areas by $k^2$**.",
        "**Rigid motions preserve** distance, angle measure, parallelism and area; **dilations preserve** angles and parallelism but not lengths or area.",
        "**About another center:** translate the center to the origin, transform, translate back. Rotating $(4,1)$ by $90^\\circ$ about $(1,1)$: $(3,0)\\to(0,3)\\to(1,4)$.",
      ],
      theory: [
        "**Why the rotation formula is $(x,y)\\mapsto(-y,x)$.** The point $(1,0)$ on the $x$-axis rotates to $(0,1)$ on the $y$-axis, and $(0,1)$ rotates to $(-1,0)$. A rotation is linear, so $(x,y)=x(1,0)+y(0,1)$ goes to $x(0,1)+y(-1,0)=(-y,x)$. The same reasoning gives every other quarter turn, and it is why multiplication by $i$ in the complex plane is a quarter turn.",
        "**Why a reflection preserves distance but reverses orientation.** A reflection across a line is its own inverse (reflect twice and you are back) and the line is the perpendicular bisector of each segment from a point to its image, so distances to the line are preserved. But a figure's clockwise order of vertices becomes counterclockwise: a reflection reverses orientation, while translations and rotations preserve it.",
        "**Composition.** Two reflections in parallel lines give a translation (twice the distance between the lines); two reflections in intersecting lines give a rotation (twice the angle between them); a reflection followed by a translation along the mirror is a **glide reflection**. Every rigid motion of the plane is a translation, rotation, reflection or glide reflection, and order matters: translate then reflect is generally different from reflect then translate.",
        "**Dilations scale area by $k^2$.** The triangle $(1,1),(4,1),(1,3)$ has area $\\frac12\\cdot3\\cdot2=3$. A dilation by $2$ gives $(2,2),(8,2),(2,6)$ with area $\\frac12\\cdot6\\cdot4=12=4\\cdot3$. A dilation by $\\frac12$ gives area $\\frac34$. Lengths multiply by $k$ and areas by $k^2$; for solids volumes multiply by $k^3$.",
      ],
      proofs: [
        "**Reflections of a point.** $(3,2)$: over the $x$-axis $(3,-2)$; over the $y$-axis $(-3,2)$; over $y=x$ $(2,3)$; over the line $x=2$: the point is $1$ to the right of the line, so the image is $1$ to the left, $(1,2)$. And $(5,3)$ over $x=2$ goes to $(-1,3)$.",
        "**Rotations.** $(3,2)$ rotated $90^\\circ$ counterclockwise about the origin is $(-2,3)$; $180^\\circ$ gives $(-3,-2)$; $90^\\circ$ clockwise gives $(2,-3)$. Distance from the origin stays $\\sqrt{13}$ each time.",
        "**Rotation about another point.** Rotate $(4,1)$ by $90^\\circ$ counterclockwise about $(1,1)$: subtract the center to get $(3,0)$, rotate to $(0,3)$, add the center back to get $(1,4)$. The distance from the center remains $3$.",
        "**Dilation.** With center the origin and $k=2$: $(1,1),(4,1),(1,3)\\mapsto(2,2),(8,2),(2,6)$. Side lengths $3,2,\\sqrt{13}$ become $6,4,2\\sqrt{13}$; the area goes from $3$ to $12$. Dilating by $k=\\frac12$ shrinks lengths to half and area to $\\frac34$.",
        "**Composition order.** Take $P=(2,1)$. Reflect over the $x$-axis then translate by $(3,0)$: $(2,-1)\\to(5,-1)$. Translate first, then reflect: $(5,1)\\to(5,-1)$. Here they agree, but with translation $(0,3)$: reflect then translate gives $(2,-1)\\to(2,2)$, translate then reflect gives $(2,4)\\to(2,-4)$. Order matters.",
        "**Congruence by rigid motion.** Triangle $A(0,0),B(3,0),C(0,4)$ and $A'(1,1),B'(1,4),C'(-3,1)$: rotating $90^\\circ$ counterclockwise gives $(0,0),(0,3),(-4,0)$ and translating by $(1,1)$ gives $(1,1),(1,4),(-3,1)$. Side lengths $3,4,5$ match, so the triangles are congruent.",
      ],
      example: [
        "**Design and art.** Wallpaper patterns, tilings and logos are built from translations, reflections and rotations; a snowflake has $6$ rotations and $6$ reflections.",
        "**Computer graphics.** Moving, flipping, turning and zooming an image are exactly these four transformations applied to every pixel's coordinates.",
        "**Photographs and maps.** Zooming is a dilation; a photocopy at $150\\%$ multiplies lengths by $1.5$ and areas by $2.25$.",
      ],
      mistakes: [
        "Confusing the rotation formulas, so that the point moves the wrong way: check with $(1,0)\\to(0,1)$ for $90^\\circ$ counterclockwise.",
        "Rotating about a center other than the origin without first subtracting the center.",
        "Scaling area by $k$ instead of $k^2$.",
        "Assuming the order of a composition does not matter.",
        "Calling a dilation a rigid motion (it does not preserve length).",
      ],
      formulas: [
        "translation $(x+a,y+b)$; reflection over $x$-axis $(x,-y)$",
        "rotation $90^\\circ$: $(-y,x)$; $180^\\circ$: $(-x,-y)$",
        "dilation $(kx,ky)$: length $\\times k$, area $\\times k^2$",
        "reflections in parallel lines $d$ apart: translation by $2d$",
        "reflections in lines at angle $\\theta$: rotation by $2\\theta$",
      ],
      deep: {
        intro: [
          "**Matrices represent transformations.** A rotation by angle $\\theta$ is $\\begin{pmatrix}\\cos\\theta&-\\sin\\theta\\\\\\sin\\theta&\\cos\\theta\\end{pmatrix}$ and a dilation by $k$ is $kI$. Composition of transformations is matrix multiplication, which is why the order matters: matrix multiplication is not commutative.",
          "**Symmetry groups.** The set of rigid motions that map a shape onto itself form its symmetry group. An equilateral triangle has $6$ (three rotations including the identity and three reflections); a square has $8$. Classifying such groups leads to frieze and wallpaper patterns (there are exactly $7$ and $17$ types).",
          "**Similarity and fractals.** A figure that is made of scaled copies of itself (the Sierpinski triangle consists of $3$ copies at scale $\\frac12$) has dimension $\\frac{\\ln3}{\\ln2}\\approx1.585$: dilations explain why a fractal's size scales by a non-integer power.",
        ],
        key: [
          "**Matrices** represent and compose transformations.",
          "**Symmetry groups** count the motions that fix a shape.",
          "**Self-similar** figures have fractional dimension.",
        ],
        example: [
          "**Symmetry count.** A regular hexagon has $12$ symmetries.",
          "**Matrix.** For $\\theta=90^\\circ$ the matrix sends $(x,y)\\to(-y,x)$.",
          "**Fractal.** Three half-size copies give dimension $\\frac{\\ln 3}{\\ln 2}$.",
        ],
        mistakes: [
          "Multiplying transformation matrices in the wrong order.",
          "Thinking symmetric shapes have only reflection symmetry.",
          "Assuming dimension must be a whole number.",
        ],
        formulas: [
          "rotation matrix $\\begin{pmatrix}\\cos\\theta&-\\sin\\theta\\\\\\sin\\theta&\\cos\\theta\\end{pmatrix}$",
          "regular $n$-gon has $2n$ symmetries",
          "self-similar dimension $\\frac{\\ln N}{\\ln(1/r)}$",
        ],
      },
      quiz: [
        mc("Basics", "Reflecting $(3,2)$ over the $x$-axis gives", "$(3,-2)$", ["$(-3,2)$", "$(2,3)$", "$(-3,-2)$"], "$y$ changes sign."),
        mc("Basics", "Rotating $(3,2)$ by $90^\\circ$ counterclockwise about the origin gives", "$(-2,3)$", ["$(2,-3)$", "$(-3,-2)$", "$(3,-2)$"], "$(x,y)\\to(-y,x)$."),
        mc("Key ideas", "Which is NOT a rigid motion?", "a dilation with $k=2$", ["a reflection", "a rotation", "a translation"], "It changes lengths."),
        mc("Key ideas", "A dilation by $k=2$ sends $(3,2)$ to", "$(6,4)$", ["$(5,4)$", "$(3,2)$", "$(1.5,1)$"], "Multiply both coordinates."),
        mc("Worked examples", "A dilation by $2$ multiplies a triangle's area by", "$4$", ["$2$", "$8$", "$16$"], "Area scales by $k^2$."),
        mc("Worked examples", "Rotating $(4,1)$ by $90^\\circ$ about $(1,1)$ gives", "$(1,4)$", ["$(-1,4)$", "$(-4,1)$", "$(1,-2)$"], "Subtract, rotate, add back."),
        mc("Worked examples", "Reflecting $(5,3)$ over the line $x=2$ gives", "$(-1,3)$", ["$(5,-3)$", "$(-5,3)$", "$(1,3)$"], "$3$ to the right becomes $3$ to the left."),
        mc("Theory and proofs", "Two reflections in parallel lines $d$ apart give", "a translation by $2d$", ["a rotation", "a reflection", "the identity"], "Composition."),
        mc("Theory and proofs", "A reflection reverses", "orientation", ["distances", "angle measures", "area"], "Clockwise becomes counterclockwise."),
        mc("Theory and proofs", "Two figures are congruent when", "a rigid motion maps one onto the other", ["a dilation by $2$ maps one onto the other", "they have equal area only", "they look alike"], "Same size and shape.", true),
        mc("Common mistakes", "Area scales under a dilation by $k$ as", "$k^2$", ["$k$", "$k^3$", "it does not change"], "Two dimensions."),
        mc("Common mistakes", "Transformation order", "can matter", ["never matters", "always matters", "matters only for dilations"], "Reflect then translate differs from translate then reflect."),
        mc("Common mistakes", "To rotate about a point other than the origin you first", "subtract the center, rotate, then add it back", ["rotate the center", "reflect first", "double the angle"], "Move the center to the origin.", true),
        mc("Quick reference", "$180^\\circ$ rotation about the origin sends $(x,y)$ to", "$(-x,-y)$", ["$(y,x)$", "$(-y,x)$", "$(x,-y)$"], "Half turn."),
        mc("Quick reference", "A square has how many symmetries (rotations and reflections)?", "$8$", ["$4$", "$16$", "$2$"], "$4$ rotations and $4$ reflections."),
      ],
    },
    {
      id: "volume-surface-area-prisms-cylinders-cones-spheres",
      subject: "Mathematics",
      stage: "High school",
      title: "Volume and Surface Area of Solids",
      keywords: ["volume and surface area", "volume of a cylinder cone and sphere", "surface area of a cylinder", "volume of a pyramid", "volume of a rectangular prism", "scaling volume and surface area", "slant height of a cone", "formulas for 3d shapes", "how much water does a cylinder hold", "capacity and unit conversion volume", "lateral area"],
      intro: [
        "**Volume** measures how much space a solid occupies (cubic units) and **surface area** measures the area of its outside (square units). Volume answers \"how much does it hold?\" (a water tank, a box of cereal); surface area answers \"how much material covers it?\" (paint, wrapping paper, a label).",
        "Almost every volume formula follows two principles: **prisms and cylinders** have volume (area of the base) $\\times$ (height), and **pyramids and cones** have exactly **one third** of that. The sphere is the special case with $V=\\frac43\\pi r^3$ and $S=4\\pi r^2$.",
        "Surface area is found by **unfolding** the solid into flat pieces (a net) and adding their areas. A cylinder becomes two circles and a rectangle; a cone becomes a circle and a sector, which uses the **slant height**.",
      ],
      key: [
        "**Box** $l\\times w\\times h$: $V=lwh$, $S=2(lw+lh+wh)$. A $2\\times3\\times4$ box has $V=24$ and $S=2(6+8+12)=52$. A cube of side $3$: $V=27$, $S=54$.",
        "**Cylinder** radius $r$, height $h$: $V=\\pi r^2h$, $S=2\\pi r^2+2\\pi rh=2\\pi r(r+h)$. For $r=3,h=5$: $V=45\\pi\\approx141.4$, $S=48\\pi\\approx150.8$.",
        "**Cone:** $V=\\frac13\\pi r^2h$, $S=\\pi r^2+\\pi rl$ with slant height $l=\\sqrt{r^2+h^2}$. For $r=3,h=4$: $l=5$, $V=12\\pi\\approx37.7$, $S=24\\pi\\approx75.4$.",
        "**Pyramid** with base area $B$ and height $h$: $V=\\frac13Bh$. A square base of side $6$ and height $4$: $V=\\frac13\\cdot36\\cdot4=48$.",
        "**Sphere:** $V=\\frac43\\pi r^3$, $S=4\\pi r^2$. For $r=3$: $V=36\\pi\\approx113.1$ and $S=36\\pi$. For $r=6$: $V=288\\pi\\approx904.8$.",
        "**Scaling:** multiplying every length by $k$ multiplies surface areas by $k^2$ and volumes by $k^3$: doubling a cube's side makes its volume $8$ times larger.",
      ],
      theory: [
        "**Why prisms are base times height.** Stack identical layers: a layer of thickness $\\Delta h$ above a base of area $B$ has volume $B\\Delta h$, and the layers add to $Bh$. This **layer** (Cavalieri) principle holds for any solid whose cross sections have the same area at every height, including a slanted prism or a cylinder, so $V=\\pi r^2h$ for a cylinder.",
        "**Why cones and pyramids are one third.** Three congruent pyramids with a square base and apex above a corner of a cube fit together to fill the cube, so each has $\\frac13$ of the cube's volume. In general a cone has $\\frac13$ of the volume of the cylinder with the same base and height; with $r=3$ and $h=4$ the cylinder holds $36\\pi$ and the cone $12\\pi$. Calculus confirms it because the cross-section area grows as the square of the distance from the apex.",
        "**Why the sphere has $\\frac43\\pi r^3$.** Archimedes compared a hemisphere of radius $r$, a cylinder of radius $r$ and height $r$ minus a cone, and showed their cross sections have equal area at every height ($\\pi r^2-\\pi y^2=\\pi(r^2-y^2)$). So the hemisphere has volume $\\pi r^3-\\frac13\\pi r^3=\\frac23\\pi r^3$ and the sphere twice that. Its surface area $4\\pi r^2$ is exactly four great circles, and it is the derivative of the volume.",
        "**Why area and volume scale differently.** A solid scaled by $k$ has every surface patch scaled by $k$ in two directions and the volume by $k$ in three. A sphere of radius $6$ has $\\frac{288\\pi}{36\\pi}=8$ times the volume of one with radius $3$ but only $4$ times the surface area. This is why small animals lose heat faster than large ones (more surface per unit of volume) and why a giant cannot be a scaled-up person.",
      ],
      proofs: [
        "**Box and cube.** A $2\\times3\\times4$ box: $V=24$, faces $2\\cdot6+2\\cdot8+2\\cdot12=52$. A cube of side $3$: $V=27$, $S=6\\cdot9=54$. Doubling the cube's side to $6$: $V=216=8\\cdot27$ and $S=216=4\\cdot54$.",
        "**Cylinder.** $r=3$, $h=5$: $V=\\pi\\cdot9\\cdot5=45\\pi\\approx141.37$. Surface: two circles $2\\cdot9\\pi=18\\pi$ plus the side, a rectangle $2\\pi r\\cdot h=30\\pi$, total $48\\pi\\approx150.80$. A can holding $1000$ cm$^3$ (one liter) with radius $5$ has height $\\frac{1000}{25\\pi}\\approx12.7$ cm.",
        "**Cone.** $r=3$, $h=4$: slant height $l=\\sqrt{9+16}=5$. $V=\\frac13\\pi\\cdot9\\cdot4=12\\pi\\approx37.70$. $S=\\pi r^2+\\pi rl=9\\pi+15\\pi=24\\pi\\approx75.40$. The cone holds one third of a cylinder with the same base and height ($36\\pi$).",
        "**Sphere and pyramid.** $r=3$: $V=\\frac43\\pi\\cdot27=36\\pi\\approx113.10$ and $S=4\\pi\\cdot9=36\\pi$. A square pyramid with base side $6$ and height $4$: $V=\\frac13\\cdot36\\cdot4=48$.",
        "**Scaling.** A model at scale $1:10$ of a statue: the surface area to paint is $\\frac1{100}$ and the volume of material is $\\frac1{1000}$ of the original. A balloon whose radius goes from $3$ to $6$ holds $8$ times as much air.",
        "**A composite solid.** A silo is a cylinder $r=3$, $h=5$ topped by a hemisphere $r=3$: $V=45\\pi+\\frac23\\pi\\cdot27=45\\pi+18\\pi=63\\pi\\approx197.9$.",
      ],
      example: [
        "**Containers.** A $330$ mL can and a $1$ L carton compare through volume; $1$ cm$^3$ equals $1$ mL, and $1000$ cm$^3$ equals $1$ L.",
        "**Construction.** Concrete is ordered by volume (cubic yards) and paint by surface area; a conical pile of gravel has $V=\\frac13\\pi r^2h$.",
        "**Nature.** Cells stay small because volume grows faster than surface area: a cell must take in nutrients through its surface.",
      ],
      mistakes: [
        "Forgetting the $\\frac13$ for cones and pyramids.",
        "Using the height $h$ instead of the slant height $l$ in the cone's lateral area.",
        "Mixing area and volume units (square versus cubic) or forgetting to convert.",
        "Using diameter instead of radius in $\\pi r^2h$ and $\\frac43\\pi r^3$.",
        "Doubling the radius and expecting double the volume: it is eight times.",
      ],
      formulas: [
        "prism/cylinder $V=Bh$; pyramid/cone $V=\\frac13Bh$",
        "cylinder $S=2\\pi r(r+h)$; cone $S=\\pi r(r+l)$, $l=\\sqrt{r^2+h^2}$",
        "sphere $V=\\frac43\\pi r^3$, $S=4\\pi r^2$",
        "box $S=2(lw+lh+wh)$",
        "scale $k$: area $\\times k^2$, volume $\\times k^3$",
      ],
      deep: {
        intro: [
          "**Cavalieri's principle.** If two solids have equal cross-sectional area at every height, they have equal volumes. A stack of coins leaning over has the same volume as the straight stack. It is the geometric idea behind integration: volume is the integral of the cross-sectional area $A(y)$ from bottom to top.",
          "**Volumes by integration.** The cone is $\\int_0^h\\pi\\left(\\frac{ry}h\\right)^2dy=\\frac13\\pi r^2h$ and the sphere is $\\int_{-r}^{r}\\pi(r^2-y^2)\\,dy=\\frac43\\pi r^3$. The surface area $4\\pi r^2$ is the derivative of $\\frac43\\pi r^3$ with respect to $r$, because adding a thin shell of thickness $dr$ adds $4\\pi r^2dr$.",
          "**The isoperimetric idea.** Among all solids of a given volume the sphere has the least surface area, which is why bubbles are round and why a sphere is the most efficient shape to hold a gas.",
        ],
        key: [
          "**Cavalieri:** equal cross sections give equal volumes.",
          "**Surface area** is the derivative of the sphere's volume.",
          "**Sphere** minimizes surface area for a given volume.",
        ],
        example: [
          "**Integral.** $\\int_{-r}^r\\pi(r^2-y^2)\\,dy=\\frac43\\pi r^3$.",
          "**Shell.** $\\frac{d}{dr}\\frac43\\pi r^3=4\\pi r^2$.",
          "**Bubbles.** Soap films minimize area, so free bubbles are spherical.",
        ],
        mistakes: [
          "Thinking a slanted prism has a different volume from a straight one with the same base and height.",
          "Forgetting that a sphere's surface area formula is the derivative of its volume only by coincidence of the shell argument.",
          "Assuming equal surface area means equal volume.",
        ],
        formulas: [
          "$V=\\int A(y)\\,dy$",
          "$\\frac{d}{dr}\\left(\\frac43\\pi r^3\\right)=4\\pi r^2$",
          "sphere minimizes $S$ for fixed $V$",
        ],
      },
      quiz: [
        mc("Basics", "The volume of a $2\\times3\\times4$ box is", "$24$", ["$9$", "$52$", "$26$"], "$lwh$."),
        mc("Basics", "The volume of a cylinder is", "$\\pi r^2h$", ["$2\\pi rh$", "$\\frac13\\pi r^2h$", "$\\pi r h$"], "Base area times height."),
        mc("Key ideas", "A cone has what fraction of the volume of the cylinder with the same base and height?", "$\\frac13$", ["$\\frac12$", "$\\frac23$", "$\\frac14$"], "One third."),
        mc("Key ideas", "The volume of a sphere of radius $3$ is", "$36\\pi$", ["$12\\pi$", "$27\\pi$", "$108\\pi$"], "$\\frac43\\pi\\cdot27$."),
        mc("Worked examples", "A cone with $r=3$, $h=4$ has slant height", "$5$", ["$7$", "$4$", "$\\sqrt7$"], "$\\sqrt{9+16}$."),
        mc("Worked examples", "The surface area of a cylinder with $r=3$, $h=5$ is", "$48\\pi$", ["$45\\pi$", "$30\\pi$", "$24\\pi$"], "$2\\pi r(r+h)$."),
        mc("Worked examples", "A square pyramid with base side $6$ and height $4$ has volume", "$48$", ["$144$", "$24$", "$96$"], "$\\frac13\\cdot36\\cdot4$.", true),
        mc("Theory and proofs", "Doubling every dimension of a solid multiplies its volume by", "$8$", ["$2$", "$4$", "$6$"], "$k^3$."),
        mc("Theory and proofs", "Surface area scales under a scale factor $k$ as", "$k^2$", ["$k$", "$k^3$", "$2k$"], "Two dimensions."),
        mc("Theory and proofs", "A hemisphere has volume", "$\\frac23\\pi r^3$", ["$\\frac43\\pi r^3$", "$\\pi r^3$", "$2\\pi r^2$"], "Half the sphere.", true),
        mc("Common mistakes", "In the cone's surface area formula $\\pi r^2+\\pi rl$, $l$ is the", "slant height", ["height", "diameter", "radius"], "Along the surface."),
        mc("Common mistakes", "$1$ liter equals", "$1000$ cm$^3$", ["$100$ cm$^3$", "$10$ cm$^3$", "$1$ cm$^3$"], "$10\\times10\\times10$ cm."),
        mc("Common mistakes", "Doubling a sphere's radius multiplies its volume by", "$8$", ["$2$", "$4$", "$16$"], "Cube of the factor.", true),
        mc("Quick reference", "The surface area of a sphere is", "$4\\pi r^2$", ["$\\frac43\\pi r^3$", "$2\\pi r^2$", "$\\pi r^2$"], "Four great circles."),
        mc("Quick reference", "A cube of side $3$ has surface area", "$54$", ["$27$", "$18$", "$36$"], "$6\\cdot9$."),
      ],
    },
    {
      id: "geometric-proofs-two-column-angles-triangles-pythagorean",
      subject: "Mathematics",
      stage: "High school",
      title: "Geometric Proofs: Angles, Triangles and Congruence",
      keywords: ["geometric proofs", "two column proof", "proving triangles congruent", "vertical angles theorem", "triangle angle sum theorem proof", "isosceles triangle theorem", "proof of the pythagorean theorem", "exterior angle theorem", "parallel lines and transversals", "angle sum of a polygon", "how to write a geometry proof"],
      intro: [
        "A **proof** is a chain of logical steps that shows a statement must be true. Geometry is where most students first meet proof: you start from **given** facts, use **definitions, postulates and previously proven theorems** as reasons, and end with the statement you wanted to **prove**. Each step must follow from the earlier ones, and every claim needs a reason.",
        "A proof is more than a calculation: a calculation checks one triangle, but a proof about \"any triangle\" holds for infinitely many. That is why the angles of every triangle add to $180^\\circ$ is a theorem and not just an observation from a few measured cases.",
        "The most common proofs use **parallel lines and transversals** (alternate interior angles are equal), **congruent triangles** (SSS, SAS, ASA, AAS) and **CPCTC** (corresponding parts of congruent triangles are congruent), and the classic proof of the **Pythagorean theorem** by areas.",
      ],
      key: [
        "**Structure:** Given, Prove, then numbered statements each with a reason (definition, postulate, theorem or earlier step). A diagram with labels helps.",
        "**Vertical angles are equal.** If two lines cross, opposite angles are equal.",
        "**Parallel lines:** when a transversal crosses parallel lines, alternate interior angles are equal, corresponding angles are equal, and same-side interior angles add to $180^\\circ$. The converses give a test for parallel lines.",
        "**Triangle angle sum:** $\\angle A+\\angle B+\\angle C=180^\\circ$; the **exterior angle** equals the sum of the two remote interior angles: $50^\\circ+60^\\circ=110^\\circ$ when the third angle is $70^\\circ$.",
        "**Congruent triangles:** SSS, SAS, ASA and AAS prove triangles congruent; SSA does not in general. Then **CPCTC** gives equal remaining sides and angles.",
        "**Polygon angle sum:** $(n-2)\\cdot180^\\circ$; a hexagon has $720^\\circ$. **Isosceles triangle theorem:** base angles are equal.",
      ],
      theory: [
        "**Proof that the angles of a triangle sum to $180^\\circ$.** Draw a line through vertex $C$ parallel to side $AB$. The angle between that line and side $CA$ equals $\\angle A$ (alternate interior angles with transversal $CA$), and the angle between that line and $CB$ equals $\\angle B$ (alternate interior angles with transversal $CB$). Together with $\\angle C$ these three angles form a straight angle on the line, which is $180^\\circ$. The proof rests on the **parallel postulate**; in curved geometry (the surface of a sphere) triangle angles add to more than $180^\\circ$.",
        "**Proof of the vertical angle theorem.** Two intersecting lines form angles $\\angle1,\\angle2,\\angle3$ with $\\angle1$ and $\\angle3$ opposite. $\\angle1+\\angle2=180^\\circ$ (a straight angle) and $\\angle2+\\angle3=180^\\circ$. Subtracting, $\\angle1=\\angle3$. The same two lines of algebra show the other pair equal.",
        "**Proof of the Pythagorean theorem by areas.** Arrange four copies of a right triangle with legs $a,b$ and hypotenuse $c$ inside a square of side $a+b$. The square has area $(a+b)^2$. It also equals the tilted inner square $c^2$ plus four triangles $4\\cdot\\frac12ab=2ab$. So $a^2+2ab+b^2=c^2+2ab$, giving $a^2+b^2=c^2$. With $a=3,b=4$: $49=c^2+24$ and $c=5$.",
        "**Congruence proofs and CPCTC.** To prove the base angles of an isosceles triangle $ABC$ ($AB=AC$) are equal, draw the angle bisector from $A$ meeting $BC$ at $D$. Then triangles $ABD$ and $ACD$ have $AB=AC$ (given), $\\angle BAD=\\angle CAD$ (bisector) and $AD=AD$ (shared), so they are congruent by SAS, and $\\angle B=\\angle C$ by CPCTC. We use the congruence only after proving it, never before.",
      ],
      proofs: [
        "**Two-column proof: vertical angles.** Given: lines $\\ell$ and $m$ intersect forming $\\angle1,\\angle2,\\angle3$ in order. Prove $\\angle1=\\angle3$. (1) $\\angle1+\\angle2=180^\\circ$, linear pair. (2) $\\angle2+\\angle3=180^\\circ$, linear pair. (3) $\\angle1+\\angle2=\\angle2+\\angle3$, substitution. (4) $\\angle1=\\angle3$, subtraction property of equality.",
        "**Angle computations.** A triangle with angles $50^\\circ$ and $60^\\circ$ has third angle $180-110=70^\\circ$; the exterior angle at the $70^\\circ$ vertex is $110^\\circ=50+60$. With parallel lines cut by a transversal, if one angle is $65^\\circ$ then its alternate interior angle is $65^\\circ$ and its same-side interior angle is $115^\\circ$.",
        "**Polygon angle sum.** Splitting an $n$-gon from one vertex gives $n-2$ triangles, each $180^\\circ$: a hexagon has $4\\cdot180=720^\\circ$, so a regular hexagon has interior angles $120^\\circ$ and a regular pentagon $108^\\circ$ since $\\frac{540}5=108$. The exterior angles of any convex polygon add to $360^\\circ$.",
        "**Congruence.** Triangles with sides $3,4,5$ and $3,4,5$ are congruent by SSS. Triangles with two sides $5,7$ and included angle $40^\\circ$ in both are congruent by SAS. A pair with sides $5,7$ and a non-included angle $40^\\circ$ (SSA) may fail: two different triangles can fit.",
        "**Pythagorean proof numbers.** $a=3,b=4$: the big square has area $49$, the four triangles $24$, so the tilted square has area $25$ and side $5$. For $a=5,b=12$: $(17)^2=289=c^2+120$, $c^2=169$, $c=13$.",
        "**Proof by contradiction.** Claim: a triangle cannot have two right angles. Suppose it did; then those two angles add to $180^\\circ$, leaving $0^\\circ$ for the third angle, which is impossible. Hence the claim holds.",
      ],
      example: [
        "**Architecture and surveying.** Builders check that a corner is square with a $3$-$4$-$5$ triangle, an application of the converse of the Pythagorean theorem.",
        "**Everyday logic.** Proof is how mathematics, law and computer science establish that something holds in all cases, not merely in cases already checked.",
        "**Mirrors and light.** The law of reflection (angle in equals angle out) with congruent triangles shows the shortest path via a mirror.",
      ],
      mistakes: [
        "Assuming what you want to prove (circular reasoning), or using a diagram's appearance as a reason.",
        "Using SSA as a congruence test, or mixing up the order of letters so the correspondence is wrong.",
        "Applying CPCTC before the triangles are proven congruent.",
        "Listing a statement without a reason.",
        "Treating a few measured examples as a proof.",
      ],
      formulas: [
        "triangle angles sum $180^\\circ$; exterior angle = sum of remote interior angles",
        "polygon angle sum $(n-2)\\cdot180^\\circ$; exterior angles sum $360^\\circ$",
        "congruence: SSS, SAS, ASA, AAS (not SSA); then CPCTC",
        "parallel lines: alternate interior $=$, same-side interior $=180^\\circ$",
        "$a^2+b^2=c^2$ for right triangles",
      ],
      deep: {
        intro: [
          "**Axioms and logic.** Euclid built geometry from a few **postulates** (like \"a straight line can be drawn between any two points\") and the parallel postulate. Replacing the parallel postulate gives other consistent geometries: on a sphere there are no parallel lines and triangle angles exceed $180^\\circ$, and in hyperbolic geometry they total less.",
          "**Direct, indirect and induction.** Besides direct proofs there is **proof by contradiction** (assume the opposite and reach an impossibility), **proof by cases**, and **induction**. The statement \"the sum of angles of an $n$-gon is $(n-2)180^\\circ$\" can be proved by induction on $n$ by cutting off one triangle.",
          "**Converse and contrapositive.** The converse of \"if $P$ then $Q$\" is \"if $Q$ then $P$\" and need not be true (a square is a rectangle, but a rectangle is not always a square). The **contrapositive** \"if not $Q$ then not $P$\" is always equivalent to the original, which makes it a useful tool.",
        ],
        key: [
          "**Non-Euclidean** geometries change the parallel postulate.",
          "**Contradiction and induction** extend the proof toolkit.",
          "**Contrapositive** is equivalent; the converse is not.",
        ],
        example: [
          "**Sphere.** A triangle with three right angles (north pole and two equator points) has angle sum $270^\\circ$.",
          "**Converse fails.** Every square is a rectangle; not every rectangle is a square.",
          "**Induction.** A quadrilateral has $2\\cdot180=360^\\circ$ since it splits into $2$ triangles.",
        ],
        mistakes: [
          "Treating a converse as proved because the original is.",
          "Assuming Euclid's parallel postulate holds on every surface.",
          "Using induction without a base case.",
        ],
        formulas: [
          "contrapositive of $P\\Rightarrow Q$ is $\\neg Q\\Rightarrow\\neg P$",
          "sphere: triangle angle sum $>180^\\circ$",
          "induction: base case plus step",
        ],
      },
      quiz: [
        mc("Basics", "The angles of a triangle add to", "$180^\\circ$", ["$90^\\circ$", "$360^\\circ$", "$270^\\circ$"], "A theorem proved with a parallel line."),
        mc("Basics", "Vertical angles are", "equal", ["supplementary", "complementary", "never equal"], "Opposite angles."),
        mc("Key ideas", "Which is NOT a valid triangle congruence test?", "SSA", ["SSS", "SAS", "ASA"], "SSA can give two triangles."),
        mc("Key ideas", "The exterior angle of a triangle equals", "the sum of the two remote interior angles", ["the adjacent interior angle", "$180^\\circ$", "the third angle"], "$50+60=110$."),
        mc("Worked examples", "The interior angle sum of a hexagon is", "$720^\\circ$", ["$540^\\circ$", "$360^\\circ$", "$900^\\circ$"], "$(6-2)180$."),
        mc("Worked examples", "A regular pentagon has interior angles of", "$108^\\circ$", ["$120^\\circ$", "$90^\\circ$", "$72^\\circ$"], "$540/5$."),
        mc("Worked examples", "In the area proof with legs $3,4$ the big square has area", "$49$", ["$25$", "$12$", "$7$"], "$(3+4)^2$.", true),
        mc("Theory and proofs", "The triangle angle sum proof uses a line through a vertex", "parallel to the opposite side", ["perpendicular to the opposite side", "bisecting the angle", "through the midpoint"], "Alternate interior angles."),
        mc("Theory and proofs", "CPCTC may be used", "after the triangles are proven congruent", ["before proving congruence", "instead of a diagram", "only for isosceles triangles"], "Parts of congruent triangles."),
        mc("Theory and proofs", "On a sphere the angle sum of a triangle is", "more than $180^\\circ$", ["exactly $180^\\circ$", "less than $180^\\circ$", "$0$"], "Parallel postulate fails.", true),
        mc("Common mistakes", "The error \"assuming what you want to prove\" is called", "circular reasoning", ["induction", "contradiction", "CPCTC"], "It proves nothing."),
        mc("Common mistakes", "Measuring three triangles and finding $180^\\circ$ each time is", "not a proof", ["a proof", "a theorem", "a postulate"], "Examples do not cover all cases."),
        mc("Common mistakes", "The converse of a true statement is", "not necessarily true", ["always true", "always false", "meaningless"], "Square and rectangle.", true),
        mc("Quick reference", "Alternate interior angles formed by parallel lines are", "equal", ["supplementary", "complementary", "right angles"], "Equal."),
        mc("Quick reference", "The exterior angles of a convex polygon add to", "$360^\\circ$", ["$180^\\circ$", "$720^\\circ$", "$(n-2)180^\\circ$"], "One full turn."),
      ],
    },
  );

  // ---- Coordinate geometry: distance and midpoint; parallelogram test. ----
  const dist = (() => {
    const ox = 90; const oy = 170; const s = 15;
    const P = (x, y) => [ox + x * s, oy - y * s];
    let inner = text(240, 14, "A(1,2) to B(7,10)", label("fg-ta", "middle", 13));
    inner += line(ox - 10, oy, ox + 130, oy, "fg-axis") + line(ox, oy + 6, ox, oy - 170, "fg-axis");
    const [ax, ay] = P(1, 2); const [bx, by] = P(7, 10); const [mx, my] = P(4, 6); const [cx, cy] = P(7, 2);
    inner += line(ax, ay, bx, by, "fg-a") + line(ax, ay, cx, cy, "fg-ink", true) + line(cx, cy, bx, by, "fg-ink", true);
    inner += circle(ax, ay, 4, "fg-fill-b") + circle(bx, by, 4, "fg-fill-b") + circle(mx, my, 4, "fg-fill-c");
    inner += text(ax - 6, ay + 14, "A", label("fg-t", "end", 11)) + text(bx + 8, by + 4, "B", label("fg-t", "start", 11)) + text(mx - 8, my - 4, "M (4,6)", label("fg-tc", "end", 11));
    inner += text(ax + 3 * s, ay + 14, "6", label("fg-t", "middle", 11)) + text(cx + 10, (cy + by) / 2, "8", label("fg-t", "start", 11));
    inner += text(330, 70, "d = sqrt(6^2 + 8^2) = 10", label("fg-tb", "middle", 13)) + text(330, 96, "midpoint = (4, 6)", label("fg-tc", "middle", 13)) + text(330, 122, "slope = 8/6 = 4/3", label("fg-t", "middle", 13)) + text(330, 148, "perpendicular slope = -3/4", label("fg-ta", "middle", 12));
    return FG.svg(inner, "The segment from A(1,2) to B(7,10) with a right triangle of legs 6 and 8, length 10, midpoint (4,6) and slope four thirds", { w: 480, h: 192 });
  })();
  const para = (() => {
    const ox = 60; const oy = 160; const s = 30;
    const P = (x, y) => [ox + x * s, oy - y * s];
    const pts = { A: P(0, 0), B: P(4, 1), C: P(5, 4), D: P(1, 3) };
    let inner = text(240, 14, "parallelogram ABCD: opposite slopes equal", label("fg-ta", "middle", 13));
    inner += poly(Object.values(pts), "fg-fill-a");
    inner += line(...P(0, 0), ...P(5, 4), "fg-b", true) + line(...P(4, 1), ...P(1, 3), "fg-b", true);
    Object.entries(pts).forEach(([n, [x, y]]) => { inner += circle(x, y, 4, "fg-fill-b") + text(x + (n === "A" || n === "D" ? -10 : 10), y + (n === "A" || n === "B" ? 14 : -6), n, label("fg-t", n === "A" || n === "D" ? "end" : "start", 12)); });
    const [mx, my] = P(2.5, 2); inner += circle(mx, my, 4, "fg-fill-c");
    inner += text(330, 64, "AB and DC: slope 1/4", label("fg-t", "start", 12)) + text(330, 88, "AD and BC: slope 3", label("fg-t", "start", 12)) + text(330, 118, "diagonals meet at", label("fg-tc", "start", 12)) + text(330, 136, "(2.5, 2): same midpoint", label("fg-tc", "start", 12));
    return FG.svg(inner, "The quadrilateral with vertices A(0,0), B(4,1), C(5,4), D(1,3) shaded, with its diagonals crossing at their common midpoint (2.5, 2); opposite sides have equal slopes so it is a parallelogram", { w: 480, h: 176 });
  })();
  FIGURES["coordinate-geometry-distance-midpoint-slope-area"] = [
    { section: "Key ideas", caption: "Distance, midpoint and slope of one segment.", svg: dist },
    { section: "Worked examples", caption: "A parallelogram proved with slopes and midpoints.", svg: para },
  ];

  // ---- Transformations: four motions; dilation and area. ----
  const four = (() => {
    const ox = 240; const oy = 110; const s = 16;
    const P = (x, y) => [ox + x * s, oy - y * s];
    let inner = text(240, 14, "the point (3, 2) under four motions", label("fg-ta", "middle", 13));
    inner += line(ox - 200, oy, ox + 200, oy, "fg-axis") + line(ox, oy - 80, ox, oy + 80, "fg-axis");
    [[3, 2, "(3,2)", "fg-fill-a"], [3, -2, "reflect x-axis (3,-2)", "fg-fill-b"], [-2, 3, "rotate 90 (-2,3)", "fg-fill-c"], [6, 4, "dilate x2 (6,4)", "fg-fill-d"]].forEach(([x, y, t, c]) => {
      const [px, py] = P(x, y); inner += circle(px, py, 5, c) + text(px + (x < 0 ? -8 : 8), py + (y < 0 ? 16 : -6), t, label("fg-t", x < 0 ? "end" : "start", 11));
    });
    inner += text(240, 192, "reflection (x,-y)   rotation (-y,x)   dilation (kx,ky)   translation (x+a,y+b)", label("fg-tm", "middle", 10));
    return FG.svg(inner, "The point (3,2) and its images: reflected over the x-axis to (3,-2), rotated 90 degrees counterclockwise to (-2,3), and dilated by 2 to (6,4)", { w: 480, h: 204 });
  })();
  const dil = (() => {
    const ox = 50; const oy = 172; const s = 21;
    const P = (x, y) => [ox + x * s, oy - y * s];
    let inner = text(240, 14, "dilation by 2: lengths x2, area x4", label("fg-ta", "middle", 13));
    inner += line(ox - 10, oy, ox + 280, oy, "fg-axis") + line(ox, oy + 6, ox, oy - 150, "fg-axis");
    inner += poly([P(1, 1), P(4, 1), P(1, 3)], "fg-fill-a") + poly([P(2, 2), P(8, 2), P(2, 6)], "fg-fill-b");
    inner += text(...P(1.4, 1.5), "area 3", label("fg-t", "start", 11)) + text(...P(2.6, 3), "area 12", label("fg-tb", "start", 12));
    inner += text(400, 70, "(1,1),(4,1),(1,3)", label("fg-t", "middle", 11)) + text(400, 88, "-> (2,2),(8,2),(2,6)", label("fg-t", "middle", 11)) + text(400, 116, "12 = 4 x 3", label("fg-tc", "middle", 13)) + text(400, 138, "volumes scale by k^3", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A small triangle with area 3 and its dilation by a scale factor of 2 from the origin with area 12, four times larger", { w: 480, h: 190 });
  })();
  FIGURES["transformations-reflections-rotations-translations-dilations"] = [
    { section: "Key ideas", caption: "One point, three motions.", svg: four },
    { section: "Worked examples", caption: "Dilating by 2 multiplies area by 4.", svg: dil },
  ];

  // ---- Solids: cylinder-cone-sphere volumes; scaling cube. ----
  const solids = (() => {
    let inner = text(240, 14, "same radius 3: cylinder h = 6, cone h = 6, sphere", label("fg-ta", "middle", 12));
    inner += `<ellipse cx="80" cy="50" rx="42" ry="10" class="fg-a"/>` + line(38, 50, 38, 130, "fg-a") + line(122, 50, 122, 130, "fg-a") + `<ellipse cx="80" cy="130" rx="42" ry="10" class="fg-a"/>`;
    inner += `<ellipse cx="240" cy="130" rx="42" ry="10" class="fg-a"/>` + line(198, 130, 240, 40, "fg-a") + line(282, 130, 240, 40, "fg-a");
    inner += circle(400, 85, 44, "fg-a") + `<ellipse cx="400" cy="85" rx="44" ry="10" class="fg-d" stroke-dasharray="4 3"/>`;
    inner += text(80, 156, "V = 54 pi", label("fg-tb", "middle", 12)) + text(240, 156, "V = 18 pi", label("fg-tb", "middle", 12)) + text(400, 156, "V = 36 pi", label("fg-tb", "middle", 12));
    inner += text(240, 180, "cone = 1/3 cylinder; sphere = 2/3 of the cylinder of height 2r", label("fg-tc", "middle", 11));
    return FG.svg(inner, "A cylinder, a cone and a sphere of radius 3: with height 6 the cylinder has volume 54 pi and the cone one third of that, 18 pi, and the sphere has 36 pi, two thirds of the cylinder", { w: 480, h: 194 });
  })();
  const scale = (() => {
    let inner = text(240, 14, "double every length: area x4, volume x8", label("fg-ta", "middle", 13));
    inner += rect(60, 90, 40, 40, "fg-fill-a", 0) + text(80, 150, "side 3", label("fg-t", "middle", 11)) + text(80, 166, "S = 54, V = 27", label("fg-t", "middle", 11));
    inner += rect(180, 50, 80, 80, "fg-fill-b", 0) + text(220, 150, "side 6", label("fg-t", "middle", 11)) + text(220, 166, "S = 216, V = 216", label("fg-tb", "middle", 11));
    inner += text(380, 76, "S: 54 -> 216  (x4)", label("fg-t", "middle", 12)) + text(380, 100, "V: 27 -> 216  (x8)", label("fg-tb", "middle", 12)) + text(380, 130, "surface per volume", label("fg-tm", "middle", 11)) + text(380, 146, "falls as size grows", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A cube of side 3 with surface area 54 and volume 27 beside a cube of side 6 with surface area 216, four times larger, and volume 216, eight times larger", { w: 480, h: 180 });
  })();
  FIGURES["volume-surface-area-prisms-cylinders-cones-spheres"] = [
    { section: "Key ideas", caption: "Cone one third, sphere two thirds of the matching cylinder.", svg: solids },
    { section: "Worked examples", caption: "Scaling a cube: area grows as k squared, volume as k cubed.", svg: scale },
  ];

  // ---- Proofs: vertical angles; Pythagorean area proof. ----
  const vert = (() => {
    let inner = text(240, 14, "vertical angles: 1 + 2 = 180 and 2 + 3 = 180", label("fg-ta", "middle", 13));
    inner += line(60, 40, 260, 160, "fg-a") + line(60, 160, 260, 40, "fg-b");
    inner += text(160, 78, "1", label("fg-ta", "middle", 14)) + text(120, 104, "2", label("fg-tb", "middle", 14)) + text(160, 130, "3", label("fg-ta", "middle", 14)) + text(200, 104, "4", label("fg-tb", "middle", 14));
    inner += text(370, 56, "1) angle1 + angle2 = 180", label("fg-t", "middle", 12)) + text(370, 80, "2) angle2 + angle3 = 180", label("fg-t", "middle", 12)) + text(370, 104, "3) angle1 + angle2 = angle2 + angle3", label("fg-t", "middle", 11)) + text(370, 130, "4) angle1 = angle3", label("fg-tc", "middle", 13)) + text(370, 150, "(subtract angle2 from both sides)", label("fg-tm", "middle", 10));
    return FG.svg(inner, "Two crossing lines forming four angles numbered 1 to 4, with the proof that opposite angles 1 and 3 are equal because each forms a straight angle with angle 2", { w: 480, h: 176 });
  })();
  const pyth = (() => {
    const x0 = 40; const y0 = 30; const S = 140; const a = 60; // legs a=3k, b=4k with k=20
    const A = [x0 + 60, y0]; const B = [x0 + S, y0 + 60]; const C = [x0 + 80, y0 + S]; const D = [x0, y0 + 80];
    let inner = rect(x0, y0, S, S, "fg-box", 0) + poly([A, B, C, D], "fg-fill-b");
    inner += poly([[x0, y0], A, D], "fg-fill-a") + poly([[x0 + S, y0], B, A], "fg-fill-a") + poly([[x0 + S, y0 + S], C, B], "fg-fill-a") + poly([[x0, y0 + S], D, C], "fg-fill-a");
    inner += text(x0 + 76, y0 + 82, "c^2", label("fg-tb", "middle", 14)) + text(x0 + S / 2, y0 - 8, "a + b = 7", label("fg-t", "middle", 11));
    inner += text(330, 50, "big square: (a + b)^2 = 49", label("fg-t", "middle", 12)) + text(330, 76, "4 triangles: 4 x 6 = 24", label("fg-t", "middle", 12)) + text(330, 102, "c^2 = 49 - 24 = 25", label("fg-tb", "middle", 13)) + text(330, 128, "so c = 5  (a = 3, b = 4)", label("fg-tc", "middle", 13)) + text(330, 150, "(a+b)^2 = c^2 + 2ab  gives  a^2 + b^2 = c^2", label("fg-tm", "middle", 10));
    return FG.svg(inner, "A square of side a plus b containing four right triangles and a tilted inner square of side c; the areas give a squared plus b squared equals c squared, here 49 minus 24 equals 25", { w: 480, h: 188 });
  })();
  FIGURES["geometric-proofs-two-column-angles-triangles-pythagorean"] = [
    { section: "Key ideas", caption: "A proof of the vertical angle theorem in four steps.", svg: vert },
    { section: "Worked examples", caption: "The area proof of the Pythagorean theorem.", svg: pyth },
  ];
})();
