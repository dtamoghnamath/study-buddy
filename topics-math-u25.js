// Built-in topics (Mathematics, undergraduate, Complex analysis, part 1): analytic functions and the Cauchy-Riemann
// equations; contour integrals and Cauchy's theorem.
(() => {
  const { text, line, arrow, circle, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const trace = (fx, fy, a, b, P, steps = 60) => {
    let d = "";
    for (let i = 0; i <= steps; i++) {
      const t = a + ((b - a) * i) / steps;
      const [px, py] = P(fx(t), fy(t));
      d += `${i ? "L" : "M"}${px.toFixed(1)},${py.toFixed(1)}`;
    }
    return d;
  };

  TOPICS.push(
    {
      id: "analytic-functions-cauchy-riemann-equations-harmonic-conjugates-complex-exponential-logarithm",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Analytic Functions: Cauchy-Riemann Equations, Harmonic Conjugates, Exponential and Logarithm",
      keywords: ["complex analysis", "complex logarithm", "complex exponential", "mobius transformation", "cauchy riemann equations", "holomorphic function", "complex differentiability", "analytic function", "check if a function is analytic", "harmonic conjugate", "complex exponential function", "complex logarithm and branch cut", "conformal map", "complex derivative", "entire function"],
      intro: [
        "In real calculus a function is differentiable if the difference quotient has a limit as $h\\to0$ along a line. In **complex analysis** $h$ is a complex number that may approach $0$ from every direction in the plane, and requiring the limit to be the same in all directions is a far stronger condition. Functions that satisfy it on an open set are called **analytic** (or **holomorphic**).",
        "The payoff is remarkable: an analytic function is automatically infinitely differentiable, equals its Taylor series, has real and imaginary parts that solve Laplace's equation, and preserves angles. All of this follows from one pair of equations, the **Cauchy-Riemann equations**.",
        "This guide derives those equations, uses them to test functions, finds harmonic conjugates, introduces the complex exponential and logarithm, and explains conformal (angle-preserving) maps.",
      ],
      key: [
        "**The complex derivative.** $f'(z)=\\lim_{h\\to0}\\frac{f(z+h)-f(z)}h$, where $h\\to0$ in the complex plane. The limit must be the same however $h$ approaches $0$.",
        "**Cauchy-Riemann equations.** Write $f=u+iv$ with $z=x+iy$. If $f$ is complex differentiable, then $u_x=v_y$ and $u_y=-v_x$, and $f'=u_x+iv_x$. Conversely, if $u,v$ have continuous partial derivatives satisfying these equations, $f$ is analytic.",
        "**An example.** $f(z)=z^2$: $u=x^2-y^2$, $v=2xy$. Then $u_x=2x=v_y$ and $u_y=-2y=-v_x$, and $f'=2x+2iy=2z$. At $z=1+i$ the derivative is $2+2i$.",
        "**Non-examples.** $f(z)=\\bar z$ has $u=x$, $v=-y$, so $u_x=1\\ne-1=v_y$: it is nowhere analytic. $f(z)=|z|^2$ has $u=x^2+y^2$, $v=0$, and the equations $2x=0$, $2y=0$ hold only at $z=0$, so it is differentiable at one point but analytic nowhere.",
        "**Entire functions.** Polynomials, $e^z=e^x(\\cos y+i\\sin y)$, $\\sin z=\\sin x\\cosh y+i\\cos x\\sinh y$ and $\\cos z$ are analytic everywhere. Rational functions are analytic except where the denominator is zero.",
        "**Harmonic conjugates.** The real and imaginary parts of an analytic function satisfy $u_{xx}+u_{yy}=0$. Given $u$, a function $v$ with $f=u+iv$ analytic is its harmonic conjugate: for $u=x^2-y^2$, $v=2xy$ ($f=z^2$); for $u=e^x\\cos y$, $v=e^x\\sin y$ ($f=e^z$); for $u=x^3-3xy^2$, $v=3x^2y-y^3$ ($f=z^3$).",
        "**The complex logarithm.** $\\operatorname{Log}z=\\ln|z|+i\\operatorname{Arg}z$ with $-\\pi<\\operatorname{Arg}z\\le\\pi$, so $\\operatorname{Log}(1+i)=\\ln\\sqrt2+\\frac{i\\pi}4\\approx0.3466+0.7854i$ and $\\operatorname{Log}(-1)=i\\pi$. The full logarithm is multivalued: $\\log z=\\operatorname{Log}z+2\\pi ik$. The principal branch is analytic off the negative real axis (the branch cut), with derivative $\\frac1z$.",
        "**Conformal maps.** If $f'(z_0)\\ne0$, then $f$ preserves angles at $z_0$: it rotates by $\\arg f'(z_0)$ and scales by $|f'(z_0)|$. The map $z^2$ sends the lines $x=c$ and $y=c$ to perpendicular families of parabolas, but at $z=0$, where $f'=0$, angles are doubled.",
      ],
      theory: [
        "**Deriving Cauchy-Riemann.** Let $h$ approach $0$ along the real axis: $f'=\\frac{\\partial f}{\\partial x}=u_x+iv_x$. Along the imaginary axis, $h=ik$: $f'=\\frac1i\\frac{\\partial f}{\\partial y}=v_y-iu_y$. The two limits must agree, so $u_x=v_y$ and $v_x=-u_y$.",
        "**Why analyticity is so strong.** A real differentiable function can be differentiable once and no more. An analytic function turns out (by Cauchy's integral formula, next guide) to have derivatives of all orders and a convergent power series. Checking the Cauchy-Riemann equations on an open set therefore gives a great deal of information.",
        "**Why the parts are harmonic.** From $u_x=v_y$ differentiate in $x$: $u_{xx}=v_{yx}$; from $u_y=-v_x$ differentiate in $y$: $u_{yy}=-v_{xy}$. Adding, and using equality of mixed partials, $u_{xx}+u_{yy}=0$. The level curves of $u$ and $v$ cross at right angles, because $\\nabla u\\cdot\\nabla v=u_xv_x+u_yv_y=-u_xu_y+u_yu_x=0$.",
        "**Why the logarithm has a branch cut.** The argument of $z$ increases by $2\\pi$ each time you circle the origin, so no continuous single-valued choice of $\\arg z$ exists on a region that encloses $0$. Cutting the plane along a ray from $0$ removes the loops and leaves a branch.",
      ],
      proofs: [
        "**$z^2$ is analytic.** $u_x=2x$, $v_y=2x$, $u_y=-2y$, $v_x=2y$: both equations hold at every point. The difference quotient is $\\frac{(z+h)^2-z^2}h=2z+h\\to2z$.",
        "**$\\bar z$ fails.** Along the real axis, $\\frac{\\overline{z+h}-\\bar z}h=\\frac{\\bar h}h=1$. Along the imaginary axis, $h=ik$ gives $\\frac{-ik}{ik}=-1$. The two limits differ, so there is no derivative.",
        "**The exponential.** $e^z=e^x\\cos y+ie^x\\sin y$: $u_x=e^x\\cos y=v_y$ and $u_y=-e^x\\sin y=-v_x$. And $f'=u_x+iv_x=e^x\\cos y+ie^x\\sin y=e^z$.",
        "**A harmonic conjugate by integration.** For $u=x^3-3xy^2$: $v_y=u_x=3x^2-3y^2$ gives $v=3x^2y-y^3+g(x)$. Then $v_x=6xy+g'(x)$ must equal $-u_y=6xy$, so $g'=0$ and $v=3x^2y-y^3$, the imaginary part of $z^3$.",
        "**A logarithm value.** $|1+i|=\\sqrt2$ and $\\operatorname{Arg}(1+i)=\\frac\\pi4$, so $\\operatorname{Log}(1+i)=\\frac12\\ln2+\\frac{i\\pi}4$. Also $e^{\\operatorname{Log}z}=z$, and $\\log(-1)=i\\pi+2\\pi ik$ for any integer $k$.",
        "**A conformal map.** At $z_0=1+i$, $f(z)=z^2$ has $f'(z_0)=2+2i$ with modulus $2\\sqrt2$ and argument $\\frac\\pi4$. Small shapes near $z_0$ are scaled by $2\\sqrt2$ and rotated by $45^\\circ$, with angles unchanged.",
      ],
      example: [
        "**Fluid flow and electrostatics.** In two dimensions, the potential and stream function of an ideal flow are harmonic conjugates; the real part is the velocity potential and the imaginary part the stream function, and analytic functions describe flow around obstacles.",
        "**Mapping and design.** Conformal maps transform a difficult region into a simple one (a disk or half-plane) while preserving angles, which is used to solve heat and potential problems and in aerodynamics.",
        "**Signals.** Frequency responses and transfer functions are analytic functions of a complex variable; their behaviour is read from where they fail to be analytic.",
      ],
      mistakes: [
        "Checking the Cauchy-Riemann equations only at one point and concluding analyticity. Analytic means complex differentiable on an open set.",
        "Writing the second equation as $u_y=v_x$ (a sign error). It is $u_y=-v_x$.",
        "Treating $x$ and $y$ as if the function depended on $z$ only, for example thinking $|z|^2=z^2$ or $\\bar z$ is a nice analytic function.",
        "Treating $\\log z$ as single-valued, and forgetting the $2\\pi ik$ ambiguity or the branch cut.",
        "Claiming conformality where $f'(z_0)=0$; angles are not preserved at a critical point.",
      ],
      formulas: [
        "$f'(z)=\\lim_{h\\to0}\\frac{f(z+h)-f(z)}h$",
        "$u_x=v_y,\\quad u_y=-v_x,\\quad f'=u_x+iv_x$",
        "$e^z=e^x(\\cos y+i\\sin y),\\quad\\operatorname{Log}z=\\ln|z|+i\\operatorname{Arg}z$",
        "$u_{xx}+u_{yy}=0=v_{xx}+v_{yy}$",
        "conformal: $f'(z_0)\\ne0$",
      ],
      deep: {
        intro: [
          "**Wirtinger derivatives.** Setting $\\frac\\partial{\\partial\\bar z}=\\frac12\\left(\\frac\\partial{\\partial x}+i\\frac\\partial{\\partial y}\\right)$, the Cauchy-Riemann equations say exactly $\\frac{\\partial f}{\\partial\\bar z}=0$: $f$ does not depend on $\\bar z$. For $f=\\bar z$ this derivative is $1$; for $f=z^2$ it is $0$.",
          "**Moebius transformations.** $w=\\frac{az+b}{cz+d}$ with $ad-bc\\ne0$ are analytic bijections of the extended plane that map circles and lines to circles and lines. The map $w=\\frac{z-i}{z+i}$ sends the upper half-plane onto the unit disk: $z=i\\mapsto0$, $z=0\\mapsto-1$, $z=1\\mapsto-i$.",
          "**The Riemann mapping theorem.** Any simply connected region of the plane other than the whole plane can be mapped conformally and one-to-one onto the unit disk. So every such region looks the same from the point of view of analytic functions.",
        ],
        key: [
          "**Wirtinger:** analytic iff $\\partial f/\\partial\\bar z=0$.",
          "**Moebius maps** send circles and lines to circles and lines.",
          "**Riemann mapping theorem:** every such region is a disk in disguise.",
        ],
        example: [
          "**Check.** $\\frac{\\partial}{\\partial\\bar z}(z^2+3z)=0$ but $\\frac{\\partial}{\\partial\\bar z}(z\\bar z)=z$.",
          "**Half-plane to disk.** $\\left|\\frac{1-i}{1+i}\\right|=1$, so $z=1$ on the real axis lands on the unit circle.",
          "**Why not the whole plane.** Liouville's theorem says a bounded entire function is constant, so no conformal map from $\\mathbb C$ onto the disk exists.",
        ],
        mistakes: [
          "Treating $z$ and $\\bar z$ as independent in the wrong place; the derivative rules need care.",
          "Forgetting the condition $ad-bc\\ne0$ for a Moebius map.",
          "Applying the Riemann mapping theorem to the whole plane.",
        ],
        formulas: [
          "$\\frac{\\partial f}{\\partial\\bar z}=\\frac12(f_x+if_y)=0$",
          "$w=\\frac{az+b}{cz+d}$, $ad-bc\\ne0$",
          "$w=\\frac{z-i}{z+i}$: upper half-plane $\\to$ disk",
        ],
      },
      quiz: [
        mc("Basics", "A function is analytic on an open set if it is", "complex differentiable at every point of the set", ["continuous", "real differentiable", "a polynomial"], "The limit exists and is independent of direction."),
        mc("Basics", "The Cauchy-Riemann equations for $f=u+iv$ are", "$u_x=v_y$ and $u_y=-v_x$", ["$u_x=v_x$ and $u_y=v_y$", "$u_x=-v_y$ and $u_y=v_x$", "$u=v$"], "Equal along the real and imaginary directions."),
        mc("Key ideas", "For $f(z)=z^2$ the real and imaginary parts are", "$x^2-y^2$ and $2xy$", ["$x^2+y^2$ and $0$", "$x^2$ and $y^2$", "$2x$ and $2y$"], "$(x+iy)^2$."),
        mc("Key ideas", "The function $f(z)=\\bar z$ is", "nowhere analytic", ["analytic everywhere", "analytic on the real axis", "analytic except at $0$"], "$u_x=1$ but $v_y=-1$."),
        mc("Worked examples", "The derivative of $z^2$ at $z=1+i$ is", "$2+2i$", ["$2$", "$2i$", "$1+i$"], "$f'=2z$."),
        mc("Worked examples", "A harmonic conjugate of $u=e^x\\cos y$ is", "$e^x\\sin y$", ["$e^x\\cos y$", "$-e^x\\sin y$", "$e^y\\sin x$"], "$f=e^z$."),
        mc("Worked examples", "$\\operatorname{Log}(1+i)$ equals", "$\\frac12\\ln2+\\frac{i\\pi}4$", ["$\\ln2+i\\pi$", "$\\frac{i\\pi}2$", "$\\ln\\sqrt2$"], "Modulus $\\sqrt2$, argument $\\frac\\pi4$.", true),
        mc("Theory and proofs", "The Cauchy-Riemann equations arise from comparing the derivative along", "the real and the imaginary directions", ["two parallel lines", "the circle $|z|=1$", "any single direction"], "The two limits must agree."),
        mc("Theory and proofs", "The real part $u$ of an analytic function satisfies", "$u_{xx}+u_{yy}=0$", ["$u_x=u_y$", "$u=0$", "$u_{xx}=u_{yy}$"], "It is harmonic."),
        mc("Theory and proofs", "The complex logarithm has a branch cut because", "the argument cannot be chosen continuously around the origin", ["$\\ln0$ is undefined only", "$z$ can be negative", "it is not a function of $x$ and $y$"], "It increases by $2\\pi$ per loop.", true),
        mc("Common mistakes", "The correct second Cauchy-Riemann equation is", "$u_y=-v_x$", ["$u_y=v_x$", "$u_y=v_y$", "$u_x=-v_x$"], "Mind the sign."),
        mc("Common mistakes", "$f(z)=|z|^2$ is complex differentiable", "only at $z=0$, so it is analytic nowhere", ["everywhere", "only on the real axis", "only on $|z|=1$"], "$2x=0$ and $2y=0$ only at the origin."),
        mc("Common mistakes", "A conformal map has $f'(z_0)$", "nonzero", ["zero", "real", "equal to $1$"], "Angles are preserved only where $f'\\ne0$.", true),
        mc("Quick reference", "$e^z$ equals", "$e^x(\\cos y+i\\sin y)$", ["$e^x\\cos y$", "$e^y(\\cos x+i\\sin x)$", "$\\cos y+i\\sin x$"], "Euler's formula."),
        mc("Quick reference", "$f'$ in terms of the real and imaginary parts is", "$u_x+iv_x$", ["$u_x-iv_x$", "$u_y+iv_y$", "$u_x+v_y$"], "Along the real direction."),
      ],
    },
    {
      id: "contour-integrals-cauchys-theorem-integral-formula-liouville-fundamental-theorem-algebra",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Contour Integrals: Cauchy's Theorem, the Integral Formula, Liouville and the Fundamental Theorem of Algebra",
      keywords: ["contour integration", "complex integration", "cauchys theorem", "contour integrals", "cauchy's integral formula", "cauchys integral formula", "cauchy's integral theorem", "integral of 1 over z around the unit circle", "liouville's theorem", "liouvilles theorem", "ml inequality for contour integrals", "path independence for analytic functions", "parametrizing a contour", "proof of the fundamental theorem of algebra", "mean value property for analytic functions", "deformation of contours"],
      intro: [
        "A **contour integral** adds up a complex function along a curve in the plane. It is defined by parametrizing the curve, and it looks like a line integral from multivariable calculus, but for analytic functions it has astonishing properties: the integral around a closed loop is zero, and the values of the function inside a loop are determined by its values on the loop.",
        "These results (Cauchy's theorem and Cauchy's integral formula) are the foundation of complex analysis. They imply that analytic functions have derivatives of all orders and power series, that a bounded entire function is constant (Liouville), and that every nonconstant polynomial has a root.",
        "This guide shows how to compute contour integrals, why the integral of $\\frac1z$ around the origin is $2\\pi i$, and how to use Cauchy's theorem and formula to evaluate integrals, ending with the proof of the fundamental theorem of algebra.",
      ],
      key: [
        "**Definition.** If the curve $C$ is parametrized by $z(t)$, $a\\le t\\le b$, then $\\int_Cf(z)\\,dz=\\int_a^bf(z(t))\\,z'(t)\\,dt$. For the circle $|z-a|=r$ traversed counterclockwise, $z=a+re^{it}$ and $dz=ire^{it}\\,dt$.",
        "**The basic integral.** $\\oint_{|z-a|=r}(z-a)^n\\,dz=2\\pi i$ if $n=-1$ and $0$ for every other integer $n$. For $n=-1$, $\\int_0^{2\\pi}\\frac{ire^{it}}{re^{it}}\\,dt=2\\pi i$.",
        "**Not analytic means not zero.** $\\oint_{|z|=1}\\bar z\\,dz=2\\pi i$ (on the circle $\\bar z=\\frac1z$), while $\\oint_{|z|=1}z^2\\,dz=0$.",
        "**Antiderivatives.** If $F'=f$ on a region, then $\\int_Cf\\,dz=F(\\text{end})-F(\\text{start})$ for any path in it. So $\\int_0^{1+i}z^2\\,dz=\\frac{(1+i)^3}3=\\frac{-2+2i}3$, whatever the path.",
        "**Cauchy's theorem.** If $f$ is analytic on a simply connected region containing the closed curve $C$, then $\\oint_Cf\\,dz=0$. Consequently a contour can be deformed without changing the integral, as long as it does not cross a singularity.",
        "**Cauchy's integral formula.** If $f$ is analytic inside and on a simple closed counterclockwise curve $C$ and $a$ is inside, $f(a)=\\frac1{2\\pi i}\\oint_C\\frac{f(z)}{z-a}\\,dz$, and $f^{(n)}(a)=\\frac{n!}{2\\pi i}\\oint_C\\frac{f(z)}{(z-a)^{n+1}}\\,dz$.",
        "**Using the formula.** $\\oint_{|z|=2}\\frac{e^z}{z-1}\\,dz=2\\pi ie\\approx17.08i$. $\\oint_{|z|=1}\\frac{\\cos z}z\\,dz=2\\pi i\\cos0=2\\pi i$. $\\oint_{|z|=1}\\frac{\\sin z}{z^2}\\,dz=2\\pi i\\cos0=2\\pi i$. $\\oint_{|z|=1}\\frac{e^z}{z^3}\\,dz=\\frac{2\\pi i}{2!}\\cdot1=\\pi i$.",
        "**The ML inequality.** $\\left|\\int_Cf\\,dz\\right|\\le M\\cdot L$, where $M$ bounds $|f|$ on $C$ and $L$ is the length of $C$. It shows large arcs contribute nothing in many integrals.",
        "**Liouville and the fundamental theorem of algebra.** A bounded entire function is constant. If a nonconstant polynomial $p$ had no root, $\\frac1p$ would be entire and bounded (it tends to $0$ at infinity), hence constant, a contradiction. So every nonconstant polynomial has a root in $\\mathbb C$.",
      ],
      theory: [
        "**Why the circle integral of $z^n$ vanishes.** For $n\\ne-1$, $z^n$ has the antiderivative $\\frac{z^{n+1}}{n+1}$, which is single valued, so the integral over a closed curve is $0$. For $n=-1$ the antiderivative would be $\\log z$, which gains $2\\pi i$ each time you go around the origin.",
        "**Why Cauchy's theorem holds.** Writing $\\oint f\\,dz=\\oint(u\\,dx-v\\,dy)+i\\oint(v\\,dx+u\\,dy)$ and applying Green's theorem to each part gives double integrals of $-v_x-u_y$ and $u_x-v_y$, both zero by the Cauchy-Riemann equations.",
        "**Why the integral formula follows.** Apply Cauchy's theorem to $\\frac{f(z)}{z-a}$ on the region between $C$ and a tiny circle around $a$: the integral over $C$ equals the integral over the tiny circle, which tends to $f(a)\\cdot2\\pi i$ as the radius shrinks. Differentiating under the integral gives all the derivatives, so analytic functions are infinitely differentiable.",
        "**Why Liouville holds.** The derivative formula and the ML inequality give $|f'(a)|\\le\\frac MR$ on a circle of radius $R$. If $f$ is entire and bounded by $M$, let $R\\to\\infty$: $f'(a)=0$ for every $a$, so $f$ is constant. A related fact is the mean value property: $f(a)$ is the average of $f$ over any circle around $a$.",
      ],
      proofs: [
        "**The circle integral.** With $z=e^{it}$, $dz=ie^{it}\\,dt$: $\\oint z^n\\,dz=\\int_0^{2\\pi}ie^{i(n+1)t}\\,dt$. For $n=-1$ this is $2\\pi i$. For $n\\ne-1$ it is $\\frac{e^{i(n+1)t}}{n+1}\\Big|_0^{2\\pi}=0$.",
        "**Why $\\bar z$ differs.** On $|z|=1$, $\\bar z=e^{-it}$, so $\\oint\\bar z\\,dz=\\int_0^{2\\pi}e^{-it}ie^{it}\\,dt=2\\pi i\\ne0$: $\\bar z$ is not analytic, and Cauchy's theorem does not apply.",
        "**Path independence.** $\\int_0^{1+i}z^2\\,dz=\\left[\\frac{z^3}3\\right]_0^{1+i}=\\frac{(1+i)^3}3=\\frac{(1+i)(2i)}3=\\frac{-2+2i}3$. A numerical integration along the straight line gives the same value.",
        "**Integral formula.** $f(z)=e^z$, $a=1$ inside $|z|=2$: $\\oint\\frac{e^z}{z-1}\\,dz=2\\pi if(1)=2\\pi ie=17.079i$. For the derivative version, $f=e^z$ and $n=2$ at $a=0$: $\\frac{2!}{2\\pi i}\\oint\\frac{e^z}{z^3}\\,dz=f''(0)=1$, so the integral is $\\frac{2\\pi i}{2}=\\pi i$.",
        "**Two poles inside.** $\\oint_{|z|=2}\\frac{dz}{z^2+1}$: write $\\frac1{z^2+1}=\\frac1{2i}\\left(\\frac1{z-i}-\\frac1{z+i}\\right)$, so the integral is $\\frac1{2i}(2\\pi i-2\\pi i)=0$.",
        "**The ML estimate.** On $|z|=R>1$, $\\left|\\frac1{z^2+1}\\right|\\le\\frac1{R^2-1}$, and the length of the circle is $2\\pi R$, so $\\left|\\oint\\frac{dz}{z^2+1}\\right|\\le\\frac{2\\pi R}{R^2-1}\\to0$. Together with the previous line this agrees with the exact value $0$.",
      ],
      example: [
        "**Evaluating hard integrals.** Contour integrals give exact values of real integrals that have no elementary antiderivative, using residues (the next guides).",
        "**Mean values in physics.** In electrostatics the potential at the centre of a charge-free circle equals its average on the circle, the real-variable shadow of Cauchy's formula.",
        "**Polynomial roots.** The fundamental theorem of algebra guarantees that every polynomial equation has a complex root, so every polynomial factors into linear factors over $\\mathbb C$.",
      ],
      mistakes: [
        "Forgetting the factor $z'(t)\\,dt$ when parametrizing a contour.",
        "Applying Cauchy's theorem when the function has a singularity inside the loop (as for $\\frac1z$ around $0$).",
        "Using the integral formula when the point $a$ is outside the curve; then the integral is $0$.",
        "Omitting $\\frac{n!}{2\\pi i}$ in the formula for derivatives, or using $(z-a)^n$ instead of $(z-a)^{n+1}$.",
        "Traversing a circle clockwise and forgetting that the sign of the answer flips.",
      ],
      formulas: [
        "$\\int_Cf\\,dz=\\int_a^bf(z(t))z'(t)\\,dt$",
        "$\\oint(z-a)^n\\,dz=2\\pi i\\,[n=-1]$",
        "$f(a)=\\frac1{2\\pi i}\\oint\\frac{f(z)}{z-a}\\,dz$; $f^{(n)}(a)=\\frac{n!}{2\\pi i}\\oint\\frac{f(z)}{(z-a)^{n+1}}\\,dz$",
        "$\\left|\\int_Cf\\right|\\le ML$",
        "Liouville: bounded entire $\\Rightarrow$ constant",
      ],
      deep: {
        intro: [
          "**Morera's theorem.** If $f$ is continuous and $\\oint f\\,dz=0$ for every closed triangle in a region, then $f$ is analytic. It is the converse of Cauchy's theorem and shows that uniform limits of analytic functions are analytic.",
          "**The identity theorem.** If two analytic functions agree on a set with a limit point in the region, they agree everywhere. For example, $\\sin^2z+\\cos^2z=1$ holds for all complex $z$ because it holds on the real line.",
          "**The maximum modulus principle.** A non-constant analytic function on a bounded region attains its maximum of $|f|$ on the boundary, never inside, a consequence of the mean value property.",
        ],
        key: [
          "**Morera:** zero triangle integrals imply analytic.",
          "**Identity theorem:** agreement on a set with a limit point forces equality.",
          "**Maximum modulus:** the maximum of $|f|$ is on the boundary.",
        ],
        example: [
          "**Extension.** $\\sin^2z+\\cos^2z=1$ extends from the real axis to $\\mathbb C$.",
          "**Maximum.** On $|z|\\le1$, $|z^2+1|$ is largest at $z=\\pm1$ on the boundary, where it equals $2$.",
          "**Limits.** A uniform limit of polynomials on a region is analytic there.",
        ],
        mistakes: [
          "Applying the identity theorem without a limit point in the region.",
          "Expecting a maximum of $|f|$ in the interior.",
          "Assuming continuity alone suffices for analyticity.",
        ],
        formulas: [
          "triangle integrals $=0\\Rightarrow f$ analytic (Morera)",
          "agree on a set with a limit point $\\Rightarrow f=g$",
          "$|f(a)|\\le\\max_{|z-a|=r}|f|$",
        ],
      },
      quiz: [
        mc("Basics", "$\\oint_{|z|=1}\\frac1z\\,dz$ equals", "$2\\pi i$", ["$0$", "$2\\pi$", "$\\pi i$"], "The basic integral."),
        mc("Basics", "Cauchy's theorem says that for $f$ analytic on a simply connected region,", "$\\oint_Cf\\,dz=0$ for every closed curve $C$ in it", ["$\\oint f\\,dz=2\\pi i$", "$f$ is constant", "$f$ is real"], "No singularities inside."),
        mc("Key ideas", "$\\oint_{|z|=1}z^2\\,dz$ equals", "$0$", ["$2\\pi i$", "$2\\pi$", "$1$"], "$z^2$ has an antiderivative."),
        mc("Key ideas", "$\\oint_{|z|=1}\\bar z\\,dz$ equals", "$2\\pi i$", ["$0$", "$-2\\pi i$", "$2\\pi$"], "$\\bar z=\\frac1z$ on the circle."),
        mc("Worked examples", "$\\oint_{|z|=2}\\frac{e^z}{z-1}\\,dz$ equals", "$2\\pi ie$", ["$2\\pi i$", "$e$", "$0$"], "Integral formula with $f(1)=e$."),
        mc("Worked examples", "$\\oint_{|z|=1}\\frac{e^z}{z^3}\\,dz$ equals", "$\\pi i$", ["$2\\pi i$", "$\\frac{\\pi i}3$", "$0$"], "$\\frac{2\\pi i}{2!}f''(0)$."),
        mc("Worked examples", "$\\int_0^{1+i}z^2\\,dz$ equals", "$\\frac{-2+2i}3$", ["$\\frac{2+2i}3$", "$2i$", "$\\frac{(1+i)^2}2$"], "$\\frac{(1+i)^3}{3}$.", true),
        mc("Theory and proofs", "Cauchy's theorem can be proved from the Cauchy-Riemann equations using", "Green's theorem", ["the mean value theorem", "induction", "Taylor's theorem"], "Both real double integrals vanish."),
        mc("Theory and proofs", "The ML inequality states $\\left|\\int_Cf\\,dz\\right|\\le$", "$M\\cdot L$", ["$M+L$", "$M/L$", "$L^2$"], "Maximum times length."),
        mc("Theory and proofs", "Liouville's theorem says a bounded entire function is", "constant", ["zero", "a polynomial of degree $1$", "periodic"], "Derivative estimates force $f'=0$.", true),
        mc("Common mistakes", "If the point $a$ lies outside the curve $C$, then $\\oint_C\\frac{f(z)}{z-a}\\,dz$ equals", "$0$", ["$2\\pi if(a)$", "$f(a)$", "$\\infty$"], "The integrand is analytic inside."),
        mc("Common mistakes", "For a clockwise circle the integral of $\\frac1z$ is", "$-2\\pi i$", ["$2\\pi i$", "$0$", "$2\\pi$"], "Reversing the direction flips the sign."),
        mc("Common mistakes", "In the derivative formula the denominator is", "$(z-a)^{n+1}$", ["$(z-a)^n$", "$(z-a)^{n-1}$", "$z^{n+1}$"], "Shifted by one."),
        mc("Quick reference", "$f^{(n)}(a)=$", "$\\frac{n!}{2\\pi i}\\oint\\frac{f(z)}{(z-a)^{n+1}}\\,dz$", ["$\\frac{1}{2\\pi i}\\oint\\frac{f(z)}{(z-a)^{n}}dz$", "$n!\\oint f\\,dz$", "$\\frac{2\\pi i}{n!}\\oint f\\,dz$"], "From differentiating the integral formula."),
        mc("Quick reference", "The fundamental theorem of algebra is proved by applying Liouville to", "$\\frac1{p(z)}$", ["$p(z)^2$", "$e^{p(z)}$", "$p'(z)$"], "If $p$ had no root, $\\frac1p$ would be a bounded entire function.", true),
      ],
    },
  );

  // ---- Analytic functions: the conformal picture of z^2; the Cauchy-Riemann test. ----
  const conformalSquare = (() => {
    const L = (x, y) => [60 + x * 30, 150 - y * 30]; const R = (u, v) => [330 + u * 12, 150 - v * 12];
    let inner = text(240, 14, "z^2 maps the grid to perpendicular parabolas", label("fg-ta", "middle", 12));
    inner += arrow(46, 150, 124, 150, "fg-axis") + arrow(60, 160, 60, 84, "fg-axis") + arrow(284, 150, 400, 150, "fg-axis") + arrow(330, 160, 330, 62, "fg-axis");
    [0.5, 1, 1.5].forEach((c) => {
      inner += line(...L(c, 0), ...L(c, 1.8), "fg-a") + line(...L(0, c), ...L(1.8, c), "fg-b");
      inner += FG.path(trace((y) => c * c - y * y, (y) => 2 * c * y, 0, 1.8, R, 40), "fg-a");
      inner += FG.path(trace((x) => x * x - c * c, (x) => 2 * c * x, 0, 1.8, R, 40), "fg-b");
    });
    inner += arrow(128, 112, 276, 112, "fg-ink") + text(202, 104, "w = z^2", label("fg-t", "middle", 12));
    inner += text(92, 172, "z-plane", label("fg-tm", "middle", 11)) + text(360, 172, "w-plane", label("fg-tm", "middle", 11));
    inner += text(430, 70, "blue: x = c", label("fg-ta", "middle", 10)) + text(430, 86, "orange: y = c", label("fg-tb", "middle", 10));
    return FG.svg(inner, "On the left, the vertical lines x equals 0.5, 1 and 1.5 in blue and horizontal lines y equals 0.5, 1 and 1.5 in orange in the z plane; on the right, their images under w equals z squared, two families of parabolas opening left and right that still cross at right angles, illustrating that the map is conformal", { w: 480, h: 176 });
  })();
  const crTest = (() => {
    let inner = text(240, 14, "the Cauchy-Riemann test", label("fg-ta", "middle", 12));
    inner += rect(16, 32, 220, 112, "fg-fill-c", 8);
    inner += text(126, 52, "f(z) = z^2", label("fg-tc", "middle", 13)) + text(126, 72, "u = x^2 - y^2,  v = 2xy", label("fg-t", "middle", 11)) + text(126, 92, "u_x = 2x = v_y", label("fg-tc", "middle", 12)) + text(126, 110, "u_y = -2y = -v_x", label("fg-tc", "middle", 12)) + text(126, 132, "analytic: f'(z) = 2z", label("fg-tc", "middle", 12));
    inner += rect(256, 32, 208, 112, "fg-fill-b", 8);
    inner += text(360, 52, "f(z) = conj(z)", label("fg-tb", "middle", 13)) + text(360, 72, "u = x,  v = -y", label("fg-t", "middle", 11)) + text(360, 92, "u_x = 1, but v_y = -1", label("fg-tb", "middle", 12)) + text(360, 110, "real direction: limit 1", label("fg-t", "middle", 11)) + text(360, 128, "imaginary direction: limit -1", label("fg-t", "middle", 11));
    inner += text(240, 164, "the limit must be the same from every direction", label("fg-tm", "middle", 11));
    return FG.svg(inner, "Two panels comparing functions: z squared has u equal x squared minus y squared and v equal 2 x y so the Cauchy-Riemann equations hold and f prime equals 2 z; the complex conjugate has u equal x and v equal minus y with u x equal 1 but v y equal minus 1, and the difference quotient has limit 1 in the real direction and minus 1 in the imaginary direction, so it is not differentiable", { w: 480, h: 176 });
  })();
  FIGURES["analytic-functions-cauchy-riemann-equations-harmonic-conjugates-complex-exponential-logarithm"] = [
    { section: "Key ideas", caption: "An analytic map with nonzero derivative preserves angles, so perpendicular lines stay perpendicular.", svg: conformalSquare },
    { section: "Worked examples", caption: "The Cauchy-Riemann equations separate z squared (analytic) from the conjugate (not).", svg: crTest },
  ];

  // ---- Contour integrals: the unit circle around a pole; the integral formula. ----
  const circleAroundPole = (() => {
    const ox = 120; const oy = 96; const r = 52;
    let inner = text(240, 14, "the integral of 1/z around the origin is 2 pi i", label("fg-ta", "middle", 12));
    inner += arrow(ox - 78, oy, ox + 78, oy, "fg-axis") + arrow(ox, oy + 66, ox, oy - 70, "fg-axis");
    inner += circle(ox, oy, r, "fg-a");
    inner += arrow(ox + 6, oy - r, ox - 8, oy - r, "fg-a");
    inner += circle(ox, oy, 4, "fg-solid-b") + text(ox + 8, oy + 16, "pole at 0", label("fg-tb", "start", 10));
    inner += circle(ox + 108, oy - 30, 16, "fg-c");
    inner += text(ox + 108, oy + 8, "loop avoiding the pole", label("fg-tc", "middle", 10)) + text(ox + 108, oy + 22, "integral = 0", label("fg-tc", "middle", 10));
    inner += text(390, 52, "z = e^(it), dz = i e^(it) dt", label("fg-t", "middle", 11)) + text(390, 76, "integral of i dt over 0..2pi", label("fg-t", "middle", 11)) + text(390, 102, "= 2 pi i", label("fg-tb", "middle", 14)) + text(390, 130, "z^n for n not -1: 0", label("fg-tm", "middle", 11));
    return FG.svg(inner, "The unit circle traversed counterclockwise around a pole at the origin, for which the integral of 1 over z equals 2 pi i, and a smaller green loop that does not enclose the pole, for which the integral is 0; powers z to the n with n not equal to minus 1 give 0", { w: 480, h: 176 });
  })();
  const cauchyFormula = (() => {
    const ox = 130; const oy = 98; const r = 56;
    let inner = text(240, 14, "Cauchy's integral formula", label("fg-ta", "middle", 12));
    inner += arrow(ox - 78, oy, ox + 78, oy, "fg-axis") + arrow(ox, oy + 66, ox, oy - 74, "fg-axis");
    inner += circle(ox, oy, r, "fg-a");
    inner += circle(ox + 28, oy, 4, "fg-solid-b") + text(ox + 34, oy - 8, "a = 1", label("fg-tb", "start", 11)) + text(ox - 24, oy - r - 6, "|z| = 2", label("fg-ta", "middle", 11));
    inner += text(372, 48, "f(z) = e^z, a = 1", label("fg-t", "middle", 12)) + text(372, 72, "(1 / 2 pi i) integral of", label("fg-t", "middle", 11)) + text(372, 88, "e^z / (z - 1) dz", label("fg-t", "middle", 11)) + text(372, 112, "= f(1) = e", label("fg-tb", "middle", 14)) + text(372, 138, "so the integral is 2 pi i e", label("fg-tc", "middle", 11)) + text(372, 154, "= 17.08 i", label("fg-tc", "middle", 11));
    return FG.svg(inner, "A circle of radius 2 around the origin containing the point a equal to 1; Cauchy's integral formula recovers the value of e to the z at a equal to 1 from the boundary values, so the integral of e to the z over z minus 1 around the circle is 2 pi i times e, about 17.08 i", { w: 480, h: 176 });
  })();
  FIGURES["contour-integrals-cauchys-theorem-integral-formula-liouville-fundamental-theorem-algebra"] = [
    { section: "Key ideas", caption: "Around a pole the integral of 1/z is 2 pi i; a loop that avoids the pole gives zero.", svg: circleAroundPole },
    { section: "Worked examples", caption: "The values of an analytic function inside a loop are determined by its values on the loop.", svg: cauchyFormula },
  ];
})();
