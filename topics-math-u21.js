// Built-in topics (Mathematics, undergraduate, Discrete mathematics, part 1): recurrence relations; generating functions;
// inclusion-exclusion.
(() => {
  const { text, line, circle, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "recurrence-relations-linear-constant-coefficients-characteristic-roots-solving",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Recurrence Relations: Characteristic Roots, Repeated and Complex Roots, Nonhomogeneous Terms",
      keywords: ["solve a linear recurrence with constant coefficients", "characteristic equation of a recurrence", "repeated roots in a recurrence", "closed form of a recurrence", "nonhomogeneous recurrence particular solution", "second order linear recurrence", "domino tilings recurrence", "modeling with recurrence relations", "iteration and telescoping to solve a recurrence", "complex roots in a recurrence", "linear homogeneous recurrence", "solve a recurrence relation", "linear recurrence relations"],
      intro: [
        "A **recurrence relation** defines each term of a sequence from earlier terms, such as $a_n=5a_{n-1}-6a_{n-2}$. Recurrences describe anything that grows step by step: loans, populations, algorithm running times, and the number of ways to build a structure one piece at a time.",
        "For linear recurrences with constant coefficients there is a complete method, parallel to solving constant-coefficient differential equations: substitute $a_n=r^n$, solve the **characteristic equation**, and combine the solutions to fit the starting values.",
        "This guide covers distinct, repeated and complex roots, nonhomogeneous terms, solving by iteration, and modelling a counting problem (domino tilings) with a recurrence.",
      ],
      key: [
        "**The setup.** $a_n=c_1a_{n-1}+\\cdots+c_ka_{n-k}+g(n)$ with $k$ initial values. It is **homogeneous** when $g=0$.",
        "**Distinct roots.** Try $a_n=r^n$: $r^k=c_1r^{k-1}+\\cdots+c_k$. If the roots $r_i$ are distinct, $a_n=\\sum A_ir_i^n$. For $a_n=5a_{n-1}-6a_{n-2}$ with $a_0=1$, $a_1=4$: $r^2-5r+6=0$ gives $r=2,3$, and $A+B=1$, $2A+3B=4$ give $a_n=2\\cdot3^n-2^n$: $1,4,14,46,146,\\ldots$.",
        "**Repeated roots.** A root $r$ of multiplicity $m$ contributes $(A_0+A_1n+\\cdots+A_{m-1}n^{m-1})r^n$. For $a_n=4a_{n-1}-4a_{n-2}$, $a_0=1$, $a_1=0$: $r=2$ twice, $a_n=(1-n)2^n$, giving $1,0,-4,-16,-48,\\ldots$.",
        "**Complex roots.** A root $r=\\rho e^{i\\theta}$ gives $\\rho^n(A\\cos n\\theta+B\\sin n\\theta)$. For $a_n=2a_{n-1}-2a_{n-2}$, $a_0=0$, $a_1=1$: $r=1\\pm i$, $\\rho=\\sqrt2$, $\\theta=\\frac\\pi4$, and the sequence is $0,1,2,2,0,-4,-8,-8,\\ldots$ (it oscillates while growing).",
        "**Nonhomogeneous terms.** The general solution is the homogeneous solution plus any particular solution. For $a_n=3a_{n-1}+2^n$, $a_0=1$: try $C2^n$, which gives $C=-2$, so $a_n=A3^n-2^{n+1}$ with $A=3$, hence $a_n=3^{n+1}-2^{n+1}$: $1,5,19,65,211,\\ldots$.",
        "**Iteration.** Sometimes unrolling works at once: $a_n=a_{n-1}+n$, $a_0=0$ gives $a_n=\\frac{n(n+1)}2$, and $T_n=2T_{n-1}+1$ gives $2^n-1$. For divide and conquer, $T(n)=2T(n/2)+n$, $T(1)=1$ gives $T(2^k)=2^k(k+1)$: $1,4,12,32,80,\\ldots$.",
        "**Modelling.** Count the tilings of a $2\\times n$ board by $2\\times1$ dominoes: the last column is a vertical domino ($f_{n-1}$ ways) or the last two columns are two stacked horizontal dominoes ($f_{n-2}$ ways), so $f_n=f_{n-1}+f_{n-2}$ with $f_1=1$, $f_2=2$: $1,2,3,5,8,\\ldots$.",
      ],
      theory: [
        "**Why $r^n$ works.** Substituting $a_n=r^n$ into a homogeneous linear recurrence and dividing by $r^{n-k}$ leaves the characteristic polynomial. Any combination of solutions is a solution, and the $k$ initial values determine the sequence uniquely, so the solutions form a $k$-dimensional space; $k$ independent solutions therefore describe all of them.",
        "**Why repeated roots give $nr^n$.** For $a_n=2ra_{n-1}-r^2a_{n-2}$ (double root $r$), test $a_n=nr^n$: $2r\\cdot(n-1)r^{n-1}-r^2(n-2)r^{n-2}=r^n(2n-2-n+2)=nr^n$. It works, and $r^n$ and $nr^n$ are independent.",
        "**Guessing a particular solution.** For a polynomial forcing term, try a polynomial of the same degree; for $s^n$, try $Cs^n$, or $Cns^n$ if $s$ is already a root of the characteristic equation (the same resonance rule as for differential equations).",
        "**Growth is governed by the largest root.** If $|r_1|$ is the largest modulus among the roots, $a_n$ grows like $|r_1|^n$ (times a power of $n$ for repeated roots). For $2\\cdot3^n-2^n$, the root $3$ dominates.",
      ],
      proofs: [
        "**Verifying the example.** $a_2=5\\cdot4-6\\cdot1=14$ and the formula gives $2\\cdot9-4=14$; $a_3=5\\cdot14-6\\cdot4=46$ and $2\\cdot27-8=46$. Both initial values match: $2-1=1$, $6-2=4$.",
        "**The repeated-root example.** $a_2=4\\cdot0-4\\cdot1=-4$ and $(1-2)\\cdot4=-4$; $a_3=4(-4)-4\\cdot0=-16$ and $(1-3)\\cdot8=-16$.",
        "**The complex-root example.** $(1+i)^5=(\\sqrt2)^5e^{5\\pi i/4}=-4-4i$, so $a_5=\\operatorname{Im}(1+i)^5=-4$, which agrees with $a_5=2\\cdot0-2\\cdot2=-4$ from the recurrence.",
        "**The nonhomogeneous example.** $a_1=3\\cdot1+2=5$ and $3^2-2^2=5$; $a_2=3\\cdot5+4=19$ and $27-8=19$. The particular solution $-2\\cdot2^n$ satisfies $-2^{n+1}=3(-2^n)+2^n$, that is $-2^{n+1}=-2\\cdot2^n$.",
        "**The tiling recurrence.** A $2\\times3$ board has $3$ tilings: three vertical dominoes; a vertical domino then two stacked horizontal ones; two stacked horizontal ones then a vertical. This is $f_3=f_2+f_1=2+1$. The next values are $f_4=5$ and $f_5=8$.",
        "**Divide and conquer.** $T(2)=2\\cdot1+2=4$, $T(4)=2\\cdot4+4=12$, $T(8)=2\\cdot12+8=32$, and $2^3(3+1)=32$. The pattern $T(n)=n(\\log_2n+1)$ is the familiar $n\\log n$ cost of merge sort.",
      ],
      example: [
        "**Loans and savings.** A balance $b_n=1.01b_{n-1}-P$ with monthly payment $P$ is a first-order nonhomogeneous recurrence; its solution gives the payoff time.",
        "**Algorithms.** Running times of divide-and-conquer algorithms satisfy recurrences like $T(n)=2T(n/2)+n$; solving them gives the complexity, and the master theorem handles many cases at once.",
        "**Counting.** Tilings, strings avoiding a pattern, and lattice paths all satisfy recurrences found by looking at the last step, then solved with characteristic roots.",
      ],
      mistakes: [
        "Forgetting that a recurrence of order $k$ needs $k$ initial values.",
        "Treating a repeated root like a distinct root and getting only one solution instead of two.",
        "Fitting the constants to the homogeneous part before adding the particular solution; add the particular solution first, then use the initial values.",
        "Choosing a particular solution of the same form as a homogeneous solution (resonance) without multiplying by $n$.",
        "Making an off-by-one error in indices when setting up the model, for example $f_n=f_{n-1}+f_{n-2}$ with the wrong start.",
      ],
      formulas: [
        "$r^k=c_1r^{k-1}+\\cdots+c_k$",
        "distinct: $a_n=\\sum A_ir_i^n$; repeated: $(A+Bn)r^n$",
        "complex: $\\rho^n(A\\cos n\\theta+B\\sin n\\theta)$",
        "general $=$ homogeneous $+$ particular",
        "$T(n)=2T(n/2)+n\\Rightarrow T(2^k)=2^k(k+1)$",
      ],
      deep: {
        intro: [
          "**Linear systems of recurrences.** A recurrence of order $k$ is a first-order matrix recurrence $\\mathbf x_n=A\\mathbf x_{n-1}$, and $\\mathbf x_n=A^n\\mathbf x_0$, so everything about powers and eigenvalues applies: the characteristic polynomial of $A$ is the characteristic equation of the recurrence.",
          "**The master theorem.** For $T(n)=aT(n/b)+n^d$: the cost is $\\Theta(n^d)$ if $a<b^d$, $\\Theta(n^d\\log n)$ if $a=b^d$, and $\\Theta(n^{\\log_ba})$ if $a>b^d$. Merge sort has $a=2$, $b=2$, $d=1$, the middle case.",
          "**Nonlinear recurrences.** Recurrences such as the logistic map $x_{n+1}=rx_n(1-x_n)$ have no closed form in general and can behave chaotically for $r$ near $4$, a contrast to the tame linear case.",
        ],
        key: [
          "**Matrix form:** $\\mathbf x_n=A^n\\mathbf x_0$.",
          "**Master theorem** compares $a$ with $b^d$.",
          "**Nonlinear recurrences** can be chaotic.",
        ],
        example: [
          "**Fibonacci.** $\\begin{pmatrix}F_{n+1}\\\\F_n\\end{pmatrix}=\\begin{pmatrix}1&1\\\\1&0\\end{pmatrix}^n\\begin{pmatrix}1\\\\0\\end{pmatrix}$.",
          "**Merge sort.** $a=2$, $b^d=2$: the cost is $n\\log n$.",
          "**Logistic map.** With $r=2$, $x_n\\to\\frac12$.",
        ],
        mistakes: [
          "Applying the master theorem to a recurrence that is not of the form $aT(n/b)+f(n)$.",
          "Comparing $a$ with $b$ instead of with $b^d$.",
          "Expecting a closed form for a nonlinear recurrence.",
        ],
        formulas: [
          "$\\mathbf x_n=A^n\\mathbf x_0$",
          "$a=b^d\\Rightarrow\\Theta(n^d\\log n)$",
          "$x_{n+1}=rx_n(1-x_n)$",
        ],
      },
      quiz: [
        mc("Basics", "The characteristic equation of $a_n=5a_{n-1}-6a_{n-2}$ is", "$r^2-5r+6=0$", ["$r^2+5r+6=0$", "$r^2=5r$", "$r-5=0$"], "Substitute $a_n=r^n$."),
        mc("Basics", "A recurrence of order $k$ needs", "$k$ initial values", ["one initial value", "no initial values", "$k^2$ initial values"], "They determine the sequence."),
        mc("Key ideas", "For roots $2$ and $3$ the general solution is", "$A2^n+B3^n$", ["$A(2+3)^n$", "$A\\cdot6^n$", "$2A+3Bn$"], "A combination of the two exponentials."),
        mc("Key ideas", "A double root $r$ contributes", "$(A+Bn)r^n$", ["$Ar^n$ only", "$Ar^{2n}$", "$A+Br^n$"], "Two independent solutions."),
        mc("Worked examples", "With $a_0=1$, $a_1=4$ and $a_n=5a_{n-1}-6a_{n-2}$, $a_n$ equals", "$2\\cdot3^n-2^n$", ["$3^n+2^n$", "$2^n+3\\cdot3^n$", "$4^n$"], "$A+B=1$, $2A+3B=4$."),
        mc("Worked examples", "The number of tilings of a $2\\times4$ board by dominoes is", "$5$", ["$4$", "$6$", "$8$"], "$f_4=f_3+f_2=3+2$."),
        mc("Worked examples", "$a_n=3a_{n-1}+2^n$, $a_0=1$, has solution", "$3^{n+1}-2^{n+1}$", ["$3^n+2^n$", "$3^n-2^n$", "$2\\cdot3^n-1$"], "Homogeneous part $3^{n+1}$ plus particular $-2^{n+1}$.", true),
        mc("Theory and proofs", "Solutions of a homogeneous linear recurrence of order $k$ form", "a $k$-dimensional space", ["a one-dimensional space", "a single sequence", "an empty set"], "The initial values fix a unique solution."),
        mc("Theory and proofs", "The sequence grows like", "the largest root in absolute value raised to $n$", ["the smallest root", "the average root", "a polynomial in $n$ always"], "The dominant root wins."),
        mc("Theory and proofs", "If the forcing term $s^n$ has $s$ equal to a root, try the particular solution", "$Cns^n$", ["$Cs^n$", "$Cn^2$", "$C$"], "Resonance."),
        mc("Common mistakes", "The complex roots $1\\pm i$ give a sequence that", "oscillates while growing like $(\\sqrt2)^n$", ["decays", "is constant", "is increasing only"], "Modulus $\\sqrt2$, angle $\\frac\\pi4$.", true),
        mc("Common mistakes", "When the recurrence is nonhomogeneous, the initial values should be fitted", "after adding the particular solution", ["before finding the particular solution", "never", "to the particular solution alone"], "They constrain the full solution."),
        mc("Common mistakes", "Solving a second-order recurrence with only one initial value", "does not give a unique sequence", ["gives a unique sequence", "is always possible", "gives two sequences exactly"], "Two constants remain free."),
        mc("Quick reference", "$T(n)=2T(n/2)+n$, $T(1)=1$, gives $T(8)=$", "$32$", ["$24$", "$16$", "$64$"], "$2^3(3+1)$.", true),
        mc("Quick reference", "$a_n=a_{n-1}+n$ with $a_0=0$ gives", "$\\frac{n(n+1)}2$", ["$n^2$", "$2^n$", "$n!$"], "The triangular numbers."),
      ],
    },
    {
      id: "generating-functions-ordinary-power-series-counting-solving-recurrences",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Generating Functions: Counting with Power Series and Solving Recurrences",
      keywords: ["generating function", "generating functions", "ordinary generating function", "generating function for counting solutions", "generating function for dice sums", "generating function for fibonacci numbers", "partitions of an integer generating function", "catalan generating function", "coefficient extraction", "generating function convolution", "exponential generating functions"],
      intro: [
        "A **generating function** packs a whole sequence $a_0,a_1,a_2,\\ldots$ into one power series $A(x)=\\sum a_nx^n$. The sequence becomes a function you can add, multiply and divide, and the algebra of the function does the counting.",
        "The key fact is that multiplying two series **convolves** their coefficients, which is exactly how counts combine when you choose parts independently. So counting problems turn into expanding a product, and recurrences turn into equations you can solve for $A(x)$.",
        "This guide gives the basic series, counting with products (dice, bounded solutions, partitions), solving the Fibonacci recurrence, and the Catalan numbers.",
      ],
      key: [
        "**Definition.** $A(x)=\\sum_{n\\ge0}a_nx^n$. It is treated as a formal power series, so questions of convergence are not needed to extract coefficients.",
        "**Basic series.** $\\frac1{1-x}=\\sum x^n$ (all ones), $\\frac1{(1-x)^2}=\\sum(n+1)x^n$, $(1+x)^n=\\sum\\binom nkx^k$, and in general $(1-x)^{-m}=\\sum\\binom{n+m-1}{m-1}x^n$.",
        "**Operations.** The sum $A+B$ adds sequences; $xA(x)$ shifts them right; the product has coefficients $c_n=\\sum_{k=0}^na_kb_{n-k}$; and $\\frac{A(x)}{1-x}$ has the partial sums $a_0+\\cdots+a_n$ as coefficients.",
        "**Counting solutions.** The number of solutions of $x_1+x_2+x_3=10$ in nonnegative integers is the coefficient of $x^{10}$ in $(1-x)^{-3}$, which is $\\binom{12}2=66$. With each $x_i\\le4$ use $(1+x+x^2+x^3+x^4)^3$: there are $6$ solutions.",
        "**Dice.** For two dice, $(x+x^2+\\cdots+x^6)^2$ has coefficient $6$ at $x^7$. For three dice, the coefficient of $x^{10}$ is $27$.",
        "**Recurrences.** For Fibonacci, $F(x)(1-x-x^2)=x$, so $F(x)=\\frac x{1-x-x^2}=x+x^2+2x^3+3x^4+5x^5+8x^6+\\cdots$.",
        "**Partitions.** The number of ways to write $n$ as a sum of positive integers (order ignored) has generating function $\\prod_{k\\ge1}\\frac1{1-x^k}$. The values for $n=1,\\ldots,8$ are $1,2,3,5,7,11,15,22$.",
        "**Catalan numbers.** $C(x)=\\frac{1-\\sqrt{1-4x}}{2x}$ satisfies $C=1+xC^2$, and its coefficients are $1,1,2,5,14,42,132,\\ldots$ (valid parenthesizations, binary trees, and many other structures).",
      ],
      theory: [
        "**Why products count.** If $a_k$ counts ways to choose the first part with size $k$ and $b_m$ counts the second with size $m$, the ways to get total size $n$ is $\\sum_{k}a_kb_{n-k}$. This is the coefficient of $x^n$ in $A(x)B(x)$, so independent choices multiply generating functions.",
        "**The method for recurrences.** Multiply the recurrence by $x^n$ and sum over $n$, express each sum through $A(x)$, solve the resulting equation for $A(x)$, break it into partial fractions, and read off the coefficients with the known series. The characteristic polynomial appears as the denominator.",
        "**Growth from singularities.** The coefficients grow like the reciprocal of the smallest root of the denominator. For $1-x-x^2$, that root is $\\frac1\\varphi$, so $F_n\\sim\\frac{\\varphi^n}{\\sqrt5}$.",
        "**Why they are useful.** A closed form for $A(x)$ often exists when none is obvious for $a_n$, and identities between sequences become identities between functions, so one algebraic manipulation can replace a long inductive argument.",
      ],
      proofs: [
        "**Nonnegative solutions.** $[x^n](1-x)^{-3}=\\binom{n+2}2$, so for $n=10$ the answer is $\\binom{12}2=66$. This is the same as stars and bars.",
        "**With upper bounds.** $(1+x+\\cdots+x^4)^3=(1-x^5)^3(1-x)^{-3}=(1-3x^5+3x^{10}-x^{15})(1-x)^{-3}$, so $[x^{10}]=\\binom{12}2-3\\binom72+3\\binom22=66-63+3=6$. Directly: $(4,4,2)$ and $(4,3,3)$ with all orderings give $3+3=6$.",
        "**Dice.** Two dice summing to $7$: $(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)$, so $6$. For three dice summing to $10$, the coefficient of $x^{10}$ in $(x+\\cdots+x^6)^3$ is $27$.",
        "**Fibonacci.** $\\frac x{1-x-x^2}=\\frac1{\\sqrt5}\\left(\\frac1{1-\\varphi x}-\\frac1{1-\\psi x}\\right)$ with $\\varphi=\\frac{1+\\sqrt5}2$ and $\\psi=\\frac{1-\\sqrt5}2$. Expanding each geometric series gives $F_n=\\frac{\\varphi^n-\\psi^n}{\\sqrt5}$, for example $F_{20}=6765$.",
        "**Partitions of $5$.** $5$; $4+1$; $3+2$; $3+1+1$; $2+2+1$; $2+1+1+1$; $1+1+1+1+1$: that is $7$ partitions, matching the coefficient of $x^5$ in $\\prod\\frac1{1-x^k}$.",
        "**Catalan numbers.** From $C=1+xC^2$: $c_n=\\sum_{k=0}^{n-1}c_kc_{n-1-k}$. So $c_3=c_0c_2+c_1c_1+c_2c_0=2+1+2=5$ and $c_4=5+2+2+5=14$.",
      ],
      example: [
        "**Probability.** The distribution of a sum of independent dice, or of any independent counts, is the product of the individual generating functions, which is why generating functions turn sums of random variables into products.",
        "**Algorithm analysis.** Generating functions solve the recurrences for the average cost of quicksort and for the number of binary trees, and they give exact counts and asymptotic growth together.",
        "**Combinatorics.** Partition identities, such as 'the number of partitions into odd parts equals the number into distinct parts', are proved by showing two products are equal.",
      ],
      mistakes: [
        "Forgetting that $\\frac1{1-x}=\\sum x^n$ starts at $n=0$, which shifts indices by one.",
        "Multiplying the series term by term instead of using convolution.",
        "Dropping the bounds: $1+x+\\cdots+x^4$ and $\\frac1{1-x}$ are different when parts are limited.",
        "Mixing ordinary and exponential generating functions; the second has $\\frac{x^n}{n!}$ and handles labelled arrangements.",
        "Expecting every generating function to converge. As formal series they do not need to, and the closed forms are still valid.",
      ],
      formulas: [
        "$A(x)=\\sum a_nx^n$, $c_n=\\sum a_kb_{n-k}$",
        "$(1-x)^{-m}=\\sum\\binom{n+m-1}{m-1}x^n$",
        "$F(x)=\\frac x{1-x-x^2}$",
        "$\\prod_{k\\ge1}\\frac1{1-x^k}$ for partitions",
        "$C(x)=\\frac{1-\\sqrt{1-4x}}{2x}$, $C=1+xC^2$",
      ],
      deep: {
        intro: [
          "**Exponential generating functions.** For labelled objects use $\\sum a_n\\frac{x^n}{n!}$. Products correspond to splitting a labelled set into two labelled parts, with binomial convolution $\\sum\\binom nka_kb_{n-k}$. The derangement numbers have EGF $\\frac{e^{-x}}{1-x}$.",
          "**Asymptotics.** The reciprocal of the smallest singularity gives exponential growth: for $F(x)$ the singularity is at $x=\\frac1\\varphi\\approx0.618$, and $\\frac{\\varphi^{20}}{\\sqrt5}\\approx6765.0$ matches $F_{20}$.",
          "**Partial sums.** Dividing by $1-x$ sums coefficients. Starting from $\\frac1{(1-x)^2}$, with coefficients $1,2,3,\\ldots$, dividing by $1-x$ again gives the triangular numbers $1,3,6,10,\\ldots$ and $\\binom{n+2}2$ generally.",
        ],
        key: [
          "**EGF** counts labelled structures.",
          "**Singularities** give growth rates.",
          "**Dividing by $1-x$** takes partial sums.",
        ],
        example: [
          "**Derangements.** $D_n=n![x^n]\\frac{e^{-x}}{1-x}$ gives $0,1,2,9,44,265$.",
          "**Growth.** $F_{10}=55\\approx\\frac{\\varphi^{10}}{\\sqrt5}=55.004$.",
          "**Triangular.** $1,3,6,10,15$ are $\\binom{n+2}2$.",
        ],
        mistakes: [
          "Using ordinary convolution for labelled structures.",
          "Taking the largest singularity rather than the smallest for growth.",
          "Forgetting the shift when dividing by $1-x$.",
        ],
        formulas: [
          "$\\sum a_n\\frac{x^n}{n!}$, product: $\\sum\\binom nka_kb_{n-k}$",
          "$F_n\\sim\\frac{\\varphi^n}{\\sqrt5}$",
          "$\\frac{A(x)}{1-x}$: partial sums",
        ],
      },
      quiz: [
        mc("Basics", "The generating function of the constant sequence $1,1,1,\\ldots$ is", "$\\frac1{1-x}$", ["$\\frac1{1+x}$", "$e^x$", "$1-x$"], "The geometric series."),
        mc("Basics", "Multiplying two generating functions corresponds to", "convolving the sequences", ["adding the sequences", "multiplying the sequences term by term", "shifting the sequences"], "$c_n=\\sum a_kb_{n-k}$."),
        mc("Key ideas", "The number of nonnegative solutions of $x_1+x_2+x_3=10$ is", "$66$", ["$30$", "$100$", "$45$"], "$\\binom{12}2$."),
        mc("Key ideas", "The generating function of the Fibonacci numbers is", "$\\frac x{1-x-x^2}$", ["$\\frac1{1-x-x^2}$ with $F_0=1$ only", "$\\frac x{1-x}$", "$\\frac{1}{1-2x}$"], "Derived from $F_n=F_{n-1}+F_{n-2}$."),
        mc("Worked examples", "The number of ways two dice can sum to $7$ is", "$6$", ["$5$", "$7$", "$12$"], "Coefficient of $x^7$ in $(x+\\cdots+x^6)^2$."),
        mc("Worked examples", "Nonnegative solutions of $x_1+x_2+x_3=10$ with each $x_i\\le4$ number", "$6$", ["$66$", "$12$", "$3$"], "$66-63+3$."),
        mc("Worked examples", "The number of partitions of $5$ is", "$7$", ["$5$", "$6$", "$8$"], "$5,41,32,311,221,2111,11111$.", true),
        mc("Theory and proofs", "Independent choices correspond to", "products of generating functions", ["sums of generating functions", "derivatives", "reciprocals"], "Convolution counts splittings."),
        mc("Theory and proofs", "The growth rate of the coefficients is set by", "the smallest root of the denominator", ["the largest root", "the numerator", "the constant term"], "The nearest singularity."),
        mc("Theory and proofs", "Dividing $A(x)$ by $1-x$ gives a series whose coefficients are", "the partial sums of $a_n$", ["the differences of $a_n$", "the products of $a_n$", "$a_n/n$"], "$\\frac1{1-x}$ sums."),
        mc("Common mistakes", "$1+x+x^2+x^3+x^4$ is the generating function of", "a part that can be $0$ to $4$", ["a part that can be any nonnegative integer", "a part that is exactly $4$", "four parts"], "It is bounded.", true),
        mc("Common mistakes", "The Catalan numbers start", "$1,1,2,5,14$", ["$1,2,3,5,8$", "$1,2,4,8,16$", "$1,1,2,3,5$"], "$C=1+xC^2$."),
        mc("Common mistakes", "Labelled structures call for", "exponential generating functions", ["ordinary generating functions only", "no generating function", "Dirichlet series only"], "The $\\frac{x^n}{n!}$ weights."),
        mc("Quick reference", "$[x^n](1-x)^{-3}$ equals", "$\\binom{n+2}2$", ["$n+2$", "$2^n$", "$n^3$"], "Stars and bars with $3$ variables.", true),
        mc("Quick reference", "$C=1+xC^2$ gives $c_3=$", "$5$", ["$3$", "$4$", "$14$"], "$c_0c_2+c_1c_1+c_2c_0$."),
      ],
    },
    {
      id: "inclusion-exclusion-principle-derangements-sieve-surjections-euler-totient",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Inclusion-Exclusion: Derangements, Sieve Counting, Surjections and Euler's Totient",
      keywords: ["inclusion exclusion principle for three sets", "inclusion exclusion for n sets", "derangements", "inclusion-exclusion principle", "number of surjections", "counting numbers not divisible by 2 3 or 5", "counting onto functions by inclusion exclusion", "euler totient function formula", "sieve method counting", "number of permutations with no fixed points", "mobius function counting coprime numbers", "rencontres numbers"],
      intro: [
        "To count the elements of a union $A\\cup B$ you add $|A|+|B|$ but must subtract the overlap, which was counted twice. For three sets, the overlap correction itself over-corrects and must be put back. The **inclusion-exclusion principle** states the exact pattern for any number of sets: alternately add and subtract the sizes of all intersections.",
        "It is the main tool for counting objects that must avoid several 'bad' properties at once: numbers divisible by none of several primes, permutations with no fixed point (derangements), and functions that hit every target (surjections).",
        "This guide states the principle, proves it with a one-line counting argument, and applies it to sieve counting, derangements, onto functions and Euler's totient.",
      ],
      key: [
        "**Three sets.** $|A\\cup B\\cup C|=|A|+|B|+|C|-|A\\cap B|-|A\\cap C|-|B\\cap C|+|A\\cap B\\cap C|$.",
        "**General form.** $\\left|\\bigcup_{i=1}^nA_i\\right|=\\sum_{k=1}^n(-1)^{k+1}\\sum_{|S|=k}\\left|\\bigcap_{i\\in S}A_i\\right|$. For counting elements in **none** of the sets, subtract the union from the total.",
        "**Sieve counting.** How many of $1,\\ldots,100$ are divisible by none of $2,3,5$? $100-(50+33+20)+(16+10+6)-3=26$.",
        "**Derangements.** A permutation with no fixed point. $D_n=n!\\sum_{k=0}^n\\frac{(-1)^k}{k!}$, giving $D_1,\\ldots,D_6=0,1,2,9,44,265$. The proportion $\\frac{D_n}{n!}\\to\\frac1e\\approx0.368$.",
        "**Onto functions.** The number of surjections from an $m$-set onto an $n$-set is $\\sum_{k=0}^n(-1)^k\\binom nk(n-k)^m$. From $5$ elements onto $3$: $3^5-3\\cdot2^5+3\\cdot1^5=150$.",
        "**Euler's totient.** The number of integers in $1,\\ldots,n$ coprime to $n$ is $\\varphi(n)=n\\prod_{p\\mid n}\\left(1-\\frac1p\\right)$. For $n=30$: $30\\cdot\\frac12\\cdot\\frac23\\cdot\\frac45=8$.",
      ],
      theory: [
        "**Why the principle is true.** Take an element that lies in exactly $k\\ge1$ of the sets. It is counted $\\binom k1$ times in the first sum, $\\binom k2$ times in the second, and so on, so its net count is $\\binom k1-\\binom k2+\\cdots\\pm\\binom kk=1-\\sum_{j=0}^k(-1)^j\\binom kj=1-0=1$. Every element of the union is counted exactly once and nothing else is counted.",
        "**Derivation for derangements.** Let $A_i$ be the permutations of $\\{1,\\ldots,n\\}$ that fix $i$. Any $j$ of the sets intersect in $(n-j)!$ permutations, so $D_n=n!-\\sum\\binom n1(n-1)!+\\ldots=\\sum_{j=0}^n(-1)^j\\binom nj(n-j)!=n!\\sum\\frac{(-1)^j}{j!}$.",
        "**Truncations bound the answer (Bonferroni).** Stopping after an odd number of terms overestimates the union and after an even number underestimates it. For $1,\\ldots,100$, the sum of single sets gives $103\\ge74$ and subtracting the pairs gives $71\\le74$, where $74=100-26$ is the true size of the union.",
        "**Probability version.** For events, $P\\left(\\bigcup A_i\\right)=\\sum P(A_i)-\\sum P(A_i\\cap A_j)+\\cdots$. The hat-check problem asks the chance that nobody gets their own hat back: it is $\\frac{D_n}{n!}$, close to $0.368$ already for $n=6$.",
      ],
      proofs: [
        "**Numbers up to $100$.** Multiples of $2,3,5$: $50,33,20$. Of $6,10,15$: $16,10,6$. Of $30$: $3$. So the union has $103-32+3=74$ elements and $100-74=26$ numbers are coprime to $30$ (that is, divisible by none of $2,3,5$).",
        "**Numbers up to $1000$.** Divisible by $3$, $5$ or $7$: $333+200+142-66-47-28+9=543$, using $\\lfloor1000/15\\rfloor=66$, $\\lfloor1000/21\\rfloor=47$, $\\lfloor1000/35\\rfloor=28$, $\\lfloor1000/105\\rfloor=9$.",
        "**Three hats.** $D_3=3!\\left(1-1+\\frac12-\\frac16\\right)=2$: the only derangements of $123$ are $231$ and $312$. $D_4=24(1-1+\\frac12-\\frac16+\\frac1{24})=9$, $D_5=44$, $D_6=265$, and $\\frac{265}{720}=0.3681$ against $\\frac1e=0.3679$.",
        "**Surjections.** From a $5$-element set onto a $3$-element set: all $3^5=243$ functions, minus those missing at least one target: $3\\cdot2^5=96$, plus those missing at least two: $3\\cdot1^5=3$. So $243-96+3=150$. From $4$ onto $3$: $81-48+3=36$.",
        "**Euler's totient.** $\\varphi(30)=30-15-10-6+5+3+2-1=8$ (the numbers $1,7,11,13,17,19,23,29$), and $\\varphi(100)=100\\cdot\\frac12\\cdot\\frac45=40$.",
        "**The element argument for $k=3$.** An element in exactly $3$ sets is counted $3-3+1=1$ time. For $k=2$: $2-1=1$. For $k=1$: $1$.",
      ],
      example: [
        "**Cryptography.** The number of valid keys in RSA, $\\varphi(pq)=(p-1)(q-1)$, is an inclusion-exclusion count of residues coprime to $pq$.",
        "**Scheduling and matching.** Counting assignments where nobody gets their first choice, or seatings where no couple sits together, uses derangement-type formulas.",
        "**Probability puzzles.** Secret Santa gift exchanges and mismatched letters and envelopes are derangements; the chance of no match is about $\\frac1e$ no matter how large the group.",
      ],
      mistakes: [
        "Stopping after subtracting the pairwise overlaps and forgetting to add back the triple overlap.",
        "Using the formula for the union when the question asks for elements in none of the sets (subtract from the total).",
        "Mixing up $D_n$ (no fixed points) with the number of permutations with exactly one fixed point.",
        "Forgetting that inclusion-exclusion alternates signs by the size of the intersection, not by the order of the sets.",
        "Counting intersections wrongly, for example using $\\lfloor100/2\\rfloor\\cdot\\lfloor100/3\\rfloor$ instead of $\\lfloor100/6\\rfloor$.",
      ],
      formulas: [
        "$\\left|\\bigcup A_i\\right|=\\sum|A_i|-\\sum|A_i\\cap A_j|+\\sum|A_i\\cap A_j\\cap A_k|-\\cdots$",
        "$D_n=n!\\sum_{k=0}^n\\frac{(-1)^k}{k!}\\approx\\frac{n!}e$",
        "$\\text{onto}(m,n)=\\sum_{k=0}^n(-1)^k\\binom nk(n-k)^m$",
        "$\\varphi(n)=n\\prod_{p\\mid n}\\left(1-\\frac1p\\right)$",
        "$D_n=(n-1)(D_{n-1}+D_{n-2})$",
      ],
      deep: {
        intro: [
          "**The Moebius function.** $\\mu(d)=(-1)^k$ if $d$ is a product of $k$ distinct primes and $0$ otherwise. The count of numbers up to $N$ coprime to $n$ is $\\sum_{d\\mid n}\\mu(d)\\lfloor N/d\\rfloor$, which is inclusion-exclusion written compactly. For $n=30$, $N=100$: $100-50-33-20+16+10+6-3=26$.",
          "**Rencontres numbers.** The number of permutations of $n$ with exactly $k$ fixed points is $\\binom nkD_{n-k}$. For $n=4$: $9,8,6,0,1$ for $k=0,\\ldots,4$, which sum to $24=4!$.",
          "**A recurrence for derangements.** $D_n=(n-1)(D_{n-1}+D_{n-2})$: the element $n$ can go to any of $n-1$ places, and the element that belongs there either goes to $n$ or not. Check: $D_5=4(9+2)=44$.",
        ],
        key: [
          "**Moebius function** encodes the signs in inclusion-exclusion.",
          "**Rencontres numbers:** $\\binom nkD_{n-k}$ permutations with $k$ fixed points.",
          "**Derangement recurrence:** $D_n=(n-1)(D_{n-1}+D_{n-2})$.",
        ],
        example: [
          "**Coprime count.** $\\sum_{d\\mid30}\\mu(d)\\lfloor100/d\\rfloor=26$.",
          "**Fixed points.** For $n=4$, exactly one fixed point: $4\\cdot D_3=8$ permutations.",
          "**Recurrence.** $D_6=5(44+9)=265$.",
        ],
        mistakes: [
          "Using $\\mu(d)\\ne0$ for non-squarefree $d$.",
          "Forgetting that exactly $n-1$ fixed points is impossible.",
          "Forgetting a term in the derangement recurrence.",
        ],
        formulas: [
          "$\\sum_{d\\mid n}\\mu(d)\\lfloor N/d\\rfloor$",
          "$\\binom nkD_{n-k}$",
          "$D_n=(n-1)(D_{n-1}+D_{n-2})$",
        ],
      },
      quiz: [
        mc("Basics", "For $|A\\cup B|$ the correct formula is", "$|A|+|B|-|A\\cap B|$", ["$|A|+|B|$", "$|A||B|$", "$|A|-|B|$"], "The overlap is counted twice."),
        mc("Basics", "A derangement is a permutation with", "no fixed points", ["exactly one fixed point", "all points fixed", "no cycles"], "No element stays in place."),
        mc("Key ideas", "Of $1,\\ldots,100$, how many are divisible by none of $2,3,5$?", "$26$", ["$74$", "$30$", "$20$"], "$100-74$."),
        mc("Key ideas", "$D_4$, the number of derangements of $4$ items, is", "$9$", ["$6$", "$12$", "$24$"], "$24(1-1+\\frac12-\\frac16+\\frac1{24})$."),
        mc("Worked examples", "The number of onto functions from a $5$-element set to a $3$-element set is", "$150$", ["$243$", "$60$", "$120$"], "$243-96+3$."),
        mc("Worked examples", "$\\varphi(30)$ equals", "$8$", ["$10$", "$29$", "$15$"], "$30\\cdot\\frac12\\cdot\\frac23\\cdot\\frac45$."),
        mc("Worked examples", "Numbers up to $1000$ divisible by $3$, $5$ or $7$ number", "$543$", ["$600$", "$675$", "$475$"], "$333+200+142-66-47-28+9$.", true),
        mc("Theory and proofs", "An element in exactly $3$ of the sets is counted in the formula", "exactly once", ["three times", "twice", "zero times"], "$3-3+1=1$."),
        mc("Theory and proofs", "The probability that a random permutation of $n$ items is a derangement approaches", "$\\frac1e\\approx0.368$", ["$\\frac12$", "$0$", "$1$"], "$\\sum\\frac{(-1)^k}{k!}\\to e^{-1}$."),
        mc("Theory and proofs", "Truncating inclusion-exclusion after the first sum gives", "an upper bound on the union", ["a lower bound", "the exact value", "a negative number"], "Bonferroni.", true),
        mc("Common mistakes", "The number of multiples of $6$ up to $100$ is", "$16$", ["$17$", "$34$", "$600$"], "$\\lfloor100/6\\rfloor$."),
        mc("Common mistakes", "To count elements in none of the sets, you compute", "the total minus the size of the union", ["the size of the union", "the sum of the sizes", "the largest set"], "Complement."),
        mc("Common mistakes", "Forgetting to add back the triple intersection makes the count", "too small", ["too large", "correct", "zero"], "Elements in all three sets are counted $3-3=0$ times without the triple term."),
        mc("Quick reference", "$D_5$ equals", "$44$", ["$24$", "$36$", "$120$"], "$4(D_4+D_3)=4(9+2)$.", true),
        mc("Quick reference", "The number of surjections from $4$ elements onto $3$ is", "$36$", ["$81$", "$24$", "$48$"], "$81-48+3$."),
      ],
    },
  );

  // ---- Recurrences: the solved sequence; domino tilings. ----
  const sequenceBoxes = (() => {
    const vals = [1, 4, 14, 46, 146, 454]; const x0 = 24; const dx = 70;
    let inner = text(240, 14, "a(n) = 5a(n-1) - 6a(n-2), a(0) = 1, a(1) = 4", label("fg-ta", "middle", 12));
    vals.forEach((v, i) => {
      inner += rect(x0 + i * dx, 36, 60, 28, "fg-fill-a", 5) + text(x0 + i * dx + 30, 55, String(v), label("fg-ta", "middle", 13)) + text(x0 + i * dx + 30, 78, `n = ${i}`, label("fg-tm", "middle", 10));
    });
    inner += text(60, 108, "r^2 - 5r + 6 = 0", label("fg-t", "start", 13)) + text(60, 128, "roots 2 and 3", label("fg-tb", "start", 12)) + text(60, 150, "a(n) = 2 . 3^n - 2^n", label("fg-tc", "start", 14));
    inner += text(300, 108, "check n = 2: 5(4) - 6(1) = 14", label("fg-t", "start", 11)) + text(300, 128, "and 2(9) - 4 = 14", label("fg-t", "start", 11)) + text(300, 150, "ratios approach 3", label("fg-tm", "start", 11));
    return FG.svg(inner, "Six boxes showing the sequence 1, 4, 14, 46, 146, 454 for n from 0 to 5, with the characteristic equation r squared minus 5 r plus 6 equals 0, roots 2 and 3, and the closed form 2 times 3 to the n minus 2 to the n; the n equals 2 term 14 is confirmed by both the recurrence and the formula", { w: 480, h: 176 });
  })();
  const dominoTilings = (() => {
    const s = 30; const draw = (x0, y0, kind) => {
      let g = rect(x0, y0, 3 * s, 2 * s, "fg-box", 0);
      const v = (c) => rect(x0 + c * s + 2, y0 + 2, s - 4, 2 * s - 4, "fg-fill-a", 3) + rect(x0 + c * s + 2, y0 + 2, s - 4, 2 * s - 4, "fg-a", 3);
      const h = (c, r) => rect(x0 + c * s + 2, y0 + r * s + 2, 2 * s - 4, s - 4, "fg-fill-b", 3) + rect(x0 + c * s + 2, y0 + r * s + 2, 2 * s - 4, s - 4, "fg-b", 3);
      if (kind === 0) g += v(0) + v(1) + v(2);
      if (kind === 1) g += v(0) + h(1, 0) + h(1, 1);
      if (kind === 2) g += h(0, 0) + h(0, 1) + v(2);
      return g;
    };
    let inner = text(240, 14, "domino tilings of a 2 by 3 board: f(3) = 3", label("fg-ta", "middle", 12));
    inner += draw(24, 40, 0) + draw(130, 40, 1) + draw(236, 40, 2);
    inner += text(70, 118, "last column vertical", label("fg-tm", "middle", 10)) + text(176, 118, "f(2) = 2 ways", label("fg-ta", "middle", 10)) + text(282, 118, "last two columns", label("fg-tb", "middle", 10));
    inner += text(282, 130, "horizontal: f(1) = 1", label("fg-tb", "middle", 10));
    inner += text(400, 56, "f(n) = f(n-1) + f(n-2)", label("fg-t", "middle", 12)) + text(400, 80, "1, 2, 3, 5, 8, 13", label("fg-tc", "middle", 13)) + text(400, 104, "the Fibonacci numbers", label("fg-tm", "middle", 11));
    inner += text(240, 160, "look at the last column to find the recurrence", label("fg-t", "middle", 12));
    return FG.svg(inner, "Three 2 by 3 boards each tiled with dominoes in a different way: three vertical dominoes; one vertical domino followed by two stacked horizontal dominoes; and two stacked horizontal dominoes followed by a vertical one; this gives f of 3 equals 3, and in general f of n equals f of n minus 1 plus f of n minus 2", { w: 480, h: 176 });
  })();
  FIGURES["recurrence-relations-linear-constant-coefficients-characteristic-roots-solving"] = [
    { section: "Key ideas", caption: "The roots 2 and 3 of the characteristic equation give the closed form that reproduces every term.", svg: sequenceBoxes },
    { section: "Worked examples", caption: "Looking at the last column of a 2 by n board gives the recurrence f(n) = f(n-1) + f(n-2).", svg: dominoTilings },
  ];

  // ---- Generating functions: dice sums; Fibonacci coefficients. ----
  const diceSums = (() => {
    const vals = [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1]; const x0 = 54; const dx = 28; const base = 138; const u = 14;
    let inner = text(240, 14, "(x + x^2 + ... + x^6)^2: ways to roll each sum", label("fg-ta", "middle", 12));
    inner += line(40, base, 360, base, "fg-axis");
    vals.forEach((v, i) => {
      const cls = i === 5 ? "fg-fill-b" : "fg-fill-a";
      inner += rect(x0 + i * dx - 10, base - v * u, 20, v * u, cls, 2) + text(x0 + i * dx, base - v * u - 5, String(v), label(i === 5 ? "fg-tb" : "fg-ta", "middle", 11)) + text(x0 + i * dx, base + 14, String(i + 2), label("fg-tm", "middle", 10));
    });
    inner += text(420, 56, "coefficient of x^s", label("fg-t", "middle", 11)) + text(420, 76, "counts the ways", label("fg-t", "middle", 11)) + text(420, 100, "to roll sum s", label("fg-t", "middle", 11)) + text(420, 128, "s = 7: 6 ways", label("fg-tb", "middle", 12));
    return FG.svg(inner, "A bar chart of the number of ways to roll each sum from 2 to 12 with two dice: 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1, which are the coefficients of x to the s in the square of x plus x squared up to x to the 6; the most common sum 7 has 6 ways", { w: 480, h: 176 });
  })();
  const fibonacciCoefficients = (() => {
    const vals = [1, 1, 2, 3, 5, 8, 13, 21]; const x0 = 50; const dx = 44; const base = 140; const u = 4.4;
    let inner = text(240, 14, "x / (1 - x - x^2) = x + x^2 + 2x^3 + 3x^4 + 5x^5 + ...", label("fg-ta", "middle", 12));
    inner += line(34, base, 400, base, "fg-axis");
    vals.forEach((v, i) => {
      inner += rect(x0 + i * dx - 14, base - v * u, 28, v * u, "fg-fill-c", 2) + text(x0 + i * dx, base - v * u - 5, String(v), label("fg-tc", "middle", 11)) + text(x0 + i * dx, base + 14, `x^${i + 1}`, label("fg-tm", "middle", 10));
    });
    inner += text(430, 64, "poles at", label("fg-t", "middle", 11)) + text(430, 82, "x = 0.618", label("fg-tb", "middle", 12)) + text(430, 106, "growth 1.618^n", label("fg-tc", "middle", 11)) + text(430, 128, "F(20) = 6765", label("fg-t", "middle", 11));
    return FG.svg(inner, "A bar chart of the coefficients 1, 1, 2, 3, 5, 8, 13 and 21 of x to the 1 through x to the 8 in the generating function x over 1 minus x minus x squared, the Fibonacci numbers; the smallest pole at x equals 0.618 gives growth by a factor of 1.618 per step", { w: 480, h: 176 });
  })();
  FIGURES["generating-functions-ordinary-power-series-counting-solving-recurrences"] = [
    { section: "Key ideas", caption: "Multiplying generating functions counts the ways to combine independent choices.", svg: diceSums },
    { section: "Worked examples", caption: "The coefficients of x over (1 minus x minus x squared) are the Fibonacci numbers.", svg: fibonacciCoefficients },
  ];

  // ---- Inclusion-exclusion: the three-circle count; derangements settle at 1/e. ----
  const threeCircles = (() => {
    const a = [110, 82]; const b = [170, 82]; const c = [140, 128]; const r = 44;
    let inner = text(240, 14, "1 to 100 divisible by 2, 3 or 5: regions", label("fg-ta", "middle", 12));
    inner += circle(...a, r, "fg-fill-a") + circle(...b, r, "fg-fill-b") + circle(...c, r, "fg-fill-c") + circle(...a, r, "fg-a") + circle(...b, r, "fg-b") + circle(...c, r, "fg-c");
    inner += text(88, 70, "27", label("fg-t", "middle", 12)) + text(192, 70, "14", label("fg-t", "middle", 12)) + text(140, 150, "7", label("fg-t", "middle", 12)) + text(140, 66, "13", label("fg-t", "middle", 12)) + text(112, 112, "7", label("fg-t", "middle", 12)) + text(168, 112, "3", label("fg-t", "middle", 12)) + text(140, 98, "3", label("fg-tc", "middle", 12));
    inner += text(70, 38, "2: 50", label("fg-ta", "middle", 11)) + text(212, 38, "3: 33", label("fg-tb", "middle", 11)) + text(212, 150, "5: 20", label("fg-tc", "middle", 11));
    inner += text(360, 52, "50 + 33 + 20 = 103", label("fg-t", "middle", 11)) + text(360, 72, "- (16 + 10 + 6) = 71", label("fg-t", "middle", 11)) + text(360, 92, "+ 3 = 74 in the union", label("fg-ta", "middle", 11)) + text(360, 120, "100 - 74 = 26 divisible", label("fg-tc", "middle", 12)) + text(360, 138, "by none of them", label("fg-tc", "middle", 12));
    return FG.svg(inner, "Three overlapping circles for multiples of 2, 3 and 5 among 1 to 100 with region counts: 27 only 2, 14 only 3, 7 only 5, 13 for 2 and 3 only, 7 for 2 and 5 only, 3 for 3 and 5 only, and 3 for all three; the union has 74 numbers by 103 minus 32 plus 3, leaving 26 numbers divisible by none", { w: 480, h: 176 });
  })();
  const derangementRatio = (() => {
    const ox = 50; const base = 140; const sx = 40; const sy = 200;
    const vals = [0, 0.5, 1 / 3, 0.375, 44 / 120, 265 / 720, 1854 / 5040];
    const P = (n, y) => [ox + n * sx, base - y * sy];
    let inner = text(240, 14, "D(n) / n! settles quickly at 1/e = 0.368", label("fg-ta", "middle", 12));
    inner += line(ox - 10, base, ox + 310, base, "fg-axis") + line(ox, base + 4, ox, base - 106, "fg-axis");
    inner += line(...P(0.5, 1 / Math.E), ...P(7.5, 1 / Math.E), "fg-b", true);
    inner += FG.path(vals.map((v, i) => `${i ? "L" : "M"}${P(i + 1, v)[0].toFixed(1)},${P(i + 1, v)[1].toFixed(1)}`).join(""), "fg-a");
    vals.forEach((v, i) => { inner += circle(...P(i + 1, v), 3.5, "fg-solid-a") + text(P(i + 1, 0)[0], base + 14, String(i + 1), label("fg-tm", "middle", 10)); });
    inner += text(P(7.6, 0)[0], P(0, 1 / Math.E)[1] + 4, "1/e", label("fg-tb", "start", 12));
    inner += text(430, 40, "n = 3: 2/6", label("fg-t", "middle", 11)) + text(430, 64, "n = 4: 9/24", label("fg-t", "middle", 11)) + text(430, 88, "n = 6: 265/720", label("fg-ta", "middle", 11)) + text(430, 112, "= 0.3681", label("fg-ta", "middle", 11));
    return FG.svg(inner, "A graph of the proportion of derangements D of n over n factorial for n from 1 to 7, starting at 0 and 0.5, then 0.333, 0.375, 0.367, 0.368 and 0.368, converging to the dashed line at 1 over e equal to 0.368", { w: 480, h: 176 });
  })();
  FIGURES["inclusion-exclusion-principle-derangements-sieve-surjections-euler-totient"] = [
    { section: "Key ideas", caption: "Add the singles, subtract the pairs, add back the triple: 74 numbers are divisible by 2, 3 or 5.", svg: threeCircles },
    { section: "Worked examples", caption: "The chance that nobody gets their own hat back is already about 0.368 for six people.", svg: derangementRatio },
  ];
})();
