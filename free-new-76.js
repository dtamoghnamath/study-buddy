// Free-response questions for guides added after the first library (batch 76: mathematics, undergraduate, Single-variable calculus).

(() => {
  Object.assign(FREE_RESPONSE, {
    "improper-integrals-infinite-limits-singularities-p-test-comparison": [
      fr(
        "(a) Decide whether $\\int_1^\\infty\\frac{dx}{x^{1.5}}$ and $\\int_1^\\infty\\frac{dx}{\\sqrt x}$ converge and find any value. (b) Evaluate $\\int_0^1\\frac{dx}{\\sqrt x}$. (c) State the p-test for both $\\int_1^\\infty$ and $\\int_0^1$ and explain why they are reversed.",
        "**(a)** The first has $p=1.5>1$ and converges to $\\frac1{0.5}=2$. The second has $p=0.5\\le1$ and diverges ($2\\sqrt b\\to\\infty$).",
        "**(b)** $\\lim_{c\\to0^+}[2\\sqrt x]_c^1=2$.",
        "**(c)** $\\int_1^\\infty x^{-p}dx$ converges iff $p>1$; $\\int_0^1x^{-p}dx$ converges iff $p<1$. At infinity the integrand must shrink fast (large $p$ helps); near $0$ it must blow up slowly (small $p$ helps). At $p=1$ both diverge.",
      ),
      fr(
        "(a) Use comparison to decide whether $\\int_1^\\infty\\frac{dx}{x^2+1}$ and $\\int_2^\\infty\\frac{dx}{\\ln x}$ converge. (b) Show that $\\int_0^\\infty x^2e^{-x}dx=2$ by parts. (c) Explain why $\\int_{-1}^1\\frac{dx}{x^2}\\neq-2$.",
        "**(a)** $\\frac1{x^2+1}\\le\\frac1{x^2}$ and $\\int_1^\\infty\\frac{dx}{x^2}=1$, so the first converges. For the second $\\ln x<x$, so $\\frac1{\\ln x}>\\frac1x$ and $\\int\\frac{dx}x$ diverges, so it diverges.",
        "**(b)** $\\int_0^\\infty x^2e^{-x}dx=[-x^2e^{-x}]_0^\\infty+2\\int_0^\\infty xe^{-x}dx=0+2\\cdot1=2$, using $\\int_0^\\infty xe^{-x}dx=1$.",
        "**(c)** The integrand is positive, so no value can be negative. It blows up at $0$, so the fundamental theorem cannot be used across it: $\\int_0^1\\frac{dx}{x^2}$ diverges ($p=2\\ge1$), hence the whole integral diverges.",
      ),
    ],
    "applications-of-integration-area-volume-arc-length-work-average-value": [
      fr(
        "(a) Find the area between $y=2x$ and $y=x^2$. (b) Find the volume when the region under $y=\\sqrt x$ on $[0,4]$ is revolved about the $x$-axis. (c) Find the volume of a sphere of radius $r$ by disks.",
        "**(a)** The curves meet at $x=0,2$ with the line on top: $\\int_0^2(2x-x^2)dx=4-\\frac83=\\frac43$.",
        "**(b)** $\\pi\\int_0^4x\\,dx=\\pi\\cdot8=8\\pi$.",
        "**(c)** $\\pi\\int_{-r}^r(r^2-x^2)dx=\\pi\\left(2r^3-\\frac{2r^3}3\\right)=\\frac43\\pi r^3$.",
      ),
      fr(
        "(a) The region under $y=x^2$ on $[0,2]$ is revolved about the $y$-axis. Find the volume by shells and check it another way. (b) Set up and evaluate the arc length of $y=x^{3/2}$ on $[0,4]$. (c) Find the work to stretch a spring with $k=50$ N/m by $0.4$ m, and the average value of $\\sin x$ on $[0,\\pi]$.",
        "**(a)** Shells: $2\\pi\\int_0^2x\\cdot x^2dx=2\\pi\\cdot4=8\\pi$. Check: the cylinder of radius $2$ and height $4$ has volume $16\\pi$, minus the paraboloid $\\pi\\int_0^4y\\,dy=8\\pi$, gives $8\\pi$.",
        "**(b)** $y'=\\frac32\\sqrt x$, so $L=\\int_0^4\\sqrt{1+\\frac94x}\\,dx=\\frac8{27}(10^{3/2}-1)\\approx9.073$.",
        "**(c)** $W=\\int_0^{0.4}50x\\,dx=25(0.16)=4$ J. Average value $=\\frac1\\pi[-\\cos x]_0^\\pi=\\frac2\\pi\\approx0.637$.",
      ),
    ],
    "power-series-radius-interval-of-convergence-ratio-test-term-by-term": [
      fr(
        "(a) Find the radius of convergence of $\\sum\\frac{x^n}{n!}$ and of $\\sum n!\\,x^n$. (b) Find the radius and interval of convergence of $\\sum\\frac{x^n}n$. (c) Why must the endpoints be tested separately?",
        "**(a)** For the first the ratio $\\frac{|x|}{n+1}\\to0$, so $R=\\infty$. For the second the ratio $(n+1)|x|\\to\\infty$ for $x\\ne0$, so $R=0$.",
        "**(b)** The ratio $\\frac n{n+1}|x|\\to|x|$, so $R=1$. At $x=1$ the harmonic series diverges; at $x=-1$ the alternating harmonic series converges. Interval: $[-1,1)$.",
        "**(c)** At an endpoint the ratio test gives exactly $1$ and is inconclusive; other tests (p-series, alternating series) decide it, and different series with the same $R$ behave differently there.",
      ),
      fr(
        "(a) Find the interval of convergence of $\\sum\\frac{(x-2)^n}{n\\,3^n}$. (b) Starting from $\\frac1{1-x}=\\sum x^n$, find $\\sum_{n\\ge1}\\frac n{2^n}$. (c) Derive the first three terms of the series for $\\arctan x$.",
        "**(a)** The ratio gives $\\frac{|x-2|}3<1$, so center $2$, $R=3$. At $x=5$ it is $\\sum\\frac1n$ (diverges); at $x=-1$ it is $\\sum\\frac{(-1)^n}n$ (converges). Interval: $[-1,5)$.",
        "**(b)** Differentiate: $\\sum nx^{n-1}=\\frac1{(1-x)^2}$; multiply by $x$: $\\sum nx^n=\\frac x{(1-x)^2}$. At $x=\\frac12$ this is $\\frac{0.5}{0.25}=2$.",
        "**(c)** $\\frac1{1+t^2}=1-t^2+t^4-\\cdots$; integrate from $0$ to $x$: $\\arctan x=x-\\frac{x^3}3+\\frac{x^5}5-\\cdots$.",
      ),
    ],
  });
})();
