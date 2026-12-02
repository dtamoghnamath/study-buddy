// Free-response questions for guides added after the first library (batch 74: mathematics, high school, Calculus (AP level)).

(() => {
  Object.assign(FREE_RESPONSE, {
    "limits-intuitive-one-sided-continuity-limit-laws": [
      fr(
        "(a) Evaluate $\\lim_{x\\to3}\\frac{x^2-9}{x-3}$ and $\\lim_{x\\to0}\\frac{\\sqrt{x+1}-1}x$. (b) Explain why a $\\frac00$ form does not mean the limit fails to exist. (c) Does $\\lim_{x\\to0}\\frac{|x|}x$ exist? (d) Find $\\lim_{x\\to\\infty}\\frac{3x^2+1}{x^2+5}$ and state the horizontal asymptote.",
        "**(a)** Factor: $\\frac{(x-3)(x+3)}{x-3}=x+3\\to6$. Rationalize: $\\frac{x}{x(\\sqrt{x+1}+1)}=\\frac1{\\sqrt{x+1}+1}\\to\\frac12$.",
        "**(b)** $\\frac00$ is an indeterminate form: it carries no information by itself. The limit only uses $x\\neq a$, where the common factor can be cancelled, leaving a function whose limit is easy to read off.",
        "**(c)** No. For $x>0$ the quotient is $1$ and for $x<0$ it is $-1$, so the one-sided limits $1$ and $-1$ disagree.",
        "**(d)** Divide by $x^2$: $\\frac{3+1/x^2}{1+5/x^2}\\to3$. The horizontal asymptote is $y=3$.",
      ),
      fr(
        "(a) Find $k$ so that $f(x)=kx$ for $x<2$ and $f(x)=x^2-1$ for $x\\ge2$ is continuous. (b) List the three conditions for continuity at a point. (c) Show that $x^3-x-1=0$ has a root between $1$ and $2$ and say which theorem you used. (d) Why does the intermediate value theorem fail for $\\frac1x$ on $[-1,1]$?",
        "**(a)** From the right, $f(2)=3$; from the left the limit is $2k$. Setting $2k=3$ gives $k=\\frac32$.",
        "**(b)** $f(a)$ is defined; $\\lim_{x\\to a}f(x)$ exists; and the limit equals $f(a)$.",
        "**(c)** $f(1)=-1<0$ and $f(2)=5>0$, and $f$ is a continuous polynomial, so by the intermediate value theorem it has a zero in $(1,2)$ (it is about $1.3247$).",
        "**(d)** $\\frac1x$ is negative at $-1$ and positive at $1$ but it is not continuous at $0$ (it blows up), so it never passes through $0$. The theorem requires continuity on the whole interval.",
      ),
    ],
    "derivative-definition-power-product-quotient-chain-rules": [
      fr(
        "(a) Use the limit definition to find the derivative of $f(x)=x^2$ and evaluate $f'(3)$. (b) Differentiate $3x^4-5x^2+7$, $\\sqrt x$ and $\\frac1{x^2}$. (c) Differentiate $x^2\\sin x$. (d) Differentiate $\\frac{x}{x^2+1}$ and find where its derivative is zero.",
        "**(a)** $\\frac{(x+h)^2-x^2}h=2x+h\\to2x$, so $f'(3)=6$.",
        "**(b)** $12x^3-10x$; $\\frac1{2\\sqrt x}$; $-\\frac2{x^3}$.",
        "**(c)** Product rule: $2x\\sin x+x^2\\cos x$.",
        "**(d)** Quotient rule: $\\frac{(x^2+1)-x\\cdot2x}{(x^2+1)^2}=\\frac{1-x^2}{(x^2+1)^2}$, which is $0$ at $x=\\pm1$.",
      ),
      fr(
        "(a) Differentiate $(3x+1)^5$, $\\sin(x^2)$ and $e^{3x}$. (b) Find the tangent line to $y=x^2$ at $x=3$. (c) If $s(t)=t^3-6t^2+9t$, find the velocity and say when the object is at rest. (d) Why is $(uv)'$ not $u'v'$?",
        "**(a)** $15(3x+1)^4$; $2x\\cos(x^2)$; $3e^{3x}$ (the chain rule multiplies by the inner derivative).",
        "**(b)** $f(3)=9$, $f'(3)=6$, so $y=9+6(x-3)=6x-9$.",
        "**(c)** $v=3t^2-12t+9=3(t-1)(t-3)$, which is $0$ at $t=1$ and $t=3$.",
        "**(d)** When both factors change, both contribute: $(uv)'=u'v+uv'$. Check with $u=v=x$: $(x^2)'=2x$ but $u'v'=1$.",
      ),
    ],
    "related-rates-and-optimization-word-problems": [
      fr(
        "(a) A $10$ ft ladder's base slides away from a wall at $2$ ft/s. How fast is the top falling when the base is $6$ ft out? (b) A spherical balloon is inflated at $100$ cm$^3$/s. How fast is the radius growing when $r=5$ cm? (c) Why must you differentiate before substituting numbers?",
        "**(a)** $x^2+y^2=100$ gives $xx'+yy'=0$; with $x=6$, $y=8$, $x'=2$: $12+8y'=0$, so $y'=-1.5$ ft/s (falling at $1.5$ ft/s).",
        "**(b)** $V'=4\\pi r^2r'$, so $100=100\\pi r'$ and $r'=\\frac1\\pi\\approx0.318$ cm/s.",
        "**(c)** The variables change with time. Substituting a particular value first freezes it and removes its rate of change from the equation.",
      ),
      fr(
        "(a) With $100$ ft of fence, which rectangle encloses the most area, and how do you know it is a maximum? (b) A $12\\times12$ in sheet has squares of side $x$ cut from its corners to make an open box. Find $x$ and the maximum volume. (c) Why must endpoints be checked?",
        "**(a)** $A=x(50-x)$, $A'=50-2x=0$ at $x=25$; $A''=-2<0$ so it is a maximum: the $25\\times25$ square with area $625$ ft$^2$.",
        "**(b)** $V=x(12-2x)^2$, $V'=12(x-2)(x-6)$, so $x=2$ and $V=2\\cdot8^2=128$ in$^3$.",
        "**(c)** On a closed interval the largest or smallest value may occur at an endpoint, where the derivative need not be $0$. Here the endpoints give volume $0$, so they lose, but that must be checked.",
      ),
    ],
    "definite-integrals-riemann-sums-area-under-a-curve": [
      fr(
        "(a) Estimate $\\int_0^2x^2\\,dx$ with four rectangles using left endpoints, right endpoints and midpoints. (b) Which are under- and overestimates, and why? (c) What value do the estimates approach?",
        "**(a)** With $\\Delta x=0.5$: left $0.5(0+0.25+1+2.25)=1.75$; right $0.5(0.25+1+2.25+4)=3.75$; midpoint $0.5(0.0625+0.5625+1.5625+3.0625)=2.625$.",
        "**(b)** $x^2$ is increasing, so left rectangles sit below the curve (underestimate) and right rectangles reach above it (overestimate).",
        "**(c)** The exact area $\\frac83\\approx2.667$; the right sums are $3.08$ for $n=10$ and $2.7068$ for $n=100$.",
      ),
      fr(
        "(a) Evaluate $\\int_0^32x\\,dx$ and $\\int_{-1}^1x\\,dx$ using geometry. (b) Find the average value of $x^2$ on $[0,3]$. (c) Find the area between $y=x$ and $y=x^2$ for $0\\le x\\le1$. (d) What does a negative value of $\\int f$ mean?",
        "**(a)** $\\frac12\\cdot3\\cdot6=9$ (triangle); the second is $0$ because the areas above and below the axis cancel.",
        "**(b)** $\\frac1{3}\\int_0^3x^2dx=\\frac93=3$.",
        "**(c)** $\\int_0^1(x-x^2)dx=\\frac12-\\frac13=\\frac16$ (top minus bottom).",
        "**(d)** More of the region lies below the axis than above it: it is a signed (net) area, such as net backward motion.",
      ),
    ],
    "fundamental-theorem-of-calculus-antiderivatives-accumulation": [
      fr(
        "(a) Evaluate $\\int_1^3x^2\\,dx$, $\\int_0^\\pi\\sin x\\,dx$ and $\\int_1^e\\frac1x\\,dx$. (b) Find $\\frac d{dx}\\int_1^xt^2\\,dt$ and $\\frac d{dx}\\int_0^{x^2}\\sin t\\,dt$. (c) Why can the constant $C$ be left out in a definite integral?",
        "**(a)** $\\frac{27-1}3=\\frac{26}3$; $[-\\cos x]_0^\\pi=2$; $\\ln e-\\ln1=1$.",
        "**(b)** $x^2$ by Part 1; $\\sin(x^2)\\cdot2x$ by Part 1 with the chain rule.",
        "**(c)** $F(b)-F(a)$ is the same for every antiderivative, because the constants cancel in the subtraction.",
      ),
      fr(
        "(a) Evaluate $\\int_0^12x(x^2+1)^3dx$ by substitution. (b) For velocity $v=3t^2-12t+9$ on $[0,4]$ find the displacement and the total distance. (c) Why is $\\int_{-1}^1\\frac1{x^2}dx$ not $-2$?",
        "**(a)** $u=x^2+1$, $du=2x\\,dx$, limits $1$ to $2$: $\\int_1^2u^3du=\\frac{16-1}4=\\frac{15}4$.",
        "**(b)** $s=t^3-6t^2+9t$: displacement $s(4)-s(0)=4$. $v=0$ at $t=1,3$ with $s(1)=4$, $s(3)=0$: distance $4+4+4=12$.",
        "**(c)** The function is not continuous at $0$ (it blows up), so the theorem does not apply on $[-1,1]$; the area is actually infinite, and a positive function cannot have a negative integral.",
      ),
    ],
  });
})();
