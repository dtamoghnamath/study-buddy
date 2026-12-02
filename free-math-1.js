// Free-response questions (write a proof or derivation, then reveal the reference answer):
// high school and introductory undergraduate mathematics.

Object.assign(FREE_RESPONSE, {
  derivatives: [
    fr(
      "Prove from the limit definition that if $f$ is differentiable at $x$, then $f$ is continuous at $x$. Write the argument in full sentences.",
      "For $h\\neq0$ write $f(x+h)-f(x)=\\dfrac{f(x+h)-f(x)}{h}\\cdot h$.",
      "As $h\\to0$ the first factor tends to $f'(x)$, which exists, and the second factor tends to $0$. By the product rule for limits, $f(x+h)-f(x)\\to f'(x)\\cdot0=0$.",
      "So $\\lim_{h\\to0}f(x+h)=f(x)$, which is exactly continuity at $x$. (The converse is false: $|x|$ is continuous but not differentiable at $0$.)",
    ),
    fr(
      "Prove the product rule $(fg)'=f'g+fg'$ from the limit definition, assuming $f$ and $g$ are differentiable at $x$.",
      "Add and subtract $f(x+h)g(x)$ in the numerator:",
      "$$\\frac{f(x+h)g(x+h)-f(x)g(x)}{h}=f(x+h)\\,\\frac{g(x+h)-g(x)}{h}+g(x)\\,\\frac{f(x+h)-f(x)}{h}.$$",
      "As $h\\to0$, $f(x+h)\\to f(x)$ because differentiable functions are continuous, the first quotient tends to $g'(x)$, and the second to $f'(x)$. So the limit is $f(x)g'(x)+g(x)f'(x)$.",
    ),
  ],
  integrals: [
    fr(
      "Compute $\\int_0^1x^2\\,dx$ directly from the definition, using right-endpoint Riemann sums with $n$ equal subintervals. Show every step.",
      "With width $\\frac1n$ and right endpoints $x_i=\\frac in$, the sum is $\\sum_{i=1}^n\\left(\\frac in\\right)^2\\frac1n=\\frac1{n^3}\\sum_{i=1}^ni^2$.",
      "Using $\\sum_{i=1}^ni^2=\\frac{n(n+1)(2n+1)}6$, the sum equals $\\frac{(n+1)(2n+1)}{6n^2}=\\frac{2n^2+3n+1}{6n^2}=\\frac13+\\frac1{2n}+\\frac1{6n^2}$.",
      "As $n\\to\\infty$ this tends to $\\frac13$, so $\\int_0^1x^2\\,dx=\\frac13$.",
    ),
    fr(
      "Derive the integration by parts formula from the product rule, then use it to find $\\int xe^x\\,dx$.",
      "The product rule gives $(uv)'=u'v+uv'$. Integrating both sides gives $uv=\\int u'v\\,dx+\\int uv'\\,dx$, so $\\int uv'\\,dx=uv-\\int u'v\\,dx$.",
      "Take $u=x$ and $v'=e^x$, so $u'=1$ and $v=e^x$. Then $\\int xe^x\\,dx=xe^x-\\int e^x\\,dx=xe^x-e^x+C=(x-1)e^x+C$.",
      "Check: $\\frac d{dx}\\big[(x-1)e^x\\big]=e^x+(x-1)e^x=xe^x$.",
    ),
  ],
  limits: [
    fr(
      "Prove, using the $\\varepsilon$-$\\delta$ definition, that $\\lim_{x\\to3}(2x+1)=7$.",
      "Let $\\varepsilon>0$ be given. We need $\\delta>0$ so that $0<|x-3|<\\delta$ implies $|(2x+1)-7|<\\varepsilon$.",
      "Since $|(2x+1)-7|=|2x-6|=2|x-3|$, choose $\\delta=\\frac\\varepsilon2$. Then $0<|x-3|<\\delta$ gives $2|x-3|<2\\delta=\\varepsilon$.",
      "So for every $\\varepsilon$ such a $\\delta$ exists, and the limit is $7$.",
    ),
    fr(
      "Use the squeeze theorem to prove that $\\lim_{x\\to0}x\\sin\\frac1x=0$, and explain why you cannot simply multiply the limits of the two factors.",
      "For $x\\neq0$, $-1\\le\\sin\\frac1x\\le1$, so $-|x|\\le x\\sin\\frac1x\\le|x|$.",
      "Both $-|x|$ and $|x|$ tend to $0$ as $x\\to0$, so by the squeeze theorem $x\\sin\\frac1x\\to0$.",
      "The product rule for limits does not apply directly because $\\lim_{x\\to0}\\sin\\frac1x$ does not exist (the function oscillates between $-1$ and $1$ infinitely often). The squeeze theorem avoids needing it.",
    ),
  ],
  "linear-systems": [
    fr(
      "Prove that a system $ax+by=e,\\ cx+dy=f$ (with $a,b$ not both zero) has no solution, exactly one solution, or infinitely many solutions, and never exactly two.",
      "Eliminate a variable: multiplying the first equation by $d$ and the second by $b$ and subtracting gives $(ad-bc)x=ed-bf$; similarly $(ad-bc)y=af-ce$.",
      "If $ad-bc\\ne0$, these give exactly one solution. If $ad-bc=0$, the rows $(a,b)$ and $(c,d)$ are proportional, say $(c,d)=k(a,b)$ (or $(a,b)$ is a multiple of $(c,d)$). Then the second equation is $k$ times the left side of the first, so either $f=ke$ and the equations describe the same line (infinitely many solutions), or $f\\ne ke$ and the lines are parallel (no solution).",
      "No other case occurs, so the number of solutions is $0$, $1$ or infinite.",
    ),
    fr(
      "Show that if two different points are solutions of a linear system, then every point on the line through them is also a solution. Explain what this says about the number of solutions.",
      "Suppose $(x_1,y_1)$ and $(x_2,y_2)$ both satisfy $ax+by=e$. For any real $t$ consider $(x,y)=\\big(tx_1+(1-t)x_2,\\ ty_1+(1-t)y_2\\big)$.",
      "Then $ax+by=t(ax_1+by_1)+(1-t)(ax_2+by_2)=te+(1-t)e=e$. The same computation works for every equation of the system.",
      "So two solutions force infinitely many (one for each $t$). A linear system can therefore never have exactly two solutions.",
    ),
  ],
  "exponents-logs": [
    fr(
      "Prove the power rule for logarithms, $\\log_b(x^k)=k\\log_bx$ for $x>0$, starting from the definition of a logarithm and the laws of exponents.",
      "Let $m=\\log_bx$, so $b^m=x$ by definition.",
      "Then $x^k=(b^m)^k=b^{mk}$ by the exponent law $(b^m)^k=b^{mk}$.",
      "Reading this as a logarithm statement, $\\log_b(x^k)=mk=k\\log_bx$.",
    ),
    fr(
      "Prove the change-of-base formula $\\log_bx=\\dfrac{\\ln x}{\\ln b}$, and use it to compute $\\log_28$ and to estimate $\\log_{10}5$ given that $\\ln5\\approx1.609$ and $\\ln10\\approx2.303$.",
      "Let $y=\\log_bx$, so $b^y=x$. Taking natural logs of both sides gives $y\\ln b=\\ln x$, hence $y=\\frac{\\ln x}{\\ln b}$.",
      "For $\\log_28$: $\\frac{\\ln8}{\\ln2}=\\frac{3\\ln2}{\\ln2}=3$, matching $2^3=8$.",
      "For $\\log_{10}5$: $\\frac{1.609}{2.303}\\approx0.699$.",
    ),
  ],
  quadratics: [
    fr(
      "Complete the square on $x^2+bx+c$ to show that $x^2+bx+c=0$ has two distinct real roots when $b^2>4c$, one repeated real root when $b^2=4c$, and no real roots when $b^2<4c$.",
      "Complete the square: $x^2+bx+c=\\left(x+\\frac b2\\right)^2+c-\\frac{b^2}4$.",
      "So the equation is $\\left(x+\\frac b2\\right)^2=\\frac{b^2-4c}4$. A square of a real number is never negative, so there is no real solution when $b^2-4c<0$.",
      "If $b^2-4c=0$, then $x=-\\frac b2$ is the only solution. If $b^2-4c>0$, taking square roots gives the two solutions $x=\\frac{-b\\pm\\sqrt{b^2-4c}}2$.",
    ),
    fr(
      "Prove that if $a$, $b$ and $c$ are all odd integers, then $ax^2+bx+c=0$ has no rational root.",
      "Suppose $\\frac pq$ is a root in lowest terms, so $p$ and $q$ are not both even. Multiplying through by $q^2$ gives $ap^2+bpq+cq^2=0$.",
      "Check the parities. If $p$ and $q$ are both odd, each term is odd, and a sum of three odd numbers is odd, not $0$. If $p$ is odd and $q$ is even, then $ap^2$ is odd while $bpq$ and $cq^2$ are even, so the sum is odd. If $p$ is even and $q$ is odd, then $cq^2$ is odd and the other two terms are even, so the sum is odd.",
      "In every case the sum is odd, so it cannot equal $0$. This is a contradiction, so no rational root exists.",
    ),
  ],
  polynomials: [
    fr(
      "Prove the Remainder Theorem: when a polynomial $f(x)$ is divided by $x-a$, the remainder is $f(a)$. Then use it to find the remainder of $x^{10}-3x+5$ divided by $x-1$.",
      "By polynomial division, $f(x)=(x-a)q(x)+r$ where the remainder $r$ has degree less than $1$, so $r$ is a constant.",
      "Substituting $x=a$ gives $f(a)=(a-a)q(a)+r=r$. So $r=f(a)$.",
      "For $f(x)=x^{10}-3x+5$ and $a=1$: $f(1)=1-3+5=3$, so the remainder is $3$.",
    ),
    fr(
      "Prove that $x-1$ divides $x^n-1$ for every positive integer $n$, and find the quotient.",
      "By the Factor Theorem it is enough to check that $f(1)=1^n-1=0$, so $x-1$ is a factor.",
      "To find the quotient, multiply out: $(x-1)(x^{n-1}+x^{n-2}+\\cdots+x+1)=x^n+x^{n-1}+\\cdots+x-x^{n-1}-\\cdots-x-1$. All middle terms cancel in pairs, leaving $x^n-1$.",
      "So $x^n-1=(x-1)(x^{n-1}+x^{n-2}+\\cdots+1)$. For example, $x^3-1=(x-1)(x^2+x+1)$.",
    ),
  ],
  "functions-transformations": [
    fr(
      "Prove that if $f$ has an inverse, the graph of $f^{-1}$ is the reflection of the graph of $f$ in the line $y=x$.",
      "The point $(a,b)$ lies on the graph of $f$ exactly when $f(a)=b$.",
      "Applying $f^{-1}$ to both sides gives $a=f^{-1}(b)$, which says exactly that $(b,a)$ lies on the graph of $f^{-1}$. The statements are equivalent in both directions.",
      "So the graph of $f^{-1}$ is the set of points $(b,a)$ obtained by swapping the coordinates of points $(a,b)$ on the graph of $f$. Swapping the coordinates is the reflection in the line $y=x$.",
    ),
    fr(
      "Prove that $f(x)=x^3+x$ is one-to-one on the real numbers, so that it has an inverse function.",
      "Suppose $f(x)=f(y)$, so $x^3+x=y^3+y$. Rearranging gives $x^3-y^3+x-y=0$, which factors as $(x-y)(x^2+xy+y^2+1)=0$.",
      "The second factor is always positive: $x^2+xy+y^2=\\left(x+\\frac y2\\right)^2+\\frac34y^2\\ge0$, so $x^2+xy+y^2+1\\ge1$.",
      "Hence $x-y=0$, so $x=y$. Different inputs always give different outputs, so $f$ is one-to-one and has an inverse.",
    ),
  ],
  trigonometry: [
    fr(
      "Starting from the unit circle definition of sine and cosine, prove $\\sin^2\\theta+\\cos^2\\theta=1$, and then derive $1+\\tan^2\\theta=\\sec^2\\theta$.",
      "A point on the unit circle at angle $\\theta$ has coordinates $(\\cos\\theta,\\sin\\theta)$, and every point on the unit circle satisfies $x^2+y^2=1$. So $\\cos^2\\theta+\\sin^2\\theta=1$.",
      "Divide both sides by $\\cos^2\\theta$ (where it is nonzero): $1+\\frac{\\sin^2\\theta}{\\cos^2\\theta}=\\frac1{\\cos^2\\theta}$, that is $1+\\tan^2\\theta=\\sec^2\\theta$.",
    ),
    fr(
      "Use the formula $\\cos(A+B)=\\cos A\\cos B-\\sin A\\sin B$ to derive the double-angle formulas for $\\cos2\\theta$ in terms of $\\cos\\theta$ only, and then compute $\\cos15^\\circ$ from $\\cos30^\\circ$.",
      "Put $A=B=\\theta$: $\\cos2\\theta=\\cos^2\\theta-\\sin^2\\theta$. Using $\\sin^2\\theta=1-\\cos^2\\theta$ gives $\\cos2\\theta=2\\cos^2\\theta-1$.",
      "Rearranging, $\\cos^2\\theta=\\frac{1+\\cos2\\theta}2$. With $\\theta=15^\\circ$ and $\\cos30^\\circ=\\frac{\\sqrt3}2$: $\\cos^215^\\circ=\\frac{1+\\sqrt3/2}2=\\frac{2+\\sqrt3}4$.",
      "Since $\\cos15^\\circ>0$, $\\cos15^\\circ=\\frac{\\sqrt{2+\\sqrt3}}2\\approx0.966$.",
    ),
  ],
  "sequences-series": [
    fr(
      "Prove by induction that $1+3+5+\\cdots+(2n-1)=n^2$ for every positive integer $n$.",
      "Base case: $n=1$ gives $1=1^2$.",
      "Inductive step: assume $1+3+\\cdots+(2k-1)=k^2$. Then $1+3+\\cdots+(2k-1)+(2k+1)=k^2+2k+1=(k+1)^2$.",
      "So the statement for $k$ implies it for $k+1$. By induction it holds for all $n\\ge1$.",
    ),
    fr(
      "Prove that $\\dfrac1{1\\cdot2}+\\dfrac1{2\\cdot3}+\\cdots+\\dfrac1{n(n+1)}=\\dfrac n{n+1}$ by telescoping, and state the sum of the infinite series.",
      "Write each term as a difference: $\\frac1{k(k+1)}=\\frac1k-\\frac1{k+1}$.",
      "Then the sum is $\\left(1-\\frac12\\right)+\\left(\\frac12-\\frac13\\right)+\\cdots+\\left(\\frac1n-\\frac1{n+1}\\right)$. Every middle term cancels, leaving $1-\\frac1{n+1}=\\frac n{n+1}$.",
      "As $n\\to\\infty$, $\\frac n{n+1}\\to1$, so the infinite series sums to $1$.",
    ),
  ],
  combinatorics: [
    fr(
      "Prove Pascal's rule $\\binom nk=\\binom{n-1}{k-1}+\\binom{n-1}k$ with a counting argument rather than algebra.",
      "Count the $k$-element subsets of $\\{1,2,\\dots,n\\}$. There are $\\binom nk$ of them.",
      "Split them by whether they contain the element $n$. Subsets containing $n$ are formed by choosing the other $k-1$ elements from $\\{1,\\dots,n-1\\}$: $\\binom{n-1}{k-1}$ ways.",
      "Subsets not containing $n$ choose all $k$ elements from $\\{1,\\dots,n-1\\}$: $\\binom{n-1}k$ ways. The two cases cover everything without overlap, so $\\binom nk=\\binom{n-1}{k-1}+\\binom{n-1}k$.",
    ),
    fr(
      "Prove that an $n$-element set has exactly $2^n$ subsets in two different ways: by counting choices, and by using binomial coefficients.",
      "Way 1: to build a subset, decide for each of the $n$ elements whether it is in or out. There are $2$ choices for each element, independently, giving $2\\cdot2\\cdots2=2^n$ subsets.",
      "Way 2: the number of subsets of size $k$ is $\\binom nk$, so the total is $\\sum_{k=0}^n\\binom nk$. By the binomial theorem, $(1+1)^n=\\sum_{k=0}^n\\binom nk1^{n-k}1^k=\\sum_k\\binom nk$, so the total is $2^n$.",
      "The two counts must agree, which also proves $\\sum_k\\binom nk=2^n$.",
    ),
  ],
  geometry: [
    fr(
      "Prove that the angles of any triangle add up to $180^\\circ$, using a line through one vertex parallel to the opposite side. State which theorems about parallel lines you use.",
      "Let the triangle be $ABC$ and draw the line $\\ell$ through $A$ parallel to $BC$. The line $\\ell$ and the sides $AB$ and $AC$ make three angles at $A$ that together form a straight angle of $180^\\circ$.",
      "The two outer angles at $A$ are alternate interior angles with $\\angle B$ and $\\angle C$ (with $AB$ and $AC$ as transversals of the parallel lines $\\ell$ and $BC$), so they equal $\\angle B$ and $\\angle C$.",
      "The middle angle at $A$ is $\\angle A$ itself. So $\\angle A+\\angle B+\\angle C=180^\\circ$.",
    ),
    fr(
      "Prove Thales' theorem: an angle inscribed in a semicircle is a right angle. Use isosceles triangles.",
      "Let $AB$ be a diameter with center $O$ and let $C$ be on the circle. Draw $OC$. Then $OA=OB=OC$ because they are radii.",
      "Triangles $OAC$ and $OBC$ are isosceles, so $\\angle OAC=\\angle OCA=\\alpha$ and $\\angle OBC=\\angle OCB=\\beta$.",
      "The angles of triangle $ABC$ sum to $180^\\circ$: $\\alpha+\\beta+(\\alpha+\\beta)=180^\\circ$, so $\\alpha+\\beta=90^\\circ$. But $\\angle ACB=\\alpha+\\beta$, so it is a right angle.",
    ),
  ],
  probability: [
    fr(
      "Prove the complement rule $P(A^c)=1-P(A)$ from the axioms of probability, and use it to find the probability of rolling at least one six in four rolls of a fair die.",
      "$A$ and $A^c$ are disjoint and their union is the whole sample space, so by additivity $P(A)+P(A^c)=P(\\Omega)=1$. Hence $P(A^c)=1-P(A)$.",
      "Let $A$ be the event \"at least one six in four rolls\". Its complement is \"no six in all four rolls\", which has probability $\\left(\\frac56\\right)^4$ by independence.",
      "So $P(A)=1-\\left(\\frac56\\right)^4=1-\\frac{625}{1296}=\\frac{671}{1296}\\approx0.518$.",
    ),
    fr(
      "Derive Bayes' theorem from the definition of conditional probability, then apply it: $1\\%$ of people have a disease, a test detects it $95\\%$ of the time when present and gives a false positive $10\\%$ of the time when absent. What is $P(\\text{disease}\\mid\\text{positive})$?",
      "By definition $P(A\\mid B)=\\frac{P(A\\cap B)}{P(B)}$ and $P(A\\cap B)=P(B\\mid A)P(A)$. So $P(A\\mid B)=\\frac{P(B\\mid A)P(A)}{P(B)}$.",
      "Here $P(\\text{positive})=0.01\\cdot0.95+0.99\\cdot0.10=0.0095+0.099=0.1085$ by the law of total probability.",
      "Then $P(\\text{disease}\\mid\\text{positive})=\\frac{0.0095}{0.1085}\\approx0.088$, about $8.8\\%$. Most positives are false positives because the disease is rare.",
    ),
  ],
  "logic-proofs": [
    fr(
      "Prove directly that the sum of two odd integers is even. Then prove, by contrapositive, that if $n^2$ is even then $n$ is even.",
      "Direct proof: let the integers be $2a+1$ and $2b+1$. Their sum is $2a+2b+2=2(a+b+1)$, which is even.",
      "Contrapositive: the statement \"if $n^2$ is even then $n$ is even\" is equivalent to \"if $n$ is odd then $n^2$ is odd\". Suppose $n=2k+1$. Then $n^2=4k^2+4k+1=2(2k^2+2k)+1$, which is odd.",
      "The contrapositive is true, so the original statement is true.",
    ),
    fr(
      "Prove by strong induction that every integer $n\\ge2$ can be written as a product of primes.",
      "Base case: $n=2$ is prime, which counts as a product of one prime.",
      "Inductive step: assume every integer from $2$ up to $n-1$ is a product of primes, and consider $n$. If $n$ is prime, we are done. Otherwise $n=ab$ with $1<a,b<n$.",
      "By the strong induction hypothesis, both $a$ and $b$ are products of primes, so $n=ab$ is as well. By strong induction the claim holds for all $n\\ge2$.",
    ),
  ],
});
