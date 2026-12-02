// Free-response questions for guides added after the first library (batch 72: mathematics, high school, Geometry completion).

(() => {
  Object.assign(FREE_RESPONSE, {
    "coordinate-geometry-distance-midpoint-slope-area": [
      fr(
        "For $A(1,2)$ and $B(7,10)$: (a) find the distance, midpoint and slope. (b) Find the slope of a perpendicular line and the equation of the perpendicular bisector. (c) Find the area of the triangle $(0,0),(6,0),(2,5)$. (d) Find the distance from $(3,4)$ to $3x+4y-5=0$.",
        "**(a)** $\\sqrt{36+64}=10$; midpoint $(4,6)$; slope $\\frac86=\\frac43$.",
        "**(b)** Perpendicular slope $-\\frac34$; the bisector passes through $(4,6)$: $y-6=-\\frac34(x-4)$.",
        "**(c)** Base $6$, height $5$: area $15$.",
        "**(d)** $\\frac{|9+16-5|}{5}=4$.",
      ),
      fr(
        "(a) Show $A(0,0),B(4,1),C(5,4),D(1,3)$ is a parallelogram in two ways and say why it is not a rectangle. (b) Show $(1,1),(3,5),(5,9)$ are collinear. (c) Find the centroid of $(0,0),(6,0),(3,9)$. (d) Why do perpendicular slopes multiply to $-1$?",
        "**(a)** Slopes: $AB=\\frac14=DC$ and $AD=3=BC$; also both diagonals have midpoint $(2.5,2)$. Not a rectangle since $\\frac14\\cdot3\\neq-1$.",
        "**(b)** The slopes between consecutive points are both $2$.",
        "**(c)** $\\left(\\frac{0+6+3}3,\\frac{0+0+9}3\\right)=(3,3)$.",
        "**(d)** Rotating direction $(a,b)$ by $90^\\circ$ gives $(-b,a)$ and $\\frac ba\\cdot\\frac{a}{-b}=-1$.",
      ),
    ],
    "transformations-reflections-rotations-translations-dilations": [
      fr(
        "Find the image of $(3,2)$ under: (a) reflection over the $x$-axis, the $y$-axis and $y=x$. (b) rotation $90^\\circ$ counterclockwise, $180^\\circ$ and $90^\\circ$ clockwise about the origin. (c) dilation by $2$ from the origin. (d) rotation of $(4,1)$ by $90^\\circ$ counterclockwise about $(1,1)$.",
        "**(a)** $(3,-2)$, $(-3,2)$, $(2,3)$.",
        "**(b)** $(-2,3)$, $(-3,-2)$, $(2,-3)$.",
        "**(c)** $(6,4)$.",
        "**(d)** Subtract the center: $(3,0)\\to(0,3)$, add back: $(1,4)$.",
      ),
      fr(
        "(a) Which of the four basic transformations are rigid motions and what do they preserve? (b) The triangle $(1,1),(4,1),(1,3)$ is dilated by $2$. Find the new area. (c) Show that reflect-then-translate can differ from translate-then-reflect. (d) What do two reflections in parallel lines $d$ apart produce?",
        "**(a)** Translations, reflections and rotations preserve distance, angle measure, parallelism and area (reflections reverse orientation); dilations preserve angles but not lengths.",
        "**(b)** The area $3$ becomes $4\\cdot3=12$ (scale factor squared).",
        "**(c)** For $(2,1)$ with translation $(0,3)$: reflect over the $x$-axis then translate gives $(2,2)$; translate then reflect gives $(2,-4)$.",
        "**(d)** A translation by $2d$ perpendicular to the lines.",
      ),
    ],
    "volume-surface-area-prisms-cylinders-cones-spheres": [
      fr(
        "(a) Find $V$ and $S$ for a cylinder with $r=3$, $h=5$. (b) Find the slant height, $V$ and $S$ of a cone with $r=3$, $h=4$. (c) Find $V$ and $S$ of a sphere with $r=3$. (d) Find the volume of a square pyramid with base side $6$ and height $4$.",
        "**(a)** $V=45\\pi\\approx141.4$; $S=2\\pi\\cdot3\\cdot8=48\\pi\\approx150.8$.",
        "**(b)** $l=5$; $V=12\\pi\\approx37.7$; $S=9\\pi+15\\pi=24\\pi\\approx75.4$.",
        "**(c)** $V=36\\pi\\approx113.1$; $S=36\\pi$.",
        "**(d)** $\\frac13\\cdot36\\cdot4=48$.",
      ),
      fr(
        "(a) A cube's side is doubled from $3$ to $6$. How do surface area and volume change? (b) Why is a cone one third of a cylinder? (c) A silo is a cylinder ($r=3$, $h=5$) topped by a hemisphere. Find its volume. (d) Why do small animals lose heat faster?",
        "**(a)** Surface area $54\\to216$ ($\\times4$); volume $27\\to216$ ($\\times8$).",
        "**(b)** Three congruent pyramids fill a cube, so each is $\\frac13$; in general cross-section area grows with the square of the distance from the apex, giving $\\frac13Bh$. For $r=3$, $h=4$ the cylinder is $36\\pi$ and the cone $12\\pi$.",
        "**(c)** $45\\pi+\\frac23\\pi\\cdot27=63\\pi\\approx197.9$.",
        "**(d)** Surface area scales as $k^2$ but volume as $k^3$, so a smaller body has more surface per unit of volume.",
      ),
    ],
    "geometric-proofs-two-column-angles-triangles-pythagorean": [
      fr(
        "(a) Write a two-column proof that vertical angles are equal. (b) Explain why the angles of a triangle add to $180^\\circ$. (c) A triangle has angles $50^\\circ$ and $60^\\circ$: find the third angle and the exterior angle at it. (d) What is the angle sum of a hexagon?",
        "**(a)** (1) $\\angle1+\\angle2=180^\\circ$, linear pair; (2) $\\angle2+\\angle3=180^\\circ$, linear pair; (3) $\\angle1+\\angle2=\\angle2+\\angle3$, substitution; (4) $\\angle1=\\angle3$, subtraction.",
        "**(b)** Draw a line through one vertex parallel to the opposite side. Alternate interior angles show the two base angles reappear at the vertex, and together with the vertex angle they form a straight angle of $180^\\circ$.",
        "**(c)** $70^\\circ$; the exterior angle is $110^\\circ=50^\\circ+60^\\circ$.",
        "**(d)** $(6-2)\\cdot180^\\circ=720^\\circ$.",
      ),
      fr(
        "(a) Prove the Pythagorean theorem by areas and check it for $3,4,5$. (b) Prove base angles of an isosceles triangle are equal. (c) Why is SSA not a congruence test? (d) Prove by contradiction that a triangle cannot have two right angles.",
        "**(a)** A square of side $a+b$ has area $(a+b)^2=c^2+4\\cdot\\frac12ab$, so $a^2+b^2=c^2$. For $3,4$: $49=c^2+24$, $c=5$.",
        "**(b)** Bisect the apex angle: the two triangles are congruent by SAS ($AB=AC$, equal bisected angles, shared side), so the base angles are equal by CPCTC.",
        "**(c)** Two sides and a non-included angle can fit two different triangles, so equality of those parts does not force congruence.",
        "**(d)** Two right angles already add to $180^\\circ$, leaving $0^\\circ$ for the third, which is impossible.",
      ),
    ],
  });
})();
