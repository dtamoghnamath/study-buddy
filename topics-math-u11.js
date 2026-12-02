// Built-in topics (Mathematics, undergraduate, Single-variable calculus, part 2): applications of integration.
(() => {
  const { text, line, arrow, poly } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "applications-of-integration-area-volume-arc-length-work-average-value",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Applications of Integration: Area, Volume, Arc Length, Work and Average Value",
      keywords: ["area between two curves integral", "volume by disks and washers", "volume by cylindrical shells", "arc length of a curve formula", "work done by a variable force integral", "work to stretch a spring hooke's law", "average value of a function on an interval", "volume of a sphere by integration", "surface area of revolution", "slicing method for volumes", "mean value theorem for integrals"],
      intro: [
        "Integration does far more than find the area under a graph. Whenever a quantity can be cut into many thin pieces whose sizes are easy to estimate, adding the pieces gives a Riemann sum and letting the pieces shrink gives an **integral**. The same recipe produces the area between curves, the volume of a solid, the length of a curve, the work done by a variable force, and the average value of a function.",
        "The method is always the same: **slice, approximate each slice by a simple formula, add, and take the limit**. A strip of width $dx$ has area (top minus bottom) $dx$; a thin disk has volume $\\pi R^2\\,dx$; a tiny piece of a curve has length $\\sqrt{dx^2+dy^2}$; a small displacement $dx$ under force $F(x)$ requires work $F(x)\\,dx$.",
        "This guide gives the formulas, shows where they come from, and works through standard examples, including the volume of a sphere, a paraboloid by two methods, the length of a curve, and the work to stretch a spring.",
      ],
      key: [
        "**Area between curves.** $A=\\int_a^b\\big(f(x)-g(x)\\big)\\,dx$ with $f\\ge g$. The curves $y=x$ and $y=x^2$ enclose $\\int_0^1(x-x^2)\\,dx=\\frac16$; the line $y=2x$ and parabola $y=x^2$ enclose $\\int_0^2(2x-x^2)\\,dx=\\frac43$.",
        "**Disks and washers** (revolving about the $x$-axis). $V=\\pi\\int_a^b R(x)^2\\,dx$ for a solid disk, and $V=\\pi\\int_a^b\\big(R^2-r^2\\big)\\,dx$ with a hole. For $y=\\sqrt x$ on $[0,4]$, $V=\\pi\\int_0^4x\\,dx=8\\pi$.",
        "**Shells** (revolving about the $y$-axis). $V=2\\pi\\int_a^b(\\text{radius})(\\text{height})\\,dx=2\\pi\\int_a^b x\\,f(x)\\,dx$. For the region under $y=x^2$ on $[0,2]$, $V=2\\pi\\int_0^2x^3\\,dx=8\\pi$.",
        "**Arc length.** $L=\\int_a^b\\sqrt{1+\\big(f'(x)\\big)^2}\\,dx$. For $y=x^{3/2}$ on $[0,4]$, $L=\\frac8{27}\\left(10^{3/2}-1\\right)\\approx9.073$.",
        "**Work.** $W=\\int_a^bF(x)\\,dx$. A spring with $F=kx$ and $k=50$ N/m stretched from rest by $0.4$ m takes $\\int_0^{0.4}50x\\,dx=4$ J.",
        "**Average value.** $f_{\\text{avg}}=\\frac1{b-a}\\int_a^bf(x)\\,dx$. For $\\sin x$ on $[0,\\pi]$ it is $\\frac2\\pi\\approx0.637$.",
      ],
      theory: [
        "**The slice-and-add principle.** Divide $[a,b]$ into $n$ pieces of width $\\Delta x$. On each piece the quantity of interest is approximately a simple expression times $\\Delta x$: a rectangle for area, a thin cylinder for volume, a straight segment for length, a constant force times a short distance for work. The sum of these is a Riemann sum; as $n\\to\\infty$ it converges to the integral. So every application formula is a definite integral in disguise, and the real work is choosing the right cross-section and writing its size as a function of the position $x$ (or $y$).",
        "**Choosing disks, washers or shells.** Slicing **perpendicular** to the axis of revolution gives disks or washers, and the integration variable runs along that axis. Slicing **parallel** to the axis gives cylindrical shells, whose circumference is $2\\pi r$ and whose unrolled area is $2\\pi r\\cdot h$. Either method gives the same volume, so choose whichever produces an easier integrand. A region bounded by $y=x^2$ rotated about the $y$-axis is natural for shells in $x$ but would need $x=\\sqrt y$ and a washer in $y$. Always sketch the region and one typical slice, then identify the outer radius $R$, the inner radius $r$, and the height.",
        "**Why arc length has a square root.** A tiny piece of the curve is the hypotenuse of a right triangle with legs $dx$ and $dy=f'(x)\\,dx$. By the Pythagorean theorem its length is $\\sqrt{dx^2+dy^2}=\\sqrt{1+f'(x)^2}\\,dx$. The square root makes arc length integrals hard: for most curves, such as $y=x^2$, the antiderivative is complicated or does not exist in elementary form, so a numerical method is used. Revolving the same arc gives a surface of area $S=2\\pi\\int y\\sqrt{1+f'(x)^2}\\,dx$, because each piece sweeps a thin band of circumference $2\\pi y$.",
        "**Work and average value.** Work is force times distance, so with a force that varies with position the work over a short step $dx$ is $F(x)\\,dx$ and the total is $\\int F\\,dx$, the area under the force graph (units: newton-metres, or joules). Hooke's law $F=kx$ makes spring work $\\frac12kx^2$. The average value $\\frac1{b-a}\\int f$ is the height of the rectangle on $[a,b]$ with the same area as the region under the graph. If $f$ is continuous, the **mean value theorem for integrals** says some $c$ in $[a,b]$ has $f(c)$ equal to that average, because a continuous function takes every value between its minimum and its maximum.",
      ],
      proofs: [
        "**Area between curves.** Where $x=x^2$ the curves meet at $x=0$ and $x=1$, and $y=x$ is above. Area $=\\int_0^1(x-x^2)\\,dx=\\frac12-\\frac13=\\frac16$. For $y=2x$ and $y=x^2$ the intersections are $x=0$ and $x=2$, giving $\\int_0^2(2x-x^2)\\,dx=4-\\frac83=\\frac43$. If the curves cross inside the interval, split the integral at the crossing so that top minus bottom stays positive.",
        "**Volume of a sphere by disks.** Rotate the semicircle $y=\\sqrt{r^2-x^2}$ about the $x$-axis. $V=\\pi\\int_{-r}^r(r^2-x^2)\\,dx=\\pi\\left[r^2x-\\frac{x^3}3\\right]_{-r}^r=\\pi\\left(2r^3-\\frac{2r^3}3\\right)=\\frac43\\pi r^3$.",
        "**Washers.** Rotate the region between $y=x$ (outer) and $y=x^2$ (inner) on $[0,1]$ about the $x$-axis: $V=\\pi\\int_0^1\\big(x^2-x^4\\big)\\,dx=\\pi\\left(\\frac13-\\frac15\\right)=\\frac{2\\pi}{15}\\approx0.419$. Note that it is $R^2-r^2$, not $(R-r)^2$.",
        "**Shells, with a check.** Region under $y=x^2$ on $[0,2]$ rotated about the $y$-axis. $V=2\\pi\\int_0^2x\\cdot x^2\\,dx=2\\pi\\cdot\\frac{2^4}4=8\\pi$. Check by washers in $y$: the cylinder of radius $2$ and height $4$ has volume $16\\pi$, and the paraboloid inside it is $\\pi\\int_0^4y\\,dy=8\\pi$, leaving $16\\pi-8\\pi=8\\pi$.",
        "**Arc length of $y=x^{3/2}$.** $y'=\\frac32x^{1/2}$ so $1+y'^2=1+\\frac94x$. $L=\\int_0^4\\sqrt{1+\\frac94x}\\,dx=\\frac49\\cdot\\frac23\\left[\\left(1+\\frac94x\\right)^{3/2}\\right]_0^4=\\frac8{27}\\left(10^{3/2}-1\\right)\\approx9.073$. This exceeds the straight-line distance $\\sqrt{4^2+8^2}\\approx8.944$ between the endpoints, as it must.",
        "**Work and average value.** Spring: $W=\\int_0^{0.4}50x\\,dx=25(0.4)^2=4$ J. Stretching it from $0.2$ m to $0.5$ m takes $25(0.25-0.04)=5.25$ J, more than the first $0.3$ m from rest, because the force grows. Average of $\\sin x$ on $[0,\\pi]$: $\\frac1\\pi[-\\cos x]_0^\\pi=\\frac2\\pi\\approx0.637$.",
      ],
      example: [
        "**Engineering.** The volume of a vase, a barrel or a tank is found by integrating the area of its circular cross-sections, and the same idea sizes a storage tank or measures a fuel level.",
        "**Physics.** The work to stretch a spring or to lift a heavy rope or chain (each piece rises a different distance) is an integral of a variable force; so is the work done by an expanding gas.",
        "**Everyday averages.** The average temperature of a day or the average speed over a trip is $\\frac1{b-a}\\int f$ of the recorded function, which weights each moment by its duration.",
      ],
      mistakes: [
        "Subtracting in the wrong order, or ignoring a crossing, so that area comes out negative or too small; use top minus bottom and split at crossings.",
        "Using $\\pi(R-r)^2$ for a washer instead of $\\pi(R^2-r^2)$.",
        "Mixing variables in shells or washers: if the slices are vertical, integrate in $x$ and express the radius and height in $x$.",
        "Forgetting the $1+$ or the square, or using $f'$ in place of $\\sqrt{1+f'^2}$, in the arc length formula.",
        "Forgetting that work needs the distance moved by each piece: a rope lifted from the ground has different pieces moving different distances.",
      ],
      formulas: [
        "$A=\\int_a^b(f-g)\\,dx$ with $f\\ge g$",
        "$V=\\pi\\int_a^b\\big(R^2-r^2\\big)\\,dx$ (washers); $V=2\\pi\\int_a^bx\\,f(x)\\,dx$ (shells)",
        "$L=\\int_a^b\\sqrt{1+f'(x)^2}\\,dx$",
        "$W=\\int_a^bF(x)\\,dx$; spring $W=\\frac12kx^2$",
        "$f_{\\text{avg}}=\\frac1{b-a}\\int_a^bf(x)\\,dx$",
      ],
      deep: {
        intro: [
          "**Surface area of a sphere.** For $y=\\sqrt{r^2-x^2}$ we have $y'=\\frac{-x}y$ and $y\\sqrt{1+y'^2}=\\sqrt{y^2+x^2}=r$. Hence $S=2\\pi\\int_{-r}^rr\\,dx=2\\pi r\\cdot2r=4\\pi r^2$. A pleasant result: the area is constant in $x$, which is why a sphere's surface area equals that of the cylinder around it.",
          "**Known cross-sections.** Any solid whose cross-section area $A(x)$ is known has volume $\\int_a^bA(x)\\,dx$ (Cavalieri's principle). A solid with the disk $x^2+y^2\\le1$ as base and square cross-sections perpendicular to the $x$-axis has side $2\\sqrt{1-x^2}$ and area $4(1-x^2)$, so $V=\\int_{-1}^14(1-x^2)\\,dx=\\frac{16}3$.",
          "**Lifting a hanging chain.** A $10$ m chain weighing $5$ N per metre hangs from a roof. Pulling it up: the piece at depth $y$ weighs $5\\,dy$ and rises $y$, so $W=\\int_0^{10}5y\\,dy=250$ J. This is half the work of lifting a rigid $50$ N weight $10$ m, since on average the chain moves only $5$ m.",
        ],
        key: [
          "**Surface of revolution:** $S=2\\pi\\int y\\sqrt{1+y'^2}\\,dx$.",
          "**Cross-sections:** $V=\\int_a^bA(x)\\,dx$.",
          "**Variable load:** $W=\\int$ (weight of slice)(distance it moves).",
        ],
        example: [
          "**Sphere.** $S=4\\pi r^2$.",
          "**Square cross-sections on a unit disk.** $V=\\frac{16}3$.",
          "**The chain.** $W=250$ J.",
        ],
        mistakes: [
          "Using the sphere's volume formula for its area, or the reverse.",
          "Taking the cross-section's side as the radius instead of the full chord.",
          "Treating a chain or rope as a single weight at its middle without integrating.",
        ],
        formulas: [
          "$S=2\\pi\\int_a^b y\\sqrt{1+y'^2}\\,dx$",
          "$V=\\int_a^bA(x)\\,dx$",
          "chain of weight density $\\rho$ and length $L$: $W=\\frac12\\rho L^2$",
        ],
      },
      quiz: [
        mc("Basics", "The area between $y=f(x)$ above and $y=g(x)$ below on $[a,b]$ is", "$\\int_a^b(f-g)\\,dx$", ["$\\int_a^b(g-f)\\,dx$", "$\\int_a^bf\\,dx+\\int_a^bg\\,dx$", "$(b-a)(f-g)$"], "Top minus bottom."),
        mc("Basics", "The work done by a force $F(x)$ over $[a,b]$ is", "$\\int_a^bF(x)\\,dx$", ["$F(b)-F(a)$", "$F(a)(b-a)$", "$\\int_a^bF'(x)\\,dx$"], "Force times distance, added up."),
        mc("Key ideas", "A solid disk of radius $R(x)$ and thickness $dx$ has volume", "$\\pi R(x)^2\\,dx$", ["$2\\pi R(x)\\,dx$", "$\\pi R(x)\\,dx$", "$R(x)^2\\,dx$"], "Area of a circle times thickness."),
        mc("Key ideas", "The arc length of $y=f(x)$ on $[a,b]$ is", "$\\int_a^b\\sqrt{1+f'(x)^2}\\,dx$", ["$\\int_a^b|f'(x)|\\,dx$", "$\\int_a^b\\sqrt{f(x)}\\,dx$", "$\\int_a^b\\big(1+f'(x)\\big)\\,dx$"], "A tiny hypotenuse $\\sqrt{dx^2+dy^2}$."),
        mc("Worked examples", "The area between $y=x$ and $y=x^2$ for $0\\le x\\le1$ is", "$\\frac16$", ["$\\frac13$", "$\\frac12$", "$\\frac56$"], "$\\frac12-\\frac13$."),
        mc("Worked examples", "Rotating $y=\\sqrt x$ on $[0,4]$ about the $x$-axis gives volume", "$8\\pi$", ["$4\\pi$", "$16\\pi$", "$\\frac{64\\pi}3$"], "$\\pi\\int_0^4x\\,dx$."),
        mc("Worked examples", "A spring with $k=50$ N/m stretched $0.4$ m from rest takes work", "$4$ J", ["$8$ J", "$20$ J", "$2$ J"], "$\\frac12kx^2$.", true),
        mc("Theory and proofs", "Shells are used when slices are", "parallel to the axis of revolution", ["perpendicular to the axis", "always horizontal", "circular only"], "Each shell is a thin cylinder around the axis."),
        mc("Theory and proofs", "The washer volume is", "$\\pi\\int(R^2-r^2)\\,dx$", ["$\\pi\\int(R-r)^2\\,dx$", "$\\pi\\int(R+r)^2\\,dx$", "$2\\pi\\int(R-r)\\,dx$"], "Outer disk minus the hole."),
        mc("Theory and proofs", "For a continuous $f$ on $[a,b]$, the average value is attained because", "a continuous function takes every value between its minimum and maximum", ["$f$ is increasing", "$f'$ is zero somewhere", "the integral is positive"], "Mean value theorem for integrals.", true),
        mc("Common mistakes", "Which is the correct washer volume for outer radius $3$ and inner radius $1$ over length $2$?", "$16\\pi$", ["$8\\pi$", "$4\\pi$", "$20\\pi$"], "$\\pi(9-1)\\cdot2$, not $\\pi\\cdot4\\cdot2$."),
        mc("Common mistakes", "If two curves cross inside $[a,b]$, the area is found by", "splitting at the crossing", ["subtracting once over the whole interval", "adding the two integrals", "using only one curve"], "Top minus bottom changes."),
        mc("Common mistakes", "In the arc length formula the integrand $\\sqrt{1+f'^2}$ is always", "at least $1$", ["at most $1$", "equal to $f'$", "negative"], "Arc is at least as long as its horizontal shadow.", true),
        mc("Quick reference", "The average value of $\\sin x$ on $[0,\\pi]$ is", "$\\frac2\\pi$", ["$\\frac1\\pi$", "$1$", "$0$"], "$\\frac1\\pi[-\\cos x]_0^\\pi$."),
        mc("Quick reference", "The volume of a sphere of radius $r$ is", "$\\frac43\\pi r^3$", ["$4\\pi r^2$", "$\\frac23\\pi r^3$", "$\\pi r^3$"], "Rotate a semicircle."),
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

  // ---- Applications: a solid of revolution made of disks; arc length from a tiny triangle. ----
  const disks = (() => {
    const ox = 50; const oy = 90; const sx = 56; const sy = 28;
    const P = (x, y) => [ox + x * sx, oy - y * sy];
    const g = (x) => Math.sqrt(x);
    let inner = text(240, 14, "revolve y = sqrt(x), 0 to 4, about the x-axis", label("fg-ta", "middle", 12));
    inner += poly([...points(g, 0, 4, P), ...points((x) => -g(x), 4, 0, P)], "fg-fill-a");
    inner += arrow(ox - 10, oy, ox + 250, oy, "fg-axis") + arrow(ox, oy + 62, ox, oy - 62, "fg-axis");
    inner += FG.path(curve(g, 0, 4, P), "fg-a") + FG.path(curve((x) => -g(x), 0, 4, P), "fg-a");
    inner += line(...P(3, -g(3)), ...P(3, g(3)), "fg-b");
    inner += text(...P(2.95, 0.3), "radius = sqrt(x)", label("fg-tb", "end", 11)) + text(...P(4, -0.75), "4", label("fg-t", "middle", 11));
    inner += text(400, 70, "disk volume = pi x dx", label("fg-t", "middle", 12)) + text(400, 92, "V = pi (integral of x)", label("fg-t", "middle", 12)) + text(400, 116, "= pi (16/2) = 8 pi", label("fg-tc", "middle", 13));
    return FG.svg(inner, "The curve y equals the square root of x from 0 to 4 and its reflection in the x axis, forming the outline of a solid of revolution with one thin vertical disk drawn whose radius is the square root of x; the volume is pi times the integral of x from 0 to 4, which is 8 pi", { w: 480, h: 176 });
  })();
  const arc = (() => {
    const ox = 50; const oy = 160; const sx = 62; const sy = 14;
    const P = (x, y) => [ox + x * sx, oy - y * sy];
    const g = (x) => Math.pow(x, 1.5);
    let inner = text(240, 14, "arc length of y = x^1.5 on [0, 4]", label("fg-ta", "middle", 12));
    inner += arrow(ox - 10, oy, ox + 270, oy, "fg-axis") + arrow(ox, oy + 8, ox, oy - 150, "fg-axis");
    inner += FG.path(curve(g, 0, 4, P), "fg-a");
    inner += line(...P(2, g(2)), ...P(2.6, g(2)), "fg-ink") + line(...P(2.6, g(2)), ...P(2.6, g(2.6)), "fg-ink") + line(...P(2, g(2)), ...P(2.6, g(2.6)), "fg-b");
    inner += text(...P(2.2, g(2) - 0.55), "dx", label("fg-t", "middle", 11)) + text(...P(2.7, g(2) + 0.4), "dy", label("fg-t", "start", 11)) + text(...P(1.7, g(2) + 0.9), "ds", label("fg-tb", "end", 12));
    inner += text(400, 46, "ds = sqrt(dx^2 + dy^2)", label("fg-t", "middle", 12)) + text(400, 70, "= sqrt(1 + (y')^2) dx", label("fg-t", "middle", 12));
    inner += text(400, 100, "L = integral of", label("fg-t", "middle", 12)) + text(400, 118, "sqrt(1 + 9x/4) dx", label("fg-t", "middle", 12)) + text(400, 142, "= 9.073", label("fg-tc", "middle", 14));
    return FG.svg(inner, "The curve y equals x to the power 1.5 from 0 to 4 with a tiny right triangle of legs dx and dy and hypotenuse ds drawn on it; adding the pieces gives an arc length of about 9.073", { w: 480, h: 176 });
  })();
  FIGURES["applications-of-integration-area-volume-arc-length-work-average-value"] = [
    { section: "Key ideas", caption: "Each thin disk has area pi times radius squared, and adding the disks gives the volume.", svg: disks },
    { section: "Worked examples", caption: "A tiny piece of the curve is the hypotenuse of a triangle with legs dx and dy.", svg: arc },
  ];
})();
