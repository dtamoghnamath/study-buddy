// Built-in topics (Mathematics, high school, Calculus (AP level), part 1): limits, one-sided limits and
// continuity; derivatives and the differentiation rules.
(() => {
  const { text, line, arrow, rect, circle, poly } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "limits-intuitive-one-sided-continuity-limit-laws",
      subject: "Mathematics",
      stage: "High school",
      title: "Limits and Continuity: One-Sided Limits, Limit Laws and Asymptotes",
      keywords: ["limits and continuity intuitively", "one-sided limits", "left-hand and right-hand limits", "limit laws and direct substitution", "removable and jump discontinuities", "limits at infinity and horizontal asymptotes", "evaluating limits by factoring", "indeterminate form 0 over 0", "a function is continuous at a point", "bisection method for roots", "does the limit exist"],
      intro: [
        "A **limit** describes what value a function approaches as its input gets closer and closer to some number, without asking what happens exactly at that number. We write $\\lim_{x\\to a}f(x)=L$ when $f(x)$ can be made as close to $L$ as we like by taking $x$ close enough to $a$ (but not equal to $a$). The limit is about the neighborhood of $a$, not about $f(a)$ itself.",
        "Limits are the foundation of calculus. The speed shown on a speedometer is the limit of average speeds over shorter and shorter time intervals, and the area under a curve is the limit of sums of thinner and thinner rectangles. Limits also describe the long-run behavior of a function as $x$ grows without bound, which is where **horizontal asymptotes** come from.",
        "**Continuity** says a function has no break at a point: you can draw the graph through it without lifting your pencil. This guide builds the intuition (tables and graphs), the algebra for computing limits (substitution, factoring, rationalizing), and the three ways a function can fail to be continuous.",
      ],
      key: [
        "**Meaning:** for $f(x)=\\frac{x^2-4}{x-2}$, the values at $x=1.9,1.99,1.999$ are $3.9,3.99,3.999$ and at $2.01$ it is $4.01$, so $\\lim_{x\\to2}f(x)=4$ even though $f(2)$ is undefined ($\\frac00$).",
        "**One-sided limits:** $\\lim_{x\\to a^-}$ approaches from the left and $\\lim_{x\\to a^+}$ from the right. The two-sided limit exists **only if both agree**. For $\\frac{|x|}x$ they are $-1$ and $+1$, so the limit at $0$ does not exist.",
        "**Computing limits:** try direct substitution first (it works for polynomials and other continuous functions): $\\lim_{x\\to2}(x^2+3x)=10$. If you get $\\frac00$, factor and cancel: $\\frac{x^2-9}{x-3}=x+3\\to6$; or rationalize: $\\frac{\\sqrt{x+1}-1}{x}=\\frac1{\\sqrt{x+1}+1}\\to\\frac12$.",
        "**Continuity at $a$** needs three things: $f(a)$ is defined, $\\lim_{x\\to a}f(x)$ exists, and the two are equal. A **removable** discontinuity is a hole, a **jump** has different one-sided limits, an **infinite** one has a vertical asymptote.",
        "**At infinity:** $\\lim_{x\\to\\infty}\\frac{3x^2+1}{x^2+5}=3$, so $y=3$ is a horizontal asymptote; compare the highest powers. And $\\lim_{x\\to0^+}\\frac1x=\\infty$ gives a vertical asymptote at $x=0$.",
        "**Intermediate value theorem:** if $f$ is continuous on $[a,b]$ and $f(a)$, $f(b)$ have opposite signs, then $f$ has a zero between them. For $x^3-x-1$: $f(1)=-1$ and $f(2)=5$, so a root lies in $(1,2)$.",
      ],
      theory: [
        "**Why the value at the point does not matter.** A limit records the trend as $x$ approaches $a$. In $\\frac{x^2-4}{x-2}$ the function is not even defined at $2$, but for every $x\\neq2$ it equals $x+2$, so the graph is the line $y=x+2$ with a single hole at $(2,4)$. The values nearby head to $4$, and that is the limit. Changing or removing the single value $f(2)$ never changes the limit.",
        "**Why factoring and rationalizing work.** Direct substitution into $\\frac{x^2-9}{x-3}$ gives $\\frac00$, which is an **indeterminate form**: it carries no information by itself. But the limit only looks at $x\\neq3$, where we are free to cancel the common factor $x-3$ and rewrite the expression as $x+3$. Cancelling is legal precisely because the limit never evaluates at $x=3$. Multiplying by a conjugate removes a square root from the numerator for the same purpose.",
        "**Why limits at infinity compare highest powers.** Divide numerator and denominator by the highest power of $x$ in the denominator: $\\frac{3x^2+1}{x^2+5}=\\frac{3+1/x^2}{1+5/x^2}$, and the fractions with $x$ in the denominator shrink to $0$, leaving $\\frac31=3$. If the numerator has lower degree the limit is $0$; equal degrees give the ratio of leading coefficients; a higher numerator degree grows without bound.",
        "**Why continuity gives the intermediate value theorem.** A continuous function cannot skip values: to go from below zero to above zero it must pass through zero, just as you cannot walk from one side of a river to the other without crossing it unless there is a break (a jump). The theorem powers the **bisection method**: for $f(x)=x^3-x-1$, $f(1.5)=0.875>0$ so the root is in $[1,1.5]$, then $f(1.25)=-0.297<0$ so it is in $[1.25,1.5]$, and so on, narrowing toward $1.3247$.",
      ],
      proofs: [
        "**A limit from a table and from algebra.** $f(x)=\\frac{x^2-4}{x-2}$: $f(1.9)=3.9$, $f(1.99)=3.99$, $f(2.01)=4.01$. Algebra: $\\frac{(x-2)(x+2)}{x-2}=x+2\\to4$. Both agree: the limit is $4$ and $f(2)$ is undefined, a removable discontinuity.",
        "**Factoring and rationalizing.** $\\lim_{x\\to3}\\frac{x^2-9}{x-3}=\\lim(x+3)=6$. And $\\frac{\\sqrt{x+1}-1}x\\cdot\\frac{\\sqrt{x+1}+1}{\\sqrt{x+1}+1}=\\frac{x}{x(\\sqrt{x+1}+1)}=\\frac1{\\sqrt{x+1}+1}\\to\\frac12$. A table check: at $x=0.01$ the value is $0.4988$.",
        "**One-sided limits.** For $g(x)=\\frac{|x|}x$: if $x>0$ then $g=1$; if $x<0$ then $g=-1$. So $\\lim_{x\\to0^+}g=1$, $\\lim_{x\\to0^-}g=-1$, and $\\lim_{x\\to0}g$ does not exist (a jump). By contrast $\\lim_{x\\to0}|x|=0$ because both sides approach $0$.",
        "**Making a function continuous.** $f(x)=kx$ for $x<2$ and $x^2-1$ for $x\\ge2$. From the right, $f(2)=3$. From the left the limit is $2k$. Continuity needs $2k=3$, so $k=\\frac32$.",
        "**Limits at infinity.** $\\lim_{x\\to\\infty}\\frac{3x^2+1}{x^2+5}=3$ (at $x=100$ the value is $2.9986$); $\\lim_{x\\to\\infty}\\frac{2x+1}{x^2+1}=0$ (lower degree on top); $\\frac{x^2+1}{x+1}$ grows without bound (higher degree on top), behaving like the slanted line $y=x-1$.",
        "**Bisection with the intermediate value theorem.** $f(x)=x^3-x-1$ is continuous with $f(1)=-1<0<5=f(2)$, so a root lies in $[1,2]$. Midpoints: $f(1.5)=0.875>0$, $f(1.25)=-0.297<0$, so the root is in $[1.25,1.5]$; the root is $x\\approx1.3247$.",
      ],
      example: [
        "**Speed.** The instantaneous speed of a falling stone is the limit of $\\frac{\\text{distance traveled}}{\\text{time elapsed}}$ as the time interval shrinks toward $0$: exactly the idea of the derivative.",
        "**Steady state.** The concentration of a medicine in the blood, $C(t)=\\frac{5t}{t+2}$ mg per liter, satisfies $\\lim_{t\\to\\infty}C(t)=5$: the level approaches but never exceeds $5$.",
        "**Switches.** A light switch or a tax bracket produces a **jump discontinuity**: the output changes abruptly, so the left and right limits disagree.",
      ],
      mistakes: [
        "Believing the limit is $f(a)$; the limit can exist when $f(a)$ is undefined or different.",
        "Thinking a $\\frac00$ answer means the limit does not exist; it means more work is needed (factor, rationalize, simplify).",
        "Treating $\\infty$ as an ordinary number, for example saying $\\frac\\infty\\infty=1$.",
        "Checking only one side of the point, or concluding the limit exists after seeing only one one-sided limit.",
        "Applying the intermediate value theorem to a function that is not continuous on the whole interval, such as $\\frac1x$ on $[-1,1]$.",
      ],
      formulas: [
        "$\\lim_{x\\to a}[f(x)\\pm g(x)]=\\lim f\\pm\\lim g$; products and quotients likewise (denominator limit $\\neq0$)",
        "limit exists $\\iff\\lim_{x\\to a^-}f=\\lim_{x\\to a^+}f$",
        "continuous at $a$: $\\lim_{x\\to a}f(x)=f(a)$",
        "$\\lim_{x\\to0}\\frac{\\sin x}x=1$",
        "as $x\\to\\infty$: equal degrees give the ratio of leading coefficients; lower degree on top gives $0$",
      ],
      deep: {
        intro: [
          "**The precise definition.** $\\lim_{x\\to a}f(x)=L$ means: for every $\\varepsilon>0$ there is a $\\delta>0$ such that $0<|x-a|<\\delta$ implies $|f(x)-L|<\\varepsilon$. It turns the phrase \"as close as we like\" into a challenge-and-response game: whoever names a tolerance $\\varepsilon$ on the output, you must find a $\\delta$ on the input that guarantees it.",
          "**The squeeze theorem.** If $g(x)\\le f(x)\\le h(x)$ near $a$ and $g$ and $h$ have the same limit $L$ at $a$, then $f$ has limit $L$ too. It gives $\\lim_{x\\to0}\\frac{\\sin x}x=1$ and handles oscillating functions such as $x\\sin\\frac1x$.",
          "**Three special limits.** $\\lim_{x\\to0}\\frac{\\sin x}x=1$, $\\lim_{x\\to0}\\frac{1-\\cos x}{x^2}=\\frac12$ and $\\lim_{n\\to\\infty}(1+\\frac1n)^n=e\\approx2.71828$. They are the building blocks for the derivatives of sine, cosine and the exponential function.",
        ],
        key: [
          "**$\\varepsilon$-$\\delta$:** every output tolerance has an input tolerance.",
          "**Squeeze:** trapped between two functions with the same limit.",
          "**Special limits:** $\\frac{\\sin x}x\\to1$, $(1+\\frac1n)^n\\to e$.",
        ],
        example: [
          "**$\\varepsilon$-$\\delta$.** For $\\lim_{x\\to2}(3x-1)=5$: $|3x-1-5|=3|x-2|<\\varepsilon$ whenever $|x-2|<\\delta=\\frac\\varepsilon3$.",
          "**Squeeze.** $-|x|\\le x\\sin\\frac1x\\le|x|$, and both bounds go to $0$, so $x\\sin\\frac1x\\to0$.",
          "**The number $e$.** $(1+\\frac1{10})^{10}=2.594$, $(1+\\frac1{1000})^{1000}=2.7169$, $(1+\\frac1{100000})^{100000}=2.71827$.",
        ],
        mistakes: [
          "Choosing $\\delta$ that depends on $x$ rather than only on $\\varepsilon$.",
          "Forgetting that the squeeze theorem needs the same limit on both sides.",
          "Assuming $\\lim_{x\\to0}\\sin\\frac1x$ exists; it oscillates and does not.",
        ],
        formulas: [
          "$|x-a|<\\delta\\Rightarrow|f(x)-L|<\\varepsilon$",
          "$g\\le f\\le h$ and $\\lim g=\\lim h=L\\Rightarrow\\lim f=L$",
          "$\\lim_{n\\to\\infty}(1+\\frac1n)^n=e$",
        ],
      },
      quiz: [
        mc("Basics", "$\\lim_{x\\to2}\\frac{x^2-4}{x-2}$ equals", "$4$", ["$0$", "$2$", "it does not exist"], "Cancel $x-2$ to get $x+2$."),
        mc("Basics", "The limit of $f$ as $x\\to a$ depends on", "the values of $f$ near $a$", ["only $f(a)$", "only the left side", "the value at $x=0$"], "It describes the approach."),
        mc("Key ideas", "$\\lim_{x\\to0}\\frac{|x|}x$ is", "undefined: the one-sided limits are $-1$ and $1$", ["$1$", "$0$", "$-1$"], "They disagree."),
        mc("Key ideas", "To be continuous at $a$, a function needs", "$f(a)$ defined and equal to the limit", ["only a limit", "only $f(a)$", "a positive value"], "Three conditions."),
        mc("Worked examples", "$\\lim_{x\\to3}\\frac{x^2-9}{x-3}$ is", "$6$", ["$0$", "$3$", "$9$"], "$x+3$ at $x=3$."),
        mc("Worked examples", "$\\lim_{x\\to\\infty}\\frac{3x^2+1}{x^2+5}$ is", "$3$", ["$0$", "$\\infty$", "$\\frac15$"], "Ratio of leading coefficients."),
        mc("Worked examples", "For $f(x)=kx$ when $x<2$ and $x^2-1$ when $x\\ge2$ to be continuous, $k=$", "$\\frac32$", ["$\\frac23$", "$3$", "$2$"], "$2k=3$.", true),
        mc("Theory and proofs", "We may cancel $x-3$ in $\\frac{x^2-9}{x-3}$ when taking the limit because", "the limit never uses $x=3$ itself", ["$x-3=0$", "the numerator is zero", "limits ignore all numbers"], "Only $x\\neq3$ matters."),
        mc("Theory and proofs", "The intermediate value theorem needs the function to be", "continuous on the interval", ["increasing", "positive", "a polynomial of degree $3$"], "No jumps allowed."),
        mc("Theory and proofs", "A rational function whose numerator has lower degree than its denominator has limit at infinity", "$0$", ["$1$", "$\\infty$", "the leading coefficient"], "Divide by the top power.", true),
        mc("Common mistakes", "A result of $\\frac00$ in a limit means", "more work is needed", ["the limit is $0$", "the limit does not exist", "the limit is $1$"], "It is indeterminate."),
        mc("Common mistakes", "To show a two-sided limit exists you must check", "both one-sided limits", ["only the left", "only the right", "only $f(a)$"], "They must agree."),
        mc("Common mistakes", "$f(x)=\\frac1x$ has $f(-1)<0<f(1)$ but no zero because", "it is not continuous at $0$", ["it is decreasing", "it is odd", "it is rational"], "The theorem fails.", true),
        mc("Quick reference", "$\\lim_{x\\to0}\\frac{\\sin x}x$ equals", "$1$", ["$0$", "$\\infty$", "$\\frac12$"], "A standard limit."),
        mc("Quick reference", "A hole in a graph is a", "removable discontinuity", ["jump discontinuity", "vertical asymptote", "horizontal asymptote"], "The limit exists but $f(a)$ is missing."),
      ],
    },
    {
      id: "derivative-definition-power-product-quotient-chain-rules",
      subject: "Mathematics",
      stage: "High school",
      title: "Derivatives: Definition, Differentiation Rules and Tangent Lines",
      keywords: ["derivative as the slope of a tangent line", "limit definition of the derivative", "power rule product rule and quotient rule", "chain rule for composite functions", "derivatives of sine cosine exponential and logarithm", "equation of a tangent line", "instantaneous rate of change", "velocity and acceleration from position", "differentiability and continuity", "differentiating polynomials"],
      intro: [
        "The **derivative** of a function measures how fast it is changing at a point. Geometrically it is the **slope of the tangent line** to the graph; in applications it is an **instantaneous rate of change**: velocity is the derivative of position, and acceleration is the derivative of velocity. It is defined as a limit of slopes of secant lines: $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}h$.",
        "Computing every derivative from this limit would be slow, so calculus provides **rules**: the power rule, sum and constant rules, the product and quotient rules, and the **chain rule** for compositions, together with a short table of derivatives of sine, cosine, $e^x$ and $\\ln x$. With these, almost any formula can be differentiated mechanically.",
        "This guide explains where the rules come from, how to use them, how to write the equation of a tangent line, and how derivatives describe motion.",
      ],
      key: [
        "**Definition:** for $f(x)=x^2$, $\\frac{(x+h)^2-x^2}h=\\frac{2xh+h^2}h=2x+h\\to2x$, so $f'(x)=2x$.",
        "**Power, sum and constant rules:** $\\frac d{dx}x^n=nx^{n-1}$, so $3x^4-5x^2+7$ has derivative $12x^3-10x$. Rewrite $\\sqrt x=x^{1/2}\\to\\frac1{2\\sqrt x}$ and $\\frac1{x^2}=x^{-2}\\to-\\frac2{x^3}$.",
        "**Product and quotient:** $(uv)'=u'v+uv'$, so $(x^2\\sin x)'=2x\\sin x+x^2\\cos x$. $(\\frac uv)'=\\frac{u'v-uv'}{v^2}$, so $(\\frac x{x^2+1})'=\\frac{1-x^2}{(x^2+1)^2}$.",
        "**Chain rule:** $\\frac d{dx}f(g(x))=f'(g(x))\\,g'(x)$: $(3x+1)^5\\to15(3x+1)^4$; $\\sin(x^2)\\to2x\\cos(x^2)$; $e^{3x}\\to3e^{3x}$.",
        "**Basic table:** $(\\sin x)'=\\cos x$, $(\\cos x)'=-\\sin x$, $(e^x)'=e^x$, $(\\ln x)'=\\frac1x$.",
        "**Tangent line:** $y=f(a)+f'(a)(x-a)$. For $f=x^2$ at $a=3$: slope $6$, so $y=9+6(x-3)=6x-9$.",
      ],
      theory: [
        "**Why the derivative is a limit.** The slope of the secant line through $(x,f(x))$ and $(x+h,f(x+h))$ is $\\frac{f(x+h)-f(x)}h$, the average rate of change over a small step $h$. As $h$ shrinks to $0$ the secant line swings into the tangent line, and the slopes approach a limit. For $x^2$ at $x=3$ with $h=0.001$ the secant slope is $\\frac{3.001^2-9}{0.001}=6.001$, which approaches $6$.",
        "**Why the power rule holds.** Expand with the binomial theorem: $(x+h)^n=x^n+nx^{n-1}h+(\\text{terms with }h^2\\text{ or more})$. Subtract $x^n$, divide by $h$, and let $h\\to0$: only $nx^{n-1}$ survives. The sum and constant-multiple rules hold because limits respect addition and scaling.",
        "**Why the product rule is not $u'v'$.** Picture a rectangle of sides $u$ and $v$ whose sides grow slightly. Its area $uv$ grows by about $u'\\,dx\\cdot v$ (the side $u$ stretches) plus $u\\cdot v'\\,dx$ (the side $v$ stretches). The tiny corner is negligible. A quick check: $(x\\cdot x)'=2x$, but $x'\\cdot x'=1$, so the shortcut $u'v'$ is wrong.",
        "**Why the chain rule multiplies rates.** If $u=g(x)$ changes $3$ units per unit of $x$ and $y=f(u)$ changes $5$ units per unit of $u$, then $y$ changes $15$ units per unit of $x$: rates multiply along the chain. For $(3x+1)^5$ let $u=3x+1$ with $\\frac{du}{dx}=3$; then $\\frac{dy}{du}=5u^4$ and the product is $15(3x+1)^4$. Also, a function that is differentiable at a point is continuous there, but not conversely: $|x|$ has a corner at $0$ with no tangent line.",
      ],
      proofs: [
        "**From the definition.** $f(x)=x^2$: $\\frac{f(x+h)-f(x)}h=2x+h\\to2x$, so $f'(3)=6$. Numerically, $\\frac{3.001^2-3^2}{0.001}=\\frac{0.006001}{0.001}=6.001$. For $f(x)=\\frac1x$: $\\frac{\\frac1{x+h}-\\frac1x}h=\\frac{-1}{x(x+h)}\\to-\\frac1{x^2}$.",
        "**Power rule.** $\\frac d{dx}(3x^4-5x^2+7)=12x^3-10x$ (the constant $7$ disappears). $\\sqrt x=x^{1/2}$ gives $\\frac12x^{-1/2}=\\frac1{2\\sqrt x}$. $\\frac1{x^2}=x^{-2}$ gives $-2x^{-3}=-\\frac2{x^3}$.",
        "**Product and quotient.** $(x^2\\sin x)'=2x\\sin x+x^2\\cos x$; at $x=1$ this is $2\\sin1+\\cos1\\approx2.223$. $\\left(\\frac{x}{x^2+1}\\right)'=\\frac{1\\cdot(x^2+1)-x\\cdot2x}{(x^2+1)^2}=\\frac{1-x^2}{(x^2+1)^2}$, which is $0$ at $x=\\pm1$: the maximum and minimum of the graph.",
        "**Chain rule.** $(3x+1)^5\\to5(3x+1)^4\\cdot3=15(3x+1)^4$. $\\sin(x^2)\\to\\cos(x^2)\\cdot2x$; at $x=1$ that is $2\\cos1\\approx1.081$. $e^{3x}\\to3e^{3x}$. $\\ln(x^2+1)\\to\\frac{2x}{x^2+1}$.",
        "**Tangent lines.** For $f=x^2$ at $a=3$: $f(3)=9$ and $f'(3)=6$, so $y=6x-9$. For $f=\\ln x$ at $a=1$: $f(1)=0$ and $f'(1)=1$, so $y=x-1$; near $x=1$, $\\ln x\\approx x-1$.",
        "**Motion.** For position $s(t)=t^3-6t^2+9t$: velocity $v=s'=3t^2-12t+9=3(t-1)(t-3)$, acceleration $a=6t-12$. The object is at rest at $t=1$ (position $4$) and $t=3$ (position $0$), moving forward before $1$, backward between $1$ and $3$, forward again after $3$.",
      ],
      example: [
        "**Speed and acceleration.** A car's position function gives its velocity by differentiating once and its acceleration by differentiating twice.",
        "**Marginal cost.** If producing $x$ items costs $C(x)$ USD, then $C'(x)$ approximates the extra cost of one more item.",
        "**Steepness.** The slope of a road or a roof is a derivative: a road with $f'(x)=0.08$ climbs $8$ feet per $100$ feet.",
      ],
      mistakes: [
        "Using $(uv)'=u'v'$ instead of $u'v+uv'$.",
        "Forgetting the inner derivative in the chain rule: writing $(3x+1)^5\\to5(3x+1)^4$.",
        "Differentiating $e^x$ with the power rule, getting $xe^{x-1}$.",
        "Using $f'(x)$ instead of $f(a)$ and $f'(a)$ at the point when writing a tangent line.",
        "Mixing up the quotient rule order: the numerator is $u'v-uv'$, not $uv'-u'v$.",
      ],
      formulas: [
        "$f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}h$",
        "$(x^n)'=nx^{n-1}$, $(uv)'=u'v+uv'$, $(\\frac uv)'=\\frac{u'v-uv'}{v^2}$",
        "$\\frac d{dx}f(g(x))=f'(g(x))g'(x)$",
        "$(\\sin x)'=\\cos x$, $(\\cos x)'=-\\sin x$, $(e^x)'=e^x$, $(\\ln x)'=\\frac1x$",
        "tangent line: $y=f(a)+f'(a)(x-a)$",
      ],
      deep: {
        intro: [
          "**Implicit differentiation.** When $y$ is tied to $x$ by an equation like $x^2+y^2=25$, differentiate both sides with respect to $x$ and treat $y$ as a function of $x$ (so the chain rule adds a factor $\\frac{dy}{dx}$): $2x+2y\\frac{dy}{dx}=0$, so $\\frac{dy}{dx}=-\\frac xy$. This finds slopes on circles and other curves that are not graphs of functions.",
          "**Logarithmic differentiation and $a^x$.** For $y=x^x$ take logarithms: $\\ln y=x\\ln x$, then differentiate: $\\frac{y'}y=\\ln x+1$, so $y'=x^x(\\ln x+1)$. The same idea gives $(a^x)'=a^x\\ln a$.",
          "**The mean value theorem.** If $f$ is continuous on $[a,b]$ and differentiable inside, then somewhere the instantaneous rate equals the average rate: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. It is why a driver averaging $60$ mph must have been going exactly $60$ mph at some moment.",
        ],
        key: [
          "**Implicit:** differentiate both sides and attach $\\frac{dy}{dx}$ to every $y$ term.",
          "**Logarithmic:** take $\\ln$ first for variable exponents.",
          "**Mean value theorem:** some tangent is parallel to the secant.",
        ],
        example: [
          "**Circle.** At $(3,4)$ on $x^2+y^2=25$ the slope is $-\\frac34$, so the tangent line is $3x+4y=25$.",
          "**$x^x$ at $x=2$.** $2^2(\\ln2+1)\\approx6.77$.",
          "**Mean value.** For $f=x^2$ on $[1,3]$ the average slope is $4$, and $f'(c)=2c=4$ at $c=2$.",
        ],
        mistakes: [
          "Forgetting the factor $\\frac{dy}{dx}$ when differentiating a $y$ term implicitly.",
          "Using the power rule on $x^x$ (it has a variable exponent).",
          "Applying the mean value theorem to a function with a corner inside the interval.",
        ],
        formulas: [
          "$x^2+y^2=25\\Rightarrow\\frac{dy}{dx}=-\\frac xy$",
          "$(a^x)'=a^x\\ln a$, $(x^x)'=x^x(\\ln x+1)$",
          "$f'(c)=\\frac{f(b)-f(a)}{b-a}$ for some $c\\in(a,b)$",
        ],
      },
      quiz: [
        mc("Basics", "The derivative of $x^2$ is", "$2x$", ["$x$", "$2$", "$x^3$"], "Power rule."),
        mc("Basics", "Geometrically $f'(a)$ is", "the slope of the tangent line at $a$", ["the height of the graph", "the area under the graph", "the $x$-intercept"], "Instantaneous slope."),
        mc("Key ideas", "$\\frac d{dx}(3x^4-5x^2+7)$ is", "$12x^3-10x$", ["$12x^3-10x+7$", "$3x^3-5x$", "$12x^4-10x^2$"], "A constant has derivative $0$."),
        mc("Key ideas", "$\\frac d{dx}(3x+1)^5$ is", "$15(3x+1)^4$", ["$5(3x+1)^4$", "$15x^4$", "$3(3x+1)^5$"], "Inner derivative $3$."),
        mc("Worked examples", "The tangent line to $y=x^2$ at $x=3$ is", "$y=6x-9$", ["$y=6x$", "$y=3x-9$", "$y=9x-6$"], "$f(3)=9$, slope $6$."),
        mc("Worked examples", "$\\frac d{dx}\\left(x^2\\sin x\\right)$ is", "$2x\\sin x+x^2\\cos x$", ["$2x\\cos x$", "$2x\\sin x$", "$x^2\\cos x$"], "Product rule."),
        mc("Worked examples", "If $s(t)=t^3-6t^2+9t$, the velocity is", "$3t^2-12t+9$", ["$t^2-6t+9$", "$6t-12$", "$3t^2-12t$"], "Differentiate once.", true),
        mc("Theory and proofs", "The product rule is $u'v+uv'$ rather than $u'v'$ because", "both factors change the area", ["it is shorter", "$u'v'$ is always $0$", "only $v$ changes"], "Two sides of the rectangle grow."),
        mc("Theory and proofs", "The chain rule multiplies", "rates of change along the chain", ["the functions", "the inputs", "the constants"], "Rates multiply."),
        mc("Theory and proofs", "$|x|$ is not differentiable at $0$ because", "it has a corner", ["it is discontinuous", "it is negative", "it is constant"], "No single tangent line.", true),
        mc("Common mistakes", "The derivative of $e^x$ is", "$e^x$", ["$xe^{x-1}$", "$e$", "$1$"], "It is its own derivative."),
        mc("Common mistakes", "$\\frac d{dx}\\ln x$ is", "$\\frac1x$", ["$\\ln x$", "$x$", "$e^x$"], "Standard result."),
        mc("Common mistakes", "In the quotient rule the numerator is", "$u'v-uv'$", ["$uv'-u'v$", "$u'v'$", "$uv$"], "Bottom times derivative of top, minus top times derivative of bottom.", true),
        mc("Quick reference", "$(\\sin x)'$ equals", "$\\cos x$", ["$-\\cos x$", "$-\\sin x$", "$\\sin x$"], "Standard result."),
        mc("Quick reference", "Acceleration is", "the derivative of velocity", ["the integral of position", "the derivative of position", "equal to speed"], "Second derivative of position."),
      ],
    },
  );

  // ---- Limits: a removable discontinuity; a jump discontinuity. ----
  const curve = (f, a, b, P, steps = 60) => {
    let d = "";
    for (let i = 0; i <= steps; i++) {
      const x = a + ((b - a) * i) / steps;
      const [px, py] = P(x, f(x));
      d += (d ? " L" : "M") + px.toFixed(1) + "," + py.toFixed(1);
    }
    return d;
  };
  const hole = (() => {
    const ox = 80; const oy = 150; const sx = 30; const sy = 20;
    const P = (x, y) => [ox + x * sx, oy - y * sy];
    let inner = text(240, 14, "f(x) = (x^2 - 4)/(x - 2) is the line y = x + 2 with a hole", label("fg-ta", "middle", 12));
    inner += arrow(ox - 30, oy, ox + 180, oy, "fg-axis") + arrow(ox, oy + 10, ox, oy - 120, "fg-axis");
    inner += FG.path(curve((x) => x + 2, -2, 1.85, P), "fg-a") + FG.path(curve((x) => x + 2, 2.15, 4, P), "fg-a");
    inner += circle(...P(2, 4), 4, "fg-b") + text(...P(2.15, 4.7), "hole (2, 4)", label("fg-tb", "start", 11));
    inner += line(...P(2, 0), ...P(2, 3.6), "fg-ink", true) + line(...P(0, 4), ...P(1.85, 4), "fg-ink", true);
    inner += text(...P(2, -0.9), "2", label("fg-t", "middle", 11)) + text(ox - 8, P(0, 4)[1] + 4, "4", label("fg-t", "end", 11));
    inner += text(350, 64, "x = 1.9: 3.9", label("fg-t", "middle", 12)) + text(350, 84, "x = 1.99: 3.99", label("fg-t", "middle", 12)) + text(350, 104, "x = 2.01: 4.01", label("fg-t", "middle", 12)) + text(350, 134, "limit = 4, f(2) not defined", label("fg-tb", "middle", 12));
    return FG.svg(inner, "The graph of x squared minus 4 over x minus 2, which is the line y equals x plus 2 with an open hole at the point (2,4); values near x equals 2 approach 4 from both sides", { w: 480, h: 176 });
  })();
  const jump = (() => {
    const ox = 90; const oy = 100; const sx = 30; const sy = 36;
    const P = (x, y) => [ox + x * sx, oy - y * sy];
    let inner = text(240, 14, "g(x) = |x| / x has a jump at 0", label("fg-ta", "middle", 13));
    inner += arrow(ox - 70, oy, ox + 110, oy, "fg-axis") + arrow(ox, oy + 60, ox, oy - 60, "fg-axis");
    inner += line(...P(-2, -1), ...P(-0.15, -1), "fg-a") + line(...P(0.15, 1), ...P(2.5, 1), "fg-c");
    inner += circle(...P(0, -1), 4, "fg-a") + circle(...P(0, 1), 4, "fg-c");
    inner += text(...P(-2, -1.45), "left limit -1", label("fg-ta", "start", 11)) + text(...P(0.3, 1.4), "right limit +1", label("fg-tc", "start", 11));
    inner += text(350, 56, "left limit = -1", label("fg-ta", "middle", 12)) + text(350, 78, "right limit = +1", label("fg-tc", "middle", 12)) + text(350, 106, "they differ, so the", label("fg-t", "middle", 12)) + text(350, 124, "limit does not exist", label("fg-tb", "middle", 12));
    return FG.svg(inner, "The graph of absolute value of x over x: the horizontal line y equals negative 1 for x less than 0 and y equals 1 for x greater than 0, with open circles at the origin heights, showing different left and right limits", { w: 480, h: 176 });
  })();
  FIGURES["limits-intuitive-one-sided-continuity-limit-laws"] = [
    { section: "Key ideas", caption: "A limit can exist where the function itself is undefined.", svg: hole },
    { section: "Worked examples", caption: "A jump: the left and right limits disagree, so the limit does not exist.", svg: jump },
  ];

  // ---- Derivatives: secant lines approaching the tangent; velocity and position. ----
  const tang = (() => {
    const ox = 60; const oy = 150; const sx = 34; const sy = 9;
    const P = (x, y) => [ox + x * sx, oy - y * sy];
    let inner = text(240, 14, "secant lines approach the tangent: slope of x^2 at x = 3 is 6", label("fg-ta", "middle", 12));
    inner += arrow(ox - 10, oy, ox + 210, oy, "fg-axis") + arrow(ox, oy + 8, ox, oy - 130, "fg-axis");
    inner += FG.path(curve((x) => x * x, 0, 3.6, P), "fg-a");
    inner += line(...P(1.4, 6 * 1.4 - 9), ...P(3.6, 6 * 3.6 - 9), "fg-c");
    inner += line(...P(1.6, 9 + 5 * (1.6 - 3)), ...P(3.6, 9 + 5 * (3.6 - 3)), "fg-b", true);
    inner += circle(...P(3, 9), 4, "fg-fill-c") + circle(...P(2, 4), 3, "fg-fill-b");
    inner += text(...P(3.05, 9.9), "(3, 9)", label("fg-tc", "start", 11)) + text(...P(1.3, 3.4), "(2, 4)", label("fg-tb", "end", 11));
    inner += text(350, 54, "secant from 2 to 3: slope 5", label("fg-tb", "middle", 12)) + text(350, 76, "h = 0.001: slope 6.001", label("fg-t", "middle", 12)) + text(350, 100, "tangent: slope 6", label("fg-tc", "middle", 12)) + text(350, 128, "y = 6x - 9", label("fg-tc", "middle", 13));
    return FG.svg(inner, "The parabola y equals x squared with the point (3,9), a dashed secant line through (2,4) and (3,9) with slope 5, and the tangent line at (3,9) with slope 6, whose equation is y equals 6x minus 9", { w: 480, h: 176 });
  })();
  const motion = (() => {
    const ox = 50; const oy = 100; const sx = 36; const sy = 7;
    const P = (x, y) => [ox + x * sx, oy - y * sy];
    let inner = text(240, 14, "s(t) = t^3 - 6t^2 + 9t and v(t) = 3t^2 - 12t + 9", label("fg-ta", "middle", 12));
    inner += arrow(ox - 10, oy, ox + 230, oy, "fg-axis") + arrow(ox, oy + 30, ox, oy - 70, "fg-axis");
    inner += FG.path(curve((t) => t ** 3 - 6 * t * t + 9 * t, 0, 4.2, P), "fg-a");
    inner += FG.path(curve((t) => 3 * t * t - 12 * t + 9, 0, 4.2, P), "fg-b");
    inner += circle(...P(1, 4), 4, "fg-fill-a") + circle(...P(3, 0), 4, "fg-fill-a");
    inner += text(...P(0.55, 6.2), "s = 4 at t = 1", label("fg-ta", "end", 11)) + text(...P(3.1, 1.2), "s = 0", label("fg-ta", "start", 11));
    inner += text(...P(0.3, -2.6), "t = 1: v = 0", label("fg-tb", "start", 11)) + text(...P(3.0, -2.6), "t = 3: v = 0", label("fg-tb", "start", 11));
    inner += text(400, 50, "position s (blue)", label("fg-ta", "middle", 12)) + text(400, 70, "velocity v = s' (orange)", label("fg-tb", "middle", 12)) + text(400, 98, "where the position has a", label("fg-t", "middle", 11)) + text(400, 114, "peak or valley, v = 0", label("fg-t", "middle", 11));
    return FG.svg(inner, "Graphs of the position function s of t equals t cubed minus 6 t squared plus 9 t in blue and its derivative, the velocity 3 t squared minus 12 t plus 9 in orange, which is zero at t equals 1 and t equals 3 where the position has a local maximum and minimum", { w: 480, h: 176 });
  })();
  FIGURES["derivative-definition-power-product-quotient-chain-rules"] = [
    { section: "Key ideas", caption: "As the second point slides toward (3, 9), the secant slope approaches the tangent slope 6.", svg: tang },
    { section: "Worked examples", caption: "The velocity is the slope of the position graph; it is zero at the peak and valley.", svg: motion },
  ];
})();
