// Built-in topics (Mathematics, undergraduate, Geometry, part 2): projective geometry; convex sets.
(() => {
  const { text, line, arrow, circle, rect, poly } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "projective-geometry-homogeneous-coordinates-points-at-infinity-duality-cross-ratio-homographies",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Projective Geometry: Homogeneous Coordinates, Points at Infinity, Duality, Cross-Ratio and Homographies",
      keywords: ["homogeneous coordinates and points at infinity", "projective plane and the line at infinity", "duality of points and lines", "cross ratio is invariant under projective maps", "homography as a three by three matrix", "desargues theorem and pappus theorem", "vanishing points and perspective drawing", "parallel lines meet at infinity", "conics in projective geometry", "fano plane", "central projection of a plane"],
      intro: [
        "Parallel lines never meet in the Euclidean plane, but in a photograph of a straight railway the two rails clearly converge to a point on the horizon. **Projective geometry** makes that picture exact by adding the missing points 'at infinity' to the plane. The result is a geometry with no exceptions: **any two distinct points lie on exactly one line, and any two distinct lines meet in exactly one point.**",
        "The right language is **homogeneous coordinates**, where a point is a triple $[x:y:z]$ defined up to scale. Lines and points become symmetric partners (**duality**), maps that come from perspective become simple $3\\times3$ matrix multiplications (**homographies**), and one quantity survives every projective transformation: the **cross-ratio** of four collinear points.",
        "This guide introduces homogeneous coordinates and the projective plane, computes with cross products, states the duality principle with Desargues and Pappus, explains homographies and the cross-ratio, and shows how conics, perspective drawing and computer vision fit in.",
      ],
      key: [
        "**Homogeneous coordinates.** The point $(x,y)$ of the Euclidean plane is written $[x:y:1]$, and $[x:y:z]$ with $z\\ne0$ means $\\left(\\frac xz,\\frac yz\\right)$. Triples are equivalent up to a nonzero factor: $[1:2:1]=[2:4:2]$. Points with $z=0$ are **points at infinity**: $[1:2:0]$ is the direction of slope $2$.",
        "**The projective plane.** It consists of all $[x:y:z]$ (not all zero), equivalently all lines through the origin of $\\mathbb R^3$. The points at infinity form the **line at infinity** $z=0$. Every pair of distinct lines meets in one point, possibly at infinity.",
        "**Lines and cross products.** A line is $ax+by+cz=0$, with coordinates $(a,b,c)$. The line through two points is the cross product of their coordinates, and the intersection of two lines is the cross product of their coordinates. The parallel lines $x+y=1$ and $x+y=3$ are $(1,1,-1)$ and $(1,1,-3)$; their cross product is $(-2,2,0)$, the point $[-1:1:0]$ at infinity in the common direction.",
        "**Duality.** Swapping the roles of 'point' and 'line' (and 'lies on' with 'passes through') turns every theorem into another theorem. Two points determine a line dualizes to two lines determine a point.",
        "**Desargues and Pappus.** Desargues: two triangles are in perspective from a point iff they are in perspective from a line. Pappus: if $A,B,C$ lie on one line and $A',B',C'$ on another, the three points where $AB'$ meets $A'B$, $AC'$ meets $A'C$ and $BC'$ meets $B'C$ are collinear.",
        "**Homographies.** A projective transformation is $\\mathbf x\\mapsto H\\mathbf x$ for an invertible $3\\times3$ matrix $H$ (up to scale). It maps lines to lines. For $H=\\begin{pmatrix}1&0&0\\\\0&1&0\\\\1&0&1\\end{pmatrix}$: $(x,y)\\mapsto\\left(\\frac x{x+1},\\frac y{x+1}\\right)$, so $(1,1)\\mapsto\\left(\\frac12,\\frac12\\right)$ and the line $x=-1$ is sent to infinity. Four points in general position can be sent to any four others by exactly one homography.",
        "**The cross-ratio.** For four collinear points with coordinates $a,b,c,d$: $(a,b;c,d)=\\frac{(c-a)(d-b)}{(c-b)(d-a)}$. It is unchanged by any projective map. For $0,1,2,3$ it equals $\\frac43$. Under $x\\mapsto\\frac{2x+1}{x+3}$ the points go to $\\frac13,\\frac34,1,\\frac76$ and the cross-ratio is again $\\frac43$.",
        "**Perspective.** Central projection from an eye point maps one plane to another by a homography. Parallel lines in the scene become lines meeting at a **vanishing point**, and the horizon is the image of the line at infinity of the ground plane. In computer vision a homography relates two views of a planar object.",
        "**Conics and finite geometries.** Homogenizing a conic and looking at $z=0$ shows the real classification: an ellipse misses the line at infinity, a parabola is tangent to it (one point), a hyperbola crosses it in two points; projectively they are all the same curve. Over a finite field there are projective planes too: the Fano plane has $7$ points and $7$ lines with $3$ points per line, and the plane over $\\mathbb F_q$ has $q^2+q+1$ points.",
      ],
      theory: [
        "**Why parallel lines meet.** The lines $x+y=1$ and $x+y=3$ become the planes through the origin $x+y-z=0$ and $x+y-3z=0$ in $\\mathbb R^3$, which intersect in a line through the origin: the points satisfying $z=0$ and $x+y=0$, i.e. $[1:-1:0]$. Two distinct planes through the origin always meet in a line, so two projective lines always meet in a point.",
        "**Why duality works.** A point $[x:y:z]$ lies on a line $(a,b,c)$ exactly when $ax+by+cz=0$, an expression symmetric in $(x,y,z)$ and $(a,b,c)$. Interchanging them interchanges points and lines, and any proof of a theorem translates into a proof of its dual.",
        "**Why the cross-ratio is invariant.** It can be written as a ratio of $2\\times2$ determinants of the homogeneous coordinates $\\frac{[ac][bd]}{[bc][ad]}$. A projective map multiplies each determinant $[pq]$ by a factor depending only on the map and on the scale factors of $p$ and $q$; each point's scale factor appears once in the numerator and once in the denominator and cancels, and the map's determinant factor cancels too.",
        "**Projective versus affine versus Euclidean.** Euclidean geometry preserves lengths and angles; affine geometry only parallelism and ratios along a line; projective geometry only incidence (points on lines) and the cross-ratio. Each step discards structure, so there are more transformations and fewer invariants.",
      ],
      proofs: [
        "**Homogeneous conversion.** $(3,6)=[3:6:1]=[1:2:\\frac13]$. The triple $[0:5:0]=[0:1:0]$ is the point at infinity in the vertical direction. The triple $[0:0:0]$ is not a point.",
        "**Parallel lines meet at infinity.** The cross product of $(1,1,-1)$ and $(1,1,-3)$ is $(1\\cdot(-3)-(-1)\\cdot1,\\;(-1)\\cdot1-1\\cdot(-3),\\;1\\cdot1-1\\cdot1)=(-2,2,0)$, the point $[-1:1:0]$ with $z=0$.",
        "**A homography sending a line to infinity.** For $H$ above, $[x:y:1]\\mapsto[x:y:x+1]$. Points of the line $x=-1$ map to $[-1:y:0]$, which lie on $z=0$: the line $x=-1$ is sent to the line at infinity, while points with $x\\ne-1$ stay finite.",
        "**Cross-ratio check.** $(0,1;2,3)=\\frac{(2-0)(3-1)}{(2-1)(3-0)}=\\frac{4}{3}$. Under $f(x)=\\frac{2x+1}{x+3}$: $f(0)=\\frac13$, $f(1)=\\frac34$, $f(2)=1$, $f(3)=\\frac76$, and $\\frac{(1-\\frac13)(\\frac76-\\frac34)}{(1-\\frac34)(\\frac76-\\frac13)}=\\frac{\\frac23\\cdot\\frac5{12}}{\\frac14\\cdot\\frac56}=\\frac{5/18}{5/24}=\\frac43$.",
        "**The Fano plane.** Over $\\mathbb F_2$ there are $2^3-1=7$ nonzero triples, hence $7$ points, and $7$ lines; each line has $3$ points and each point lies on $3$ lines. Any two points lie on exactly one line: for instance the points $[1:0:0]$ and $[0:1:0]$ lie on $z=0$, which also contains $[1:1:0]$.",
        "**Conics at infinity.** Homogenizing $xy=1$ gives $xy=z^2$; at $z=0$, $xy=0$ gives two points $[1:0:0],[0:1:0]$: a hyperbola. The parabola $y=x^2$ becomes $yz=x^2$ and at $z=0$ gives $x^2=0$, one double point $[0:1:0]$. The circle $x^2+y^2=z^2$ gives $x^2+y^2=0$, no real points.",
      ],
      example: [
        "**Computer graphics.** Every 3D transformation, rotation, translation, scaling and perspective, is a $4\\times4$ homogeneous matrix, so a graphics pipeline composes them by multiplying matrices; dividing by the last coordinate performs the perspective foreshortening.",
        "**Computer vision and photogrammetry.** Stitching photographs into a panorama, correcting a skewed document scan, and measuring distances from photos all use homographies estimated from four or more point correspondences.",
        "**Art and architecture.** Renaissance perspective drawing (Brunelleschi, Alberti) is projective geometry in practice: vanishing points, the horizon line and the cross-ratio-preserving construction of equally spaced objects in depth.",
      ],
      mistakes: [
        "Forgetting that homogeneous coordinates are defined only up to a nonzero scale factor, and comparing triples without normalizing.",
        "Treating $[0:0:0]$ as a point.",
        "Assuming parallel lines in the picture are parallel in the scene. Under perspective, parallel scene lines converge.",
        "Expecting a projective map to preserve distances, angles or even midpoints. It preserves only lines, incidence and cross-ratios.",
        "Applying the cross-ratio formula to non-collinear points, or in the wrong order (permuting the points changes the value among six related numbers).",
      ],
      formulas: [
        "$[x:y:z]=\\left(\\frac xz,\\frac yz\\right)$; $z=0$: point at infinity",
        "line through $P,Q$: $P\\times Q$; intersection of lines $\\ell,m$: $\\ell\\times m$",
        "homography: $\\mathbf x\\mapsto H\\mathbf x$, $H$ invertible $3\\times3$ (8 degrees of freedom)",
        "$(a,b;c,d)=\\frac{(c-a)(d-b)}{(c-b)(d-a)}$",
        "points of the projective plane over $\\mathbb F_q$: $q^2+q+1$",
      ],
      deep: {
        intro: [
          "**Pascal's and Brianchon's theorems.** If six points lie on a conic, the three intersection points of opposite sides of the hexagon they form are collinear (Pascal); the dual statement for six tangent lines is Brianchon's theorem. Both are special cases of the fact that a conic is determined by five points.",
          "**The group $PGL_3(\\mathbb R)$ and Klein's Erlangen program.** The set of homographies forms the group $PGL_3(\\mathbb R)$. Klein proposed in 1872 that each geometry is the study of properties invariant under a group: Euclidean (isometries), affine, projective, and so on. The subgroup fixing the line at infinity gives affine geometry.",
          "**Projective space and homogeneous polynomials.** In algebraic geometry, curves such as $y^2z=x^3+axz^2+bz^3$ (elliptic curves) live naturally in the projective plane, where the point at infinity $[0:1:0]$ serves as the identity of the group law. Bezout's theorem says curves of degrees $m$ and $n$ meet in exactly $mn$ points counted with multiplicity, a statement that is only true projectively and over the complex numbers.",
        ],
        key: [
          "**Pascal's theorem:** six points on a conic give collinear intersection points.",
          "**Klein's Erlangen program** defines geometries by their groups.",
          "**Bezout's theorem:** curves of degrees $m,n$ meet in $mn$ points.",
        ],
        example: [
          "**Bezout.** A line and a conic meet in $2$ points; two conics in $4$.",
          "**Elliptic curve.** The point at infinity $[0:1:0]$ is the identity of the group law.",
          "**Affine.** Fixing the line at infinity leaves maps $(x,y)\\mapsto(ax+by+e,cx+dy+f)$.",
        ],
        mistakes: [
          "Applying Bezout's count without counting complex, infinite and repeated intersections.",
          "Believing projective geometry replaces Euclidean geometry rather than generalizing it.",
          "Forgetting the point at infinity in elliptic curve arithmetic.",
        ],
        formulas: [
          "Bezout: $\\deg C_1\\cdot\\deg C_2$ intersection points",
          "$y^2z=x^3+axz^2+bz^3$, identity $[0:1:0]$",
          "affine group $=$ homographies fixing $z=0$",
        ],
      },
      quiz: [
        mc("Basics", "In homogeneous coordinates the point $(2,3)$ is", "$[2:3:1]$", ["$[2:3:0]$", "$[3:2:1]$", "$[0:2:3]$"], "Append a $1$."),
        mc("Basics", "Points at infinity have", "$z=0$", ["$x=0$", "$y=0$", "$x=y$"], "They represent directions."),
        mc("Key ideas", "In the projective plane, two distinct lines meet in", "exactly one point", ["no point", "two points", "infinitely many points"], "Parallel lines meet at infinity."),
        mc("Key ideas", "The line through two points with homogeneous coordinates $P,Q$ is given by", "the cross product $P\\times Q$", ["$P+Q$", "$P\\cdot Q$", "$P-Q$"], "The normal to the plane spanned by them."),
        mc("Worked examples", "The lines $x+y=1$ and $x+y=3$ meet at the point at infinity", "$[-1:1:0]$", ["$[1:1:0]$", "$[0:0:1]$", "$[1:0:0]$"], "Cross product $(-2,2,0)$."),
        mc("Worked examples", "The cross-ratio $(0,1;2,3)$ equals", "$\\frac43$", ["$1$", "$\\frac34$", "$2$"], "$\\frac{(2)(2)}{(1)(3)}$."),
        mc("Worked examples", "The homography $(x,y)\\mapsto\\left(\\frac x{x+1},\\frac y{x+1}\\right)$ sends the line $x=-1$ to", "the line at infinity", ["the $y$-axis", "itself", "a point"], "The denominator vanishes there.", true),
        mc("Theory and proofs", "Parallel lines meet at infinity because", "two distinct planes through the origin in $\\mathbb R^3$ always meet in a line", ["parallel lines are equal", "all lines are parallel", "the plane is curved"], "That line is a point at infinity."),
        mc("Theory and proofs", "The duality principle says that", "swapping points and lines turns theorems into theorems", ["points equal lines", "every theorem is self-dual", "lines have no points"], "$ax+by+cz=0$ is symmetric in the two triples."),
        mc("Theory and proofs", "The cross-ratio of four collinear points is invariant under", "projective transformations", ["only translations", "only rotations", "nothing"], "It is the classical projective invariant.", true),
        mc("Common mistakes", "Projective transformations do NOT preserve", "distances and angles", ["lines", "incidence", "cross-ratios"], "Only incidence and cross-ratio."),
        mc("Common mistakes", "In a photograph of railway tracks, the rails are parallel in the scene but in the image", "converge at a vanishing point", ["stay parallel", "cross twice", "become circles"], "Perspective is a homography."),
        mc("Common mistakes", "The triple $[0:0:0]$ is", "not a point of the projective plane", ["the origin", "the point at infinity", "the line at infinity"], "At least one coordinate must be nonzero.", true),
        mc("Quick reference", "A homography between planes is determined by", "four point correspondences in general position", ["two points", "one point", "five points"], "$8$ degrees of freedom."),
        mc("Quick reference", "The projective plane over $\\mathbb F_2$ (the Fano plane) has", "$7$ points and $7$ lines", ["$4$ points", "$9$ points", "$8$ lines"], "$q^2+q+1$ with $q=2$."),
      ],
    },
    {
      id: "convex-sets-hulls-separation-caratheodory-helly-extreme-points-polytopes",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Convex Sets: Hulls, Separation, Caratheodory and Helly, Extreme Points and Polytopes",
      keywords: ["convex hull", "separating hyperplane theorem", "caratheodory's theorem", "caratheodorys theorem", "helly's theorem", "hellys theorem", "extreme points of a convex set", "convex combinations", "polytope as intersection of half spaces", "minkowski sum", "steiner formula for parallel bodies", "supporting hyperplane", "convex sets and convex functions"],
      intro: [
        "A set is **convex** if, whenever it contains two points, it contains the whole line segment between them: no dents, no holes. Disks, triangles, half-planes and cubes are convex; a crescent, a ring and a star are not. Despite the simple definition, convexity has strong consequences, and it is the property that makes optimization tractable: a problem whose feasible set and objective are convex has no false local optima.",
        "The geometry of convex sets rests on a few clean theorems: every convex set can be separated from a point outside it by a hyperplane, every point of a convex hull in the plane is a combination of at most three points (**Caratheodory**), and a family of convex sets that meet three at a time all meet at a common point (**Helly**). **Polytopes**, the convex hulls of finitely many points, are exactly the bounded intersections of finitely many half-spaces.",
        "This guide gives the definitions, convex hulls and combinations, the separating hyperplane theorem with a worked example, Caratheodory's and Helly's theorems, extreme points and polytopes, and the connection to convex functions and optimization.",
      ],
      key: [
        "**Definition.** $C\\subseteq\\mathbb R^n$ is convex if $\\mathbf x,\\mathbf y\\in C$ and $0\\le t\\le1$ imply $t\\mathbf x+(1-t)\\mathbf y\\in C$. Intersections of convex sets are convex. Examples: half-spaces $\\{\\mathbf a\\cdot\\mathbf x\\le b\\}$, balls, ellipsoids, cubes, simplices, subspaces.",
        "**Convex combinations and the hull.** A convex combination of $\\mathbf x_1,\\ldots,\\mathbf x_k$ is $\\sum\\lambda_i\\mathbf x_i$ with $\\lambda_i\\ge0$, $\\sum\\lambda_i=1$. The convex hull of a set $S$ is the smallest convex set containing it, equal to all convex combinations of points of $S$. For the triangle with vertices $(0,0),(4,0),(0,3)$, the point $(1,1)=\\frac5{12}(0,0)+\\frac14(4,0)+\\frac13(0,3)$.",
        "**An example hull.** The hull of $(0,0),(4,0),(0,3),(2,2)$ is a quadrilateral of area $7$, because $(2,2)$ lies outside the triangle (its area is $6$): $\\frac24+\\frac23>1$.",
        "**Separation.** If $C$ is closed and convex and $\\mathbf p\\notin C$, there is a hyperplane strictly separating them: a vector $\\mathbf a$ with $\\mathbf a\\cdot\\mathbf p>\\mathbf a\\cdot\\mathbf x$ for all $\\mathbf x\\in C$. For the triangle above and $\\mathbf p=(3,3)$, take $\\mathbf a=(3,4)$: on the triangle $3x+4y\\le12$ (maximum at $(4,0)$ and $(0,3)$), while at $\\mathbf p$ it is $21$; the line $3x+4y=15$ separates them. **Supporting hyperplanes.** Every boundary point of a convex set has a supporting hyperplane touching the set there with the set entirely on one side: the tangent line of a disk, an edge line of a polygon.",
        "**Caratheodory's theorem.** In $\\mathbb R^d$, every point of the convex hull of a set is a convex combination of at most $d+1$ points of the set. In the plane, three points suffice: any point in the hull of a million points lies in a triangle formed by three of them.",
        "**Helly's theorem.** If a finite family of convex sets in $\\mathbb R^d$ has the property that every $d+1$ of them have a common point, then all of them have a common point. In the plane: if every three of a family of convex sets meet, they all meet. Convexity is essential: three arcs of a circle can meet two at a time with no common point.",
        "**Extreme points and polytopes.** An extreme point of $C$ is one that is not in the interior of any segment in $C$. A triangle has $3$ extreme points, a disk has all its boundary points. A compact convex set is the hull of its extreme points (Krein-Milman), and a polytope is both the hull of finitely many points and a bounded intersection of finitely many half-spaces.",
        "**Minkowski sums and Steiner's formula.** $A+B=\\{\\mathbf a+\\mathbf b\\}$ is convex if $A,B$ are. Adding a disk of radius $r$ to a convex region of area $A_0$ and perimeter $P$ gives area $A_0+Pr+\\pi r^2$: the square $[0,2]^2$ with $r=1$ has parallel body of area $4+8+\\pi=15.14$.",
        "**Convex functions and optimization.** $f$ is convex iff its epigraph is convex; then every local minimum is global, and a linear function on a polytope attains its minimum at a vertex. This is why linear programming is solved by checking vertices (the simplex method).",
      ],
      theory: [
        "**Why the hull is all convex combinations.** The set of convex combinations contains $S$, is convex (a combination of two combinations is a combination), and any convex set containing $S$ contains all convex combinations (by induction on the number of points). So it is the smallest.",
        "**Proof of the separation theorem.** Let $\\mathbf q$ be the point of the closed convex set $C$ nearest $\\mathbf p$ (it exists and is unique). For any $\\mathbf x\\in C$, the segment from $\\mathbf q$ to $\\mathbf x$ lies in $C$, and minimality of the distance gives $(\\mathbf p-\\mathbf q)\\cdot(\\mathbf x-\\mathbf q)\\le0$. With $\\mathbf a=\\mathbf p-\\mathbf q$ this gives $\\mathbf a\\cdot\\mathbf x\\le\\mathbf a\\cdot\\mathbf q<\\mathbf a\\cdot\\mathbf p$, since $\\mathbf a\\cdot\\mathbf a>0$.",
        "**Proof idea for Caratheodory.** Suppose $\\mathbf x=\\sum_{i=1}^k\\lambda_i\\mathbf x_i$ with $k>d+1$ points. The points are affinely dependent: there are $\\mu_i$, not all zero, with $\\sum\\mu_i\\mathbf x_i=0$ and $\\sum\\mu_i=0$. Subtracting $t\\mu_i$ from $\\lambda_i$ with the largest $t$ that keeps all coefficients nonnegative makes one coefficient zero. Repeat until at most $d+1$ points remain.",
        "**Why linear objectives are optimized at vertices.** On a polytope $P=\\operatorname{conv}(\\mathbf v_1,\\ldots,\\mathbf v_m)$, any point is $\\sum\\lambda_i\\mathbf v_i$ and $\\mathbf c\\cdot\\mathbf x=\\sum\\lambda_i(\\mathbf c\\cdot\\mathbf v_i)\\le\\max_i\\mathbf c\\cdot\\mathbf v_i$, so the maximum is attained at a vertex.",
      ],
      proofs: [
        "**A convex combination.** Solve $\\lambda_2(4,0)+\\lambda_3(0,3)=(1,1)$: $\\lambda_2=\\frac14$, $\\lambda_3=\\frac13$, and $\\lambda_1=1-\\frac14-\\frac13=\\frac5{12}$. All three are nonnegative and sum to $1$, so $(1,1)$ lies in the triangle. The point $(3,3)$ would need $\\lambda_2=\\frac34$ and $\\lambda_3=1$, so $\\lambda_1<0$: it lies outside.",
        "**The area of the hull.** By the shoelace formula for $(0,0),(4,0),(2,2),(0,3)$: $\\frac12|0\\cdot0-4\\cdot0+4\\cdot2-2\\cdot0+2\\cdot3-0\\cdot2+0\\cdot0-0\\cdot3|=\\frac12(8+6)=7$.",
        "**A separating line.** On the triangle with vertices $(0,0),(4,0),(0,3)$ the linear function $3x+4y$ takes the values $0,12,12$ at the vertices, so $3x+4y\\le12$ on the triangle. At $(3,3)$ it is $21$. Any line $3x+4y=c$ with $12<c<21$, such as $c=15$, separates the point from the triangle.",
        "**Caratheodory in the plane.** The point $(2,1.5)$ is in the hull of the rectangle's corners $(0,0),(4,0),(0,3),(4,3)$. Four points are listed, but $(2,1.5)=\\frac12(4,0)+\\frac12(0,3)$ uses only two; in general three suffice in the plane.",
        "**Helly needs convexity.** Take three arcs of a circle, each spanning $200^\\circ$ and centred at $0^\\circ,120^\\circ,240^\\circ$. Every two of them overlap, yet no point lies on all three, because $[-100^\\circ,100^\\circ]\\cap[20^\\circ,220^\\circ]=[20^\\circ,100^\\circ]$ misses the third arc $[140^\\circ,340^\\circ]$. Arcs are not convex sets in the plane, so Helly's theorem does not apply.",
        "**Steiner's formula.** The parallel body of the square $[0,2]^2$ at distance $1$ is the square plus four side rectangles (area $4\\times2=8$) and four quarter disks at the corners (total area $\\pi$): $4+8+\\pi=15.14$, matching $A_0+Pr+\\pi r^2$ with $P=8$.",
      ],
      example: [
        "**Optimization and economics.** Linear and convex programming, portfolio selection and the theory of competitive equilibrium (the separating hyperplane gives prices) all rest on convexity.",
        "**Computational geometry.** The convex hull of $n$ points is computed in $O(n\\log n)$ time (Graham scan); hulls are used for collision detection in games, shape analysis and clustering.",
        "**Machine learning.** Support vector machines find the separating hyperplane with the largest margin between the convex hulls of two classes; training objectives such as logistic regression loss are convex, so gradient descent finds the global minimum.",
      ],
      mistakes: [
        "Believing a union of convex sets is convex. Only intersections are guaranteed convex.",
        "Using Caratheodory with $d$ points instead of $d+1$.",
        "Applying Helly's theorem to non-convex sets, or checking only pairs in the plane.",
        "Assuming every boundary point of a convex set is an extreme point; a triangle's edge points are not.",
        "Forgetting that strict separation needs the set to be closed (or the point outside the closure).",
      ],
      formulas: [
        "convex: $t\\mathbf x+(1-t)\\mathbf y\\in C$ for $0\\le t\\le1$",
        "$\\operatorname{conv}S=\\left\\{\\sum\\lambda_i\\mathbf x_i:\\lambda_i\\ge0,\\sum\\lambda_i=1\\right\\}$",
        "Caratheodory: $d+1$ points; Helly: $d+1$ sets",
        "separation: $\\mathbf a\\cdot\\mathbf p>\\mathbf a\\cdot\\mathbf x$ for all $\\mathbf x\\in C$",
        "Steiner: $A(K+rB)=A+Pr+\\pi r^2$",
      ],
      deep: {
        intro: [
          "**Radon's theorem.** Any $d+2$ points in $\\mathbb R^d$ can be split into two sets whose convex hulls intersect. In the plane, any $4$ points either form a triangle with one inside or a quadrilateral whose diagonals cross. Radon's theorem is the key step in the standard proof of Helly's theorem.",
          "**Duality and polar sets.** The polar of a convex set $C$ containing $0$ is $C^\\circ=\\{\\mathbf y:\\mathbf y\\cdot\\mathbf x\\le1\\ \\forall\\mathbf x\\in C\\}$. The polar of a polytope is a polytope, vertices correspond to facets, and the polar of the unit ball of a norm is the unit ball of the dual norm (the $\\ell^1$ ball is dual to the $\\ell^\\infty$ ball).",
          "**Brunn-Minkowski and isoperimetry.** The volume of Minkowski sums satisfies $\\operatorname{vol}(A+B)^{1/n}\\ge\\operatorname{vol}(A)^{1/n}+\\operatorname{vol}(B)^{1/n}$. It implies the isoperimetric inequality: among all shapes of a given area the disk has the least perimeter ($P^2\\ge4\\pi A$).",
        ],
        key: [
          "**Radon's theorem** splits $d+2$ points into two with intersecting hulls.",
          "**Polar sets** exchange vertices and facets.",
          "**Brunn-Minkowski** leads to the isoperimetric inequality.",
        ],
        example: [
          "**Radon.** Four points forming a convex quadrilateral split into two diagonal pairs whose segments cross.",
          "**Polar.** The polar of the square $[-1,1]^2$ is the diamond $|x|+|y|\\le1$.",
          "**Isoperimetry.** Disk: $P^2=4\\pi A$; square of side $1$: $P^2=16>4\\pi$.",
        ],
        mistakes: [
          "Forgetting that Radon needs $d+2$ points (not $d+1$).",
          "Confusing the polar with the complement.",
          "Using Brunn-Minkowski for non-convex sets without measurability.",
        ],
        formulas: [
          "$C^\\circ=\\{\\mathbf y:\\mathbf y\\cdot\\mathbf x\\le1\\ \\forall\\mathbf x\\in C\\}$",
          "$\\operatorname{vol}(A+B)^{1/n}\\ge\\operatorname{vol}(A)^{1/n}+\\operatorname{vol}(B)^{1/n}$",
          "isoperimetric: $P^2\\ge4\\pi A$",
        ],
      },
      quiz: [
        mc("Basics", "A set is convex if", "it contains the segment between any two of its points", ["it is closed", "it is bounded", "it is symmetric"], "No dents or holes."),
        mc("Basics", "The intersection of convex sets is", "convex", ["not convex in general", "empty", "a point"], "A segment in all of them is in the intersection."),
        mc("Key ideas", "The convex hull of a set is", "the smallest convex set containing it", ["its boundary", "its complement", "its interior"], "All convex combinations of its points."),
        mc("Key ideas", "Caratheodory's theorem in $\\mathbb R^2$ says each point of a hull is a combination of at most", "$3$ points", ["$2$ points", "$4$ points", "$d$ points"], "$d+1=3$."),
        mc("Worked examples", "In the triangle $(0,0),(4,0),(0,3)$, the point $(1,1)$ has barycentric weight on $(0,0)$ equal to", "$\\frac5{12}$", ["$\\frac14$", "$\\frac13$", "$\\frac12$"], "$1-\\frac14-\\frac13$."),
        mc("Worked examples", "$3x+4y\\le12$ on that triangle, so the point $(3,3)$ (value $21$) is", "strictly separated from it by $3x+4y=15$", ["inside it", "on its boundary", "not separable"], "$12<15<21$."),
        mc("Worked examples", "The area of the hull of $(0,0),(4,0),(0,3),(2,2)$ is", "$7$", ["$6$", "$8$", "$5$"], "Shoelace formula.", true),
        mc("Theory and proofs", "The separation theorem is proved using", "the nearest point of $C$ to the outside point", ["induction on dimension", "the mean value theorem", "Helly's theorem"], "The vector from it to $\\mathbf p$ is the normal."),
        mc("Theory and proofs", "Helly's theorem in the plane requires every", "three of the convex sets to have a common point", ["two sets to meet", "four sets to meet", "set to contain the origin"], "$d+1=3$."),
        mc("Theory and proofs", "A linear function on a polytope attains its maximum at", "a vertex", ["the centre", "an edge midpoint", "nowhere"], "It is a weighted average of vertex values.", true),
        mc("Common mistakes", "The union of two convex sets is", "not necessarily convex", ["always convex", "always empty", "always a hull"], "Two disjoint disks are a counterexample."),
        mc("Common mistakes", "Every boundary point of a triangle is an extreme point", "False: only the three vertices are", ["True", "True for the edges", "True only for the base"], "Edge points lie in the interior of a segment."),
        mc("Common mistakes", "Helly's theorem fails for non-convex sets: three arcs of a circle can", "meet pairwise with no common point", ["always meet", "never meet", "be convex"], "Convexity is essential.", true),
        mc("Quick reference", "A polytope is both", "the convex hull of finitely many points and a bounded intersection of half-spaces", ["a union of balls", "a non-convex set", "an unbounded region"], "Two descriptions of the same object."),
        mc("Quick reference", "Steiner's formula for the parallel body at distance $r$ is", "$A+Pr+\\pi r^2$", ["$A+Pr$", "$A+\\pi r^2$", "$A\\cdot r$"], "Area plus perimeter times $r$ plus the disk."),
      ],
    },
  );

  // ---- Projective: the railway vanishing point; the cross ratio preserved. ----
  const railway = (() => {
    let inner = text(240, 14, "perspective: parallel rails meet at the vanishing point", label("fg-ta", "middle", 12));
    inner += line(20, 70, 270, 70, "fg-ink", true) + text(24, 64, "horizon", label("fg-tm", "start", 9));
    inner += line(70, 160, 150, 70, "fg-a") + line(230, 160, 150, 70, "fg-a");
    [[0.15, "fg-b"], [0.4, "fg-b"], [0.65, "fg-b"]].forEach(([u]) => { const y = 160 - u * 90; const half = 80 * (1 - u); inner += line(150 - half, y, 150 + half, y, "fg-b"); });
    inner += circle(150, 70, 4, "fg-solid-b") + text(150, 60, "vanishing point", label("fg-tb", "middle", 10));
    inner += text(380, 54, "scene: two parallel lines", label("fg-t", "middle", 11)) + text(380, 74, "image: lines that converge", label("fg-t", "middle", 11)) + text(380, 100, "in homogeneous coordinates", label("fg-t", "middle", 10)) + text(380, 116, "they meet at a point of", label("fg-t", "middle", 10)) + text(380, 132, "the line z = 0", label("fg-tb", "middle", 11));
    return FG.svg(inner, "Two railway rails converging toward a vanishing point on the horizon, with sleepers shrinking with distance; the rails are parallel in the scene but in the image they meet at a point of the image of the line at infinity, in the projective plane two lines always meet", { w: 480, h: 176 });
  })();
  const crossRatioFigure = (() => {
    const X = (v) => 60 + v * 80;
    let inner = text(240, 14, "the cross-ratio is the same before and after a projective map", label("fg-ta", "middle", 12));
    const rowA = [0, 1, 2, 3]; const rowB = [1 / 3, 3 / 4, 1, 7 / 6];
    inner += line(40, 56, 320, 56, "fg-axis") + line(40, 126, 320, 126, "fg-axis");
    rowA.forEach((v, i) => { inner += circle(X(v), 56, 4, "fg-solid-a") + text(X(v), 46, String(v), label("fg-ta", "middle", 11)) + line(X(v), 60, X(rowB[i] * 2.4 - 0.3), 122, "fg-ink", true); });
    rowB.forEach((v, i) => { inner += circle(X(v * 2.4 - 0.3), 126, 4, "fg-solid-b") + text(X(v * 2.4 - 0.3), 146, ["1/3", "3/4", "1", "7/6"][i], label("fg-tb", "middle", 10)); });
    inner += text(400, 56, "(0,1;2,3) = 4/3", label("fg-ta", "middle", 12)) + text(400, 84, "map x -> (2x+1)/(x+3)", label("fg-t", "middle", 10)) + text(400, 122, "(1/3, 3/4; 1, 7/6)", label("fg-tb", "middle", 11)) + text(400, 140, "= 4/3 again", label("fg-tc", "middle", 12));
    return FG.svg(inner, "Two number lines: the points 0, 1, 2, 3 on top and their images 1 over 3, 3 over 4, 1 and 7 over 6 below under the projective map x goes to 2x plus 1 over x plus 3, joined by dashed lines; the spacing changes but the cross-ratio of the four points is 4 over 3 in both rows", { w: 480, h: 176 });
  })();
  FIGURES["projective-geometry-homogeneous-coordinates-points-at-infinity-duality-cross-ratio-homographies"] = [
    { section: "Key ideas", caption: "Parallel lines in a scene converge in a perspective image, meeting at a point of the line at infinity.", svg: railway },
    { section: "Worked examples", caption: "A projective map distorts spacing but keeps the cross-ratio of four collinear points.", svg: crossRatioFigure },
  ];

  // ---- Convex: a convex and a non-convex set; the separating line. ----
  const convexOrNot = (() => {
    let inner = text(240, 14, "convex: every segment between two points stays inside", label("fg-ta", "middle", 12));
    inner += FG.ellipse(110, 92, 68, 46, "fg-fill-c") + FG.ellipse(110, 92, 68, 46, "fg-c");
    inner += line(70, 76, 150, 108, "fg-ink") + circle(70, 76, 3.5, "fg-solid-a") + circle(150, 108, 3.5, "fg-solid-a");
    inner += text(110, 156, "convex: segment inside", label("fg-tc", "middle", 11));
    inner += poly([[260, 68], [320, 62], [356, 90], [330, 118], [300, 100], [276, 128], [250, 108]], "fg-fill-b") + poly([[260, 68], [320, 62], [356, 90], [330, 118], [300, 100], [276, 128], [250, 108]], "fg-b");
    inner += line(286, 70, 338, 112, "fg-ink") + circle(286, 70, 3.5, "fg-solid-b") + circle(338, 112, 3.5, "fg-solid-b");
    inner += text(310, 156, "not convex: segment leaves", label("fg-tb", "middle", 11));
    inner += text(420, 86, "the hull fills", label("fg-t", "middle", 10)) + text(420, 100, "in the dents", label("fg-t", "middle", 10));
    return FG.svg(inner, "On the left, an ellipse, a convex set, with a segment between two of its points lying entirely inside; on the right a dented shape that is not convex, with a segment between two of its points that leaves the set through a dent; the convex hull of the dented shape would fill in the dents", { w: 480, h: 176 });
  })();
  const separationFigure = (() => {
    const ox = 50; const oy = 150; const s = 24;
    const P = (x, y) => [ox + x * s, oy - y * s];
    let inner = text(240, 14, "separating line 3x + 4y = 15 between a triangle and (3, 3)", label("fg-ta", "middle", 12));
    inner += arrow(ox - 6, oy, ox + 220, oy, "fg-axis") + arrow(ox, oy + 6, ox, oy - 120, "fg-axis");
    inner += poly([P(0, 0), P(4, 0), P(0, 3)], "fg-fill-a") + poly([P(0, 0), P(4, 0), P(0, 3)], "fg-a");
    inner += line(...P(1.2, 2.85), ...P(5, 0), "fg-b", true);
    inner += circle(...P(3, 3), 4.5, "fg-solid-b") + text(P(3, 3)[0] + 8, P(3, 3)[1] - 4, "(3, 3): 3x+4y = 21", label("fg-tb", "start", 10));
    inner += text(P(1, 1)[0] - 10, P(1, 0.7)[1], "3x+4y <= 12", label("fg-ta", "middle", 10));
    inner += text(400, 56, "on the triangle:", label("fg-t", "middle", 11)) + text(400, 72, "3x + 4y <= 12", label("fg-ta", "middle", 11)) + text(400, 98, "at the point: 21", label("fg-tb", "middle", 11)) + text(400, 122, "any c in (12, 21),", label("fg-t", "middle", 10)) + text(400, 136, "such as 15, separates", label("fg-tc", "middle", 10));
    return FG.svg(inner, "The triangle with vertices 0 0, 4 0 and 0 3 and the outside point 3 3; the linear function 3x plus 4y is at most 12 on the triangle and equals 21 at the point, so the dashed line 3x plus 4y equals 15 lies strictly between them, illustrating the separating hyperplane theorem", { w: 480, h: 176 });
  })();
  FIGURES["convex-sets-hulls-separation-caratheodory-helly-extreme-points-polytopes"] = [
    { section: "Key ideas", caption: "In a convex set every segment between two of its points stays inside; a dent breaks this.", svg: convexOrNot },
    { section: "Worked examples", caption: "A point outside a convex set can be cut off from it by a straight line.", svg: separationFigure },
  ];
})();
