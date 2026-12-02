// Built-in topics (Mathematics, high school, Algebra II completion): conic sections; complex numbers
// (first look); systems of nonlinear equations.
(() => {
  const { text, line, arrow, rect, circle } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "conic-sections-circle-parabola-ellipse-hyperbola",
      subject: "Mathematics",
      stage: "High school",
      title: "Conic Sections: Circles, Parabolas, Ellipses and Hyperbolas",
      keywords: ["conic sections", "equation of a circle", "ellipse equation and foci", "hyperbola equation and asymptotes", "parabola focus and directrix", "completing the square to find a circle", "eccentricity of a conic", "identifying a conic from its equation", "standard form of an ellipse", "foci of an ellipse", "what is a conic section"],
      intro: [
        "A **conic section** is the curve you get when a plane slices a double cone: a **circle**, an **ellipse**, a **parabola** or a **hyperbola**. All four are the graphs of equations of degree $2$ in $x$ and $y$, and each has a geometric definition by distances, which makes them useful: planets move on ellipses, satellite dishes and headlights are parabolas, and the paths of some comets are hyperbolas.",
        "The **circle** is the set of points at a fixed distance from a center. An **ellipse** is the set of points whose distances to two **foci** add to a constant. A **hyperbola** is the set where the distances to two foci differ by a constant. A **parabola** is the set of points equally far from a **focus** and a line called the **directrix**.",
        "The practical skills are to recognize each conic from its **standard form**, to read off its center, radii, foci and asymptotes, and to rewrite a general equation in standard form by **completing the square**.",
      ],
      key: [
        "**Circle:** $(x-h)^2+(y-k)^2=r^2$ has center $(h,k)$ and radius $r$. The equation $x^2+y^2-6x+4y-12=0$ becomes $(x-3)^2+(y+2)^2=25$: center $(3,-2)$, radius $5$.",
        "**Ellipse:** $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$ with $a>b$ has vertices $(\\pm a,0)$ and foci $(\\pm c,0)$ where $c^2=a^2-b^2$. For $\\frac{x^2}{25}+\\frac{y^2}{9}=1$: $c=4$, foci $(\\pm4,0)$, eccentricity $\\frac ca=0.8$.",
        "**Hyperbola:** $\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1$ has foci $(\\pm c,0)$ with $c^2=a^2+b^2$ and asymptotes $y=\\pm\\frac bax$. For $\\frac{x^2}9-\\frac{y^2}{16}=1$: $c=5$, asymptotes $y=\\pm\\frac43x$.",
        "**Parabola:** $y^2=4px$ has focus $(p,0)$ and directrix $x=-p$. For $y^2=8x$: $p=2$, focus $(2,0)$, directrix $x=-2$.",
        "**Identify by the signs:** in $Ax^2+Cy^2+\\ldots=0$, equal signs and equal coefficients give a circle, same signs and different coefficients an ellipse, opposite signs a hyperbola, and only one squared term a parabola.",
        "**Area of an ellipse** is $\\pi ab$; for $\\frac{x^2}{25}+\\frac{y^2}9=1$ it is $15\\pi$.",
      ],
      theory: [
        "**Why the ellipse equation comes from the distance definition.** Foci $(\\pm c,0)$ and sum of distances $2a$: $\\sqrt{(x-c)^2+y^2}+\\sqrt{(x+c)^2+y^2}=2a$. Moving one root, squaring twice and simplifying gives $(a^2-c^2)x^2+a^2y^2=a^2(a^2-c^2)$, and with $b^2=a^2-c^2$ this is $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$. The point $(4,\\frac95)$ on $\\frac{x^2}{25}+\\frac{y^2}9=1$ is $1.8$ from the focus $(4,0)$ and $8.2$ from $(-4,0)$, and $1.8+8.2=10=2a$.",
        "**Why completing the square finds the center.** $x^2-6x$ is the start of a square: adding $9$ gives $(x-3)^2$. Doing the same to $y^2+4y$ (add $4$) turns $x^2+y^2-6x+4y-12=0$ into $(x-3)^2+(y+2)^2=12+9+4=25$. Completing the square shifts the curve so its center is at the origin in new coordinates.",
        "**Why hyperbolas have asymptotes.** For large $|x|$ the $1$ in $\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1$ is negligible, so $\\frac{y^2}{b^2}\\approx\\frac{x^2}{a^2}$, i.e. $y\\approx\\pm\\frac bax$. The branches approach but never touch these lines. Swapping the signs ($\\frac{y^2}{a^2}-\\frac{x^2}{b^2}=1$) opens the branches up and down.",
        "**Eccentricity unifies the family.** Eccentricity $e=\\frac ca$ measures how stretched a conic is: $e=0$ is a circle, $0<e<1$ an ellipse, $e=1$ a parabola, $e>1$ a hyperbola. The orbit of Earth has $e\\approx0.017$, nearly circular; Halley's comet has $e\\approx0.97$, a long thin ellipse.",
      ],
      proofs: [
        "**Circle in standard form.** $x^2+y^2-6x+4y-12=0$: group $(x^2-6x)+(y^2+4y)=12$; add $9$ and $4$: $(x-3)^2+(y+2)^2=25$. Center $(3,-2)$, radius $5$. The point $(8,-2)$ lies on it since $5^2+0=25$.",
        "**Ellipse data.** $\\frac{x^2}{25}+\\frac{y^2}9=1$: $a=5$, $b=3$, $c=\\sqrt{25-9}=4$. Vertices $(\\pm5,0)$, co-vertices $(0,\\pm3)$, foci $(\\pm4,0)$, eccentricity $0.8$, area $15\\pi\\approx47.1$.",
        "**Hyperbola data.** $\\frac{x^2}9-\\frac{y^2}{16}=1$: $a=3$, $b=4$, $c=\\sqrt{9+16}=5$. Vertices $(\\pm3,0)$, foci $(\\pm5,0)$, asymptotes $y=\\pm\\frac43x$. The point $(5,\\frac{16}3)$ is on it: $\\frac{25}9-\\frac{256/9}{16}=\\frac{25-16}9=1$.",
        "**Parabola data.** $y^2=8x$ gives $4p=8$, $p=2$, focus $(2,0)$, directrix $x=-2$. The point $(2,4)$ is on the curve ($16=16$), $4$ from the focus along the vertical and $4$ from the directrix: $\\sqrt{0+16}=4$ and $2-(-2)=4$.",
        "**Identifying.** $4x^2+9y^2=36$ divides to $\\frac{x^2}9+\\frac{y^2}4=1$, an ellipse. $x^2-y^2=4$ has opposite signs, a hyperbola. $y=x^2-4x$ has one squared term, a parabola. $x^2+y^2=9$ is a circle of radius $3$.",
        "**A reflective property.** A parabola $y^2=4px$ sends light parallel to its axis through the focus; that is why a dish antenna has its receiver at the focus. An ellipse sends light from one focus through the other, as in a whispering gallery.",
      ],
      example: [
        "**Orbits.** Planets orbit the Sun on ellipses with the Sun at one focus (Kepler's first law).",
        "**Engineering.** Cooling towers are hyperboloids, bridges and projectile paths are parabolas, and many gear and lens shapes are ellipses.",
        "**Navigation.** Systems like LORAN placed a receiver on a hyperbola by the difference in signal arrival times from two stations.",
      ],
      mistakes: [
        "Reading the center from $(x-3)^2$ as $(-3,\\cdot)$: the center is $(3,\\cdot)$.",
        "Using $c^2=a^2+b^2$ for an ellipse (it is $a^2-b^2$) or $a^2-b^2$ for a hyperbola.",
        "Forgetting to add the completed-square amounts to **both** sides.",
        "Taking $a$ as the larger denominator's value instead of its square root.",
        "Calling $y=x^2$ and $x^2+y^2=1$ the same type because both are \"round\".",
      ],
      formulas: [
        "circle: $(x-h)^2+(y-k)^2=r^2$",
        "ellipse: $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$, $c^2=a^2-b^2$, $e=\\frac ca$",
        "hyperbola: $\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1$, $c^2=a^2+b^2$, $y=\\pm\\frac bax$",
        "parabola: $y^2=4px$, focus $(p,0)$, directrix $x=-p$",
        "ellipse area $\\pi ab$",
      ],
      deep: {
        intro: [
          "**Why they are called conic sections.** Cut a cone with a plane: perpendicular to the axis gives a circle; slightly tilted, an ellipse; parallel to the side, a parabola; steeper, a hyperbola (both nappes). Dandelin's spheres show that the two tangent spheres touch the plane at the foci, which proves the sum-of-distances definition.",
          "**The general quadratic.** Every conic has the form $Ax^2+Bxy+Cy^2+Dx+Ey+F=0$. The sign of the discriminant $B^2-4AC$ classifies it: negative means an ellipse (or circle), zero a parabola, positive a hyperbola. A nonzero $B$ rotates the axes.",
          "**Rotating axes.** The curve $xy=1$ is a hyperbola with $B=1$, $A=C=0$ and $B^2-4AC=1>0$; its asymptotes are the coordinate axes and rotating by $45^\\circ$ gives $\\frac{x'^2}2-\\frac{y'^2}2=1$.",
        ],
        key: [
          "**Slicing a cone** gives all four curves.",
          "**$B^2-4AC$** classifies the general conic.",
          "**$xy=1$** is a rotated hyperbola.",
        ],
        example: [
          "**Discriminant.** $x^2+4xy+y^2=1$ has $16-4=12>0$: a hyperbola.",
          "**Another.** $x^2+xy+y^2=1$ has $1-4<0$: an ellipse.",
          "**Degenerate.** $x^2-y^2=0$ is two crossing lines.",
        ],
        mistakes: [
          "Ignoring the $xy$ term when classifying.",
          "Forgetting degenerate cases such as a point or crossing lines.",
          "Thinking eccentricity $1$ is an ellipse.",
        ],
        formulas: [
          "discriminant $B^2-4AC$: $<0$ ellipse, $=0$ parabola, $>0$ hyperbola",
          "eccentricity: $0$ circle, $<1$ ellipse, $1$ parabola, $>1$ hyperbola",
          "$xy=k$ is a hyperbola",
        ],
      },
      quiz: [
        mc("Basics", "The circle $(x-3)^2+(y+2)^2=25$ has center and radius", "$(3,-2)$ and $5$", ["$(-3,2)$ and $5$", "$(3,-2)$ and $25$", "$(3,2)$ and $5$"], "Signs flip inside the brackets."),
        mc("Basics", "An ellipse is the set of points whose distances to two foci", "add to a constant", ["differ by a constant", "are equal", "multiply to $1$"], "That is the definition."),
        mc("Key ideas", "For $\\frac{x^2}{25}+\\frac{y^2}9=1$ the foci are", "$(\\pm4,0)$", ["$(\\pm5,0)$", "$(\\pm3,0)$", "$(0,\\pm4)$"], "$c^2=25-9$."),
        mc("Key ideas", "The asymptotes of $\\frac{x^2}9-\\frac{y^2}{16}=1$ are", "$y=\\pm\\frac43x$", ["$y=\\pm\\frac34x$", "$y=\\pm\\frac{16}9x$", "$y=\\pm x$"], "$\\pm\\frac bax$."),
        mc("Worked examples", "The parabola $y^2=8x$ has focus", "$(2,0)$", ["$(8,0)$", "$(4,0)$", "$(0,2)$"], "$4p=8$."),
        mc("Worked examples", "$x^2+y^2-6x+4y-12=0$ has radius", "$5$", ["$25$", "$12$", "$\\sqrt{12}$"], "Complete the square."),
        mc("Worked examples", "$4x^2+9y^2=36$ is a(n)", "ellipse", ["hyperbola", "parabola", "circle"], "Same signs, different coefficients.", true),
        mc("Theory and proofs", "For a hyperbola the relation among $a$, $b$, $c$ is", "$c^2=a^2+b^2$", ["$c^2=a^2-b^2$", "$c=a+b$", "$c=ab$"], "Unlike the ellipse."),
        mc("Theory and proofs", "Eccentricity $e=1$ corresponds to a", "parabola", ["circle", "ellipse", "hyperbola"], "$e<1$ ellipse, $e>1$ hyperbola."),
        mc("Theory and proofs", "Hyperbola branches approach lines because for large $|x|$", "the $1$ is negligible so $y\\approx\\pm\\frac bax$", ["the curve becomes a circle", "$b=0$", "the foci vanish"], "Asymptotes.", true),
        mc("Common mistakes", "For an ellipse $c^2$ equals", "$a^2-b^2$", ["$a^2+b^2$", "$b^2-a^2$", "$ab$"], "Foci are inside."),
        mc("Common mistakes", "When completing the square for a circle you must", "add the same amounts to both sides", ["add only on the left", "subtract $r$", "square the radius twice"], "Keep the equation balanced."),
        mc("Common mistakes", "$x^2-y^2=4$ is a", "hyperbola", ["circle", "ellipse", "parabola"], "Opposite signs.", true),
        mc("Quick reference", "The area of $\\frac{x^2}{25}+\\frac{y^2}9=1$ is", "$15\\pi$", ["$34\\pi$", "$8\\pi$", "$225\\pi$"], "$\\pi ab$."),
        mc("Quick reference", "Earth's orbit has eccentricity about $0.017$, so it is nearly", "circular", ["parabolic", "hyperbolic", "a straight line"], "$e$ near $0$."),
      ],
    },
    {
      id: "complex-numbers-imaginary-unit-complex-plane-quadratics",
      subject: "Mathematics",
      stage: "High school",
      title: "Complex Numbers: First Look",
      keywords: ["complex numbers first look", "what is the imaginary unit i", "adding and multiplying complex numbers", "complex conjugate and division", "absolute value of a complex number", "the complex plane", "powers of i", "quadratics with negative discriminant", "complex roots of quadratic equations", "real and imaginary parts", "square root of negative one"],
      intro: [
        "No real number squares to $-1$, so we **invent** one: the **imaginary unit** $i$ with $i^2=-1$. A **complex number** is a number $a+bi$ with real numbers $a$ (the **real part**) and $b$ (the **imaginary part**). The real numbers are the complex numbers with $b=0$. This extension is exactly what makes every quadratic equation solvable.",
        "Complex numbers add and multiply like binomials with the extra rule $i^2=-1$. They also have a picture: $a+bi$ is the point $(a,b)$ in the **complex plane**, and its distance from the origin is the **absolute value** (modulus) $|a+bi|=\\sqrt{a^2+b^2}$.",
        "They are not a mathematical curiosity: alternating current, signal processing, quantum mechanics and fluid flow are written in complex numbers, because multiplication by $i$ is a rotation by a quarter turn.",
      ],
      key: [
        "**Add and subtract** real and imaginary parts separately: $(3+2i)+(1-4i)=4-2i$.",
        "**Multiply** like binomials and replace $i^2$ by $-1$: $(3+2i)(1-4i)=3-12i+2i-8i^2=11-10i$.",
        "**Conjugate:** $\\overline{a+bi}=a-bi$; $(a+bi)(a-bi)=a^2+b^2$ is real. **Divide** by multiplying top and bottom by the conjugate of the denominator: $\\frac{5+i}{2-i}=\\frac{(5+i)(2+i)}{5}=\\frac{9+7i}5$.",
        "**Modulus:** $|a+bi|=\\sqrt{a^2+b^2}$, so $|3+4i|=5$.",
        "**Powers of $i$ cycle with period $4$:** $i,\\,-1,\\,-i,\\,1$. Thus $i^{23}=i^{3}=-i$ since $23=4\\cdot5+3$.",
        "**Quadratics:** if the discriminant $b^2-4ac<0$ the roots are a conjugate pair: $x^2+2x+5=0$ gives $x=-1\\pm2i$.",
      ],
      theory: [
        "**Why we define $i^2=-1$.** The equation $x^2=-1$ has no real solution, just as $x+5=0$ had none among the natural numbers and $2x=1$ none among the integers. Each time we enlarged the number system so that more equations are solvable. Choosing a new symbol $i$ with $i^2=-1$ and demanding that the usual rules (commutative, associative, distributive) still hold produces exactly the numbers $a+bi$.",
        "**Why division uses the conjugate.** A denominator like $2-i$ cannot be simplified, but $(2-i)(2+i)=4-i^2=5$ is a real number. Multiplying top and bottom by $2+i$ is multiplying by $1$ and leaves a real denominator: $\\frac{5+i}{2-i}=\\frac{(5+i)(2+i)}{5}=\\frac{10+5i+2i+i^2}{5}=\\frac{9+7i}5$. This is the same trick as rationalizing a radical.",
        "**Why the roots come in conjugate pairs.** The quadratic formula gives $x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}$; if the discriminant is negative, $\\sqrt{b^2-4ac}=i\\sqrt{4ac-b^2}$, so the two roots are $\\frac{-b}{2a}\\pm\\frac{\\sqrt{4ac-b^2}}{2a}i$, mirror images across the real axis. Graphically the parabola never crosses the $x$-axis. By the **fundamental theorem of algebra** every degree-$n$ polynomial has exactly $n$ complex roots (counting repeats).",
        "**Multiplying by $i$ rotates.** $i\\cdot(a+bi)=-b+ai$, which turns the point $(a,b)$ a quarter turn counterclockwise to $(-b,a)$. Hence $i^2$ is a half turn ($-1$), $i^3$ three quarters and $i^4$ a full turn ($1$): the cycle of powers is rotation, and $|i|=1$ means rotation preserves length.",
      ],
      proofs: [
        "**Arithmetic.** $(3+2i)+(1-4i)=4-2i$; $(3+2i)-(1-4i)=2+6i$; $(3+2i)(1-4i)=3-12i+2i-8i^2=3-10i+8=11-10i$; $(1+i)^2=1+2i+i^2=2i$.",
        "**Division.** $\\frac{5+i}{2-i}$: multiply by $\\frac{2+i}{2+i}$: numerator $10+5i+2i+i^2=9+7i$, denominator $4+1=5$, so $\\frac95+\\frac75i$. Check: $\\left(\\frac{9+7i}5\\right)(2-i)=\\frac{18-9i+14i-7i^2}{5}=\\frac{25+5i}5=5+i$.",
        "**Modulus and conjugate.** $|3+4i|=\\sqrt{9+16}=5$; $(3+4i)(3-4i)=9+16=25=|3+4i|^2$. The distance between $1+2i$ and $4+6i$ is $|3+4i|=5$.",
        "**Powers of $i$.** $i^1=i$, $i^2=-1$, $i^3=-i$, $i^4=1$, then repeat. $i^{23}$: remainder of $23\\div4$ is $3$, so $-i$. And $i^{100}=1$ since $100$ is a multiple of $4$.",
        "**Complex roots.** $x^2+2x+5=0$: discriminant $4-20=-16$, so $x=\\frac{-2\\pm4i}2=-1\\pm2i$. Check: $(-1+2i)^2+2(-1+2i)+5=1-4i-4-2+4i+5=0$. And $x^2+9=0$ gives $x=\\pm3i$.",
        "**Rotation.** $i(3+2i)=3i+2i^2=-2+3i$: the point $(3,2)$ goes to $(-2,3)$, a quarter turn counterclockwise, with $|-2+3i|=\\sqrt{13}=|3+2i|$.",
      ],
      example: [
        "**Electricity.** Alternating-current circuits use complex impedance $Z=R+iX$ so that resistance and reactance combine like a single number.",
        "**Signals and images.** The Fourier transform writes a signal as a sum of rotating complex numbers $e^{i\\omega t}$.",
        "**Fractals.** The Mandelbrot set asks whether $z\\mapsto z^2+c$ stays bounded for complex $c$.",
      ],
      mistakes: [
        "Writing $\\sqrt{-1}\\cdot\\sqrt{-1}=\\sqrt{1}=1$: the product rule for roots needs non-negative numbers; $i\\cdot i=-1$.",
        "Forgetting $i^2=-1$ when multiplying, leaving an $i^2$ term.",
        "Dividing without multiplying by the conjugate, so an $i$ stays in the denominator.",
        "Taking $|a+bi|=a+b$ instead of $\\sqrt{a^2+b^2}$.",
        "Thinking complex roots mean the problem has no solution: it has two, just not on the real number line.",
      ],
      formulas: [
        "$i^2=-1$; $(a+bi)(c+di)=(ac-bd)+(ad+bc)i$",
        "$\\overline{a+bi}=a-bi$; $(a+bi)(a-bi)=a^2+b^2$",
        "$|a+bi|=\\sqrt{a^2+b^2}$",
        "powers of $i$: period $4$",
        "$x=\\frac{-b}{2a}\\pm\\frac{\\sqrt{4ac-b^2}}{2a}i$ when $b^2-4ac<0$",
      ],
      deep: {
        intro: [
          "**Polar form.** Writing $a+bi=r(\\cos\\theta+i\\sin\\theta)$ with $r=|a+bi|$ makes multiplication easy: moduli multiply and angles add. Euler's formula $e^{i\\theta}=\\cos\\theta+i\\sin\\theta$ then gives $e^{i\\pi}+1=0$, linking $e$, $i$, $\\pi$, $1$ and $0$.",
          "**De Moivre and roots of unity.** $(\\cos\\theta+i\\sin\\theta)^n=\\cos n\\theta+i\\sin n\\theta$. The solutions of $z^n=1$ are $n$ points equally spaced on the unit circle; for $n=4$ they are $1,i,-1,-i$.",
          "**Closed under everything.** The complex numbers are **algebraically closed**: every non-constant polynomial has a root in them. So no further extension is needed to solve polynomial equations, unlike the real numbers.",
        ],
        key: [
          "**Polar form:** moduli multiply, angles add.",
          "**Roots of unity** are equally spaced on the unit circle.",
          "**Algebraically closed:** no bigger field needed for polynomials.",
        ],
        example: [
          "**Polar product.** $i=1\\cdot e^{i\\pi/2}$, so $i\\cdot i=e^{i\\pi}=-1$.",
          "**Cube roots of $1$.** $1$, $-\\frac12\\pm\\frac{\\sqrt3}2i$.",
          "**Euler.** $e^{i\\pi}=-1$.",
        ],
        mistakes: [
          "Thinking angles multiply when complex numbers are multiplied: they add.",
          "Forgetting that $z^n=1$ has $n$ solutions, not $1$ or $2$.",
          "Believing complex numbers need further extension to solve polynomials.",
        ],
        formulas: [
          "$e^{i\\theta}=\\cos\\theta+i\\sin\\theta$",
          "$(re^{i\\alpha})(se^{i\\beta})=rse^{i(\\alpha+\\beta)}$",
          "$z^n=1$: $e^{2\\pi ik/n}$",
        ],
      },
      quiz: [
        mc("Basics", "$i^2$ equals", "$-1$", ["$1$", "$i$", "$-i$"], "The definition."),
        mc("Basics", "$(3+2i)+(1-4i)$ equals", "$4-2i$", ["$4+6i$", "$2+6i$", "$3-8i$"], "Add parts separately."),
        mc("Key ideas", "$(3+2i)(1-4i)$ equals", "$11-10i$", ["$3-8i$", "$-5-10i$", "$11+10i$"], "$-8i^2=+8$."),
        mc("Key ideas", "$|3+4i|$ equals", "$5$", ["$7$", "$25$", "$1$"], "$\\sqrt{9+16}$."),
        mc("Worked examples", "$\\frac{5+i}{2-i}$ equals", "$\\frac{9+7i}5$", ["$\\frac{5}{2}$", "$\\frac{9-7i}5$", "$3+i$"], "Multiply by the conjugate."),
        mc("Worked examples", "$i^{23}$ equals", "$-i$", ["$i$", "$1$", "$-1$"], "$23\\equiv3\\pmod4$."),
        mc("Worked examples", "The roots of $x^2+2x+5=0$ are", "$-1\\pm2i$", ["$1\\pm2i$", "$-1\\pm4i$", "none"], "Discriminant $-16$.", true),
        mc("Theory and proofs", "Multiplying by $i$ geometrically", "rotates by a quarter turn counterclockwise", ["reflects in the real axis", "doubles the length", "does nothing"], "$(a,b)\\to(-b,a)$."),
        mc("Theory and proofs", "A real quadratic with negative discriminant has roots that are", "a conjugate pair", ["both real", "both equal", "both purely real and different"], "Mirror images."),
        mc("Theory and proofs", "We divide by multiplying by the conjugate because", "$(a+bi)(a-bi)=a^2+b^2$ is real", ["conjugates are equal", "it doubles the number", "it removes $i$ from the numerator"], "Real denominator.", true),
        mc("Common mistakes", "$\\sqrt{-1}\\cdot\\sqrt{-1}$ is", "$-1$", ["$1$", "$0$", "$i^3$"], "$i\\cdot i$."),
        mc("Common mistakes", "$|a+bi|$ is NOT", "$a+b$", ["$\\sqrt{a^2+b^2}$", "the distance from the origin", "$\\sqrt{(a+bi)(a-bi)}$"], "It is a distance."),
        mc("Common mistakes", "A quadratic with no real roots", "still has two complex roots", ["has no roots", "has one root", "has infinitely many"], "Fundamental theorem of algebra.", true),
        mc("Quick reference", "$(1+i)^2$ equals", "$2i$", ["$2$", "$1+i^2$", "$2+2i$"], "$1+2i-1$."),
        mc("Quick reference", "$i^4$ equals", "$1$", ["$-1$", "$i$", "$0$"], "Full turn."),
      ],
    },
    {
      id: "systems-of-nonlinear-equations-substitution-elimination-intersections",
      subject: "Mathematics",
      stage: "High school",
      title: "Systems of Nonlinear Equations",
      keywords: ["systems of nonlinear equations", "solving a line and a parabola", "intersection of a circle and a line", "substitution and elimination for nonlinear systems", "number of solutions of a nonlinear system", "tangent line condition discriminant", "solving systems with quadratics", "where do two curves intersect", "nonlinear system word problems", "solving xy equals constant systems", "graphing to solve a system"],
      intro: [
        "A **system of equations** asks for the points that satisfy all the equations at once. When one or more of the equations is not a line (a parabola, circle, hyperbola, product $xy=k$), the system is **nonlinear**. Graphically, the solutions are the points where the curves **intersect**.",
        "Unlike linear systems, which have $0$, $1$ or infinitely many solutions, a nonlinear system can have several isolated solutions: a line can cross a parabola or a circle in $0$, $1$ or $2$ points. The count comes from the number of real roots of the quadratic that results after you combine the equations.",
        "The main tools are **substitution** (solve one equation for a variable and put it in the other) and **elimination** (add or subtract equations to cancel a term), followed by solving a quadratic and **checking** every candidate in both original equations.",
      ],
      key: [
        "**Line and parabola:** $y=x^2-1$ and $y=x+1$: $x^2-1=x+1$, $x^2-x-2=0$, $x=2$ or $-1$, giving $(2,3)$ and $(-1,0)$.",
        "**Line and circle:** $x^2+y^2=25$ and $y=x+1$: $x^2+(x+1)^2=25$, $x^2+x-12=0$, $x=3$ or $-4$: $(3,4)$ and $(-4,-3)$.",
        "**Elimination:** $x^2+y^2=13$ and $x^2-y^2=5$: adding gives $x^2=9$ and then $y^2=4$, so four solutions $(\\pm3,\\pm2)$.",
        "**Product and sum:** $xy=12$ and $x+y=7$: $x(7-x)=12$, $x^2-7x+12=0$, $x=3$ or $4$: $(3,4)$ and $(4,3)$.",
        "**Counting solutions:** substitute, get a quadratic, and use the discriminant: positive means $2$ intersections, zero means $1$ (tangent), negative means $0$.",
        "**Always check** in both original equations, especially after squaring or when pairing $x$ with $y$ values.",
      ],
      theory: [
        "**Why substitution works.** A solution is a pair $(x,y)$ satisfying both equations. If $y=x+1$ then any solution must have $y$ replaced by $x+1$ in the other equation, which turns two unknowns into one. Every solution of the system gives a solution of the resulting equation, and each root gives back a point by using $y=x+1$ again; that is why you must go back and find $y$ for each $x$.",
        "**Why the discriminant counts intersections.** Putting $y=2x+c$ into $x^2+y^2=5$ gives $5x^2+4cx+c^2-5=0$ with discriminant $16c^2-20(c^2-5)=100-4c^2$. It is positive for $|c|<5$ (the line cuts the circle twice), zero for $c=\\pm5$ (the line just touches the circle: **tangent**), and negative for $|c|>5$ (the line misses). So the tangent lines of slope $2$ are $y=2x\\pm5$.",
        "**Why elimination can give extra pairs.** From $x^2=9$ and $y^2=4$ we get $x=\\pm3$ and $y=\\pm2$, which pairs up in four ways. For $x^2+y^2=13$ and $x^2-y^2=5$ all four pairs work since only $x^2$ and $y^2$ appear. For $xy=12$ the signs are linked: $(3,4)$ works but $(3,-4)$ does not, so one must substitute back.",
        "**Graphing as a check and as an estimate.** Sketching the curves shows how many intersections to expect and approximately where; a calculator can find intersections when algebra is hard. But exact answers come from algebra, and the graph protects against a lost solution (for example forgetting the negative square root).",
      ],
      proofs: [
        "**Parabola and line.** $y=x^2-1$ and $y=x+1$: $x^2-1=x+1\\Rightarrow x^2-x-2=0\\Rightarrow(x-2)(x+1)=0$. Then $x=2$: $y=3$; $x=-1$: $y=0$. Check $(2,3)$: $4-1=3$ and $2+1=3$; check $(-1,0)$: $1-1=0$ and $-1+1=0$.",
        "**Circle and line.** $x^2+(x+1)^2=25$ gives $2x^2+2x-24=0$, so $x^2+x-12=0=(x+4)(x-3)$. Points $(3,4)$ and $(-4,-3)$; check $9+16=25$ and $16+9=25$; and $y=x+1$ gives $4=3+1$ and $-3=-4+1$.",
        "**Elimination.** $x^2+y^2=13$ and $x^2-y^2=5$: adding, $2x^2=18$, $x^2=9$; subtracting, $2y^2=8$, $y^2=4$. All four points $(3,2),(3,-2),(-3,2),(-3,-2)$ satisfy both equations.",
        "**Product and sum.** $xy=12$, $x+y=7$: $y=7-x$, $x(7-x)=12$, $x^2-7x+12=0$, $(x-3)(x-4)=0$. The solutions are $(3,4)$ and $(4,3)$, and indeed $3\\cdot4=12$, $3+4=7$.",
        "**Tangent line.** Find $c$ so that $y=2x+c$ touches $x^2+y^2=5$: $5x^2+4cx+c^2-5=0$ has one root when the discriminant $100-4c^2=0$, i.e. $c=\\pm5$. For $c=5$ the touching point is $x=-\\frac{4c}{10}=-2$, $y=1$; check $4+1=5$.",
        "**A word problem.** A rectangle has perimeter $14$ and area $12$: $x+y=7$ and $xy=12$, so the sides are $3$ and $4$. A rectangle with diagonal $5$ and area $12$: $x^2+y^2=25$ and $xy=12$ gives $(x+y)^2=25+24=49$, $x+y=7$ and the sides are again $3$ and $4$.",
      ],
      example: [
        "**Break-even.** Cost $C=200+3x$ and revenue $R=-x^2+40x$ meet where $-x^2+37x-200=0$; that is where profit changes sign.",
        "**Projectiles.** A thrown ball $y=-x^2+4x$ and a sloping hill $y=\\frac12x$ intersect where the ball lands on the hill.",
        "**Navigation and design.** Locating a point from two distance measurements means intersecting two circles.",
      ],
      mistakes: [
        "Finding the $x$ values and stopping, without computing the matching $y$ values.",
        "Pairing every $x$ with every $y$ when the equations link them (as with $xy=12$).",
        "Dividing by a variable and losing the solution where it is zero.",
        "Skipping the check, and keeping extraneous solutions.",
        "Assuming a nonlinear system has at most one solution like a linear one.",
      ],
      formulas: [
        "substitute $y=f(x)$ into the other equation",
        "discriminant $b^2-4ac$: $>0$ two, $=0$ one (tangent), $<0$ none",
        "$(x+y)^2=x^2+y^2+2xy$",
        "line meets circle/parabola in at most $2$ points",
        "check all solutions in both equations",
      ],
      deep: {
        intro: [
          "**Bézout's theorem.** Two plane curves of degrees $m$ and $n$ with no common component meet in at most $mn$ points (exactly $mn$ when counting complex points, points at infinity and multiplicity). A line and a conic ($1\\cdot2$) meet in $2$ points; two conics ($2\\cdot2$) in up to $4$, as in $(\\pm3,\\pm2)$.",
          "**Numerical methods.** When algebra fails, Newton's method for systems repeatedly replaces the curves by their tangent lines (a linear system) and solves that; it converges fast near a solution. It is how computers solve large nonlinear systems.",
          "**Resultants and elimination.** In general one eliminates a variable using the **resultant**, a determinant that vanishes exactly when two polynomials share a root. For $y=x+1$ and $x^2+y^2=25$ it reduces to $2x^2+2x-24=0$.",
        ],
        key: [
          "**Bézout:** at most $mn$ intersections.",
          "**Newton for systems** linearizes at each step.",
          "**Resultants** eliminate a variable systematically.",
        ],
        example: [
          "**Two conics.** Up to $4$ intersection points.",
          "**Complex points.** $x^2+y^2=1$ and $y=2$ meet at $x=\\pm i\\sqrt3$, not on the real graph.",
          "**Tangency.** A double root counts twice.",
        ],
        mistakes: [
          "Expecting $mn$ real intersections: some may be complex or tangent.",
          "Ignoring multiplicity at tangent points.",
          "Applying Newton's method from a starting point far from any solution.",
        ],
        formulas: [
          "Bézout: $\\le mn$ intersections",
          "Newton: $\\mathbf x_{k+1}=\\mathbf x_k-J^{-1}\\mathbf F$",
          "resultant vanishes iff a common root",
        ],
      },
      quiz: [
        mc("Basics", "The line $y=x+1$ and the parabola $y=x^2-1$ intersect at", "$(2,3)$ and $(-1,0)$", ["$(2,3)$ only", "$(1,2)$ and $(-1,0)$", "no points"], "$x^2-x-2=0$."),
        mc("Basics", "Graphically the solutions of a system are", "the intersection points of the curves", ["the $y$-intercepts", "the vertices", "the slopes"], "Both equations hold there."),
        mc("Key ideas", "$x^2+y^2=25$ and $y=x+1$ intersect at", "$(3,4)$ and $(-4,-3)$", ["$(3,4)$ only", "$(4,3)$ and $(-3,-4)$", "$(5,0)$ and $(0,5)$"], "$x^2+x-12=0$."),
        mc("Key ideas", "$xy=12$ and $x+y=7$ have solutions", "$(3,4)$ and $(4,3)$", ["$(3,4)$ only", "$(6,1)$ and $(1,6)$", "$(2,5)$ and $(5,2)$"], "$x^2-7x+12=0$."),
        mc("Worked examples", "$x^2+y^2=13$ and $x^2-y^2=5$ have how many solutions?", "$4$", ["$2$", "$1$", "$8$"], "$(\\pm3,\\pm2)$."),
        mc("Worked examples", "The line $y=2x+c$ is tangent to $x^2+y^2=5$ when $c$ is", "$\\pm5$", ["$\\pm\\sqrt5$", "$0$", "$\\pm10$"], "Discriminant $100-4c^2=0$."),
        mc("Worked examples", "A rectangle with perimeter $14$ and area $12$ has sides", "$3$ and $4$", ["$2$ and $5$", "$1$ and $6$", "$3.5$ and $3.5$"], "$x+y=7$, $xy=12$.", true),
        mc("Theory and proofs", "A line can meet a circle in at most", "$2$ points", ["$1$ point", "$3$ points", "$4$ points"], "A quadratic has at most $2$ roots."),
        mc("Theory and proofs", "A negative discriminant after substitution means", "the curves do not intersect (in the real plane)", ["tangent curves", "two intersections", "infinitely many intersections"], "No real roots."),
        mc("Theory and proofs", "After finding $x$ values you must also", "find the matching $y$ values and check", ["stop", "square them", "average them"], "Solutions are pairs.", true),
        mc("Common mistakes", "For $xy=12$ and $x+y=7$, the pair $(3,-4)$", "is not a solution", ["is a solution", "satisfies $xy=12$ only", "satisfies $x+y=7$ only"], "$3\\cdot(-4)=-12$."),
        mc("Common mistakes", "A nonlinear system can have", "several isolated solutions", ["only $0$, $1$ or infinitely many", "exactly one", "never more than two"], "Unlike linear systems."),
        mc("Common mistakes", "Skipping the check can leave", "extraneous or mismatched solutions", ["no problems", "too few solutions only", "complex numbers"], "Always verify.", true),
        mc("Quick reference", "Two conics can meet in up to", "$4$ points", ["$2$ points", "$3$ points", "$8$ points"], "Bézout: $2\\cdot2$."),
        mc("Quick reference", "Discriminant $=0$ after substitution means", "tangent (one intersection)", ["two intersections", "no intersection", "a vertical line"], "A double root."),
      ],
    },
  );

  // ---- Conics: ellipse with foci; hyperbola with asymptotes. ----
  const ell = (() => {
    const cx = 240; const cy = 100; const s = 20; // 1 unit = 20 px: a=5, b=3, c=4
    let inner = text(240, 14, "x^2/25 + y^2/9 = 1:  distances to the foci add to 10", label("fg-ta", "middle", 12));
    inner += line(cx - 120, cy, cx + 120, cy, "fg-axis") + line(cx, cy - 70, cx, cy + 70, "fg-axis");
    inner += `<ellipse cx="${cx}" cy="${cy}" rx="${5 * s}" ry="${3 * s}" class="fg-a"/>`;
    inner += circle(cx - 4 * s, cy, 4, "fg-fill-b") + circle(cx + 4 * s, cy, 4, "fg-fill-b");
    inner += text(cx - 4 * s, cy + 18, "F1 (-4,0)", label("fg-tb", "middle", 11)) + text(cx + 4 * s, cy + 18, "F2 (4,0)", label("fg-tb", "middle", 11));
    inner += circle(cx + 4 * s, cy - 1.8 * s, 4, "fg-fill-c") + line(cx - 4 * s, cy, cx + 4 * s, cy - 1.8 * s, "fg-c") + line(cx + 4 * s, cy, cx + 4 * s, cy - 1.8 * s, "fg-c");
    inner += text(cx + 4 * s + 8, cy - 1.8 * s - 8, "(4, 1.8)", label("fg-tc", "start", 11));
    inner += text(240, 192, "1.8 + 8.2 = 10 = 2a    c^2 = a^2 - b^2 = 16    e = 0.8", label("fg-t", "middle", 11));
    return FG.svg(inner, "An ellipse with semi-axes 5 and 3 and foci at plus and minus 4 on the horizontal axis; the point (4, 1.8) is 1.8 from one focus and 8.2 from the other, summing to 10", { w: 480, h: 204 });
  })();
  const hyp = (() => {
    const cx = 240; const cy = 100; const s = 14; let inner = text(240, 14, "x^2/9 - y^2/16 = 1:  asymptotes y = +-(4/3) x", label("fg-ta", "middle", 12));
    inner += line(cx - 200, cy, cx + 200, cy, "fg-axis") + line(cx, cy - 80, cx, cy + 80, "fg-axis");
    inner += line(cx - 60, cy + 80, cx + 60, cy - 80, "fg-b", true) + line(cx - 60, cy - 80, cx + 60, cy + 80, "fg-b", true);
    let r = ""; let l = "";
    for (let t = -0.95; t <= 0.95; t += 0.1) { const x = 3 / Math.cos(t); const y = 4 * Math.tan(t); r += (r ? " L" : "M") + (cx + x * s).toFixed(1) + "," + (cy - y * s).toFixed(1); l += (l ? " L" : "M") + (cx - x * s).toFixed(1) + "," + (cy - y * s).toFixed(1); }
    inner += FG.path(r, "fg-a") + FG.path(l, "fg-a");
    inner += circle(cx + 5 * s, cy, 4, "fg-fill-b") + circle(cx - 5 * s, cy, 4, "fg-fill-b") + text(cx + 5 * s + 4, cy + 16, "(5,0)", label("fg-tb", "start", 11)) + text(cx - 5 * s - 4, cy + 16, "(-5,0)", label("fg-tb", "end", 11));
    inner += text(cx + 3 * s, cy - 8, "(3,0)", label("fg-t", "middle", 10));
    inner += text(240, 192, "a = 3, b = 4, c^2 = a^2 + b^2 = 25: foci (+-5, 0)", label("fg-t", "middle", 11));
    return FG.svg(inner, "A hyperbola with vertices at plus and minus 3, foci at plus and minus 5 and dashed asymptotes y equals plus and minus four thirds x", { w: 480, h: 204 });
  })();
  FIGURES["conic-sections-circle-parabola-ellipse-hyperbola"] = [
    { section: "Key ideas", caption: "An ellipse: the distances to the two foci always add to 2a.", svg: ell },
    { section: "Worked examples", caption: "A hyperbola hugs its asymptotes; c squared is a squared plus b squared.", svg: hyp },
  ];

  // ---- Complex numbers: the plane; powers of i. ----
  const plane = (() => {
    const ox = 140; const oy = 140; const s = 22;
    let inner = text(240, 14, "complex plane: 3 + 4i has modulus 5", label("fg-ta", "middle", 13));
    inner += arrow(ox - 20, oy, ox + 140, oy, "fg-axis") + arrow(ox, oy + 20, ox, oy - 100, "fg-axis") + text(ox + 144, oy + 4, "real", label("fg-tm", "start", 10)) + text(ox + 6, oy - 100, "imaginary", label("fg-tm", "start", 10));
    inner += line(ox, oy, ox + 3 * s, oy - 4 * s, "fg-a") + line(ox + 3 * s, oy, ox + 3 * s, oy - 4 * s, "fg-ink", true) + line(ox, oy, ox + 3 * s, oy, "fg-ink");
    inner += circle(ox + 3 * s, oy - 4 * s, 5, "fg-fill-b") + text(ox + 3 * s + 10, oy - 4 * s + 4, "3 + 4i", label("fg-tb", "start", 12));
    inner += text(ox + 1.5 * s, oy + 16, "3", label("fg-t", "middle", 11)) + text(ox + 3 * s + 10, oy - 2 * s, "4", label("fg-t", "start", 11)) + text(ox + 1.2 * s - 12, oy - 2.4 * s, "5", label("fg-ta", "middle", 12));
    inner += circle(ox + 3 * s, oy + 4 * s, 5, "fg-fill-c") + line(ox + 3 * s, oy, ox + 3 * s, oy + 4 * s, "fg-c", true) + text(ox + 3 * s + 10, oy + 4 * s + 4, "conjugate 3 - 4i", label("fg-tc", "start", 11));
    inner += text(380, 60, "|a + bi| = sqrt(a^2 + b^2)", label("fg-t", "middle", 11));
    return FG.svg(inner, "The complex plane with the point 3 plus 4i at distance 5 from the origin and its conjugate 3 minus 4i reflected across the real axis", { w: 480, h: 236 });
  })();
  const pw = (() => {
    const cx = 130; const cy = 100; const R = 62; let inner = text(240, 14, "powers of i rotate by a quarter turn", label("fg-ta", "middle", 13));
    inner += circle(cx, cy, R, "fg-a");
    [["1 = i^0", 1, 0], ["i", 0, 1], ["-1 = i^2", -1, 0], ["-i = i^3", 0, -1]].forEach(([t, dx, dy], k) => { inner += circle(cx + dx * R, cy - dy * R, 5, "fg-fill-b") + text(cx + dx * (R + 12) + (dx > 0 ? 0 : dx < 0 ? 0 : 0), cy - dy * (R + 14) + 4, t, label("fg-t", dx > 0 ? "start" : dx < 0 ? "end" : "middle", 11)); });
    inner += text(330, 66, "i^1 = i,  i^2 = -1", label("fg-t", "start", 12)) + text(330, 90, "i^3 = -i,  i^4 = 1", label("fg-t", "start", 12)) + text(330, 120, "i^23 = i^3 = -i", label("fg-tc", "start", 13)) + text(330, 142, "(23 = 4 x 5 + 3)", label("fg-tm", "start", 11));
    return FG.svg(inner, "The unit circle with the points 1, i, minus 1 and minus i marking the cycle of powers of i, and the example that i to the 23rd power equals minus i", { w: 480, h: 200 });
  })();
  FIGURES["complex-numbers-imaginary-unit-complex-plane-quadratics"] = [
    { section: "Key ideas", caption: "A complex number is a point; its modulus is its distance from 0.", svg: plane },
    { section: "Worked examples", caption: "Powers of i cycle through four values.", svg: pw },
  ];

  // ---- Nonlinear systems: line and parabola; line and circle. ----
  const lp = (() => {
    const ox = 240; const oy = 120; const s = 28; let inner = text(240, 14, "y = x^2 - 1 and y = x + 1 meet at (2, 3) and (-1, 0)", label("fg-ta", "middle", 12));
    inner += line(ox - 150, oy, ox + 150, oy, "fg-axis") + line(ox, oy - 100, ox, oy + 40, "fg-axis");
    let d = ""; for (let x = -2; x <= 2.4; x += 0.1) d += (d ? " L" : "M") + (ox + x * s).toFixed(1) + "," + (oy - (x * x - 1) * s).toFixed(1);
    inner += FG.path(d, "fg-a") + line(ox - 2.2 * s, oy - (-1.2) * s, ox + 2.4 * s, oy - 3.4 * s, "fg-b");
    inner += circle(ox + 2 * s, oy - 3 * s, 5, "fg-fill-c") + text(ox + 2 * s + 8, oy - 3 * s + 14, "(2, 3)", label("fg-tc", "start", 11)) + circle(ox - s, oy, 5, "fg-fill-c") + text(ox - s - 6, oy - 10, "(-1, 0)", label("fg-tc", "end", 11));
    inner += text(240, 196, "x^2 - 1 = x + 1  ->  x^2 - x - 2 = 0  ->  x = 2 or -1", label("fg-t", "middle", 11));
    return FG.svg(inner, "A parabola y equals x squared minus 1 and the line y equals x plus 1 crossing at the points (2, 3) and (minus 1, 0)", { w: 480, h: 208 });
  })();
  const lc = (() => {
    const ox = 240; const oy = 100; const s = 16; let inner = text(240, 14, "x^2 + y^2 = 25 and y = x + 1", label("fg-ta", "middle", 13));
    inner += line(ox - 100, oy, ox + 100, oy, "fg-axis") + line(ox, oy - 90, ox, oy + 90, "fg-axis");
    inner += circle(ox, oy, 5 * s, "fg-a") + line(ox - 5 * s, oy + 4 * s, ox + 4.5 * s, oy - 5.5 * s, "fg-b");
    inner += circle(ox + 3 * s, oy - 4 * s, 5, "fg-fill-c") + text(ox + 3 * s + 8, oy - 4 * s - 2, "(3, 4)", label("fg-tc", "start", 11)) + circle(ox - 4 * s, oy + 3 * s, 5, "fg-fill-c") + text(ox - 4 * s - 8, oy + 3 * s + 16, "(-4, -3)", label("fg-tc", "end", 11));
    inner += text(400, 60, "x^2 + (x+1)^2 = 25", label("fg-t", "middle", 11)) + text(400, 80, "x^2 + x - 12 = 0", label("fg-t", "middle", 11)) + text(400, 100, "x = 3 or -4", label("fg-tc", "middle", 12));
    inner += text(400, 130, "discriminant > 0:", label("fg-tm", "middle", 11)) + text(400, 146, "two crossings", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A circle of radius 5 and the line y equals x plus 1 crossing at (3, 4) and (minus 4, minus 3), with the algebra that gives x equals 3 or minus 4", { w: 480, h: 210 });
  })();
  FIGURES["systems-of-nonlinear-equations-substitution-elimination-intersections"] = [
    { section: "Key ideas", caption: "Solutions are where the curves cross.", svg: lp },
    { section: "Worked examples", caption: "A line meets a circle in two points when the discriminant is positive.", svg: lc },
  ];
})();
