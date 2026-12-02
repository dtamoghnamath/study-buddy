// Free-response questions for guides added after the first library (batch 1: mathematics).

Object.assign(FREE_RESPONSE, {
  "inequalities-absolute-value": [
    fr(
      "Prove the reverse triangle inequality $\\big||a|-|b|\\big|\\le|a-b|$ for all real numbers $a$ and $b$, using the triangle inequality $|x+y|\\le|x|+|y|$.",
      "Write $a=(a-b)+b$. By the triangle inequality, $|a|\\le|a-b|+|b|$, so $|a|-|b|\\le|a-b|$.",
      "Swap the roles of $a$ and $b$: $|b|\\le|b-a|+|a|$, so $|b|-|a|\\le|b-a|=|a-b|$, that is $-(|a|-|b|)\\le|a-b|$.",
      "Together, $-|a-b|\\le|a|-|b|\\le|a-b|$, which says exactly $\\big||a|-|b|\\big|\\le|a-b|$.",
    ),
    fr(
      "Prove that for all positive real numbers $a$ and $b$, $\\dfrac ab+\\dfrac ba\\ge2$, and find exactly when equality holds.",
      "Since $a,b>0$ we can multiply by $ab$ without changing the direction of the inequality. The claim is equivalent to $a^2+b^2\\ge2ab$.",
      "Rearrange: $a^2-2ab+b^2\\ge0$, which is $(a-b)^2\\ge0$. This is true for all real $a,b$, because a square is never negative. Since every step is reversible, the original inequality holds.",
      "Equality holds exactly when $(a-b)^2=0$, that is when $a=b$. For example $\\frac21+\\frac12=2.5>2$ but $\\frac33+\\frac33=2$.",
    ),
  ],
  "graphing-lines": [
    fr(
      "Prove that the lines $y=m_1x+b_1$ and $y=m_2x+b_2$ (with $m_1,m_2\\ne0$) are perpendicular exactly when $m_1m_2=-1$. Use the Pythagorean theorem and the point where they cross, or shifted copies through the origin.",
      "Shifting a line does not change its slope or its direction, so we may take both lines through the origin: $y=m_1x$ and $y=m_2x$. Take the points $P=(1,m_1)$ and $Q=(1,m_2)$ on them.",
      "The lines are perpendicular exactly when triangle $OPQ$ has a right angle at $O$, which by the Pythagorean theorem (and its converse) holds exactly when $|OP|^2+|OQ|^2=|PQ|^2$.",
      "Compute: $|OP|^2=1+m_1^2$, $|OQ|^2=1+m_2^2$, $|PQ|^2=(m_1-m_2)^2$. The condition becomes $2+m_1^2+m_2^2=m_1^2-2m_1m_2+m_2^2$, so $2=-2m_1m_2$ and $m_1m_2=-1$.",
    ),
    fr(
      "Derive the point-slope form of a line from the definition of slope, and use it to find the equation of the line through $(2,-1)$ and $(5,8)$ in slope-intercept form.",
      "Let $(x,y)$ be any other point on the line through $(x_1,y_1)$ with slope $m$. By the definition of slope, $\\frac{y-y_1}{x-x_1}=m$, so $y-y_1=m(x-x_1)$ (this is also true at $x=x_1$).",
      "The slope through $(2,-1)$ and $(5,8)$ is $m=\\frac{8-(-1)}{5-2}=\\frac93=3$.",
      "Using the point $(2,-1)$: $y+1=3(x-2)$, so $y=3x-7$. Check with the other point: $3(5)-7=8$ ✓.",
    ),
  ],
  "unit-circle-radians": [
    fr(
      "Derive the exact values of $\\sin30^\\circ$ and $\\cos30^\\circ$ using an equilateral triangle, and then find $\\sin60^\\circ$ and $\\tan60^\\circ$.",
      "Take an equilateral triangle with side $2$ and draw an altitude from one vertex to the opposite side. It bisects that side and the vertex angle, giving a right triangle with hypotenuse $2$, a short leg of $1$, and angles $30^\\circ$, $60^\\circ$ and $90^\\circ$.",
      "By the Pythagorean theorem, the altitude (the long leg) is $\\sqrt{2^2-1^2}=\\sqrt3$.",
      "The short leg is opposite the $30^\\circ$ angle, so $\\sin30^\\circ=\\frac12$ and $\\cos30^\\circ=\\frac{\\sqrt3}2$. The same triangle gives $\\sin60^\\circ=\\frac{\\sqrt3}2$ and $\\tan60^\\circ=\\frac{\\sqrt3}1=\\sqrt3$.",
    ),
    fr(
      "A circular sector has radius $6\\ \\text{cm}$ and central angle $\\frac{2\\pi}3$. Prove the sector area formula $A=\\frac12r^2\\theta$ and use it, together with $s=r\\theta$, to find the area and perimeter of this sector.",
      "The sector with angle $\\theta$ is the fraction $\\frac\\theta{2\\pi}$ of the whole disk, so $A=\\frac\\theta{2\\pi}\\cdot\\pi r^2=\\frac12r^2\\theta$.",
      "For $r=6$ and $\\theta=\\frac{2\\pi}3$: $A=\\frac12\\cdot36\\cdot\\frac{2\\pi}3=12\\pi\\approx37.7\\ \\text{cm}^2$.",
      "The arc length is $s=r\\theta=6\\cdot\\frac{2\\pi}3=4\\pi\\approx12.57\\ \\text{cm}$, so the perimeter is two radii plus the arc: $12+4\\pi\\approx24.57\\ \\text{cm}$.",
    ),
  ],
  "law-sines-cosines": [
    fr(
      "Prove the law of cosines $c^2=a^2+b^2-2ab\\cos C$ by placing the triangle in a coordinate system and using the distance formula.",
      "Put vertex $C$ at the origin with side $CB$ along the positive $x$-axis, so $B=(a,0)$. Since $CA=b$ and the angle at $C$ is $C$, the vertex $A$ is at $(b\\cos C,\\ b\\sin C)$.",
      "The side $c$ is the distance from $A$ to $B$: $c^2=(b\\cos C-a)^2+(b\\sin C)^2$.",
      "Expanding: $c^2=b^2\\cos^2C-2ab\\cos C+a^2+b^2\\sin^2C=a^2+b^2(\\cos^2C+\\sin^2C)-2ab\\cos C=a^2+b^2-2ab\\cos C$.",
    ),
    fr(
      "Show that the area of a triangle is $\\frac12ab\\sin C$, and use the area written in three ways to prove the law of sines.",
      "Take $a$ as the base. The height from the opposite vertex is $b\\sin C$ (the altitude of the right triangle with hypotenuse $b$ and angle $C$). So the area is $\\frac12\\cdot a\\cdot b\\sin C$.",
      "The same argument with other pairs of sides gives the area as $\\frac12bc\\sin A$ and $\\frac12ac\\sin B$.",
      "Equating: $\\frac12ab\\sin C=\\frac12bc\\sin A=\\frac12ac\\sin B$. Dividing everything by $\\frac12abc$ gives $\\frac{\\sin C}c=\\frac{\\sin A}a=\\frac{\\sin B}b$, which is the law of sines.",
    ),
  ],
  "techniques-of-integration": [
    fr(
      "Find $\\int x^2e^x\\,dx$ using integration by parts twice, and check your answer by differentiating.",
      "First pass: let $u=x^2$ and $dv=e^xdx$, so $du=2x\\,dx$ and $v=e^x$. Then $\\int x^2e^xdx=x^2e^x-2\\int xe^xdx$.",
      "Second pass on $\\int xe^xdx$: $u=x$, $dv=e^xdx$ gives $xe^x-\\int e^xdx=xe^x-e^x$.",
      "So $\\int x^2e^xdx=x^2e^x-2(xe^x-e^x)+C=e^x(x^2-2x+2)+C$. Check: $\\frac d{dx}\\big[e^x(x^2-2x+2)\\big]=e^x(x^2-2x+2)+e^x(2x-2)=e^xx^2$ ✓.",
    ),
    fr(
      "Evaluate $\\int\\dfrac{3x+5}{(x+1)(x+2)}\\,dx$ using partial fractions, showing how the constants are found.",
      "Write $\\frac{3x+5}{(x+1)(x+2)}=\\frac A{x+1}+\\frac B{x+2}$. Multiplying through gives $3x+5=A(x+2)+B(x+1)$.",
      "Set $x=-1$: $2=A(1)$, so $A=2$. Set $x=-2$: $-1=B(-1)$, so $B=1$. (Check at $x=0$: $\\frac52=\\frac21+\\frac12$ ✓.)",
      "Therefore $\\int\\frac{3x+5}{(x+1)(x+2)}dx=2\\ln|x+1|+\\ln|x+2|+C$.",
    ),
  ],
  "series-convergence-tests": [
    fr(
      "Prove that the series $\\sum_{n=1}^\\infty\\frac1{n^p}$ converges if and only if $p>1$, using the integral test.",
      "For $p>0$ the function $f(x)=x^{-p}$ is positive and decreasing on $[1,\\infty)$, so the integral test applies. (For $p\\le0$ the terms do not tend to $0$, so the series diverges.)",
      "If $p\\ne1$, $\\int_1^N x^{-p}dx=\\frac{N^{1-p}-1}{1-p}$. For $p>1$ this tends to $\\frac1{p-1}$ as $N\\to\\infty$, so the integral converges. For $0<p<1$ it tends to $\\infty$.",
      "If $p=1$, $\\int_1^N\\frac{dx}x=\\ln N\\to\\infty$. So the integral converges exactly when $p>1$, and by the integral test so does the series.",
    ),
    fr(
      "Prove the ratio test in the case $L=\\lim\\left|\\frac{a_{n+1}}{a_n}\\right|<1$: show that $\\sum a_n$ converges absolutely by comparing it with a geometric series.",
      "Pick a number $r$ with $L<r<1$. Because the ratios tend to $L$, there is an $N$ such that $\\left|\\frac{a_{n+1}}{a_n}\\right|<r$ for all $n\\ge N$.",
      "Then $|a_{N+1}|<r|a_N|$, $|a_{N+2}|<r|a_{N+1}|<r^2|a_N|$, and in general $|a_{N+k}|<r^k|a_N|$.",
      "The series $\\sum_kr^k|a_N|$ is geometric with ratio $r<1$, so it converges. By the comparison test, $\\sum|a_n|$ converges (finitely many early terms do not matter), so $\\sum a_n$ converges absolutely.",
    ),
  ],
});
