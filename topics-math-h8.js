// Built-in topics (Mathematics, high school, Calculus (AP level), part 2): related rates and optimization;
// definite integrals and Riemann sums; the Fundamental Theorem of Calculus.
(() => {
  const { text, line, arrow, rect, circle, poly } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "related-rates-and-optimization-word-problems",
      subject: "Mathematics",
      stage: "High school",
      title: "Related Rates and Optimization",
      keywords: ["related rates problems", "optimization problems with derivatives", "calculus optimization problems", "maximize area with a fixed perimeter", "open box of maximum volume", "minimizing the surface area of a can", "ladder sliding down a wall", "closed interval method for maxima and minima", "first and second derivative tests", "critical points and endpoints", "minimum average cost", "how fast is the radius changing", "applied maximum and minimum problems"],
      intro: [
        "Two of the most useful applications of the derivative are **related rates** and **optimization**. In a related-rates problem several quantities change with time and are tied together by an equation, so knowing how fast one changes tells you how fast another does: how quickly a ladder's top slides down a wall, or how fast a balloon's radius grows as it is inflated.",
        "In an **optimization** problem you want the best value of some quantity (largest area, smallest cost, least material) subject to a constraint. The key fact is that at a smooth interior maximum or minimum the tangent line is flat, so the derivative is zero; the answers come from solving $f'(x)=0$ and comparing with the endpoints.",
        "Both kinds of problem are mostly about **setting up** the right equation from a word description. The calculus itself is short: differentiate, substitute, solve. This guide gives a reliable step-by-step method and six fully worked examples.",
      ],
      key: [
        "**Related rates method:** draw and label a figure, write an equation connecting the variables, differentiate both sides **with respect to time**, and only then substitute the numbers for the moment in question.",
        "**Ladder:** a $10$ ft ladder with $x^2+y^2=100$. If the bottom slides out at $\\frac{dx}{dt}=2$ ft/s when $x=6$ (so $y=8$), then $2x\\,x'+2y\\,y'=0$ gives $y'=-\\frac{6\\cdot2}8=-1.5$ ft/s: the top slides down at $1.5$ ft/s.",
        "**Sphere and ripple:** $V=\\frac43\\pi r^3$ gives $V'=4\\pi r^2r'$. If $V'=100$ cm$^3$/s at $r=5$ cm then $r'=\\frac1\\pi\\approx0.318$ cm/s. A ripple $A=\\pi r^2$ with $r'=3$ m/s at $r=10$ m has $A'=2\\pi rr'=60\\pi\\approx188.5$ m$^2$/s.",
        "**Optimization method:** name the quantity to optimize, use the constraint to write it in **one variable**, find its domain, solve $f'(x)=0$, and compare critical values with the endpoints. With $100$ ft of fence, $A=x(50-x)$ is largest at $x=25$: a $25\\times25$ square of area $625$ ft$^2$.",
        "**Second derivative test:** if $f'(c)=0$ and $f''(c)<0$ it is a maximum; if $f''(c)>0$ it is a minimum. Here $A''=-2<0$, confirming the maximum.",
        "**Open box:** cut squares of side $x$ from a $12\\times12$ in sheet: $V=x(12-2x)^2=4x^3-48x^2+144x$, $V'=12(x-2)(x-6)$. On $0<x<6$ the maximum is at $x=2$: $V=128$ in$^3$.",
      ],
      theory: [
        "**Why we differentiate with respect to time.** In a related-rates problem every variable ($x$, $y$, $r$, $V$) is a function of time $t$, and the equation relating them holds at every instant. Two functions that are equal at all times have equal rates of change, so we may differentiate both sides, and the chain rule produces factors such as $\\frac{dx}{dt}$. **Substitute numbers only after differentiating:** if you plug $x=6$ in first, the variable is frozen and its rate of change disappears.",
        "**Why maxima and minima occur at critical points.** If $f$ is differentiable and has a maximum at an interior point $c$, then $f'(c)$ must be $0$; otherwise the graph would slope up or down at $c$ and values nearby would be larger or smaller. So the candidates for the extreme values of a function on a closed interval $[a,b]$ are the **critical points** ($f'=0$ or undefined) and the **endpoints**. The extreme value theorem guarantees that a continuous function on a closed interval has both a maximum and a minimum, so comparing the candidates always settles it.",
        "**Why the constraint reduces the problem to one variable.** A word problem usually has two unknowns tied by a condition. For a rectangle with perimeter $100$, $2x+2y=100$ gives $y=50-x$, so the area $xy$ becomes $x(50-x)$, an ordinary function of one variable. Skipping this step leaves an expression with two variables that cannot be differentiated cleanly.",
        "**Why the second derivative test works.** If $f'(c)=0$ the graph is flat at $c$. If it is also concave down ($f''(c)<0$) the graph curves away downward on both sides, a hilltop; concave up is a valley. An alternative is the **first derivative test**: a sign change of $f'$ from positive to negative marks a maximum. The can problem shows a surprise: the cheapest cylinder of fixed volume has height equal to its diameter.",
      ],
      proofs: [
        "**Ladder.** $x^2+y^2=100$; differentiate: $2xx'+2yy'=0$. Dividing by $2$ and substituting $x=6$, $y=8$, $x'=2$: $6(2)+8y'=0$, so $y'=-\\frac{12}8=-1.5$ ft/s. The top moves down; the sign is negative because $y$ is decreasing.",
        "**Balloon and ripple.** $V=\\frac43\\pi r^3$, $V'=4\\pi r^2r'$. With $V'=100$ and $r=5$: $100=100\\pi r'$, so $r'=\\frac1\\pi\\approx0.318$ cm/s. The radius grows more slowly as the balloon gets larger. For the ripple, $A'=2\\pi r\\,r'=2\\pi(10)(3)=60\\pi\\approx188.5$ m$^2$/s.",
        "**Fence with fixed perimeter.** $y=50-x$, $A(x)=50x-x^2$, $A'=50-2x=0$ at $x=25$, $A''=-2<0$ (a maximum). $A(25)=625$. Endpoints $x=0$ and $x=50$ give area $0$. Among all rectangles of perimeter $100$ the square has the largest area.",
        "**Open-top box.** $V=4x^3-48x^2+144x$ for $0<x<6$; $V'=12x^2-96x+144=12(x-2)(x-6)$, so $x=2$ (and $x=6$, the endpoint where the box has no volume). $V(2)=2\\cdot8^2=128$ in$^3$; the box is $8\\times8\\times2$ in.",
        "**Fence along a river.** $200$ ft of fence for three sides: $2x+y=200$, so $A=x(200-2x)$, $A'=200-4x=0$ at $x=50$, $y=100$, $A=5000$ ft$^2$. The side along the river is twice each of the other sides.",
        "**Cheapest can.** Volume $\\pi r^2h=1000$ cm$^3$, so $h=\\frac{1000}{\\pi r^2}$. The surface area is $S=2\\pi r^2+2\\pi rh=2\\pi r^2+\\frac{2000}r$, $S'=4\\pi r-\\frac{2000}{r^2}=0$, so $r^3=\\frac{500}\\pi$ and $r\\approx5.42$ cm, $h\\approx10.84=2r$, $S\\approx553.6$ cm$^2$.",
      ],
      example: [
        "**Packaging.** Manufacturers use exactly this can calculation to choose the dimensions that use the least metal for a given volume.",
        "**Business.** If producing $x$ items costs $C(x)=1000+2x+0.01x^2$ USD, the average cost $\\frac{1000}x+2+0.01x$ is smallest at $x=\\sqrt{100000}\\approx316$ items, about $8.32$ USD each, where marginal cost equals average cost.",
        "**Safety and engineering.** Related rates tell an engineer how fast water rises in a tank filling at a known rate, or how fast a shadow lengthens as someone walks away from a lamp.",
      ],
      mistakes: [
        "Substituting the numbers into the equation before differentiating.",
        "Forgetting to check the endpoints (and the domain) when looking for an absolute maximum or minimum.",
        "Optimizing without first using the constraint to eliminate a variable.",
        "Answering with the variable instead of the quantity asked for, such as reporting the side $25$ when the question asks for the area.",
        "Dropping the sign of a rate: a negative $\\frac{dy}{dt}$ means $y$ is decreasing.",
      ],
      formulas: [
        "$V=\\frac43\\pi r^3\\Rightarrow V'=4\\pi r^2r'$; $A=\\pi r^2\\Rightarrow A'=2\\pi rr'$",
        "$x^2+y^2=L^2\\Rightarrow xx'+yy'=0$",
        "maximum or minimum: solve $f'(x)=0$, compare with endpoints",
        "$f'(c)=0$: $f''(c)<0$ maximum, $f''(c)>0$ minimum",
        "cheapest closed can of volume $V$: $h=2r$, $r=\\sqrt[3]{\\frac V{2\\pi}}$",
      ],
      deep: {
        intro: [
          "**The closed interval method.** To find the absolute maximum and minimum of a continuous function on $[a,b]$, evaluate it at every critical point inside and at both endpoints; the largest value is the maximum and the smallest is the minimum. For $f(x)=x^3-3x$ on $[-2,3]$ the critical points are $x=\\pm1$, and $f(-2)=-2$, $f(-1)=2$, $f(1)=-2$, $f(3)=18$: the maximum is $18$ at $x=3$ and the minimum is $-2$ (attained twice).",
          "**Linear approximation.** Near $a$ a differentiable function is close to its tangent line: $f(x)\\approx f(a)+f'(a)(x-a)$. For $f=\\sqrt x$ at $a=4$ with $f'=\\frac1{2\\sqrt x}=\\frac14$, $\\sqrt{4.1}\\approx2+\\frac14(0.1)=2.025$ (the true value is $2.02485$). The same idea justifies small-angle approximations such as $\\sin x\\approx x$.",
          "**L'Hôpital's rule.** If $\\frac{f(x)}{g(x)}$ gives $\\frac00$ or $\\frac\\infty\\infty$ at $a$, then $\\lim\\frac fg=\\lim\\frac{f'}{g'}$ whenever the right side exists. It evaluates $\\lim_{x\\to0}\\frac{e^x-1}x=\\frac{e^0}1=1$ in one line.",
        ],
        key: [
          "**Closed interval method:** critical points plus endpoints.",
          "**Linear approximation:** $f(x)\\approx f(a)+f'(a)(x-a)$.",
          "**L'Hôpital:** differentiate top and bottom separately, only for $\\frac00$ or $\\frac\\infty\\infty$.",
        ],
        example: [
          "**Absolute extremes.** $x^3-3x$ on $[-2,3]$ has maximum $18$ at $x=3$.",
          "**Estimating a root.** $\\sqrt{4.1}\\approx2.025$.",
          "**A limit.** $\\lim_{x\\to0}\\frac{\\sin x}x=\\frac{\\cos0}1=1$.",
        ],
        mistakes: [
          "Using the quotient rule on $\\frac fg$ before applying L'Hôpital; the rule differentiates top and bottom separately.",
          "Applying L'Hôpital's rule when the form is not indeterminate.",
          "Using a linear approximation far from the point of tangency.",
        ],
        formulas: [
          "absolute extremes on $[a,b]$: compare $f$ at critical points and endpoints",
          "$\\lim\\frac{f}{g}=\\lim\\frac{f'}{g'}$ for $\\frac00$ or $\\frac\\infty\\infty$",
          "$\\sin x\\approx x$ for small $x$",
        ],
      },
      quiz: [
        mc("Basics", "In a related-rates problem you differentiate with respect to", "time", ["the radius", "the constant", "the answer"], "All variables change with $t$."),
        mc("Basics", "At an interior maximum of a smooth function, $f'$ equals", "$0$", ["$1$", "the maximum value", "$-1$"], "The tangent line is flat."),
        mc("Key ideas", "A $10$ ft ladder's bottom slides at $2$ ft/s when $x=6$. How fast does the top move?", "down at $1.5$ ft/s", ["down at $2$ ft/s", "up at $1.5$ ft/s", "down at $0.75$ ft/s"], "$6(2)+8y'=0$."),
        mc("Key ideas", "A rectangle with perimeter $100$ ft has the largest area when it is", "a $25\\times25$ square", ["$10\\times40$", "$20\\times30$", "$50\\times0$"], "$x(50-x)$ peaks at $25$."),
        mc("Worked examples", "The box from a $12\\times12$ in sheet has the greatest volume when the cut squares have side", "$2$ in", ["$1$ in", "$3$ in", "$6$ in"], "$V'=12(x-2)(x-6)$."),
        mc("Worked examples", "That greatest volume is", "$128$ cubic inches", ["$144$ cubic inches", "$64$ cubic inches", "$256$ cubic inches"], "$2\\cdot8\\cdot8$."),
        mc("Worked examples", "With $200$ ft of fence for three sides of a pen against a river, the largest area is", "$5000$ square feet", ["$2500$ square feet", "$10000$ square feet", "$4000$ square feet"], "$x=50$, $y=100$.", true),
        mc("Theory and proofs", "Numbers should be substituted", "after differentiating", ["before differentiating", "never", "only for the radius"], "Otherwise the variable is frozen."),
        mc("Theory and proofs", "The candidates for absolute extremes on $[a,b]$ are", "critical points and endpoints", ["only critical points", "only endpoints", "inflection points"], "Compare all values."),
        mc("Theory and proofs", "$f'(c)=0$ and $f''(c)<0$ means", "a local maximum", ["a local minimum", "an inflection point", "no extreme"], "Concave down at a flat point.", true),
        mc("Common mistakes", "A rate $\\frac{dy}{dt}=-1.5$ means $y$ is", "decreasing", ["increasing", "constant", "undefined"], "Negative rate."),
        mc("Common mistakes", "Before differentiating an optimization function you must", "use the constraint to get one variable", ["plug in the endpoints", "take square roots", "set it equal to $0$"], "Two variables cannot be differentiated cleanly."),
        mc("Common mistakes", "When asked for the largest area, the answer is", "the area, not the side length", ["the side length", "the derivative", "the perimeter"], "Answer the question asked.", true),
        mc("Quick reference", "If $V=\\frac43\\pi r^3$ then $\\frac{dV}{dt}=$", "$4\\pi r^2\\frac{dr}{dt}$", ["$\\frac43\\pi r^2$", "$4\\pi r^2$", "$\\frac43\\pi\\frac{dr}{dt}$"], "Chain rule."),
        mc("Quick reference", "The cheapest closed cylinder of fixed volume has height", "equal to its diameter", ["equal to its radius", "half its radius", "three times its radius"], "$h=2r$."),
      ],
    },
    {
      id: "definite-integrals-riemann-sums-area-under-a-curve",
      subject: "Mathematics",
      stage: "High school",
      title: "Definite Integrals: Riemann Sums and Area Under a Curve",
      keywords: ["definite integral as area under a curve", "riemann sums with left right and midpoint rectangles", "signed area and net change", "properties of definite integrals", "average value of a function", "trapezoid rule", "area between two curves", "limits of integration and integral notation", "approximating area with rectangles", "distance traveled from a velocity graph", "summation notation for area"],
      intro: [
        "The **definite integral** $\\int_a^bf(x)\\,dx$ measures the total accumulation of a quantity: the area under the graph of $f$ between $x=a$ and $x=b$, or, more generally, the net change when $f$ is a rate. It is defined as a limit of sums of thin rectangles: split $[a,b]$ into $n$ pieces of width $\\Delta x=\\frac{b-a}n$, add up $f(x_i)\\Delta x$, and let $n\\to\\infty$.",
        "Such a sum is called a **Riemann sum**. Using the left end, the right end, or the midpoint of each piece for the height gives the left, right and midpoint rules, and these can be computed with nothing more than arithmetic. When $f$ is below the axis its rectangles count as negative, so the integral is a **signed area**.",
        "This guide builds the integral from rectangles, shows how the approximations converge, lists the properties that let you split and combine integrals, and connects them to average value, distance and the area between curves. The next guide, on the Fundamental Theorem of Calculus, shows how to compute them exactly without limits.",
      ],
      key: [
        "**Riemann sums:** $\\int_a^bf\\,dx=\\lim_{n\\to\\infty}\\sum_{i=1}^nf(x_i)\\Delta x$ with $\\Delta x=\\frac{b-a}n$. For $f=x^2$ on $[0,2]$ with $n=4$, $\\Delta x=0.5$: left sum $1.75$, right sum $3.75$, midpoint sum $2.625$; the exact area is $\\frac83\\approx2.667$.",
        "**Increasing function:** left rectangles underestimate and right rectangles overestimate (reverse for a decreasing function); the midpoint rule is usually the most accurate of the three.",
        "**Signed area and geometry:** $\\int_0^32x\\,dx=9$ (a triangle with base $3$ and height $6$); $\\int_{-1}^1x\\,dx=0$ (equal areas above and below cancel); $\\int_0^\\pi\\sin x\\,dx=2$.",
        "**Properties:** $\\int_a^b+\\int_b^c=\\int_a^c$; $\\int_b^af=-\\int_a^bf$; $\\int kf=k\\int f$; $\\int(f+g)=\\int f+\\int g$.",
        "**Average value:** $\\frac1{b-a}\\int_a^bf\\,dx$. For $x^2$ on $[0,3]$ the integral is $9$, so the average value is $3$.",
        "**Net change and area between curves:** if $v(t)=2t+1$ is velocity, the displacement over $[0,4]$ is $\\int_0^4v\\,dt=20$. The area between $y=x$ and $y=x^2$ on $[0,1]$ is $\\int_0^1(x-x^2)\\,dx=\\frac12-\\frac13=\\frac16$.",
      ],
      theory: [
        "**Why rectangles work.** The area under a curve is hard to find directly, but a rectangle is easy: width times height. Cover the region with $n$ rectangles. Each one misses or overshoots a thin sliver; as the rectangles become thinner the slivers shrink, and the total error goes to $0$. The exact area is the limit of the approximations. The $dx$ in the notation is the leftover trace of the width $\\Delta x$, and the integral sign $\\int$ is a stretched letter S for **sum**.",
        "**Why left and right sums bracket the answer.** On an increasing function the left end of each piece is the lowest point and the right end is the highest, so the left sum is below the true area and the right sum is above it. The error shrinks roughly in proportion to $\\frac1n$: for $x^2$ on $[0,2]$ the right sums are $3.75$ for $n=4$, $3.08$ for $n=10$ and $2.7068$ for $n=100$, closing in on $\\frac83=2.6667$.",
        "**Why the integral can be negative.** Each term $f(x_i)\\Delta x$ is negative when $f(x_i)<0$, so regions below the axis subtract. This is what makes the integral the right tool for **net change**: velocity forward adds to the position and velocity backward subtracts. The properties of integrals mirror those of sums: they split over intervals, scale by constants and add term by term.",
        "**Why the average value formula holds.** The mean of $n$ values is their sum divided by $n$. Replace the sum by $\\sum f(x_i)\\Delta x=\\int f$ and $n$ by the length $b-a$ (since $n\\Delta x=b-a$): the average height is $\\frac{\\int f}{b-a}$. Equivalently, the rectangle with that height and base $b-a$ has exactly the same area as the region under the curve.",
      ],
      proofs: [
        "**Left, right and midpoint sums.** $f=x^2$ on $[0,2]$, $n=4$, $\\Delta x=0.5$. Left heights $f(0),f(0.5),f(1),f(1.5)=0,0.25,1,2.25$: sum $3.5$, times $0.5$ gives $1.75$. Right heights $0.25,1,2.25,4$: sum $7.5$, so $3.75$. Midpoint heights $f(0.25),f(0.75),f(1.25),f(1.75)=0.0625,0.5625,1.5625,3.0625$: sum $5.25$, so $2.625$.",
        "**Convergence.** The right sum for $x^2$ on $[0,2]$ is $\\frac8{n^3}\\sum i^2=\\frac8{n^3}\\cdot\\frac{n(n+1)(2n+1)}6=\\frac43\\left(2+\\frac3n+\\frac1{n^2}\\right)$. It equals $3.08$ at $n=10$, $2.7068$ at $n=100$, and tends to $\\frac43\\cdot2=\\frac83$ as $n\\to\\infty$.",
        "**Areas by geometry.** $\\int_0^32x\\,dx$ is a triangle: $\\frac12\\cdot3\\cdot6=9$. $\\int_{-2}^2\\sqrt{4-x^2}\\,dx$ is a half disk of radius $2$: $\\frac12\\pi\\cdot4=2\\pi$. $\\int_{-1}^1x\\,dx=-\\frac12+\\frac12=0$.",
        "**Properties.** Using $\\int_0^2x^2\\,dx=\\frac83$ and $\\int_0^3x^2\\,dx=9$: $\\int_2^3x^2\\,dx=9-\\frac83=\\frac{19}3\\approx6.33$. Reversing limits changes the sign: $\\int_3^0x^2\\,dx=-9$. Scaling: $\\int_0^35x^2\\,dx=45$.",
        "**Average value and net change.** The average value of $x^2$ on $[0,3]$ is $\\frac93=3$. For velocity $v=2t+1$ on $[0,4]$ the graph is a trapezoid with parallel sides $1$ and $9$ and width $4$: displacement $\\frac{1+9}2\\cdot4=20$.",
        "**Trapezoid rule and area between curves.** From the table $x=0,1,2,3$ with $f=x^2=0,1,4,9$, the trapezoid rule gives $\\frac{1}2(0+2\\cdot1+2\\cdot4+9)=9.5$, close to the exact $9$ (it overestimates a concave-up curve). The region between $y=x$ (top) and $y=x^2$ (bottom) on $[0,1]$ has area $\\frac12-\\frac13=\\frac16$.",
      ],
      example: [
        "**Distance from speedometer readings.** Adding speed readings times the time between them is a Riemann sum for the total distance traveled.",
        "**Water collected.** If a faucet's flow rate $r(t)$ in liters per minute is known, $\\int_0^Tr\\,dt$ is the volume collected in $T$ minutes.",
        "**Land and design.** The area of an irregular plot or a curved roof panel can be approximated by splitting it into thin strips and adding their areas.",
      ],
      mistakes: [
        "Counting area below the $x$-axis as positive when computing $\\int f$ (it is negative; use $\\int|f|$ for total area).",
        "Using $\\Delta x=\\frac{b-a}{n}$ incorrectly, for example forgetting to divide by $n$.",
        "Confusing the definite integral (a number) with the antiderivative (a function).",
        "Swapping the limits of integration without changing the sign.",
        "Taking the average value to be the average of the endpoint values, $\\frac{f(a)+f(b)}2$.",
      ],
      formulas: [
        "$\\int_a^bf\\,dx=\\lim_{n\\to\\infty}\\sum f(x_i)\\Delta x$, $\\Delta x=\\frac{b-a}n$",
        "$\\int_a^bf+\\int_b^cf=\\int_a^cf$, $\\int_b^af=-\\int_a^bf$",
        "average value $=\\frac1{b-a}\\int_a^bf\\,dx$",
        "trapezoid rule: $\\frac{\\Delta x}2(f_0+2f_1+\\cdots+2f_{n-1}+f_n)$",
        "area between curves: $\\int_a^b(\\text{top}-\\text{bottom})\\,dx$",
      ],
      deep: {
        intro: [
          "**Simpson's rule.** Instead of straight tops (trapezoids), fit a parabola through each three consecutive points: $\\int\\approx\\frac{\\Delta x}3(f_0+4f_1+2f_2+4f_3+\\cdots+4f_{n-1}+f_n)$ with $n$ even. It is exact for polynomials up to degree $3$. For $x^2$ on $[0,2]$ with $n=2$: $\\frac13(0+4\\cdot1+4)=\\frac83$, the exact value.",
          "**Improper integrals.** An integral over an unbounded interval is defined as a limit: $\\int_1^\\infty\\frac1{x^2}dx=\\lim_{b\\to\\infty}\\int_1^b\\frac1{x^2}dx=\\lim_{b\\to\\infty}\\left(1-\\frac1b\\right)=1$. An infinitely long region can have finite area; but $\\int_1^\\infty\\frac1x\\,dx$ grows without bound and diverges.",
          "**Beyond area.** Because the integral adds up any quantity that accumulates in thin slices, it also gives volumes of solids, arc lengths, work done by a variable force and total probability. Each is a Riemann sum in disguise.",
        ],
        key: [
          "**Simpson's rule:** parabolic tops, very accurate.",
          "**Improper integral:** a limit as an endpoint goes to $\\infty$.",
          "**Many uses:** volume, work and probability are integrals too.",
        ],
        example: [
          "**Exact for a quadratic.** Simpson's rule gives $\\frac83$ for $x^2$ on $[0,2]$ with just two pieces.",
          "**Finite area.** $\\int_1^\\infty x^{-2}dx=1$, while $\\int_1^\\infty x^{-1}dx$ diverges.",
          "**Work.** A force that grows as $F=2x$ N over $0$ to $3$ m does $\\int_0^32x\\,dx=9$ J.",
        ],
        mistakes: [
          "Using Simpson's rule with an odd number of pieces.",
          "Assuming an infinite region always has infinite area.",
          "Forgetting the limit when evaluating an improper integral.",
        ],
        formulas: [
          "Simpson: weights $1,4,2,4,\\ldots,4,1$ times $\\frac{\\Delta x}3$",
          "$\\int_1^\\infty x^{-p}dx$ converges for $p>1$",
          "work $=\\int F\\,dx$",
        ],
      },
      quiz: [
        mc("Basics", "The definite integral $\\int_a^bf\\,dx$ can represent", "area under the curve between $a$ and $b$", ["the slope at $a$", "the average slope", "the value $f(b)$"], "Accumulated area."),
        mc("Basics", "For an increasing function the left-endpoint sum is", "less than the true area", ["more than the true area", "exactly the area", "always $0$"], "Left ends are lowest."),
        mc("Key ideas", "For $x^2$ on $[0,2]$ with $4$ rectangles, the right sum is", "$3.75$", ["$1.75$", "$2.625$", "$2.667$"], "$0.5(0.25+1+2.25+4)$."),
        mc("Key ideas", "$\\int_{-1}^1x\\,dx$ equals", "$0$", ["$1$", "$2$", "$-1$"], "Equal areas cancel."),
        mc("Worked examples", "$\\int_0^32x\\,dx$ is", "$9$", ["$6$", "$18$", "$3$"], "A triangle of base $3$ and height $6$."),
        mc("Worked examples", "The average value of $x^2$ on $[0,3]$ is", "$3$", ["$9$", "$4.5$", "$1$"], "$9\\div3$."),
        mc("Worked examples", "The area between $y=x$ and $y=x^2$ on $[0,1]$ is", "$\\frac16$", ["$\\frac12$", "$\\frac13$", "$\\frac56$"], "$\\frac12-\\frac13$.", true),
        mc("Theory and proofs", "As the number of rectangles increases, the Riemann sum", "approaches the exact area", ["stays the same", "becomes infinite", "approaches $0$"], "The error shrinks."),
        mc("Theory and proofs", "Regions below the axis contribute", "negative area", ["positive area", "nothing", "double area"], "Heights are negative."),
        mc("Theory and proofs", "The average value formula comes from dividing the integral by", "the length $b-a$", ["$n$ only", "$f(b)$", "$2$"], "$n\\Delta x=b-a$.", true),
        mc("Common mistakes", "$\\int_3^0x^2\\,dx$ equals", "$-9$", ["$9$", "$0$", "$3$"], "Reversing limits flips the sign."),
        mc("Common mistakes", "The definite integral is a", "number", ["function", "derivative", "variable"], "The antiderivative is the function."),
        mc("Common mistakes", "The average value of a function is", "not generally the average of $f(a)$ and $f(b)$", ["always that average", "always $0$", "always $f(a)$"], "Use $\\frac1{b-a}\\int f$.", true),
        mc("Quick reference", "The trapezoid rule for $x^2$ on $[0,3]$ with $\\Delta x=1$ gives", "$9.5$", ["$9$", "$8.5$", "$10$"], "$\\frac12(0+2+8+9)$."),
        mc("Quick reference", "Area between two curves is", "$\\int(\\text{top}-\\text{bottom})\\,dx$", ["$\\int(\\text{top}+\\text{bottom})dx$", "top times bottom", "$\\int\\text{top}\\,dx$ only"], "Subtract the lower curve."),
      ],
    },
    {
      id: "fundamental-theorem-of-calculus-antiderivatives-accumulation",
      subject: "Mathematics",
      stage: "High school",
      title: "The Fundamental Theorem of Calculus: Antiderivatives and Accumulation",
      keywords: ["fundamental theorem of calculus parts 1 and 2", "evaluating a definite integral with an antiderivative", "antiderivatives and indefinite integrals", "accumulation function and the derivative of an integral", "u-substitution for definite integrals", "net change theorem", "total distance versus displacement", "adding the constant of integration", "integrating powers sine cosine and exponentials", "derivative of an integral with a variable upper limit"],
      intro: [
        "The **Fundamental Theorem of Calculus** connects the two big ideas of the subject: the derivative (slope, rate of change) and the integral (area, accumulation). It says that **integration and differentiation undo each other**, and it turns the hard problem of computing an integral as a limit of sums into an easy one: find an antiderivative and subtract.",
        "An **antiderivative** of $f$ is a function $F$ whose derivative is $f$. The theorem has two parts. **Part 2** (the evaluation theorem): $\\int_a^bf(x)\\,dx=F(b)-F(a)$ for any antiderivative $F$. **Part 1**: the accumulation function $A(x)=\\int_a^xf(t)\\,dt$ has derivative $A'(x)=f(x)$.",
        "This guide gives the basic antiderivative table, the evaluation theorem, substitution, accumulation functions, and the distinction between displacement and total distance, with the arithmetic checked in each example.",
      ],
      key: [
        "**Evaluation theorem:** $\\int_a^bf=F(b)-F(a)$, written $[F(x)]_a^b$. For $f=x^2$: $\\int_1^3x^2\\,dx=\\left[\\frac{x^3}3\\right]_1^3=\\frac{27-1}3=\\frac{26}3\\approx8.667$.",
        "**Antiderivative table:** $\\int x^n\\,dx=\\frac{x^{n+1}}{n+1}+C$ ($n\\neq-1$); $\\int\\frac1x\\,dx=\\ln|x|+C$; $\\int e^x\\,dx=e^x+C$; $\\int\\cos x\\,dx=\\sin x+C$; $\\int\\sin x\\,dx=-\\cos x+C$. So $\\int_0^\\pi\\sin x\\,dx=[-\\cos x]_0^\\pi=2$ and $\\int_1^e\\frac1x\\,dx=1$.",
        "**Accumulation functions (Part 1):** $\\frac d{dx}\\int_a^xf(t)\\,dt=f(x)$. So $\\frac d{dx}\\int_1^xt^2\\,dt=x^2$, and with a chain-rule factor $\\frac d{dx}\\int_0^{x^2}\\sin t\\,dt=2x\\sin(x^2)$.",
        "**Substitution:** $\\int2x\\cos(x^2)\\,dx=\\sin(x^2)+C$. For a definite integral change the limits too: $\\int_0^12x(x^2+1)^3dx$ with $u=x^2+1$ becomes $\\int_1^2u^3du=\\frac{16-1}4=\\frac{15}4$.",
        "**Net change:** $\\int_a^bF'(t)\\,dt=F(b)-F(a)$. For $v=3t^2-12t+9$ on $[0,4]$ the **displacement** is $4$ but the **total distance** is $12$ (the object backs up between $t=1$ and $t=3$).",
        "**The constant $C$:** an indefinite integral stands for a whole family of functions differing by a constant. In a definite integral $C$ cancels in $F(b)-F(a)$, so it can be left out.",
      ],
      theory: [
        "**Why integration undoes differentiation (Part 1).** Let $A(x)=\\int_a^xf(t)\\,dt$ be the area accumulated up to $x$. Moving from $x$ to $x+h$ adds a thin strip of width $h$ and height about $f(x)$, so $A(x+h)-A(x)\\approx f(x)\\,h$ and $\\frac{A(x+h)-A(x)}h\\approx f(x)$. In the limit $A'(x)=f(x)$: the rate at which the area grows equals the height of the curve. With $f(t)=t$ and $a=0$, $A(x)=\\frac{x^2}2$; $A(3)=4.5$ and its slope is $A'(3)=3=f(3)$.",
        "**Why $F(b)-F(a)$ gives the area (Part 2).** Let $F$ be any antiderivative of $f$. Both $F$ and $A$ have derivative $f$, so they differ by a constant: $A(x)=F(x)+K$. Since $A(a)=0$, $K=-F(a)$, and then $A(b)=F(b)-F(a)$, which is $\\int_a^bf$. The theorem is why we can stop computing limits of rectangle sums.",
        "**Why substitution works.** The chain rule says $\\frac d{dx}F(g(x))=F'(g(x))g'(x)$. Reading it backwards, $\\int f(g(x))g'(x)\\,dx=F(g(x))+C$: if you spot an inner function $u=g(x)$ and its derivative $du=g'(x)\\,dx$ in the integrand, you can integrate in terms of $u$. For definite integrals the limits change with the variable ($x=0\\to u=1$, $x=1\\to u=2$), so you never have to return to $x$.",
        "**Why displacement and distance differ.** $\\int v\\,dt$ is signed: backward motion ($v<0$) subtracts. For $v=3t^2-12t+9=3(t-1)(t-3)$, the position is $s=t^3-6t^2+9t$ with $s(0)=0$, $s(1)=4$, $s(3)=0$, $s(4)=4$. Displacement $=s(4)-s(0)=4$; total distance $=\\int|v|\\,dt=4+4+4=12$, found by splitting at the zeros of $v$. Always check the sign of $v$ for total distance.",
      ],
      proofs: [
        "**Power functions.** $\\int_1^3x^2\\,dx=\\frac{26}3$. $\\int_0^2(3x^2+1)\\,dx=[x^3+x]_0^2=8+2=10$. $\\int_1^4\\sqrt x\\,dx=\\left[\\frac23x^{3/2}\\right]_1^4=\\frac23(8-1)=\\frac{14}3\\approx4.667$.",
        "**Trigonometric, exponential and logarithmic.** $\\int_0^\\pi\\sin x\\,dx=[-\\cos x]_0^\\pi=1-(-1)=2$. $\\int_0^1e^x\\,dx=e-1\\approx1.718$. $\\int_1^e\\frac1x\\,dx=\\ln e-\\ln1=1$.",
        "**Part 1.** $\\frac d{dx}\\int_1^xt^2\\,dt=x^2$ (the lower limit does not matter). With an inner function: $\\frac d{dx}\\int_0^{x^2}\\sin t\\,dt=\\sin(x^2)\\cdot2x$. And $\\int_0^xt\\,dt=\\frac{x^2}2$, whose derivative $x$ is the integrand.",
        "**Substitution.** $\\int2x\\cos(x^2)\\,dx$: $u=x^2$, $du=2x\\,dx$, giving $\\int\\cos u\\,du=\\sin(x^2)+C$. $\\int_0^12x(x^2+1)^3dx=\\int_1^2u^3du=\\frac{2^4-1}4=\\frac{15}4=3.75$; direct check: the antiderivative $\\frac{(x^2+1)^4}4$ gives $\\frac{16-1}4$.",
        "**Displacement and distance.** $v=3t^2-12t+9$ has antiderivative $s=t^3-6t^2+9t$. Displacement on $[0,4]$: $s(4)-s(0)=64-96+36=4$. $v=0$ at $t=1,3$: $s(1)=4$, $s(3)=0$. Distance $=|4-0|+|0-4|+|4-0|=12$.",
        "**Accumulation and a caution.** Water flows into a tank at $r(t)=3t^2$ liters per minute: $\\int_0^43t^2\\,dt=[t^3]_0^4=64$ liters. But $\\int_{-1}^1\\frac1{x^2}\\,dx$ is **not** $[-\\frac1x]_{-1}^1=-2$: the function blows up at $0$, the theorem needs $f$ continuous on the interval, and the area is infinite.",
      ],
      example: [
        "**Water and traffic.** A flow rate integrated over time gives the volume that has flowed: liters from a tap, cars past a sensor.",
        "**Economics.** Total cost is the fixed cost plus the integral of marginal cost: $C(x)=C(0)+\\int_0^xC'(t)\\,dt$.",
        "**Population.** The change in a population over a period is the integral of the births-minus-deaths rate over that period.",
      ],
      mistakes: [
        "Forgetting $+C$ in an indefinite integral.",
        "Subtracting in the wrong order: the answer is $F(b)-F(a)$, not $F(a)-F(b)$.",
        "Applying the theorem across a discontinuity, as in $\\int_{-1}^1\\frac1{x^2}dx$.",
        "Changing the variable in a definite integral but not the limits, or not substituting back in an indefinite one.",
        "Reporting displacement when the question asks for total distance.",
      ],
      formulas: [
        "$\\int_a^bf\\,dx=F(b)-F(a)$ where $F'=f$",
        "$\\frac d{dx}\\int_a^xf(t)\\,dt=f(x)$; $\\frac d{dx}\\int_a^{g(x)}f=f(g(x))g'(x)$",
        "$\\int x^n\\,dx=\\frac{x^{n+1}}{n+1}+C$ ($n\\neq-1$), $\\int\\frac1x\\,dx=\\ln|x|+C$",
        "$\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du$, $u=g(x)$",
        "displacement $=\\int v\\,dt$; total distance $=\\int|v|\\,dt$",
      ],
      deep: {
        intro: [
          "**Integration by parts.** The product rule read backwards gives $\\int u\\,dv=uv-\\int v\\,du$. Use it when the integrand is a product that does not simplify under substitution: with $u=x$, $dv=e^xdx$, $\\int xe^xdx=xe^x-e^x+C$, so $\\int_0^1xe^xdx=[(x-1)e^x]_0^1=0-(-1)=1$.",
          "**Functions defined by integrals.** Some integrals have no formula in elementary functions, for example $\\int e^{-t^2}dt$. Part 1 still says $F(x)=\\int_0^xe^{-t^2}dt$ is a perfectly good function with derivative $e^{-x^2}$, and it is the basis of the error function used in statistics (the normal distribution).",
          "**Mean value theorem for integrals.** If $f$ is continuous on $[a,b]$, then $f$ takes its average value somewhere: there is a $c$ with $f(c)=\\frac1{b-a}\\int_a^bf$. For $x^2$ on $[0,3]$ the average is $3$, attained at $c=\\sqrt3\\approx1.732$.",
        ],
        key: [
          "**Parts:** $\\int u\\,dv=uv-\\int v\\,du$.",
          "**Accumulation functions:** new functions can be defined by integrals.",
          "**Average value is attained** at some point $c$.",
        ],
        example: [
          "**Parts.** $\\int_0^1xe^xdx=1$.",
          "**Normal curve.** $\\frac d{dx}\\int_0^xe^{-t^2}dt=e^{-x^2}$.",
          "**Average value point.** $c=\\sqrt3$ for $x^2$ on $[0,3]$.",
        ],
        mistakes: [
          "Choosing $u$ and $dv$ so that $\\int v\\,du$ is harder than the original.",
          "Believing every integrable function has a formula for its antiderivative.",
          "Assuming the average value point $c$ is the midpoint of the interval.",
        ],
        formulas: [
          "$\\int u\\,dv=uv-\\int v\\,du$",
          "$\\frac d{dx}\\int_0^xe^{-t^2}dt=e^{-x^2}$",
          "$f(c)=\\frac1{b-a}\\int_a^bf$ for some $c$",
        ],
      },
      quiz: [
        mc("Basics", "An antiderivative of $2x$ is", "$x^2$", ["$2$", "$2x^2$", "$\\frac12x^2$"], "Its derivative is $2x$."),
        mc("Basics", "$\\int_a^bf\\,dx=$", "$F(b)-F(a)$", ["$F(a)-F(b)$", "$F(a)+F(b)$", "$F'(b)$"], "Evaluation theorem."),
        mc("Key ideas", "$\\int_1^3x^2\\,dx$ equals", "$\\frac{26}3$", ["$9$", "$8$", "$\\frac{27}3$"], "$\\frac{27-1}3$."),
        mc("Key ideas", "$\\frac d{dx}\\int_1^xt^2\\,dt$ is", "$x^2$", ["$\\frac{x^3}3$", "$2x$", "$0$"], "Part 1."),
        mc("Worked examples", "$\\int_0^\\pi\\sin x\\,dx$ equals", "$2$", ["$0$", "$1$", "$-2$"], "$[-\\cos x]_0^\\pi$."),
        mc("Worked examples", "$\\int_0^12x(x^2+1)^3dx$ equals", "$\\frac{15}4$", ["$\\frac{16}4$", "$\\frac14$", "$15$"], "$u=x^2+1$, limits $1$ to $2$."),
        mc("Worked examples", "For $v=3t^2-12t+9$ on $[0,4]$ the displacement is", "$4$", ["$12$", "$0$", "$64$"], "$s(4)-s(0)$.", true),
        mc("Theory and proofs", "Part 1 says the rate of growth of accumulated area is", "the height of the curve", ["the area", "the width", "always $1$"], "$A'(x)=f(x)$."),
        mc("Theory and proofs", "Two antiderivatives of the same function differ by", "a constant", ["a factor", "a power", "nothing"], "Their derivatives are equal."),
        mc("Theory and proofs", "The total distance for that motion is $12$ rather than $4$ because", "the object moves backward between $t=1$ and $3$", ["velocity is constant", "$4$ is wrong", "distance is negative"], "Use $|v|$.", true),
        mc("Common mistakes", "Leaving out $+C$ in $\\int x\\,dx$ loses", "the whole family of antiderivatives", ["nothing", "the limits", "the derivative"], "The constant is arbitrary."),
        mc("Common mistakes", "$\\int_{-1}^1\\frac1{x^2}dx=-2$ is wrong because", "the function is not continuous at $0$", ["the antiderivative is wrong", "the limits are reversed", "it should be $+2$"], "The area is infinite."),
        mc("Common mistakes", "In definite substitution you must", "change the limits to the new variable", ["keep the old limits", "drop the limits", "square the limits"], "$x$-limits become $u$-limits.", true),
        mc("Quick reference", "$\\int\\frac1x\\,dx$ equals", "$\\ln|x|+C$", ["$\\frac{x^0}0$", "$-\\frac1{x^2}+C$", "$e^x+C$"], "The power rule excludes $n=-1$."),
        mc("Quick reference", "$\\int e^x\\,dx$ equals", "$e^x+C$", ["$xe^{x-1}$", "$\\frac{e^{x+1}}{x+1}$", "$e+C$"], "It is its own antiderivative."),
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
  const points = (f, a, b, P, steps = 40) => {
    const out = [];
    for (let i = 0; i <= steps; i++) {
      const x = a + ((b - a) * i) / steps;
      out.push(P(x, f(x)));
    }
    return out;
  };

  // ---- Related rates: the sliding ladder; optimization: the box volume. ----
  const ladderFig = (() => {
    const ox = 70; const oy = 150; const s = 12;
    let inner = text(240, 14, "ladder of length 10: x^2 + y^2 = 100", label("fg-ta", "middle", 13));
    inner += line(ox, oy, ox + 150, oy, "fg-axis") + line(ox, oy, ox, oy - 125, "fg-axis");
    inner += line(ox, oy - 8 * s, ox + 6 * s, oy, "fg-a") + circle(ox + 6 * s, oy, 4, "fg-fill-a") + circle(ox, oy - 8 * s, 4, "fg-fill-a");
    inner += text(ox + 3 * s + 14, oy - 4 * s + 14, "10", label("fg-ta", "start", 12)) + text(ox + 3 * s, oy + 16, "x = 6", label("fg-t", "middle", 12)) + text(ox - 8, oy - 4 * s, "y = 8", label("fg-t", "end", 12));
    inner += arrow(ox + 6 * s + 6, oy - 12, ox + 6 * s + 46, oy - 12, "fg-b") + text(ox + 6 * s + 52, oy - 8, "x' = 2 ft/s", label("fg-tb", "start", 11));
    inner += arrow(ox + 14, oy - 8 * s + 8, ox + 14, oy - 8 * s + 44, "fg-c") + text(ox + 22, oy - 8 * s + 30, "y' = ?", label("fg-tc", "start", 11));
    inner += text(390, 60, "differentiate in time:", label("fg-tm", "middle", 11)) + text(390, 82, "2x x' + 2y y' = 0", label("fg-t", "middle", 12)) + text(390, 106, "6(2) + 8 y' = 0", label("fg-t", "middle", 12)) + text(390, 132, "y' = -1.5 ft/s (down)", label("fg-tc", "middle", 12));
    return FG.svg(inner, "A ladder of length 10 leaning against a wall with its base 6 feet from the wall and its top 8 feet up; the base slides out at 2 feet per second and the top slides down at 1.5 feet per second", { w: 480, h: 176 });
  })();
  const boxFig = (() => {
    const ox = 50; const oy = 150; const sx = 34; const sy = 0.8;
    const P = (x, y) => [ox + x * sx, oy - y * sy];
    let inner = text(240, 14, "box volume V(x) = x(12 - 2x)^2 on 0 < x < 6", label("fg-ta", "middle", 12));
    inner += arrow(ox - 10, oy, ox + 230, oy, "fg-axis") + arrow(ox, oy + 8, ox, oy - 120, "fg-axis");
    inner += FG.path(curve((x) => x * (12 - 2 * x) ** 2, 0, 6, P), "fg-a");
    inner += circle(...P(2, 128), 5, "fg-fill-c") + line(...P(2, 0), ...P(2, 128), "fg-ink", true) + line(...P(0, 128), ...P(2, 128), "fg-ink", true);
    inner += text(...P(2.2, 134), "maximum: x = 2, V = 128", label("fg-tc", "start", 11)) + text(...P(2, -9), "2", label("fg-t", "middle", 11)) + text(...P(6, -9), "6", label("fg-t", "middle", 11));
    inner += text(400, 56, "V' = 12(x - 2)(x - 6)", label("fg-t", "middle", 12)) + text(400, 80, "V' > 0 before x = 2", label("fg-tc", "middle", 11)) + text(400, 98, "V' < 0 after x = 2", label("fg-tb", "middle", 11)) + text(400, 126, "box 8 by 8 by 2 inches", label("fg-tm", "middle", 11));
    return FG.svg(inner, "Graph of the volume V of x equals x times (12 minus 2x) squared for x between 0 and 6, with its maximum value of 128 cubic inches at x equals 2, where the derivative is zero", { w: 480, h: 176 });
  })();
  FIGURES["related-rates-and-optimization-word-problems"] = [
    { section: "Key ideas", caption: "Differentiating x squared plus y squared equals 100 in time links the two sliding speeds.", svg: ladderFig },
    { section: "Worked examples", caption: "The box volume peaks where its derivative is zero.", svg: boxFig },
  ];

  // ---- Definite integrals: Riemann rectangles; area between curves. ----
  const rects = (() => {
    const ox = 70; const oy = 150; const sx = 70; const sy = 25;
    const P = (x, y) => [ox + x * sx, oy - y * sy];
    let inner = text(240, 14, "right-endpoint rectangles for x^2 on [0, 2], n = 4", label("fg-ta", "middle", 12));
    inner += arrow(ox - 10, oy, ox + 170, oy, "fg-axis") + arrow(ox, oy + 8, ox, oy - 120, "fg-axis");
    for (let i = 1; i <= 4; i++) {
      const x1 = i * 0.5;
      inner += rect(P(x1 - 0.5, 0)[0], P(0, x1 * x1)[1], 0.5 * sx, x1 * x1 * sy, "fg-fill-a");
    }
    inner += FG.path(curve((x) => x * x, 0, 2, P), "fg-b");
    inner += text(...P(0, -0.7), "0", label("fg-t", "middle", 11)) + text(...P(1, -0.7), "1", label("fg-t", "middle", 11)) + text(...P(2, -0.7), "2", label("fg-t", "middle", 11));
    inner += text(350, 56, "left sum:  1.75", label("fg-t", "middle", 12)) + text(350, 78, "midpoint:  2.625", label("fg-t", "middle", 12)) + text(350, 100, "right sum:  3.75", label("fg-ta", "middle", 12)) + text(350, 130, "exact area = 8/3 = 2.667", label("fg-tb", "middle", 12));
    return FG.svg(inner, "Four right-endpoint rectangles of width 0.5 drawn over the curve y equals x squared from 0 to 2; they overestimate the area, giving 3.75 compared with the exact value 8 over 3", { w: 480, h: 176 });
  })();
  const between = (() => {
    const ox = 60; const oy = 156; const sx = 150; const sy = 120;
    const P = (x, y) => [ox + x * sx, oy - y * sy];
    let inner = text(240, 14, "area between y = x and y = x^2 on [0, 1]", label("fg-ta", "middle", 12));
    inner += arrow(ox - 10, oy, ox + 190, oy, "fg-axis") + arrow(ox, oy + 8, ox, oy - 135, "fg-axis");
    inner += poly([...points((x) => x, 0, 1, P), ...points((x) => x * x, 1, 0, P)], "fg-fill-c");
    inner += FG.path(curve((x) => x, 0, 1, P), "fg-a") + FG.path(curve((x) => x * x, 0, 1.0, P), "fg-b");
    inner += text(...P(0.2, 0.62), "y = x", label("fg-ta", "end", 12)) + text(...P(0.78, 0.4), "y = x^2", label("fg-tb", "start", 12));
    inner += text(350, 64, "area = integral of (x - x^2)", label("fg-t", "middle", 12)) + text(350, 88, "= 1/2 - 1/3", label("fg-t", "middle", 12)) + text(350, 114, "= 1/6", label("fg-tc", "middle", 14));
    return FG.svg(inner, "The region between the line y equals x above and the parabola y equals x squared below from x equals 0 to 1, shaded, with area one half minus one third equals one sixth", { w: 480, h: 176 });
  })();
  FIGURES["definite-integrals-riemann-sums-area-under-a-curve"] = [
    { section: "Key ideas", caption: "Thin rectangles approximate the area; more of them give a better answer.", svg: rects },
    { section: "Worked examples", caption: "The area between curves is the integral of top minus bottom.", svg: between },
  ];

  // ---- Fundamental theorem: signed areas under a velocity graph; accumulation. ----
  const velocity = (() => {
    const ox = 50; const oy = 100; const sx = 44; const sy = 9;
    const P = (x, y) => [ox + x * sx, oy - y * sy];
    const v = (t) => 3 * t * t - 12 * t + 9;
    let inner = text(240, 14, "v(t) = 3t^2 - 12t + 9: signed areas on [0, 4]", label("fg-ta", "middle", 12));
    inner += poly([P(0, 0), ...points(v, 0, 1, P), P(1, 0)], "fg-fill-c") + poly([P(1, 0), ...points(v, 1, 3, P), P(3, 0)], "fg-fill-b") + poly([P(3, 0), ...points(v, 3, 4, P), P(4, 0)], "fg-fill-c");
    inner += arrow(ox - 10, oy, ox + 210, oy, "fg-axis") + arrow(ox, oy + 36, ox, oy - 90, "fg-axis");
    inner += FG.path(curve(v, 0, 4, P), "fg-a");
    inner += text(...P(0.3, 4.6), "+4", label("fg-tc", "middle", 12)) + text(...P(2, -1.3), "-4", label("fg-tb", "middle", 12)) + text(...P(3.7, 4.6), "+4", label("fg-tc", "middle", 12));
    inner += text(400, 54, "displacement = 4 - 4 + 4 = 4", label("fg-t", "middle", 11)) + text(400, 76, "distance = 4 + 4 + 4 = 12", label("fg-tb", "middle", 11)) + text(400, 104, "F(4) - F(0) = 64 - 96 + 36", label("fg-t", "middle", 11)) + text(400, 124, "with F(t) = t^3 - 6t^2 + 9t", label("fg-tm", "middle", 11));
    return FG.svg(inner, "Graph of the velocity v of t equals 3 t squared minus 12 t plus 9 from 0 to 4 with three shaded regions of signed area plus 4, minus 4 and plus 4, so the displacement is 4 and the total distance traveled is 12", { w: 480, h: 176 });
  })();
  const accum = (() => {
    const ox = 60; const oy = 150; const sx = 40; const sy = 22;
    const P = (x, y) => [ox + x * sx, oy - y * sy];
    let inner = text(240, 14, "f(t) = t: the area so far is A(x), and A'(x) = f(x)", label("fg-ta", "middle", 12));
    inner += arrow(ox - 10, oy, ox + 220, oy, "fg-axis") + arrow(ox, oy + 8, ox, oy - 125, "fg-axis");
    inner += poly([P(0, 0), P(3, 3), P(3, 0)], "fg-fill-a");
    inner += line(...P(0, 0), ...P(5, 5), "fg-b") + line(...P(3, 0), ...P(3, 3), "fg-ink", true);
    inner += text(...P(2.0, 0.55), "A(3) = 4.5", label("fg-ta", "middle", 11)) + text(...P(3.15, 3.5), "height f(3) = 3", label("fg-tb", "start", 11)) + text(...P(3, -0.55), "3", label("fg-t", "middle", 11));
    inner += text(400, 56, "A(x) = x^2 / 2", label("fg-t", "middle", 13)) + text(400, 80, "A'(x) = x = f(x)", label("fg-tc", "middle", 12)) + text(400, 108, "the area grows at a rate", label("fg-tm", "middle", 11)) + text(400, 124, "equal to the curve's height", label("fg-tm", "middle", 11));
    return FG.svg(inner, "The line f of t equals t with the triangle of area 4.5 under it from 0 to 3; the accumulated area A of x equals x squared over 2 has derivative x, which equals the height of the line", { w: 480, h: 176 });
  })();
  FIGURES["fundamental-theorem-of-calculus-antiderivatives-accumulation"] = [
    { section: "Key ideas", caption: "The area function grows at a rate equal to the height of the curve.", svg: accum },
    { section: "Worked examples", caption: "Backward motion counts as negative area: displacement 4, total distance 12.", svg: velocity },
  ];
})();
