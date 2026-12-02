// Built-in topics: inequalities and absolute value, graphing lines, the unit circle and radians,
// the law of sines and cosines.
(() => {
  const { chart, text, line, arrow, circle, rect, poly, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "inequalities-absolute-value",
      subject: "Mathematics",
      stage: "High school",
      title: "Inequalities and Absolute Value",
      keywords: ["inequalities", "inequality", "absolute value", "absolute value inequality", "compound inequality", "interval notation", "triangle inequality", "number line", "sign chart", "solving inequalities", "am-gm"],
      intro: [
        "An **inequality** compares two quantities with $<$, $\\le$, $>$ or $\\ge$. Its **solution set** is every number that makes it true, usually an interval on the number line.",
        "Solve it like an equation, with one new rule: **multiplying or dividing by a negative number flips the inequality**. From $-2x<6$ we get $x>-3$.",
        "The **absolute value** $|x|$ is the distance from $x$ to $0$, so $|x|$ is never negative. Distance is the key to every absolute value inequality.",
      ],
      key: [
        "**Linear inequality:** $3-2x\\ge7$ gives $-2x\\ge4$, so $x\\le-2$ (the sign flips when dividing by $-2$).",
        "**Compound inequality:** $-1<2x+3\\le9$ is solved on all three parts at once: $-4<2x\\le6$, so $-2<x\\le3$.",
        "**$|x|<a$ (with $a>0$)** means $-a<x<a$: within distance $a$ of $0$. **$|x|>a$** means $x<-a$ or $x>a$: farther than $a$.",
        "**Centered form:** $|x-c|<r$ means $c-r<x<c+r$, the interval of radius $r$ around $c$.",
        "**Quadratic inequality:** factor, find the roots, and test the sign of each region (a sign chart). $x^2-x-6>0$ is $(x-3)(x+2)>0$, so $x<-2$ or $x>3$.",
      ],
      theory: [
        "**Order axioms.** Inequalities are preserved by adding the same number to both sides, and by multiplying by a positive number. Multiplying by a negative number reverses the order.",
        "**Triangle inequality.** $|a+b|\\le|a|+|b|$ for all real $a,b$: the length of a sum is at most the sum of the lengths. It is the basis of the idea of distance in all of analysis.",
        "**Multiplicative property.** $|ab|=|a||b|$ and $\\left|\\frac ab\\right|=\\frac{|a|}{|b|}$, and $|x|=\\sqrt{x^2}$.",
        "**Squaring is not always safe.** $a<b$ implies $a^2<b^2$ only when $0\\le a<b$. For negative numbers the order reverses.",
      ],
      proofs: [
        "**Why the sign flips.** Suppose $a<b$ and $c<0$. Then $b-a>0$, and a positive times a negative is negative, so $(b-a)c<0$, that is $bc-ac<0$, so $bc<ac$.",
        "**$|x|<a$ is the same as $-a<x<a$.** If $x\\ge0$, $|x|=x<a$ and $-a<0\\le x$. If $x<0$, $|x|=-x<a$ means $x>-a$, and $x<0<a$. In both cases $-a<x<a$, and the reasoning reverses.",
        "**The triangle inequality.** For any real $a$, $-|a|\\le a\\le|a|$, and the same for $b$. Adding gives $-(|a|+|b|)\\le a+b\\le|a|+|b|$, which says $|a+b|\\le|a|+|b|$ by the previous result.",
        "**An absolute value inequality.** Solve $|2x-3|\\le5$. This means $-5\\le2x-3\\le5$, so $-2\\le2x\\le8$ and $-1\\le x\\le4$. The solution is the closed interval $[-1,4]$, centered at $\\frac32$.",
        "**A sign chart.** For $x^2-x-6>0$, factor as $(x-3)(x+2)$ with roots $-2$ and $3$. Test a point in each region: at $x=-3$ the product is $(-6)(-1)=6>0$; at $x=0$ it is $(-3)(2)=-6<0$; at $x=4$ it is $(1)(6)=6>0$. So the solution is $x<-2$ or $x>3$.",
        "**AM-GM for two numbers.** For $a,b\\ge0$, $(\\sqrt a-\\sqrt b)^2\\ge0$ expands to $a-2\\sqrt{ab}+b\\ge0$, so $\\frac{a+b}2\\ge\\sqrt{ab}$, with equality only when $a=b$.",
      ],
      example: [
        "$|x-2|<3$ means $-3<x-2<3$, so $-1<x<5$: all numbers within $3$ of $2$.",
        "$|x+1|>2$ means $x+1<-2$ or $x+1>2$, so $x<-3$ or $x>1$.",
        "A machine part must be $50\\ \\text{mm}$ long with tolerance $0.2\\ \\text{mm}$: $|L-50|\\le0.2$, so $49.8\\le L\\le50.2$.",
      ],
      mistakes: [
        "Forgetting to flip the inequality when multiplying or dividing by a negative number.",
        "Writing $|x|>a$ as $-a>x>a$, which is impossible. The correct answer is two separate pieces: $x<-a$ or $x>a$.",
        "Squaring both sides of an inequality without checking signs: $-3<2$ is true but $9<4$ is false.",
      ],
      formulas: [
        "multiply or divide by a negative $\\Rightarrow$ reverse the inequality",
        "$|x|<a\\iff-a<x<a$; $|x|>a\\iff x<-a$ or $x>a$",
        "$|x-c|<r\\iff c-r<x<c+r$",
        "$|a+b|\\le|a|+|b|$; $|ab|=|a||b|$",
        "$\\frac{a+b}2\\ge\\sqrt{ab}$ for $a,b\\ge0$",
      ],
      deep: {
        intro: [
          "**Interval notation.** $(a,b)$ excludes the endpoints, $[a,b]$ includes them, and $(-\\infty,a)$ goes on forever to the left. A union such as $(-\\infty,-2)\\cup(3,\\infty)$ joins separate pieces.",
          "**Why distance.** $|a-b|$ is the distance between $a$ and $b$ on the number line, so $|x-5|<2$ reads \"$x$ is within $2$ of $5$\".",
          "**Where this goes.** The idea of \"within a distance\" is exactly what limits and continuity formalize with $\\varepsilon$ and $\\delta$.",
        ],
        key: [
          "**Solving with absolute values on both sides:** $|a|=|b|$ means $a=b$ or $a=-b$, and $|a|<|b|$ is equivalent to $a^2<b^2$.",
          "**Rational inequalities:** move everything to one side, combine into one fraction, and use a sign chart, being careful that the denominator cannot be zero.",
          "**Graphical view:** $|x-c|<r$ is where the graph of $y=|x-c|$ lies below the horizontal line $y=r$.",
        ],
        example: [
          "**Both sides.** $|x|<|x-4|$ is equivalent to $x^2<(x-4)^2$, so $0<-8x+16$, giving $x<2$ (closer to $0$ than to $4$).",
          "**Rational.** $\\frac{x-1}{x+2}\\ge0$ has critical points $x=1$ and $x=-2$. The fraction is positive for $x<-2$ and $x>1$, zero at $x=1$, and undefined at $-2$, so the solution is $(-\\infty,-2)\\cup[1,\\infty)$.",
          "**Graph.** $|x-1|\\le2$ is where $y=|x-1|$ is on or below $y=2$: $-1\\le x\\le3$.",
        ],
        mistakes: [
          "Multiplying both sides of a rational inequality by the denominator without knowing its sign.",
          "Including a value that makes a denominator zero in the solution set.",
          "Using a closed bracket when the inequality is strict (or the reverse).",
        ],
        formulas: [
          "$|a|<|b|\\iff a^2<b^2$",
          "rational inequality: one fraction, then a sign chart",
          "$[a,b]$ closed, $(a,b)$ open",
        ],
      },
      quiz: [
        mc("Basics", "Solving $-2x<6$ gives", "$x>-3$", ["$x<-3$", "$x>3$", "$x<3$"], "Dividing by a negative number flips the inequality."),
        mc("Basics", "$|x|$ equals the", "distance from $x$ to $0$", ["square of $x$", "negative of $x$", "reciprocal of $x$"], "It is never negative."),
        mc("Key ideas", "$|x|<4$ means", "$-4<x<4$", ["$x<-4$ or $x>4$", "$x<4$ only", "$x>4$"], "Within distance $4$ of $0$."),
        mc("Key ideas", "$|x-c|<r$ is the interval", "$(c-r,\\,c+r)$", ["$(c,\\,r)$", "$(r-c,\\,r+c)$", "$(-r,\\,r)$"], "Centered at $c$ with radius $r$."),
        mc("Worked examples", "Solve $|2x-3|\\le5$.", "$-1\\le x\\le4$", ["$x\\le4$ only", "$x\\le-1$ or $x\\ge4$", "$-4\\le x\\le1$"], "$-5\\le2x-3\\le5$."),
        mc("Worked examples", "Solve $|x+1|>2$.", "$x<-3$ or $x>1$", ["$-3<x<1$", "$x>1$ only", "$x<-1$"], "Two pieces."),
        mc("Worked examples", "The solution of $x^2-x-6>0$ is", "$x<-2$ or $x>3$", ["$-2<x<3$", "$x>3$ only", "$x<3$"], "$(x-3)(x+2)>0$ outside the roots.", true),
        mc("Theory and proofs", "The triangle inequality states", "$|a+b|\\le|a|+|b|$", ["$|a+b|=|a|+|b|$", "$|a+b|\\ge|a|+|b|$", "$|ab|\\le|a|+|b|$"], "A sum's length is at most the sum of the lengths."),
        mc("Theory and proofs", "$a<b$ implies $a^2<b^2$ only when", "$0\\le a<b$", ["$a$ is negative", "$b$ is negative", "always"], "$-3<2$ but $9>4$."),
        mc("Theory and proofs", "AM-GM, $\\frac{a+b}2\\ge\\sqrt{ab}$, follows from", "$(\\sqrt a-\\sqrt b)^2\\ge0$", ["$a^2+b^2\\ge0$", "$|a+b|\\le|a|+|b|$", "$a>b$"], "Expanding the square.", true),
        mc("Common mistakes", "The solution of $|x|>a$ is", "two separate pieces, $x<-a$ or $x>a$", ["$-a>x>a$", "$-a<x<a$", "a single interval"], "It cannot be written as one chained inequality."),
        mc("Common mistakes", "Is $a<b\\Rightarrow ac<bc$ always true?", "No, it reverses if $c<0$", ["Yes always", "Only if $c=0$", "Only for integers"], "Multiplying by a negative reverses the order."),
        mc("Common mistakes", "Squaring both sides of $-3<2$ gives a false statement because", "squaring reverses order for negative numbers", ["$-3$ is odd", "$2$ is even", "inequalities cannot be squared"], "$9<4$ is false.", true),
        mc("Quick reference", "$|ab|=$", "$|a||b|$", ["$|a|+|b|$", "$|a|-|b|$", "$ab$"], "Absolute value is multiplicative."),
        mc("Quick reference", "$|a|<|b|$ is equivalent to", "$a^2<b^2$", ["$a<b$", "$a>b$", "$a=-b$"], "Squares remove the signs."),
      ],
    },
    {
      id: "graphing-lines",
      subject: "Mathematics",
      stage: "High school",
      title: "Graphing Lines: Slope and Intercepts",
      keywords: ["graphing lines", "slope", "slope-intercept form", "y-intercept", "x-intercept", "point-slope form", "parallel lines", "perpendicular lines", "equation of a line", "rise over run", "linear function", "midpoint formula"],
      intro: [
        "A straight line has a constant steepness called its **slope**: $m=\\dfrac{\\text{rise}}{\\text{run}}=\\dfrac{y_2-y_1}{x_2-x_1}$ for any two points $(x_1,y_1)$ and $(x_2,y_2)$ on it.",
        "In **slope-intercept form**, $y=mx+b$, $m$ is the slope and $b$ is the **$y$-intercept**, where the line crosses the $y$-axis. A positive slope rises to the right and a negative slope falls.",
        "A horizontal line has slope $0$ ($y=b$) and a vertical line has undefined slope ($x=a$).",
      ],
      key: [
        "**Point-slope form:** the line through $(x_1,y_1)$ with slope $m$ is $y-y_1=m(x-x_1)$.",
        "**Standard form:** $Ax+By=C$. The intercepts are $\\left(\\frac CA,0\\right)$ and $\\left(0,\\frac CB\\right)$.",
        "**Parallel lines** have equal slopes. **Perpendicular lines** have slopes that multiply to $-1$ (negative reciprocals).",
        "**Midpoint** of two points: the average of the coordinates, $\\left(\\frac{x_1+x_2}2,\\frac{y_1+y_2}2\\right)$.",
        "**Distance** between two points: $\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$, from the Pythagorean theorem.",
      ],
      theory: [
        "**Why the slope is constant.** Any two right triangles formed by rise and run along the same line are similar, so their ratio of rise to run is the same.",
        "**Linear functions.** A function $f(x)=mx+b$ changes by exactly $m$ whenever $x$ increases by $1$: constant rate of change.",
        "**Systems.** The solution of two linear equations is the intersection of their lines: one point if the slopes differ, none if parallel and distinct, infinitely many if they are the same line.",
        "**Linear models.** A line fitted to data gives the best straight-line approximation, and its slope is the average rate of change (units of $y$ per unit of $x$).",
      ],
      proofs: [
        "**Slope does not depend on the points chosen.** Take points $P,Q$ and $P',Q'$ on a line. The right triangles with hypotenuses $PQ$ and $P'Q'$ have the same angles with the horizontal, so they are similar and $\\frac{\\Delta y}{\\Delta x}=\\frac{\\Delta y'}{\\Delta x'}$.",
        "**Perpendicular slopes multiply to $-1$.** A line of slope $m_1$ has direction vector $(1,m_1)$, and slope $m_2$ gives $(1,m_2)$. They are perpendicular exactly when the dot product is $0$: $1+m_1m_2=0$, so $m_1m_2=-1$.",
        "**Equation through two points.** For $(1,2)$ and $(4,8)$: $m=\\frac{8-2}{4-1}=2$. Point-slope form gives $y-2=2(x-1)$, so $y=2x$, a line through the origin.",
        "**Midpoint formula.** The point $M$ halfway between $P$ and $Q$ has $x_M-x_1=x_2-x_M$, so $x_M=\\frac{x_1+x_2}2$, and the same argument for $y$.",
        "**Intersection of two lines.** To find where $y=2x+1$ meets $y=-x+7$, set $2x+1=-x+7$, so $3x=6$ and $x=2$, giving $y=5$. The lines cross at $(2,5)$.",
        "**Distance formula.** The horizontal and vertical differences form the legs of a right triangle with the segment as the hypotenuse, so by the Pythagorean theorem the length is $\\sqrt{(\\Delta x)^2+(\\Delta y)^2}$. For $(1,2)$ and $(4,6)$: $\\sqrt{9+16}=5$.",
      ],
      example: [
        "The line through $(0,3)$ and $(2,7)$ has slope $\\frac{7-3}{2-0}=2$ and intercept $3$, so $y=2x+3$.",
        "A taxi charges $\\$3$ plus $\\$2$ per mile: $C=2m+3$. The slope $2$ is the cost per mile and the intercept $3$ is the flat fee.",
        "The line $y=3x-1$ is perpendicular to $y=-\\frac13x+4$ because $3\\cdot\\left(-\\frac13\\right)=-1$.",
      ],
      mistakes: [
        "Computing the slope as $\\frac{\\Delta x}{\\Delta y}$ (run over rise) instead of rise over run.",
        "Mixing up the order of subtraction: use the same order for $y$ and $x$, or the sign will be wrong.",
        "Saying perpendicular lines have opposite slopes. They have **negative reciprocal** slopes: $2$ and $-\\frac12$, not $2$ and $-2$.",
      ],
      formulas: [
        "$m=\\frac{y_2-y_1}{x_2-x_1}$; $y=mx+b$",
        "$y-y_1=m(x-x_1)$",
        "parallel: $m_1=m_2$; perpendicular: $m_1m_2=-1$",
        "midpoint $\\left(\\frac{x_1+x_2}2,\\frac{y_1+y_2}2\\right)$",
        "distance $\\sqrt{(\\Delta x)^2+(\\Delta y)^2}$",
      ],
      deep: {
        intro: [
          "**Steepness as an angle.** The slope is the tangent of the angle $\\theta$ the line makes with the positive $x$-axis: $m=\\tan\\theta$.",
          "**Many forms.** Slope-intercept form is best for graphing, point-slope form for building an equation from data, and standard form for intercepts and systems.",
          "**Rate of change.** In applications, the slope has units, like dollars per mile or meters per second.",
        ],
        key: [
          "**Graphing from the equation:** plot the $y$-intercept $(0,b)$, then use the slope to move: up $m$ and right $1$.",
          "**Distance from a point to a line:** the distance from $(x_0,y_0)$ to $Ax+By+C=0$ is $\\frac{|Ax_0+By_0+C|}{\\sqrt{A^2+B^2}}$.",
          "**Average rate of change** of any function between two points is the slope of the secant line, which leads to the derivative.",
        ],
        example: [
          "**Converting forms.** $3x-2y=6$ rearranges to $y=\\frac32x-3$, so the slope is $\\frac32$ and the intercept is $-3$.",
          "**Distance to a line.** The distance from $(0,0)$ to $3x+4y-10=0$ is $\\frac{|-10|}{5}=2$.",
          "**Secant slope.** For $f(x)=x^2$ between $x=1$ and $x=3$: $\\frac{9-1}{3-1}=4$.",
        ],
        mistakes: [
          "Using the slope formula with a vertical line, where the run is $0$ and the slope is undefined.",
          "Forgetting that $b$ in $y=mx+b$ is the $y$-value at $x=0$, not the $x$-intercept.",
          "Leaving the equation as $Ax+By=C$ when asked for the slope.",
        ],
        formulas: [
          "$m=\\tan\\theta$",
          "distance to $Ax+By+C=0$: $\\frac{|Ax_0+By_0+C|}{\\sqrt{A^2+B^2}}$",
          "secant slope $=\\frac{f(b)-f(a)}{b-a}$",
        ],
      },
      quiz: [
        mc("Basics", "The slope of a line through $(1,2)$ and $(3,8)$ is", "$3$", ["$\\frac13$", "$6$", "$2$"], "$\\frac{8-2}{3-1}$."),
        mc("Basics", "In $y=mx+b$, the number $b$ is", "the $y$-intercept", ["the slope", "the $x$-intercept", "the length"], "The value of $y$ when $x=0$."),
        mc("Key ideas", "Parallel lines have", "equal slopes", ["opposite slopes", "slopes that multiply to $-1$", "no slope"], "Same steepness, different intercepts."),
        mc("Key ideas", "The midpoint of $(2,4)$ and $(6,10)$ is", "$(4,7)$", ["$(8,14)$", "$(3,5)$", "$(4,6)$"], "Average each coordinate."),
        mc("Worked examples", "The line through $(0,3)$ and $(2,7)$ is", "$y=2x+3$", ["$y=3x+2$", "$y=2x-3$", "$y=\\frac12x+3$"], "Slope $2$, intercept $3$."),
        mc("Worked examples", "A taxi charges $\\$3$ plus $\\$2$ per mile. Its cost line has slope", "$2$", ["$3$", "$5$", "$\\frac12$"], "The cost per mile."),
        mc("Worked examples", "The distance between $(1,2)$ and $(4,6)$ is", "$5$", ["$7$", "$\\sqrt7$", "$25$"], "$\\sqrt{9+16}$.", true),
        mc("Theory and proofs", "The slope of a line is constant because", "right triangles along it are similar", ["lines are straight only", "slope is defined as $0$", "all lines are parallel"], "Similar triangles share the ratio."),
        mc("Theory and proofs", "Two lines are perpendicular when $m_1m_2=$", "$-1$", ["$1$", "$0$", "$-m_1$"], "From the dot product $1+m_1m_2=0$."),
        mc("Theory and proofs", "The lines $y=2x+1$ and $y=-x+7$ meet at", "$(2,5)$", ["$(1,3)$", "$(3,4)$", "$(2,3)$"], "Set $2x+1=-x+7$.", true),
        mc("Common mistakes", "Slope is", "rise over run", ["run over rise", "rise plus run", "the intercept"], "$\\frac{\\Delta y}{\\Delta x}$."),
        mc("Common mistakes", "A line perpendicular to slope $2$ has slope", "$-\\frac12$", ["$-2$", "$\\frac12$", "$2$"], "The negative reciprocal."),
        mc("Common mistakes", "A vertical line has", "undefined slope", ["slope $0$", "slope $1$", "slope $-1$"], "The run is $0$.", true),
        mc("Quick reference", "Point-slope form is", "$y-y_1=m(x-x_1)$", ["$y=mx$", "$Ax+By=C$", "$y=m+x_1$"], "Built from one point and the slope."),
        mc("Quick reference", "The distance formula comes from the", "Pythagorean theorem", ["quadratic formula", "slope formula", "law of cosines only"], "Legs $\\Delta x$ and $\\Delta y$."),
      ],
    },
    {
      id: "unit-circle-radians",
      subject: "Mathematics",
      stage: "High school",
      title: "The Unit Circle and Radians",
      keywords: ["unit circle", "radians", "radian measure", "arc length", "sector area", "reference angle", "special angles", "trig values", "degrees to radians", "quadrants", "periodicity", "angle measure"],
      intro: [
        "The **unit circle** has radius $1$ and center at the origin. An angle $\\theta$ measured counterclockwise from the positive $x$-axis ends at the point $(\\cos\\theta,\\sin\\theta)$.",
        "A **radian** measures an angle by the arc it cuts off on a circle of radius $r$: $\\theta=\\dfrac sr$. One radian is the angle whose arc equals the radius. A full turn is $2\\pi$ radians, equal to $360^\\circ$.",
        "To convert: multiply degrees by $\\frac\\pi{180}$ to get radians, and radians by $\\frac{180}\\pi$ to get degrees. So $180^\\circ=\\pi$ and $90^\\circ=\\frac\\pi2$.",
      ],
      key: [
        "**Arc length:** $s=r\\theta$ and **sector area:** $A=\\frac12r^2\\theta$ (with $\\theta$ in radians).",
        "**Special angles:** $\\sin30^\\circ=\\frac12$, $\\sin45^\\circ=\\frac{\\sqrt2}2$, $\\sin60^\\circ=\\frac{\\sqrt3}2$, and the cosines run in the opposite order.",
        "**Signs by quadrant:** both positive in I; only sine in II; only tangent in III; only cosine in IV.",
        "**Reference angle:** the acute angle to the $x$-axis. Trig values of any angle equal those of its reference angle, up to sign.",
        "**Periodicity:** $\\sin(\\theta+2\\pi)=\\sin\\theta$ and $\\cos(\\theta+2\\pi)=\\cos\\theta$; tangent repeats every $\\pi$.",
      ],
      theory: [
        "**Why radians.** With radians the formulas $s=r\\theta$ and $\\frac{d}{d\\theta}\\sin\\theta=\\cos\\theta$ have no extra constants. Degrees are an arbitrary unit, but radians come from the geometry of the circle.",
        "**Pythagorean identity.** Every point on the unit circle satisfies $x^2+y^2=1$, so $\\cos^2\\theta+\\sin^2\\theta=1$.",
        "**Symmetries.** Reflecting across the $y$-axis gives $\\sin(\\pi-\\theta)=\\sin\\theta$ and $\\cos(\\pi-\\theta)=-\\cos\\theta$; rotating by $\\pi$ gives $\\sin(\\theta+\\pi)=-\\sin\\theta$.",
        "**Beyond triangles.** The unit circle defines sine and cosine for all angles, including negative angles and angles larger than $2\\pi$, which right triangles cannot.",
      ],
      proofs: [
        "**Conversion factor.** A full circle is $360^\\circ$ and its arc is $2\\pi r$, so the angle is $\\frac{2\\pi r}r=2\\pi$ radians. Thus $360^\\circ=2\\pi$ rad and $1^\\circ=\\frac\\pi{180}$ rad.",
        "**Arc length.** The arc is proportional to the angle, and the whole circumference corresponds to $2\\pi$. So $s=\\frac\\theta{2\\pi}\\cdot2\\pi r=r\\theta$.",
        "**Sector area.** A sector with angle $\\theta$ is the fraction $\\frac\\theta{2\\pi}$ of the disk, so $A=\\frac\\theta{2\\pi}\\cdot\\pi r^2=\\frac12r^2\\theta$.",
        "**$\\sin30^\\circ$ and $\\cos30^\\circ$.** Split an equilateral triangle of side $2$ with an altitude: it gives a right triangle with hypotenuse $2$, short leg $1$ and long leg $\\sqrt{4-1}=\\sqrt3$. So $\\sin30^\\circ=\\frac12$, $\\cos30^\\circ=\\frac{\\sqrt3}2$, and $\\sin60^\\circ=\\frac{\\sqrt3}2$.",
        "**$45^\\circ$.** An isosceles right triangle with legs $1$ has hypotenuse $\\sqrt2$, so $\\sin45^\\circ=\\cos45^\\circ=\\frac1{\\sqrt2}=\\frac{\\sqrt2}2$.",
        "**Finding a value in another quadrant.** $\\theta=\\frac{5\\pi}6$ is in quadrant II with reference angle $\\pi-\\frac{5\\pi}6=\\frac\\pi6$. Sine is positive there and cosine negative, so $\\sin\\frac{5\\pi}6=\\frac12$ and $\\cos\\frac{5\\pi}6=-\\frac{\\sqrt3}2$.",
      ],
      example: [
        "$150^\\circ=150\\cdot\\frac\\pi{180}=\\frac{5\\pi}6$ radians, and $\\frac{3\\pi}4$ radians $=135^\\circ$.",
        "A pizza slice with radius $8\\ \\text{in}$ and angle $\\frac\\pi4$ has crust length $s=8\\cdot\\frac\\pi4=2\\pi\\approx6.28\\ \\text{in}$ and area $\\frac12\\cdot64\\cdot\\frac\\pi4=8\\pi\\approx25.1\\ \\text{in}^2$.",
        "A wheel of radius $0.3\\ \\text{m}$ turning through $4\\pi$ radians (two turns) rolls a distance $0.3\\cdot4\\pi\\approx3.77\\ \\text{m}$.",
      ],
      mistakes: [
        "Using the arc length and area formulas with the angle in degrees. They require radians.",
        "Forgetting the sign: $\\cos\\frac{2\\pi}3$ is negative because the angle is in quadrant II.",
        "Mixing up sine and cosine as the coordinates: the point is $(\\cos\\theta,\\sin\\theta)$, with cosine first.",
      ],
      formulas: [
        "$\\theta=\\frac sr$; $180^\\circ=\\pi$ rad",
        "$s=r\\theta$; $A=\\frac12r^2\\theta$",
        "point on the unit circle: $(\\cos\\theta,\\sin\\theta)$",
        "$\\cos^2\\theta+\\sin^2\\theta=1$",
        "$30^\\circ,45^\\circ,60^\\circ$: $\\sin=\\frac12,\\frac{\\sqrt2}2,\\frac{\\sqrt3}2$",
      ],
      deep: {
        intro: [
          "**A natural unit.** A radian is a ratio of two lengths (arc over radius), so it has no unit of its own, which is why it works well in calculus and physics.",
          "**Other angles.** The angle $\\frac{\\pi}{3}$ is $60^\\circ$, and every multiple of $\\frac\\pi6$ or $\\frac\\pi4$ is worth memorizing.",
          "**Negative angles.** A negative angle is measured clockwise, so $\\sin(-\\theta)=-\\sin\\theta$ and $\\cos(-\\theta)=\\cos\\theta$.",
        ],
        key: [
          "**Angular speed:** $\\omega=\\frac\\theta t$ in rad/s, and the speed of a point at radius $r$ is $v=r\\omega$.",
          "**Coterminal angles** differ by whole multiples of $2\\pi$ and share all trig values.",
          "**Tangent** is the slope of the terminal ray: $\\tan\\theta=\\frac{\\sin\\theta}{\\cos\\theta}$, undefined where $\\cos\\theta=0$.",
        ],
        example: [
          "**Angular speed.** A wheel spinning $3$ times per second has $\\omega=6\\pi\\approx18.8$ rad/s, and a point at its rim of radius $0.5\\ \\text{m}$ moves at $v\\approx9.4\\ \\text{m/s}$.",
          "**Coterminal.** $\\frac{13\\pi}6$ is coterminal with $\\frac\\pi6$ (subtract $2\\pi$), so $\\sin\\frac{13\\pi}6=\\frac12$.",
          "**Negative angle.** $\\cos\\left(-\\frac\\pi3\\right)=\\cos\\frac\\pi3=\\frac12$.",
        ],
        mistakes: [
          "Treating $\\sin(2\\theta)$ as $2\\sin\\theta$. Sine is not linear.",
          "Using a calculator set to degrees for a radian problem (or the reverse).",
          "Thinking a radian equals $57$ units of something small, rather than $\\frac{180}\\pi\\approx57.3^\\circ$.",
        ],
        formulas: [
          "$v=r\\omega$; $\\omega=\\frac\\theta t$",
          "$\\sin(-\\theta)=-\\sin\\theta$; $\\cos(-\\theta)=\\cos\\theta$",
          "$1\\ \\text{rad}\\approx57.3^\\circ$",
        ],
      },
      quiz: [
        mc("Basics", "A full turn in radians is", "$2\\pi$", ["$\\pi$", "$360$", "$1$"], "The circumference divided by the radius."),
        mc("Basics", "$180^\\circ$ equals", "$\\pi$ radians", ["$2\\pi$ radians", "$\\frac\\pi2$ radians", "$1$ radian"], "Half a turn."),
        mc("Key ideas", "The arc length on a circle of radius $r$ for angle $\\theta$ (radians) is", "$r\\theta$", ["$\\frac{r}{\\theta}$", "$\\frac12r^2\\theta$", "$2\\pi r\\theta$"], "The definition of a radian."),
        mc("Key ideas", "A point at angle $\\theta$ on the unit circle is", "$(\\cos\\theta,\\sin\\theta)$", ["$(\\sin\\theta,\\cos\\theta)$", "$(\\tan\\theta,1)$", "$(\\theta,1)$"], "Cosine is the $x$-coordinate."),
        mc("Worked examples", "$150^\\circ$ in radians is", "$\\frac{5\\pi}6$", ["$\\frac{3\\pi}4$", "$\\frac{2\\pi}3$", "$\\frac{5\\pi}{12}$"], "$150\\cdot\\frac\\pi{180}$."),
        mc("Worked examples", "A sector with $r=8$ and $\\theta=\\frac\\pi4$ has area", "$8\\pi$", ["$2\\pi$", "$16\\pi$", "$4\\pi$"], "$\\frac12\\cdot64\\cdot\\frac\\pi4$."),
        mc("Worked examples", "$\\sin\\frac{5\\pi}6$ equals", "$\\frac12$", ["$-\\frac12$", "$\\frac{\\sqrt3}2$", "$-\\frac{\\sqrt3}2$"], "Reference angle $\\frac\\pi6$, sine positive in quadrant II.", true),
        mc("Theory and proofs", "The sector area formula $\\frac12r^2\\theta$ comes from", "the fraction $\\frac\\theta{2\\pi}$ of the disk area", ["the arc length alone", "the slope of the radius", "the Pythagorean theorem"], "$\\frac\\theta{2\\pi}\\cdot\\pi r^2$."),
        mc("Theory and proofs", "$\\sin30^\\circ=\\frac12$ is found by splitting", "an equilateral triangle in half", ["a square in half", "a circle in half", "an isosceles right triangle"], "Hypotenuse $2$, short leg $1$."),
        mc("Theory and proofs", "$\\cos^2\\theta+\\sin^2\\theta=1$ because", "points on the unit circle satisfy $x^2+y^2=1$", ["$\\theta$ is small", "radians are used", "cosine is even"], "The circle's equation.", true),
        mc("Common mistakes", "The arc length formula $s=r\\theta$ requires", "$\\theta$ in radians", ["$\\theta$ in degrees", "$r=1$", "$\\theta<\\pi$"], "Otherwise a conversion factor appears."),
        mc("Common mistakes", "The cosine of an angle in quadrant II is", "negative", ["positive", "zero", "undefined"], "The $x$-coordinate is negative there."),
        mc("Common mistakes", "$\\sin(2\\theta)$ is", "not $2\\sin\\theta$", ["$2\\sin\\theta$", "$\\sin^2\\theta$", "$\\sin\\theta+2$"], "Sine is not linear.", true),
        mc("Quick reference", "$\\sin45^\\circ$ equals", "$\\frac{\\sqrt2}2$", ["$\\frac12$", "$\\frac{\\sqrt3}2$", "$1$"], "An isosceles right triangle."),
        mc("Quick reference", "To convert degrees to radians multiply by", "$\\frac\\pi{180}$", ["$\\frac{180}\\pi$", "$\\pi$", "$2\\pi$"], "Since $180^\\circ=\\pi$."),
      ],
    },
    {
      id: "law-sines-cosines",
      subject: "Mathematics",
      stage: "High school",
      title: "The Law of Sines and the Law of Cosines",
      keywords: ["law of sines", "law of cosines", "oblique triangles", "ambiguous case", "triangle area formula", "solving triangles", "sine rule", "cosine rule", "circumradius", "ssa"],
      intro: [
        "Right-triangle trigonometry only handles triangles with a right angle. The **law of sines** and **law of cosines** let us find unknown sides and angles in **any** triangle.",
        "Label a triangle with angles $A,B,C$ opposite sides $a,b,c$. The **law of sines** says $\\dfrac a{\\sin A}=\\dfrac b{\\sin B}=\\dfrac c{\\sin C}$.",
        "The **law of cosines** says $c^2=a^2+b^2-2ab\\cos C$. It is the Pythagorean theorem with a correction term, and it reduces to $c^2=a^2+b^2$ when $C=90^\\circ$.",
      ],
      key: [
        "**Use the law of sines** when you know two angles and a side (AAS or ASA), or two sides and an angle opposite one of them (SSA).",
        "**Use the law of cosines** when you know two sides and the included angle (SAS), or all three sides (SSS).",
        "**Angle sum:** $A+B+C=180^\\circ$, so two angles give the third.",
        "**Area:** $\\text{Area}=\\frac12ab\\sin C$, half the product of two sides and the sine of the angle between them.",
        "**Ambiguous case (SSA):** the given data can fit $0$, $1$ or $2$ different triangles, so check the possibilities.",
      ],
      theory: [
        "**Circumradius.** The common ratio in the law of sines equals the diameter of the circumscribed circle: $\\frac a{\\sin A}=2R$.",
        "**Angles from sides.** The law of cosines solved for the angle, $\\cos C=\\frac{a^2+b^2-c^2}{2ab}$, tells us whether $C$ is acute (positive), right (zero) or obtuse (negative).",
        "**Heron's formula.** The area from three sides is $\\sqrt{s(s-a)(s-b)(s-c)}$ with $s=\\frac{a+b+c}2$, which can be derived from the law of cosines.",
        "**Navigation and surveying.** These laws are how distances to inaccessible points are computed by measuring angles and one baseline.",
      ],
      proofs: [
        "**Law of cosines.** Place $C$ at the origin and $B$ at $(a,0)$. Then $A=(b\\cos C,\\ b\\sin C)$. The distance formula gives $c^2=(b\\cos C-a)^2+(b\\sin C)^2=b^2\\cos^2C-2ab\\cos C+a^2+b^2\\sin^2C=a^2+b^2-2ab\\cos C$.",
        "**Law of sines via the area.** The area can be written three ways: $\\frac12ab\\sin C=\\frac12bc\\sin A=\\frac12ac\\sin B$. Dividing all three by $\\frac12abc$ gives $\\frac{\\sin C}c=\\frac{\\sin A}a=\\frac{\\sin B}b$.",
        "**A law of sines example.** If $A=40^\\circ$, $B=60^\\circ$ and $a=10$, then $b=\\frac{a\\sin B}{\\sin A}=\\frac{10\\sin60^\\circ}{\\sin40^\\circ}\\approx\\frac{8.660}{0.6428}\\approx13.47$.",
        "**A law of cosines example.** With $a=7$, $b=9$ and $C=60^\\circ$: $c^2=49+81-2(7)(9)\\cos60^\\circ=130-63=67$, so $c\\approx8.19$.",
        "**The ambiguous case.** Given $A=35^\\circ$, $b=130$ and $a=90$, the side $a$ is shorter than $b$ but longer than the height $b\\sin A\\approx74.6$. So the circle of radius $a$ about $C$ meets the base in two points, giving two different triangles: the angle $B$ can be acute or $180^\\circ$ minus that.",
        "**Area example.** For $a=7$, $b=9$, $C=60^\\circ$: $\\text{Area}=\\frac12\\cdot7\\cdot9\\cdot\\sin60^\\circ=31.5\\cdot0.866\\approx27.3$.",
      ],
      example: [
        "Two ships leave a port on paths $120^\\circ$ apart, at $10$ and $14$ km. The distance between them is $\\sqrt{100+196-2(10)(14)\\cos120^\\circ}=\\sqrt{296+140}=\\sqrt{436}\\approx20.9$ km.",
        "A surveyor measures a baseline of $100\\ \\text{m}$ and angles of $50^\\circ$ and $70^\\circ$ at its ends to a tree across a river. The third angle is $60^\\circ$, and the distance from the first end is $\\frac{100\\sin70^\\circ}{\\sin60^\\circ}\\approx108.5\\ \\text{m}$.",
        "A triangle with sides $5,6,7$: the largest angle is opposite the longest side, $7$. Then $\\cos C=\\frac{25+36-49}{2\\cdot5\\cdot6}=\\frac{12}{60}=0.2$, so $C\\approx78.5^\\circ$.",
      ],
      mistakes: [
        "Using the law of sines for SAS or SSS data. Use the law of cosines to start there.",
        "Forgetting the second possible triangle in the SSA case, because $\\sin B=\\sin(180^\\circ-B)$.",
        "Using $\\cos C$ of the wrong angle: in $c^2=a^2+b^2-2ab\\cos C$, the angle $C$ must be opposite side $c$.",
      ],
      formulas: [
        "$\\frac a{\\sin A}=\\frac b{\\sin B}=\\frac c{\\sin C}=2R$",
        "$c^2=a^2+b^2-2ab\\cos C$",
        "$\\cos C=\\frac{a^2+b^2-c^2}{2ab}$",
        "$\\text{Area}=\\frac12ab\\sin C$",
        "$A+B+C=180^\\circ$",
      ],
      deep: {
        intro: [
          "**Why two laws.** Each solves a family of cases: the law of sines relates sides to opposite angles, and the law of cosines relates all three sides to one angle.",
          "**Special case.** When $C=90^\\circ$, $\\cos C=0$ and the law of cosines becomes the Pythagorean theorem, so it is a generalization.",
          "**History.** The law of sines appears in medieval Islamic astronomy, and the law of cosines was used in Euclid's form long before the algebraic version.",
        ],
        key: [
          "**Order of solving:** with SAS, find the third side by cosines, then another angle (preferably the one opposite the shorter side, which is always acute) by sines.",
          "**Counting solutions (SSA):** with angle $A$ acute, let $h=b\\sin A$. If $a<h$ there is no triangle; $a=h$ gives one right triangle; $h<a<b$ gives two; $a\\ge b$ gives one.",
          "**Check:** the largest angle is opposite the longest side, and the angles must add to $180^\\circ$.",
        ],
        example: [
          "**No triangle.** $A=30^\\circ$, $b=10$, $a=3$: $h=10\\sin30^\\circ=5>3$, so no triangle exists.",
          "**One triangle.** $A=30^\\circ$, $b=10$, $a=12$: since $a\\ge b$ there is exactly one triangle.",
          "**Angle from sides.** In the triangle with sides $5,6,7$, the angle opposite $7$ is $\\arccos(0.2)\\approx78.5^\\circ$.",
        ],
        mistakes: [
          "Using $\\sin^{-1}$ on a calculator and forgetting it only returns the acute angle.",
          "Rounding intermediate results too early, which accumulates error in later steps.",
          "Assuming SSA always gives two triangles.",
        ],
        formulas: [
          "SSA with $h=b\\sin A$: $a<h$ none; $a=h$ one; $h<a<b$ two; $a\\ge b$ one",
          "largest angle opposite longest side",
          "$\\sin B=\\sin(180^\\circ-B)$",
        ],
      },
      quiz: [
        mc("Basics", "The law of sines states that $\\frac a{\\sin A}$ equals", "$\\frac b{\\sin B}$", ["$\\frac{b}{\\cos B}$", "$b\\sin B$", "$\\frac{\\sin B}{b}\\cdot a$"], "The same ratio for all three sides."),
        mc("Basics", "When $C=90^\\circ$ the law of cosines becomes", "the Pythagorean theorem", ["the law of sines", "$c=a+b$", "$c^2=ab$"], "$\\cos90^\\circ=0$."),
        mc("Key ideas", "SAS data is solved first with", "the law of cosines", ["the law of sines", "the angle sum only", "the area formula"], "The unknown side comes from the two sides and the included angle."),
        mc("Key ideas", "The area of a triangle is", "$\\frac12ab\\sin C$", ["$ab\\sin C$", "$\\frac12ab\\cos C$", "$\\frac12abc$"], "Half the product of two sides and the sine of the included angle."),
        mc("Worked examples", "With $a=7$, $b=9$, $C=60^\\circ$, the side $c$ is about", "$8.19$", ["$16$", "$7.5$", "$11.4$"], "$c^2=130-63=67$."),
        mc("Worked examples", "With $A=40^\\circ$, $B=60^\\circ$, $a=10$, the side $b$ is about", "$13.5$", ["$7.4$", "$10$", "$17.3$"], "$\\frac{10\\sin60^\\circ}{\\sin40^\\circ}$."),
        mc("Worked examples", "Given $A=30^\\circ$, $b=10$, $a=3$, there are", "no triangles", ["one triangle", "two triangles", "infinitely many"], "$a<b\\sin A=5$.", true),
        mc("Theory and proofs", "The law of sines can be proved by writing the area", "in three ways", ["with the Pythagorean theorem only", "as $abc$", "using $\\pi$"], "$\\frac12ab\\sin C=\\frac12bc\\sin A=\\frac12ac\\sin B$."),
        mc("Theory and proofs", "The common ratio $\\frac a{\\sin A}$ equals", "the diameter of the circumscribed circle", ["the perimeter", "the area", "the radius of the inscribed circle"], "$2R$."),
        mc("Theory and proofs", "The ambiguous case arises because", "$\\sin B=\\sin(180^\\circ-B)$", ["$\\cos B$ is negative", "$A$ is obtuse", "sides cannot be measured"], "Two angles share a sine.", true),
        mc("Common mistakes", "The angle in $c^2=a^2+b^2-2ab\\cos C$ must be", "opposite side $c$", ["opposite side $a$", "any angle", "the largest angle"], "Match the angle to the side on the left."),
        mc("Common mistakes", "SSS data should start with", "the law of cosines", ["the law of sines", "the area formula", "$A+B+C=90^\\circ$"], "No angle is known yet."),
        mc("Common mistakes", "In the SSA case $\\sin^{-1}$ on a calculator gives", "only the acute angle, so check the obtuse one too", ["both angles", "the obtuse angle only", "the side"], "The second triangle may exist.", true),
        mc("Quick reference", "$\\cos C=$", "$\\frac{a^2+b^2-c^2}{2ab}$", ["$\\frac{a^2+b^2+c^2}{2ab}$", "$\\frac{c^2-a^2-b^2}{2ab}$", "$\\frac{ab}{c}$"], "Solved from the law of cosines."),
        mc("Quick reference", "The sum of the angles of a triangle is", "$180^\\circ$", ["$90^\\circ$", "$360^\\circ$", "$270^\\circ$"], "Always."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const numberLine = (() => {
    const X = (v) => 240 + v * 40;
    let inner = text(240, 22, "|x − 2| < 3  means  −1 < x < 5", label("fg-ta", "middle", 14)) + line(40, 100, 440, 100, "fg-axis");
    for (let v = -5; v <= 5; v++) inner += line(X(v), 95, X(v), 105, "fg-ink") + text(X(v), 124, String(v), label("fg-tm", "middle", 10));
    inner += line(X(-1), 100, X(5), 100, "fg-a") + rect(X(-1), 94, X(5) - X(-1), 12, "fg-fill-a", 0) + circle(X(-1), 100, 6, "fg-box") + circle(X(5), 100, 6, "fg-box") + circle(X(2), 100, 4, "fg-dot") +
      text(X(2), 78, "center 2", label("fg-tb", "middle", 11)) + arrow(X(2), 150, X(5), 150, "fg-b") + arrow(X(2), 150, X(-1), 150, "fg-b") + text(X(3.5), 168, "distance 3", label("fg-tb", "middle", 11)) + text(X(0.5), 168, "distance 3", label("fg-tb", "middle", 11)) +
      text(240, 205, "Open circles mean the endpoints are not included", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A number line showing the solution of the absolute value inequality, all numbers within distance three of two, from minus one to five with open endpoints", { w: 480, h: 220 });
  })();
  const absGraph = (() => {
    const c = chart({ x: [-5, 5], y: [-0.5, 5.5], pad: { l: 36, r: 16, t: 24, b: 36 } });
    return c.wrap(c.axes({ xticks: [[-3], [0], [3]], yticks: [[3]] }) + c.line(-5, 5, 0, 0, "fg-a") + c.line(0, 0, 5, 5, "fg-a") + c.line(-5, 3, 5, 3, "fg-b", true) + c.rect(-3, 0, 3, 3, "fg-fill-c") + c.point(-3, 3) + c.point(3, 3) +
      c.text(-1.6, 1.4, "|x| < 3", label("fg-tc", "start", 13)) + c.text(3.1, 4.4, "|x| > 3", label("fg-tb", "start", 12)) + c.text(-4.8, 3.3, "y = 3", label("fg-tb", "start", 11)) + c.text(-4.8, 5.1, "y = |x|", label("fg-ta", "start", 12)),
      "The graph of y equals the absolute value of x with the line y equals three, where x absolute value less than three is the part of the graph below the line");
  })();
  FIGURES["inequalities-absolute-value"] = [
    { section: "Key ideas", caption: "|x − 2| < 3 asks for every number within distance 3 of 2.", svg: numberLine },
    { section: "Worked examples", caption: "On the graph of y = |x|, the solutions of |x| < 3 are where the V lies below the line y = 3.", svg: absGraph },
  ];

  const rise = (() => {
    const c = chart({ x: [-1, 7], y: [-1.5, 9], pad: { l: 36, r: 16, t: 24, b: 36 } });
    return c.wrap(c.axes({ xticks: [[1], [2], [3], [4], [5]], yticks: [[2], [4], [6], [8]] }) + c.line(-0.5, -1, 4.4, 8.8, "fg-a") + c.line(1, 2, 4, 2, "fg-b", true) + c.line(4, 2, 4, 8, "fg-c", true) + c.point(1, 2) + c.point(4, 8) +
      c.text(2.5, 1.2, "run = 3", label("fg-tb", "middle", 12)) + c.text(4.15, 5, "rise = 6", label("fg-tc", "start", 12)) + c.text(4.8, 8.2, "(4, 8)", label("fg-tm", "start", 10)) + c.text(0.8, 2.5, "(1, 2)", label("fg-tm", "end", 10)) +
      c.text(4.9, 3.6, "line y = 2x", label("fg-ta", "start", 12)) + c.text(4.9, 2.8, "slope = 6/3 = 2", label("fg-ta", "start", 12)),
      "The line y equals two x through the points one two and four eight, with a dashed right triangle showing run three and rise six and slope two");
  })();
  const parPerp = (() => {
    const c = chart({ x: [-4, 4], y: [-3, 3.4], pad: { l: 36, r: 16, t: 24, b: 36 } });
    return c.wrap(c.axes({ xticks: [], yticks: [] }) + c.line(-1.5, -3, 1.5, 3, "fg-a") + c.line(-3, 1.5, 3, -1.5, "fg-b") + c.line(-0.5, -3, 2.5, 3, "fg-c", true) +
      c.text(1.2, 3.1, "m = 2", label("fg-ta", "start", 12)) + c.text(3.1, -1.3, "m = −½", label("fg-tb", "end", 12)) + c.text(2.55, 2.6, "m = 2 (parallel)", label("fg-tc", "start", 11)) +
      c.text(-3.9, -1.9, "2 × (−½) = −1: perpendicular", label("fg-tm", "start", 11)) + c.text(-3.9, -2.5, "equal slopes 2 and 2: parallel", label("fg-tm", "start", 11)),
      "Three lines: one of slope two, one perpendicular to it with slope minus one half, and a dashed one also of slope two, parallel to the first");
  })();
  FIGURES["graphing-lines"] = [
    { section: "Key ideas", caption: "Slope is rise over run, the same for any two points on the line.", svg: rise },
    { section: "Worked examples", caption: "Slopes 2 and −½ multiply to −1, so those lines are perpendicular; the dashed line has slope 2 too, so it is parallel to the first.", svg: parPerp },
  ];

  const unitCircle = (() => {
    const cx = 170, cy = 125, R = 100;
    const P = (deg) => [cx + R * Math.cos((deg * Math.PI) / 180), cy - R * Math.sin((deg * Math.PI) / 180)];
    const angs = [[0, "0", "(1, 0)"], [30, "π/6", "(√3/2, ½)"], [45, "π/4", "(√2/2, √2/2)"], [60, "π/3", "(½, √3/2)"], [90, "π/2", "(0, 1)"], [120, "2π/3", "(−½, √3/2)"], [180, "π", "(−1, 0)"], [270, "3π/2", "(0, −1)"]];
    let inner = line(30, cy, 310, cy, "fg-axis") + line(cx, 15, cx, 235, "fg-axis") + circle(cx, cy, R, "fg-a");
    angs.forEach(([d, r, co]) => { const [x, y] = P(d); inner += line(cx, cy, x, y, "fg-grid") + circle(x, y, 3.5, "fg-dot"); });
    inner += text(P(30)[0] + 6, P(30)[1] - 4, "30° (π/6)", label("fg-tb", "start", 10)) + text(P(45)[0] + 6, P(45)[1] - 6, "45° (π/4)", label("fg-tb", "start", 10)) + text(P(60)[0] + 6, P(60)[1] - 8, "60° (π/3)", label("fg-tb", "start", 10)) + text(P(120)[0] - 6, P(120)[1] - 8, "120° (2π/3)", label("fg-tb", "end", 10)) + text(P(0)[0] + 6, P(0)[1] + 14, "0", label("fg-tb", "start", 10)) + text(P(180)[0] - 6, P(180)[1] + 14, "180° (π)", label("fg-tb", "end", 10)) + text(P(90)[0] + 6, P(90)[1] - 4, "90° (π/2)", label("fg-tb", "start", 10)) + text(P(270)[0] + 6, P(270)[1] + 12, "270°", label("fg-tb", "start", 10));
    inner += text(360, 70, "point at angle θ:", label("fg-ta", "start", 12)) + text(360, 90, "(cos θ, sin θ)", label("fg-ta", "start", 13)) + text(360, 130, "30°: (√3/2, 1/2)", label("fg-t", "start", 11)) + text(360, 148, "45°: (√2/2, √2/2)", label("fg-t", "start", 11)) + text(360, 166, "60°: (1/2, √3/2)", label("fg-t", "start", 11));
    return FG.svg(inner, "The unit circle with the angles zero, thirty, forty five, sixty, ninety, one hundred twenty, one hundred eighty and two hundred seventy degrees marked", { w: 520, h: 250 });
  })();
  const radianDef = (() => {
    const cx = 120, cy = 120, R = 90;
    const ang = 1;
    const pts = [];
    for (let a = 0; a <= ang; a += 0.05) pts.push([cx + R * Math.cos(a), cy - R * Math.sin(a)]);
    const arc = path(`M ${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L ")}`, "fg-b");
    const endX = cx + R * Math.cos(ang), endY = cy - R * Math.sin(ang);
    return FG.svg(
      circle(cx, cy, R, "fg-grid") + line(cx, cy, cx + R, cy, "fg-a") + line(cx, cy, endX, endY, "fg-a") + arc + circle(cx, cy, 3, "fg-dot") +
      text(cx + 22, cy - 8, "θ = 1 rad", label("fg-ta", "start", 11)) + text(cx + R / 2, cy + 16, "r", label("fg-ta", "middle", 13)) + text(endX + 8, endY + 4, "arc s = r", label("fg-tb", "start", 12)) +
      text(300, 70, "θ = s / r", label("fg-ta", "start", 16)) + text(300, 100, "One radian: the arc equals", label("fg-t", "start", 12)) + text(300, 118, "the radius.", label("fg-t", "start", 12)) + text(300, 150, "Full circle: s = 2πr,", label("fg-t", "start", 12)) + text(300, 168, "so 360° = 2π rad.", label("fg-tb", "start", 12)) + text(300, 196, "1 rad ≈ 57.3°", label("fg-tm", "start", 12)),
      "A circle of radius r with an angle of one radian cutting off an arc of length r", { w: 480, h: 230 });
  })();
  FIGURES["unit-circle-radians"] = [
    { section: "Key ideas", caption: "On the unit circle, the point at angle θ is (cos θ, sin θ).", svg: unitCircle },
    { section: "Worked examples", caption: "A radian is the angle whose arc is as long as the radius.", svg: radianDef },
  ];

  const triLabel = (() => {
    const A = [60, 190], B = [330, 190], C = [220, 50];
    return FG.svg(
      poly([A, B, C], "fg-fill-a") + circle(A[0], A[1], 3, "fg-dot") + circle(B[0], B[1], 3, "fg-dot") + circle(C[0], C[1], 3, "fg-dot") +
      text(A[0] - 14, A[1] + 6, "A", label("fg-tb", "middle", 16)) + text(B[0] + 14, B[1] + 6, "B", label("fg-tb", "middle", 16)) + text(C[0], C[1] - 10, "C", label("fg-tb", "middle", 16)) +
      text((B[0] + C[0]) / 2 + 14, (B[1] + C[1]) / 2, "a", label("fg-ta", "middle", 16)) + text((A[0] + C[0]) / 2 - 12, (A[1] + C[1]) / 2 - 4, "b", label("fg-ta", "middle", 16)) + text((A[0] + B[0]) / 2, A[1] + 22, "c", label("fg-ta", "middle", 16)) +
      text(390, 70, "Law of sines", label("fg-tb", "start", 13)) + text(390, 90, "a / sin A = b / sin B", label("fg-t", "start", 11)) + text(390, 106, "        = c / sin C", label("fg-t", "start", 11)) + text(390, 140, "Law of cosines", label("fg-tc", "start", 13)) + text(390, 160, "c² = a² + b² − 2ab cos C", label("fg-t", "start", 11)),
      "A triangle with angles A, B, C opposite sides a, b, c, next to the law of sines and the law of cosines", { w: 560, h: 230 });
  })();
  const ssa = (() => {
    const A = [60, 170], ang = (35 * Math.PI) / 180, b = 130, a = 90;
    const C = [A[0] + b * Math.cos(ang), A[1] - b * Math.sin(ang)];
    const dy = A[1] - C[1], hc = Math.sqrt(a * a - dy * dy);
    const B1 = [C[0] - hc, A[1]], B2 = [C[0] + hc, A[1]];
    return FG.svg(
      line(30, A[1], 330, A[1], "fg-axis") + line(A[0], A[1], A[0] + 200 * Math.cos(ang), A[1] - 200 * Math.sin(ang), "fg-grid") + circle(C[0], C[1], a, "fg-grid") +
      line(A[0], A[1], C[0], C[1], "fg-a") + line(C[0], C[1], B1[0], B1[1], "fg-b") + line(C[0], C[1], B2[0], B2[1], "fg-c") +
      circle(A[0], A[1], 3, "fg-dot") + circle(C[0], C[1], 3, "fg-dot") + circle(B1[0], B1[1], 4, "fg-dot") + circle(B2[0], B2[1], 4, "fg-dot") +
      text(A[0] - 10, A[1] + 16, "A = 35°", label("fg-ta", "end", 11)) + text(C[0] + 6, C[1] - 6, "C", label("fg-ta", "start", 13)) + text(B1[0], B1[1] + 16, "B₁", label("fg-tb", "middle", 12)) + text(B2[0], B2[1] + 16, "B₂", label("fg-tc", "middle", 12)) + text(A[0] + 50, A[1] - 52, "b = 130", label("fg-ta", "start", 11)) +
      text(350, 80, "SSA: a = 90, b = 130, A = 35°", label("fg-ta", "start", 12)) + text(350, 104, "Height h = b sin A ≈ 74.6", label("fg-t", "start", 11)) + text(350, 124, "h < a < b: the circle of", label("fg-t", "start", 11)) + text(350, 140, "radius a about C meets", label("fg-t", "start", 11)) + text(350, 156, "the base twice.", label("fg-t", "start", 11)) + text(350, 184, "Two triangles fit the data.", label("fg-tb", "start", 12)),
      "The ambiguous case: a circle of radius a about the vertex C meets the base line at two points B one and B two, giving two possible triangles", { w: 560, h: 214 });
  })();
  FIGURES["law-sines-cosines"] = [
    { section: "Key ideas", caption: "Sides are opposite the angle with the same letter; the two laws relate them in any triangle.", svg: triLabel },
    { section: "Worked examples", caption: "SSA can fit two triangles: the circle of radius a about C meets the base twice.", svg: ssa },
  ];
})();
