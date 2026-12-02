// Free-response questions for guides added after the first library (batch 5: high school math and statistics).

Object.assign(FREE_RESPONSE, {
  factoring: [
    fr(
      "Show that $x^4+4$ can be factored over the integers as $(x^2+2x+2)(x^2-2x+2)$, and explain the idea that makes this possible even though $x^4+4$ looks like a sum, not a difference.",
      "Write $x^4+4=x^4+4x^2+4-4x^2=(x^2+2)^2-(2x)^2$: add and subtract $4x^2$ to complete a square.",
      "Now it is a difference of squares, $a^2-b^2$ with $a=x^2+2$ and $b=2x$, so it factors as $(a-b)(a+b)=(x^2+2-2x)(x^2+2+2x)$.",
      "Check by expanding: $(x^2+2x+2)(x^2-2x+2)=(x^2+2)^2-(2x)^2=x^4+4x^2+4-4x^2=x^4+4$ ✓. The trick is to create a middle term that makes a perfect square and then subtract another perfect square.",
    ),
    fr(
      "Factor $x^3-6x^2+11x-6$ completely, using the rational root theorem to find the first factor, and verify your answer.",
      "Any rational root is a divisor of the constant term $-6$ over a divisor of the leading coefficient $1$, so the candidates are $\\pm1,\\pm2,\\pm3,\\pm6$.",
      "Test $x=1$: $1-6+11-6=0$, so $x-1$ is a factor. Dividing, $x^3-6x^2+11x-6=(x-1)(x^2-5x+6)$.",
      "The quadratic factors as $(x-2)(x-3)$ (product $6$, sum $-5$), so the full factorization is $(x-1)(x-2)(x-3)$ with roots $1,2,3$. Check: $(x-1)(x-2)(x-3)$ has constant term $-6$ and the coefficient of $x^2$ is $-(1+2+3)=-6$ ✓.",
    ),
  ],
  "rational-functions": [
    fr(
      "Find the holes, vertical asymptotes and horizontal asymptote of $f(x)=\\dfrac{3x^2-3}{x^2+x-2}$.",
      "Factor: the numerator is $3(x-1)(x+1)$ and the denominator is $(x+2)(x-1)$. The common factor is $x-1$.",
      "Because $x-1$ cancels, there is a **hole** at $x=1$. The simplified function is $\\frac{3(x+1)}{x+2}$, which at $x=1$ gives $\\frac{3\\cdot2}{3}=2$, so the hole is at $(1,2)$.",
      "The factor $x+2$ does not cancel, so there is a **vertical asymptote** at $x=-2$. The degrees of the numerator and denominator are equal ($2$), so the horizontal asymptote is the ratio of leading coefficients, $y=\\frac31=3$.",
    ),
    fr(
      "Simplify $g(x)=\\dfrac{x^2+x-6}{x-2}$, describe its graph precisely, and explain why the graph is not exactly the same as the line you obtain.",
      "Factor the numerator: $x^2+x-6=(x+3)(x-2)$, so $g(x)=\\frac{(x+3)(x-2)}{x-2}=x+3$ for $x\\ne2$.",
      "The graph is the line $y=x+3$ with a hole at $x=2$, where $y=5$, so the hole is at $(2,5)$.",
      "It is not exactly the line because $g(2)$ is undefined (division by $0$), while the line $y=x+3$ has the value $5$ at $x=2$. Two functions are the same only if they have the same domain and rule. The hole records the missing point.",
    ),
  ],
  "trig-identities": [
    fr(
      "Starting from the formula $\\cos(A-B)=\\cos A\\cos B+\\sin A\\sin B$ and the facts $\\cos\\left(\\frac\\pi2-x\\right)=\\sin x$ and $\\sin\\left(\\frac\\pi2-x\\right)=\\cos x$, derive the formula for $\\sin(A+B)$.",
      "Use the cofunction identity: $\\sin(A+B)=\\cos\\left(\\frac\\pi2-(A+B)\\right)=\\cos\\left(\\left(\\frac\\pi2-A\\right)-B\\right)$.",
      "Apply the difference formula with the angles $\\frac\\pi2-A$ and $B$: $\\cos\\left(\\frac\\pi2-A\\right)\\cos B+\\sin\\left(\\frac\\pi2-A\\right)\\sin B$.",
      "Now substitute the cofunction identities: $\\cos\\left(\\frac\\pi2-A\\right)=\\sin A$ and $\\sin\\left(\\frac\\pi2-A\\right)=\\cos A$. This gives $\\sin(A+B)=\\sin A\\cos B+\\cos A\\sin B$.",
    ),
    fr(
      "Prove that $(\\sin\\theta+\\cos\\theta)^2=1+\\sin2\\theta$, and use it to find $\\sin2\\theta$ when $\\sin\\theta+\\cos\\theta=\\frac12$.",
      "Expand the left side: $(\\sin\\theta+\\cos\\theta)^2=\\sin^2\\theta+2\\sin\\theta\\cos\\theta+\\cos^2\\theta$.",
      "Use $\\sin^2\\theta+\\cos^2\\theta=1$ and $2\\sin\\theta\\cos\\theta=\\sin2\\theta$ to get $1+\\sin2\\theta$, which proves the identity.",
      "If $\\sin\\theta+\\cos\\theta=\\frac12$, then $\\left(\\frac12\\right)^2=1+\\sin2\\theta$, so $\\sin2\\theta=\\frac14-1=-\\frac34$. This is a valid value since it lies between $-1$ and $1$.",
    ),
  ],
  "congruence-similarity": [
    fr(
      "Prove that the diagonals of a parallelogram bisect each other, using congruent triangles.",
      "Let $ABCD$ be a parallelogram with diagonals $AC$ and $BD$ meeting at $E$. Opposite sides of a parallelogram are parallel and equal, so $AB\\parallel DC$ and $AB=DC$.",
      "Because $AB\\parallel DC$, alternate interior angles are equal: $\\angle BAE=\\angle DCE$ (transversal $AC$) and $\\angle ABE=\\angle CDE$ (transversal $BD$).",
      "So triangles $ABE$ and $CDE$ have two equal angles and the included side $AB=CD$, so they are congruent by ASA. By CPCTC, $AE=CE$ and $BE=DE$: each diagonal cuts the other in half.",
    ),
    fr(
      "Prove that if two similar triangles have scale factor $k$, then their areas have ratio $k^2$, and apply it: two similar triangles have corresponding sides $4\\ \\text{cm}$ and $10\\ \\text{cm}$, and the smaller has area $8\\ \\text{cm}^2$. Find the area of the larger.",
      "In similar triangles, corresponding bases satisfy $b'=kb$ and corresponding heights satisfy $h'=kh$ (altitudes are corresponding lengths and scale by the same factor).",
      "The areas are $A=\\frac12bh$ and $A'=\\frac12(kb)(kh)=k^2\\cdot\\frac12bh=k^2A$, so $\\frac{A'}{A}=k^2$.",
      "Here $k=\\frac{10}{4}=2.5$, so the area ratio is $2.5^2=6.25$ and the larger triangle has area $8\\times6.25=50\\ \\text{cm}^2$.",
    ),
  ],
  "conditional-probability": [
    fr(
      "An email filter flags $90\\%$ of spam and, by mistake, $5\\%$ of legitimate email. If $2\\%$ of all email is spam, what is the probability that a flagged email is actually spam? Explain why the answer is so low.",
      "Let $S$ be spam and $F$ be flagged. We know $P(S)=0.02$, $P(F\\mid S)=0.90$ and $P(F\\mid S^c)=0.05$.",
      "By total probability, $P(F)=0.90(0.02)+0.05(0.98)=0.018+0.049=0.067$.",
      "By Bayes' theorem, $P(S\\mid F)=\\frac{0.018}{0.067}\\approx0.269$, about $27\\%$. The answer is low because legitimate email is so much more common ($98\\%$) that even a $5\\%$ false flag rate produces more false alarms ($0.049$) than true catches ($0.018$): the base rate matters.",
    ),
    fr(
      "Prove that if events $A$ and $B$ are independent, then $A$ and the complement $B^c$ are also independent.",
      "We know $P(A\\cap B)=P(A)P(B)$. We must show $P(A\\cap B^c)=P(A)P(B^c)$.",
      "The event $A$ is the disjoint union of $A\\cap B$ and $A\\cap B^c$, so $P(A\\cap B^c)=P(A)-P(A\\cap B)$.",
      "Substituting independence: $P(A\\cap B^c)=P(A)-P(A)P(B)=P(A)\\big(1-P(B)\\big)=P(A)P(B^c)$. So $A$ and $B^c$ are independent. (Learning that $B$ did not happen tells us nothing about $A$, just as learning that it did.)",
    ),
  ],
  "sampling-design": [
    fr(
      "Design an experiment to test whether a new study technique improves quiz scores for students in your school. Describe the sample, how you assign students, the control, how you reduce bias, and what you would compare.",
      "Sample and assignment: choose a random sample of students (for example from a list, using random numbers). Then use random assignment to place half in the treatment group, which is taught the new technique, and half in the control group, which studies as usual.",
      "Control and fairness: give both groups the same material, time and quiz, and make sure the quiz is graded by someone who does not know who was in which group (blinding the evaluator). Subjects cannot be blinded to a study method, so say so as a limitation. If the groups differ in prior ability, block by previous grade before assigning.",
      "Analysis: compare the mean quiz scores of the two groups, and use the sample size to judge whether the difference is larger than chance. Because of random assignment, a real difference can be attributed to the technique, not to existing differences between students.",
    ),
    fr(
      "A pollster wants a $95\\%$ margin of error of about $2\\%$ for a proportion. Use the rule $\\text{margin}\\approx\\frac1{\\sqrt n}$ to find the sample size needed. Then explain why surveying $2500$ of the pollster's friends would not give a valid poll.",
      "Set $\\frac1{\\sqrt n}=0.02$. Then $\\sqrt n=\\frac1{0.02}=50$, so $n=2500$ people are needed in a random sample.",
      "The margin of error describes only random sampling variation, and it applies only if the sample is chosen randomly from the population of interest.",
      "A sample of friends is a convenience sample: friends tend to be alike in age, location and opinions, so the sample is biased (selection bias). The bias does not shrink as the sample grows, so $2500$ friends would be precisely wrong. A valid poll needs a random sample from the whole population, and careful handling of nonresponse.",
    ),
  ],
});
