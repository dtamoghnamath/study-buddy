// Built-in topics (Mathematics, undergraduate, Optimization and operations research, part 1): linear programming and the
// simplex method; duality; convex optimization.
(() => {
  const { text, line, arrow, circle, rect, poly } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const curve = (f, a, b, P, steps = 100) => {
    let d = "";
    for (let i = 0; i <= steps; i++) {
      const x = a + ((b - a) * i) / steps;
      const [px, py] = P(x, f(x));
      d += `${i ? "L" : "M"}${px.toFixed(1)},${py.toFixed(1)}`;
    }
    return d;
  };

  TOPICS.push(
    {
      id: "linear-programs-feasible-polytope-vertices-simplex-tableau-degeneracy-complexity",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Linear Programs: The Feasible Polytope, Vertices, the Simplex Tableau, Degeneracy and Complexity",
      keywords: ["operations research", "simplex tableau worked example", "basic feasible solutions are vertices", "graphical solution of a linear program", "standard form slack variables", "degenerate vertex and cycling blands rule", "unbounded and infeasible linear programs", "optimal solution at a vertex of the feasible polytope", "klee minty cube", "reddy mikks production problem", "ratio test and entering variable", "two phase simplex method", "multiple optimal solutions of a linear program"],
      intro: [
        "A **linear program** (LP) asks you to maximize or minimize a linear function of several variables, subject to linear inequalities: how to split limited materials between two products to make the most profit, how to mix feeds at least cost, how to route goods. The feasible region is a polygon (or a higher-dimensional polytope), and the key fact is that an optimum, if one exists, occurs at a **vertex**.",
        "That turns an infinite search into a finite one and leads to the **simplex method**: start at a vertex, and repeatedly move along an edge to a neighbouring vertex with a better objective value, stopping when no neighbour is better. Algebraically each move is one pivot of a tableau.",
        "This guide solves a standard two-variable example graphically and with the simplex tableau, classifies the possible outcomes (unique optimum, many optima, infeasible, unbounded), explains degeneracy and cycling, and states what is known about the method's running time.",
      ],
      key: [
        "**A linear program.** Maximize $\\mathbf c\\cdot\\mathbf x$ subject to $A\\mathbf x\\le\\mathbf b$, $\\mathbf x\\ge\\mathbf 0$. Example: maximize $5x+4y$ subject to $6x+4y\\le24$ and $x+2y\\le6$ with $x,y\\ge0$ (profit from two products using two limited resources).",
        "**The feasible region and its vertices.** The constraints cut out a convex polygon with vertices $(0,0),(4,0),(3,1.5),(0,3)$ where $(3,1.5)$ is the intersection of $6x+4y=24$ and $x+2y=6$. The objective takes the values $0,20,21,12$ there, so the maximum is $21$ at $(3,1.5)$.",
        "**Optimum at a vertex.** A linear function on a polytope attains its maximum at a vertex (if the maximum exists), since any feasible point is a convex combination of vertices and the objective is linear. So it suffices to search the vertices.",
        "**Possible outcomes.** (i) A unique optimal vertex. (ii) **Many optima**: if the objective is parallel to an edge, the whole edge is optimal; for $6x+4y$ the value is $24$ along the edge from $(4,0)$ to $(3,1.5)$. (iii) **Infeasible**: no point satisfies all constraints. (iv) **Unbounded**: the objective grows without limit, e.g. maximize $x+y$ subject to $x-y\\le1$.",
        "**Standard form and basic solutions.** Add slack variables $s_1,s_2\\ge0$: $6x+4y+s_1=24$, $x+2y+s_2=6$. Setting all but $m$ of the variables to zero gives a basic solution; the nonnegative ones are the **basic feasible solutions**, and they correspond exactly to the vertices.",
        "**The simplex tableau.** Start at the origin with basic variables $s_1,s_2$. The objective row has $-5,-4$. The entering variable is the one with the most negative entry, $x$. The ratio test $\\min\\left(\\frac{24}6,\\frac61\\right)=4$ picks row $1$ to leave. After pivoting: $x=4$, objective $20$, at the vertex $(4,0)$.",
        "**The second pivot.** Now $y$ enters (objective entry $-\\frac23$). Ratios: $\\frac{4}{2/3}=6$ and $\\frac{2}{4/3}=1.5$; row $2$ leaves. The new tableau has $x=3$, $y=\\frac32$, objective $21$, and objective-row entries $\\frac34,\\frac12\\ge0$: optimal. Those entries are the shadow prices of the two resources.",
        "**Degeneracy and cycling.** A vertex is degenerate if more constraints are active there than the dimension requires (three lines through one point of the plane). Ties in the ratio test can then produce pivots that do not change the objective, and in rare cases the method cycles. **Bland's rule** (always choose the lowest-numbered candidate) prevents cycling.",
        "**Running time.** In practice the simplex method takes a number of pivots roughly proportional to the number of constraints, but the **Klee-Minty cube** forces $2^n$ pivots for some pivot rules. Polynomial-time algorithms exist: the ellipsoid method (Khachiyan, 1979) and interior-point methods (Karmarkar, 1984). Requiring integer solutions makes the problem much harder (NP-hard in general).",
      ],
      theory: [
        "**Fundamental theorem of linear programming.** If the feasible polytope is nonempty and the objective is bounded above on it, the maximum is attained at a vertex. Proof idea: a bounded polytope is the convex hull of its vertices, so any point $\\mathbf x=\\sum\\lambda_i\\mathbf v_i$ has $\\mathbf c\\cdot\\mathbf x=\\sum\\lambda_i(\\mathbf c\\cdot\\mathbf v_i)\\le\\max_i\\mathbf c\\cdot\\mathbf v_i$.",
        "**Vertices equal basic feasible solutions.** A vertex is a point where $n$ linearly independent constraints are active. In the standard form with slack variables, this means $n$ of the $n+m$ variables are zero, leaving $m$ basic variables determined by a square system. So vertices correspond to choices of a basis.",
        "**What a pivot does.** Moving the entering variable up from $0$ while holding the other non-basic variables at $0$ travels along an edge of the polytope. The ratio test finds how far one can go before some basic variable hits $0$: that variable leaves and a new vertex is reached. The objective-row entry is the rate at which the objective changes along the edge.",
        "**Why the method terminates (without cycling).** Each pivot moves to a neighbouring vertex with objective at least as large, and there are finitely many vertices. If every pivot strictly improves the objective no vertex repeats; degenerate ties are the only danger, removed by Bland's rule or by lexicographic perturbation.",
      ],
      proofs: [
        "**The vertex $(3,1.5)$.** Solve $6x+4y=24$ and $x+2y=6$: from the second, $x=6-2y$; then $36-12y+4y=24$ gives $y=1.5$ and $x=3$. Check both constraints are tight and the objective is $15+6=21$. The other vertices: $(4,0)$ from $y=0$ and $6x=24$; $(0,3)$ from $x=0$ and $2y=6$.",
        "**The first pivot in detail.** Tableau rows $[6,4,1,0\\mid24]$, $[1,2,0,1\\mid6]$, $[-5,-4,0,0\\mid0]$. Pivot on the $6$: row $1\\to[1,\\frac23,\\frac16,0\\mid4]$; row $2\\to[0,\\frac43,-\\frac16,1\\mid2]$; objective $\\to[0,-\\frac23,\\frac56,0\\mid20]$. The vertex is $(4,0)$ with value $20$.",
        "**The second pivot.** Entering $y$; the pivot row is row $2$ (ratio $1.5$). Dividing by $\\frac43$: $[0,1,-\\frac18,\\frac34\\mid\\frac32]$. Eliminating $y$ elsewhere: row $1\\to[1,0,\\frac14,-\\frac12\\mid3]$ and objective $\\to[0,0,\\frac34,\\frac12\\mid21]$. All objective entries are $\\ge0$: optimal, $x=3$, $y=\\frac32$, value $21$.",
        "**Multiple optima.** For the objective $6x+4y$ (parallel to the constraint $6x+4y\\le24$) the value at $(4,0)$ is $24$ and at $(3,1.5)$ is $18+6=24$, so every point on the edge between them is optimal. In the final tableau a non-basic variable has reduced cost $0$, a signal of alternative optima.",
        "**Unbounded.** Maximize $x+y$ subject to $x-y\\le1$, $x,y\\ge0$. The points $(t+1,t)$ are feasible with objective $2t+1\\to\\infty$. In the tableau the entering variable has no positive entry in its column, so the ratio test has no limit.",
        "**A degenerate vertex.** For $x+y\\le4$, $x+3y\\le6$, $x\\le3$, the point $(3,1)$ lies on all three boundaries: $3+1=4$, $3+3=6$, $x=3$. Three constraints meet at a point of the plane, so one basic variable is $0$ and a ratio test tie can occur.",
      ],
      example: [
        "**Production planning.** Factories choose how many units of each product to make given limited machine time, labour and materials; the LP gives the maximum profit and, through the shadow prices, the value of one more hour of each resource.",
        "**Diet and blending problems.** The classical diet problem chooses foods to meet nutritional requirements at minimum cost, and refineries blend crude oils the same way: minimize cost subject to composition constraints.",
        "**Transportation and scheduling.** Airlines assign crews and aircraft, shipping companies route goods, and power grids dispatch generators by solving linear programs with thousands of variables, routinely and fast.",
      ],
      mistakes: [
        "Forgetting nonnegativity constraints or the slack variables when setting up the tableau.",
        "Choosing the pivot row by the smallest entry instead of the smallest positive ratio (the ratio test).",
        "Concluding the problem is unbounded when it is merely large; unboundedness means no limiting row in the ratio test.",
        "Reading an optimal tableau without checking that all objective-row entries are nonnegative.",
        "Rounding an LP solution to integers and expecting it to be optimal for the integer problem.",
      ],
      formulas: [
        "max $\\mathbf c\\cdot\\mathbf x$ s.t. $A\\mathbf x\\le\\mathbf b$, $\\mathbf x\\ge\\mathbf 0$",
        "standard form: $A\\mathbf x+\\mathbf s=\\mathbf b$, $\\mathbf s\\ge\\mathbf 0$",
        "ratio test: leaving row $=\\arg\\min\\frac{b_i}{a_{ij}}$ over $a_{ij}>0$",
        "optimal iff all objective-row entries $\\ge0$ (maximization tableau)",
        "vertices $\\leftrightarrow$ basic feasible solutions",
      ],
      deep: {
        intro: [
          "**Two-phase simplex and Big-M.** When the origin is not feasible (for example with $\\ge$ constraints), phase I adds artificial variables and minimizes their sum to find a starting vertex or prove infeasibility; phase II then optimizes the real objective. Big-M combines the two with a large penalty.",
          "**Revised simplex and sparsity.** Production codes never form the full tableau: the revised simplex method keeps a factorization of the basis matrix and prices columns on demand, exploiting the sparsity of real constraint matrices with millions of entries.",
          "**Integer programming.** Requiring variables to be integers (yes-or-no decisions, whole units) makes the problem NP-hard. The standard attack is branch and bound or cutting planes using the LP relaxation, which gives an upper bound at each node; the LP relaxation of a problem with a totally unimodular matrix (such as network flows) is automatically integral.",
        ],
        key: [
          "**Phase I** finds a feasible starting vertex.",
          "**Revised simplex** keeps only a basis factorization.",
          "**Branch and bound** solves integer programs with LP relaxations.",
        ],
        example: [
          "**Phase I.** For $x+y\\ge2$ add an artificial variable and minimize it to reach a feasible vertex.",
          "**Relaxation.** A knapsack LP relaxation gives an upper bound on the integer optimum.",
          "**Total unimodularity.** The incidence matrix of a bipartite graph is totally unimodular, so matching LPs have integer vertices.",
        ],
        mistakes: [
          "Using Big-M with a value so large that it causes roundoff trouble.",
          "Expecting the LP relaxation of an integer program to be integral without total unimodularity.",
          "Storing a dense tableau for a huge sparse problem.",
        ],
        formulas: [
          "phase I: minimize $\\sum$ artificial variables",
          "LP relaxation value $\\ge$ integer optimum (maximization)",
          "total unimodularity $\\Rightarrow$ integral vertices",
        ],
      },
      quiz: [
        mc("Basics", "In a linear program the optimum (if it exists) is attained at", "a vertex of the feasible region", ["the centre of the region", "any interior point", "the origin always"], "A linear function on a polytope."),
        mc("Basics", "Slack variables turn", "inequality constraints into equalities", ["maximization into minimization", "integers into reals", "constraints into objectives"], "$6x+4y+s_1=24$."),
        mc("Key ideas", "The vertices of the region $6x+4y\\le24$, $x+2y\\le6$, $x,y\\ge0$ are", "$(0,0),(4,0),(3,1.5),(0,3)$", ["$(0,0),(6,0),(0,6)$", "$(4,0),(0,3)$ only", "$(3,1.5)$ only"], "Intersections of boundary lines."),
        mc("Key ideas", "The maximum of $5x+4y$ over that region is", "$21$ at $(3,1.5)$", ["$20$ at $(4,0)$", "$12$ at $(0,3)$", "$24$"], "Values $0,20,21,12$."),
        mc("Worked examples", "In the ratio test for the first pivot, the leaving row is determined by", "$\\min\\left(\\frac{24}6,\\frac61\\right)=4$", ["$\\max$ of the ratios", "the largest right-hand side", "the first row always"], "The smallest positive ratio."),
        mc("Worked examples", "When the objective is $6x+4y$ the solution is", "not unique: the whole edge from $(4,0)$ to $(3,1.5)$ is optimal", ["unique at $(3,1.5)$", "unbounded", "infeasible"], "The objective is parallel to an edge."),
        mc("Worked examples", "Maximizing $x+y$ subject to $x-y\\le1$, $x,y\\ge0$ is", "unbounded", ["infeasible", "optimal at the origin", "optimal at $(1,0)$"], "Points $(t+1,t)$ give $2t+1\\to\\infty$.", true),
        mc("Theory and proofs", "Basic feasible solutions correspond to", "vertices of the polytope", ["edges", "faces", "interior points"], "$n$ independent active constraints."),
        mc("Theory and proofs", "Each simplex pivot moves along", "an edge to an adjacent vertex", ["to a random point", "through the interior", "to the origin"], "The objective does not decrease."),
        mc("Theory and proofs", "Bland's rule is used to", "prevent cycling in degenerate problems", ["speed up every pivot", "find integer solutions", "prove duality"], "Choose the lowest index.", true),
        mc("Common mistakes", "A degenerate vertex is one where", "more constraints are active than the dimension requires", ["the objective is zero", "no constraint is active", "the region is empty"], "Three lines meeting at a point in the plane."),
        mc("Common mistakes", "Rounding an LP optimum to integers", "does not generally give the integer optimum", ["always gives the integer optimum", "is the simplex method", "proves unboundedness"], "Integer programs are harder."),
        mc("Common mistakes", "A maximization tableau is optimal when the objective-row entries are", "all nonnegative", ["all negative", "all zero", "all positive integers"], "No entering variable remains.", true),
        mc("Quick reference", "The Klee-Minty cube shows that the simplex method can take", "exponentially many pivots in the worst case", ["only one pivot", "a polynomial number of pivots always", "no pivots"], "$2^n$ for some pivot rules."),
        mc("Quick reference", "Polynomial-time algorithms for LP include", "the ellipsoid method and interior-point methods", ["only the simplex method", "only branch and bound", "Dijkstra's algorithm"], "Khachiyan (1979) and Karmarkar (1984)."),
      ],
    },
    {
      id: "lp-duality-weak-strong-shadow-prices-complementary-slackness-farkas-matrix-games",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Duality in Linear Programming: Weak and Strong Duality, Shadow Prices, Complementary Slackness and Matrix Games",
      keywords: ["writing the dual of a linear program", "weak and strong duality with a worked example", "shadow prices and sensitivity analysis", "complementary slackness worked example", "farkas lemma", "minimax theorem and linear programming", "dual simplex and dual variables from the tableau", "range of validity of a shadow price", "solving a two by two zero sum game", "primal and dual feasibility outcomes", "dual variables as prices of resources"],
      intro: [
        "Every linear program has a twin, its **dual**, built from the same data. If the primal problem is 'how much profit can the factory make from its resources?', the dual is 'what is the least total price at which the resources could be valued so that no product looks underpriced?'. The surprising theorem is that the two answers are equal.",
        "**Weak duality** says any feasible solution of the dual gives an upper bound on any feasible solution of the primal, so a matching pair certifies optimality without searching. **Strong duality** says the bounds meet. The optimal dual variables are **shadow prices**, the marginal value of each resource, and **complementary slackness** links which constraints are tight to which variables are positive.",
        "This guide shows how to write the dual, proves weak duality, verifies strong duality on a worked example, interprets shadow prices and their range, states complementary slackness and Farkas' lemma, and applies duality to zero-sum games.",
      ],
      key: [
        "**The dual.** The primal is $\\max\\mathbf c\\cdot\\mathbf x$ subject to $A\\mathbf x\\le\\mathbf b$, $\\mathbf x\\ge0$. Its dual is $\\min\\mathbf b\\cdot\\mathbf y$ subject to $A^T\\mathbf y\\ge\\mathbf c$, $\\mathbf y\\ge0$: one dual variable per primal constraint, one dual constraint per primal variable. For $\\max5x+4y$, $6x+4y\\le24$, $x+2y\\le6$ the dual is $\\min24y_1+6y_2$ subject to $6y_1+y_2\\ge5$, $4y_1+2y_2\\ge4$, $y_1,y_2\\ge0$. The dual of the dual is the primal.",
        "**Weak duality.** If $\\mathbf x$ is primal feasible and $\\mathbf y$ dual feasible, then $\\mathbf c\\cdot\\mathbf x\\le\\mathbf b\\cdot\\mathbf y$. For $\\mathbf x=(4,0)$ (value $20$) and $\\mathbf y=(1,1)$ (feasible: $7\\ge5$, $6\\ge4$; value $30$): $20\\le30$.",
        "**Strong duality.** If both problems are feasible, they have optimal solutions with equal values. Here the primal optimum is $21$ at $(3,1.5)$, and the dual optimum is $24\\cdot\\frac34+6\\cdot\\frac12=21$ at $\\mathbf y^*=\\left(\\frac34,\\frac12\\right)$, which can be read off the final simplex tableau.",
        "**Shadow prices.** $y_i^*$ is the rate at which the optimal value increases per unit increase of $b_i$. Raising the first resource from $24$ to $25$ changes the optimum to $5(3.25)+4(1.375)=21.75$, an increase of $0.75=y_1^*$. The second resource is worth $\\frac12$ per unit.",
        "**Range of a shadow price.** The shadow price is valid while the optimal basis stays feasible. From the tableau, with $b_1=24+\\Delta$: $x=3+\\frac\\Delta4$ and $y=\\frac32-\\frac\\Delta8$, both nonnegative for $-12\\le\\Delta\\le12$. So $\\frac34$ applies for $12\\le b_1\\le36$.",
        "**Complementary slackness.** Feasible $\\mathbf x,\\mathbf y$ are both optimal iff $x_j>0\\Rightarrow$ the $j$th dual constraint is tight, and $y_i>0\\Rightarrow$ the $i$th primal constraint is tight. Here $x,y>0$ so both dual constraints are tight: $6\\cdot\\frac34+\\frac12=5$ and $4\\cdot\\frac34+2\\cdot\\frac12=4$. And $y_1,y_2>0$ so both primal constraints are tight ($24=24$, $6=6$).",
        "**Possible outcomes.** Primal optimal $\\Leftrightarrow$ dual optimal (equal values). If the primal is unbounded, the dual is infeasible; if the dual is unbounded, the primal is infeasible. Both can be infeasible.",
        "**Farkas' lemma.** Exactly one of these has a solution: (a) $A\\mathbf x=\\mathbf b$, $\\mathbf x\\ge0$; (b) $A^T\\mathbf y\\ge0$ with $\\mathbf b\\cdot\\mathbf y<0$. It is a certificate of infeasibility, a separating hyperplane between $\\mathbf b$ and the cone generated by the columns of $A$.",
        "**Matrix games.** In a zero-sum game with payoff matrix $M$ to the row player, the optimal mixed strategies and the value are the solutions of a pair of dual linear programs (von Neumann's minimax theorem). For $M=\\begin{pmatrix}3&-1\\\\-2&1\\end{pmatrix}$ the row player mixes $\\frac37,\\frac47$, the column player mixes $\\frac27,\\frac57$, and the value is $\\frac17$.",
      ],
      theory: [
        "**Proof of weak duality.** For primal feasible $\\mathbf x\\ge0$ and dual feasible $\\mathbf y\\ge0$: $\\mathbf c\\cdot\\mathbf x\\le(A^T\\mathbf y)\\cdot\\mathbf x=\\mathbf y\\cdot(A\\mathbf x)\\le\\mathbf y\\cdot\\mathbf b$. The first inequality uses $A^T\\mathbf y\\ge\\mathbf c$ and $\\mathbf x\\ge0$; the second uses $A\\mathbf x\\le\\mathbf b$ and $\\mathbf y\\ge0$.",
        "**Where the dual comes from.** To prove $\\mathbf c\\cdot\\mathbf x\\le z$ for every feasible $\\mathbf x$, multiply the constraints by nonnegative weights $y_i$ and add: $\\sum y_i(A\\mathbf x)_i\\le\\sum y_ib_i$. If the combined coefficients dominate the objective, $A^T\\mathbf y\\ge\\mathbf c$, this bounds $\\mathbf c\\cdot\\mathbf x$ by $\\mathbf y\\cdot\\mathbf b$. The dual is the search for the best such bound.",
        "**Why strong duality holds.** At the optimal vertex found by the simplex method the final objective-row entries are nonnegative; they define a vector $\\mathbf y^*\\ge0$ that is dual feasible, and the final objective value equals $\\mathbf b\\cdot\\mathbf y^*$. Weak duality then says no feasible dual value can be smaller, so $\\mathbf y^*$ is dual optimal. A geometric proof uses Farkas' lemma and the separation theorem.",
        "**Why complementary slackness follows.** Strong duality forces equality throughout the chain $\\mathbf c\\cdot\\mathbf x\\le(A^T\\mathbf y)\\cdot\\mathbf x\\le\\mathbf y\\cdot\\mathbf b$. Equality in the first step means $x_j=0$ wherever the dual constraint is slack; equality in the second means $y_i=0$ wherever the primal constraint is slack.",
      ],
      proofs: [
        "**Verifying the dual optimum.** $\\mathbf y^*=(0.75,0.5)$: constraint 1 gives $6(0.75)+0.5=5\\ge5$ (tight); constraint 2 gives $4(0.75)+2(0.5)=4\\ge4$ (tight). The dual objective is $24(0.75)+6(0.5)=18+3=21$, equal to the primal value, which proves both optimal.",
        "**Weak duality example.** The primal point $(0,3)$ has value $12$; the dual point $(1,0)$ gives $6\\ge5$ and $4\\ge4$ (feasible) with value $24$. Indeed $12\\le21\\le24$.",
        "**A shadow price by direct re-solving.** With $b_1=25$ solve $6x+4y=25$ and $x+2y=6$: $x=6-2y$, $36-8y=25$, so $y=1.375$, $x=3.25$ and the value is $16.25+5.5=21.75=21+0.75$.",
        "**The range.** For $b_1=24+\\Delta$ the optimal basic solution is $x=3+\\frac\\Delta4$, $y=\\frac32-\\frac\\Delta8$ (the slack-column entries $\\frac14$ and $-\\frac18$ of the final tableau). Nonnegativity gives $\\Delta\\ge-12$ and $\\Delta\\le12$. At $\\Delta=12$: $x=6$, $y=0$, value $30=21+0.75\\cdot12$.",
        "**A $2\\times2$ game.** For $M=\\begin{pmatrix}3&-1\\\\-2&1\\end{pmatrix}$ the row player's mix $(p,1-p)$ must give equal payoffs against both columns: $3p-2(1-p)=-p+(1-p)$, so $5p-2=1-2p$, $p=\\frac37$, value $\\frac{15}7-2=\\frac17$. The column player's mix $(q,1-q)$ equalizes the rows: $3q-(1-q)=-2q+(1-q)$, so $q=\\frac27$ and the value is again $\\frac17$.",
        "**An infeasibility certificate.** The system $x_1+x_2=-1$, $x_1,x_2\\ge0$ has no solution. Farkas: $\\mathbf y=(1)$ satisfies $A^T\\mathbf y=(1,1)\\ge0$ and $\\mathbf b\\cdot\\mathbf y=-1<0$, certifying infeasibility.",
      ],
      example: [
        "**Pricing and economics.** Competitive prices are dual variables: the equilibrium price of a resource is its shadow price, the marginal value of one more unit, and a firm using a resource worth more elsewhere should sell it.",
        "**Sensitivity analysis.** Managers use shadow prices and their ranges to decide whether to buy more of a scarce resource: if the market price is below the shadow price (and the quantity is within range), buying more raises profit.",
        "**Game theory and algorithms.** Duality underlies the minimax theorem, the max-flow min-cut theorem (the dual of a flow LP), and optimality certificates in algorithms: a pair of primal and dual solutions with equal value proves optimality instantly.",
      ],
      mistakes: [
        "Mismatching the directions of inequalities and the signs of variables when forming the dual.",
        "Using a shadow price outside the range where the optimal basis stays the same.",
        "Believing a zero shadow price means the resource is worthless in every situation; it means a small increase does not help (the constraint is slack).",
        "Stating complementary slackness backwards: positive variables force tight constraints in the other problem, not the other way round.",
        "Forgetting that strong duality needs feasibility of at least the stated problems; an unbounded primal has an infeasible dual.",
      ],
      formulas: [
        "primal: $\\max\\mathbf c\\cdot\\mathbf x$, $A\\mathbf x\\le\\mathbf b$, $\\mathbf x\\ge0$; dual: $\\min\\mathbf b\\cdot\\mathbf y$, $A^T\\mathbf y\\ge\\mathbf c$, $\\mathbf y\\ge0$",
        "weak duality: $\\mathbf c\\cdot\\mathbf x\\le\\mathbf b\\cdot\\mathbf y$; strong: equal at optima",
        "shadow price $y_i^*=\\frac{\\partial z^*}{\\partial b_i}$ within the basis range",
        "complementary slackness: $x_j(A^T\\mathbf y-\\mathbf c)_j=0$, $y_i(\\mathbf b-A\\mathbf x)_i=0$",
        "Farkas: $A\\mathbf x=\\mathbf b,\\mathbf x\\ge0$ XOR $A^T\\mathbf y\\ge0,\\mathbf b\\cdot\\mathbf y<0$",
      ],
      deep: {
        intro: [
          "**The dual simplex method.** When a tableau is dual feasible (optimal-looking objective row) but primal infeasible (a negative right-hand side), the dual simplex pivots to repair feasibility. It is the method of choice for reoptimizing after a constraint or right-hand side changes, as in branch and bound.",
          "**Lagrangian view.** The dual variables are Lagrange multipliers: the Lagrangian $L(\\mathbf x,\\mathbf y)=\\mathbf c\\cdot\\mathbf x+\\mathbf y\\cdot(\\mathbf b-A\\mathbf x)$ has $\\max_{\\mathbf x\\ge0}L=\\mathbf b\\cdot\\mathbf y$ when $A^T\\mathbf y\\ge\\mathbf c$ and $+\\infty$ otherwise, so the dual is the minimization of that bound. The same construction gives duality for convex and general optimization problems.",
          "**Max-flow min-cut as duality.** The maximum flow problem is an LP; its dual is the minimum cut problem, and the equality of their values is strong duality for that pair. Total unimodularity makes both integral, giving the combinatorial theorem.",
        ],
        key: [
          "**Dual simplex** restores feasibility after a change.",
          "**Lagrangian duality** generalizes beyond LP.",
          "**Max-flow min-cut** is LP duality for network flows.",
        ],
        example: [
          "**Reoptimizing.** Adding the cut $x\\le2$ to the example makes $(3,1.5)$ infeasible; the dual simplex pivots from the previous optimal tableau.",
          "**Lagrangian.** $\\max_{x\\ge0}[5x+4y+y_1(24-6x-4y)+y_2(6-x-2y)]$ is finite only if the coefficients of $x$ and $y$ are $\\le0$.",
          "**Cut.** In a network with capacities $3,2,2,3,1$ the minimum cut $5$ equals the maximum flow $5$.",
        ],
        mistakes: [
          "Using the primal simplex when only a right-hand side changed (the dual simplex is cheaper).",
          "Forgetting the sign restrictions on multipliers for inequality constraints.",
          "Expecting integrality of duals for integer programs.",
        ],
        formulas: [
          "$L(\\mathbf x,\\mathbf y)=\\mathbf c\\cdot\\mathbf x+\\mathbf y\\cdot(\\mathbf b-A\\mathbf x)$",
          "dual function $g(\\mathbf y)=\\max_{\\mathbf x\\ge0}L(\\mathbf x,\\mathbf y)$",
          "max flow $=$ min cut",
        ],
      },
      quiz: [
        mc("Basics", "The dual of $\\max\\mathbf c\\cdot\\mathbf x$ s.t. $A\\mathbf x\\le\\mathbf b$, $\\mathbf x\\ge0$ is", "$\\min\\mathbf b\\cdot\\mathbf y$ s.t. $A^T\\mathbf y\\ge\\mathbf c$, $\\mathbf y\\ge0$", ["$\\max\\mathbf b\\cdot\\mathbf y$ s.t. $A\\mathbf y\\le\\mathbf c$", "$\\min\\mathbf c\\cdot\\mathbf x$", "$\\max A^T\\mathbf y$"], "One variable per primal constraint."),
        mc("Basics", "Weak duality says every primal-feasible value is", "at most every dual-feasible value", ["at least every dual value", "equal to the dual value", "unrelated"], "For maximization."),
        mc("Key ideas", "The optimal dual solution of the example is", "$\\mathbf y^*=\\left(\\frac34,\\frac12\\right)$", ["$(1,1)$", "$(5,4)$", "$(0,0)$"], "Dual value $21$."),
        mc("Key ideas", "Shadow price $\\frac34$ means that one more unit of resource 1 raises the optimum by", "$\\frac34$ (within the valid range)", ["$24$", "$1$", "$21$"], "$21\\to21.75$ at $b_1=25$."),
        mc("Worked examples", "The shadow price $\\frac34$ for $b_1$ is valid for", "$12\\le b_1\\le36$", ["all $b_1$", "$b_1\\ge0$", "$b_1=24$ only"], "Until $x$ or $y$ hits $0$."),
        mc("Worked examples", "In the $2\\times2$ game $\\begin{pmatrix}3&-1\\\\-2&1\\end{pmatrix}$ the value is", "$\\frac17$", ["$0$", "$1$", "$\\frac12$"], "Row mix $\\frac37,\\frac47$."),
        mc("Worked examples", "At the optimum $x=3$, $y=1.5>0$, complementary slackness says", "both dual constraints are tight", ["both dual constraints are slack", "the dual is infeasible", "both $y_i=0$"], "$6\\cdot\\frac34+\\frac12=5$ and $4\\cdot\\frac34+1=4$.", true),
        mc("Theory and proofs", "Weak duality follows from", "$\\mathbf c\\cdot\\mathbf x\\le(A^T\\mathbf y)\\cdot\\mathbf x=\\mathbf y\\cdot A\\mathbf x\\le\\mathbf y\\cdot\\mathbf b$", ["the mean value theorem", "induction on constraints", "Jensen's inequality"], "Uses $\\mathbf x,\\mathbf y\\ge0$."),
        mc("Theory and proofs", "The dual is the search for", "the best upper bound formed by nonnegative combinations of the constraints", ["the largest feasible point", "the smallest slack", "the most negative cost"], "Multiply the constraints by $y_i$ and add."),
        mc("Theory and proofs", "Farkas' lemma gives", "a certificate of infeasibility", ["a certificate of optimality only", "an algorithm for integer programs", "the simplex pivot rule"], "A separating hyperplane.", true),
        mc("Common mistakes", "If the primal is unbounded, the dual is", "infeasible", ["unbounded too", "optimal", "equal to the primal"], "Otherwise weak duality would bound the primal."),
        mc("Common mistakes", "A zero shadow price on a constraint means the constraint is", "slack at the optimum (extra resource does not help)", ["tight with huge value", "infeasible", "redundant for every problem"], "Complementary slackness."),
        mc("Common mistakes", "Using a shadow price after the optimal basis has changed is", "invalid beyond the range", ["always valid", "valid only for equalities", "valid only for minimization"], "The marginal value changes.", true),
        mc("Quick reference", "The minimax theorem says the optimal mixed strategies of a zero-sum game satisfy", "$\\max_p\\min_q=\\min_q\\max_p$ (the value exists)", ["the row player always wins", "the value is always $0$", "there is no value"], "LP duality."),
        mc("Quick reference", "Max-flow min-cut is a special case of", "LP strong duality", ["Farkas only", "the simplex method", "Bland's rule"], "The flow LP and cut LP are duals."),
      ],
    },
    {
      id: "convex-optimization-convex-functions-kkt-conditions-lagrangian-duality-gradient-descent",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Convex Optimization: Convex Functions, KKT Conditions, Lagrangian Duality and Gradient Descent",
      keywords: ["kkt conditions worked example", "karush kuhn tucker", "interior point method", "convex functions and the second derivative test", "local minimum is global minimum for convex functions", "slater's condition strong duality", "slaters condition strong duality", "gradient descent convergence rate for smooth convex functions", "barrier method interior point idea", "projection onto a convex set", "convex optimization problems in machine learning", "subgradients of nonsmooth convex functions", "first order optimality condition for convex problems", "lagrangian dual function"],
      intro: [
        "An optimization problem asks for the best point in a set: minimize $f(\\mathbf x)$ over $\\mathbf x\\in C$. In general such problems are hard because of local minima and many dead ends. **Convex optimization**, where $f$ is a convex function and $C$ is a convex set, is the large class of problems where this difficulty disappears: every local minimum is a global minimum, there are certificates of optimality, and efficient algorithms exist.",
        "Linear programs, least squares, ridge regression, the LASSO, support vector machines and logistic regression are all convex problems. The theory gives three tools: **optimality conditions** (the gradient vanishes; in the constrained case the **KKT conditions**), **Lagrangian duality** (a lower bound that is often exact), and algorithms such as **gradient descent**, **Newton's method** and **interior-point methods**.",
        "This guide defines convex functions and tests for convexity, proves that local minima are global, derives the KKT conditions with a worked example, develops the Lagrangian dual, and analyses gradient descent with a numerical example.",
      ],
      key: [
        "**Convex functions.** $f$ is convex if $f(t\\mathbf x+(1-t)\\mathbf y)\\le tf(\\mathbf x)+(1-t)f(\\mathbf y)$ for $0\\le t\\le1$: the graph lies below its chords. Test: $f''\\ge0$ in one variable; the Hessian is positive semidefinite in several. Convex: $x^2$, $e^x$, $|x|$, $-\\ln x$, norms, $\\max$ of convex functions, sums of convex functions.",
        "**Convex problems and global minima.** Minimizing a convex $f$ over a convex set has no spurious local minima: every local minimum is global, and the set of minimizers is convex. A differentiable convex $f$ satisfies $f(\\mathbf y)\\ge f(\\mathbf x)+\\nabla f(\\mathbf x)\\cdot(\\mathbf y-\\mathbf x)$, so $\\nabla f(\\mathbf x^*)=0$ guarantees a global minimum.",
        "**A constrained example.** Minimize $x^2+y^2$ subject to $x+y\\ge2$: the answer is the point of the half-plane nearest the origin, $(1,1)$, with value $2$.",
        "**KKT conditions.** For $\\min f(\\mathbf x)$ subject to $g_i(\\mathbf x)\\le0$: stationarity $\\nabla f+\\sum\\lambda_i\\nabla g_i=0$, primal feasibility $g_i\\le0$, dual feasibility $\\lambda_i\\ge0$, complementary slackness $\\lambda_ig_i=0$. They are necessary under a constraint qualification (Slater) and sufficient for convex problems. In the example, with $g=2-x-y\\le0$: $2x=\\lambda$, $2y=\\lambda$, tight constraint gives $x=y=1$ and $\\lambda=2\\ge0$.",
        "**Lagrangian dual.** $L(\\mathbf x,\\lambda)=f(\\mathbf x)+\\lambda g(\\mathbf x)$ and the dual function $d(\\lambda)=\\min_{\\mathbf x}L$. For the example, $L=x^2+y^2+\\lambda(2-x-y)$ is minimized at $x=y=\\frac\\lambda2$ giving $d(\\lambda)=2\\lambda-\\frac{\\lambda^2}2$, whose maximum over $\\lambda\\ge0$ is at $\\lambda=2$: $d(2)=2$, equal to the primal optimum (strong duality). Weak duality $d(\\lambda)\\le f^*$ always holds.",
        "**Gradient descent.** $\\mathbf x_{k+1}=\\mathbf x_k-\\alpha\\nabla f(\\mathbf x_k)$. For $f$ convex with $L$-Lipschitz gradient and step $\\alpha=\\frac1L$, $f(\\mathbf x_k)-f^*\\le\\frac{L\\|\\mathbf x_0-\\mathbf x^*\\|^2}{2k}$: error $O\\left(\\frac1k\\right)$. If $f$ is also $\\mu$-strongly convex, the error shrinks geometrically at rate about $\\frac{\\kappa-1}{\\kappa+1}$ per step with $\\kappa=\\frac L\\mu$ (the optimal step $\\frac2{L+\\mu}$).",
        "**A numerical example.** $f(x,y)=\\frac12(x^2+10y^2)$ has $\\kappa=10$. From $(10,1)$ with $\\alpha=\\frac1{10}$, $10$ steps give $x=3.49$ (shrinking by $0.9$ each step) and $y=0$. With the step $\\frac2{11}$ both coordinates shrink by $\\frac9{11}=0.818$ per step: after $10$ steps $(1.34,0.13)$ and $f=0.99$.",
        "**Newton and interior-point methods.** Newton's method uses the Hessian: $\\mathbf x_{k+1}=\\mathbf x_k-\\nabla^2f^{-1}\\nabla f$, with quadratic convergence near the optimum. Interior-point methods handle constraints by adding a barrier $-\\mu\\sum\\ln(-g_i(\\mathbf x))$ and following the central path as $\\mu\\to0$; they solve LPs and many convex problems in polynomial time.",
        "**Beyond smoothness.** For nonsmooth convex functions the gradient is replaced by a **subgradient**: for $|x|$ at $0$ any $s\\in[-1,1]$ works. Problems like the LASSO $\\min\\frac12\\|A\\mathbf x-\\mathbf b\\|^2+\\lambda\\|\\mathbf x\\|_1$ are solved by proximal gradient methods. Recognizing a problem as convex (or reformulating it) is most of the skill: non-convex problems such as neural network training have local minima.",
      ],
      theory: [
        "**Why local minima are global.** Suppose $\\mathbf x$ is a local minimum of a convex $f$ but $f(\\mathbf y)<f(\\mathbf x)$ for some $\\mathbf y$. For small $t$ the point $t\\mathbf y+(1-t)\\mathbf x$ is near $\\mathbf x$ and, by convexity, $f\\le tf(\\mathbf y)+(1-t)f(\\mathbf x)<f(\\mathbf x)$, contradicting local minimality.",
        "**The first-order characterization.** For differentiable convex $f$ the tangent plane is a global underestimator: $f(\\mathbf y)\\ge f(\\mathbf x)+\\nabla f(\\mathbf x)\\cdot(\\mathbf y-\\mathbf x)$. Setting $\\nabla f(\\mathbf x)=0$ makes the right side $f(\\mathbf x)$, so $\\mathbf x$ is a global minimizer. With constraints, $\\mathbf x^*$ is optimal iff $\\nabla f(\\mathbf x^*)\\cdot(\\mathbf y-\\mathbf x^*)\\ge0$ for every feasible $\\mathbf y$.",
        "**The geometry behind KKT.** At a constrained optimum the descent direction $-\\nabla f$ must be blocked by the active constraints, meaning $-\\nabla f$ is a nonnegative combination of the outward normals $\\nabla g_i$ of the active constraints: $-\\nabla f=\\sum\\lambda_i\\nabla g_i$, $\\lambda_i\\ge0$. Inactive constraints get $\\lambda_i=0$, which is complementary slackness.",
        "**Why gradient descent converges.** For an $L$-smooth function, a step $\\frac1L$ decreases $f$ by at least $\\frac1{2L}\\|\\nabla f\\|^2$. Convexity bounds $f(\\mathbf x_k)-f^*\\le\\|\\nabla f\\|\\,\\|\\mathbf x_k-\\mathbf x^*\\|$, and combining these gives the $\\frac1k$ rate. Strong convexity makes the gradient large whenever the error is large, giving the linear rate.",
      ],
      proofs: [
        "**Checking convexity.** $f(x)=x^2$ has $f''=2>0$. $f(x)=e^x$ has $f''=e^x>0$. $f(x)=-\\ln x$ has $f''=\\frac1{x^2}>0$. $f(x)=x^3$ has $f''=6x$, negative for $x<0$, so it is not convex on $\\mathbb R$ (but is on $[0,\\infty)$). For $f(x,y)=x^2+xy+y^2$ the Hessian $\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$ has eigenvalues $1,3>0$.",
        "**The KKT example.** Stationarity: $\\nabla(x^2+y^2)+\\lambda\\nabla(2-x-y)=(2x-\\lambda,2y-\\lambda)=0$, so $x=y=\\frac\\lambda2$. If $\\lambda=0$ then $x=y=0$ violates $x+y\\ge2$; so the constraint is tight: $x+y=2$ gives $\\lambda=2$, $x=y=1$. Check: $\\lambda\\ge0$, feasible, complementary slackness holds. The problem is convex, so $(1,1)$ is the global minimizer with value $2$.",
        "**The dual function.** $d(\\lambda)=\\min_{x,y}[x^2+y^2+\\lambda(2-x-y)]$. Setting derivatives to zero gives $x=y=\\frac\\lambda2$ and $d(\\lambda)=\\frac{\\lambda^2}2+2\\lambda-\\lambda^2=2\\lambda-\\frac{\\lambda^2}2$. Maximizing: $d'(\\lambda)=2-\\lambda=0$, $\\lambda=2$, $d(2)=2=f^*$. No duality gap, as Slater's condition (a strictly feasible point such as $(2,2)$) guarantees.",
        "**Gradient descent with step $\\frac1L$.** For $f=\\frac12(x^2+10y^2)$, $\\nabla f=(x,10y)$ and $L=10$. The update $\\mathbf x\\leftarrow\\mathbf x-0.1\\nabla f$ gives $x\\leftarrow0.9x$ and $y\\leftarrow y-y=0$. From $(10,1)$: after $10$ steps $x=10\\cdot0.9^{10}=3.487$, $y=0$, $f=6.08$. The slow coordinate is the one with small curvature.",
        "**The optimal step size.** With $\\alpha=\\frac2{L+\\mu}=\\frac2{11}$, $x\\leftarrow(1-\\frac2{11})x=\\frac9{11}x$ and $y\\leftarrow(1-\\frac{20}{11})y=-\\frac9{11}y$: both shrink by the factor $\\frac9{11}=0.818$ per step (the worst-case rate $\\frac{\\kappa-1}{\\kappa+1}$). After $10$ steps $x=1.344$, $y=0.134$, and $f=0.994$.",
        "**Projection as a convex problem.** The projection of $\\mathbf p=(3,3)$ onto the triangle with vertices $(0,0),(4,0),(0,3)$ is $\\min\\|\\mathbf x-\\mathbf p\\|^2$ over the triangle, a convex problem with a unique solution; the optimality condition says $\\mathbf p-\\mathbf x^*$ is a normal vector of the triangle at $\\mathbf x^*$ (the separating hyperplane theorem).",
      ],
      example: [
        "**Machine learning.** Linear regression, ridge, LASSO, logistic regression and support vector machines are convex problems; their loss functions are minimized by gradient descent or its stochastic variants, with convergence guarantees from the theory above.",
        "**Engineering and finance.** Portfolio selection (minimize risk for a given return), optimal control, signal reconstruction (compressed sensing via $\\ell^1$ minimization) and circuit design are posed as convex programs and solved by interior-point software.",
        "**Operations research.** Resource allocation with diminishing returns, network utility maximization and many scheduling relaxations are convex; their Lagrange multipliers are prices that decentralize the decisions.",
      ],
      mistakes: [
        "Assuming a critical point is a minimum for a non-convex function; the gradient condition is sufficient only for convex problems.",
        "Using a constant step size larger than $\\frac2L$, which makes gradient descent diverge.",
        "Writing the KKT sign conditions backwards ($\\lambda_i\\ge0$ for $g_i\\le0$ constraints in the Lagrangian $f+\\sum\\lambda_ig_i$).",
        "Applying strong duality or KKT sufficiency without convexity, or without a constraint qualification when necessity is needed.",
        "Ignoring conditioning: a poorly scaled problem makes gradient descent painfully slow even though it is convex.",
      ],
      formulas: [
        "convex: $f(t\\mathbf x+(1-t)\\mathbf y)\\le tf(\\mathbf x)+(1-t)f(\\mathbf y)$; $\\nabla^2f\\succeq0$",
        "$f(\\mathbf y)\\ge f(\\mathbf x)+\\nabla f(\\mathbf x)\\cdot(\\mathbf y-\\mathbf x)$",
        "KKT: $\\nabla f+\\sum\\lambda_i\\nabla g_i=0$, $g_i\\le0$, $\\lambda_i\\ge0$, $\\lambda_ig_i=0$",
        "$d(\\lambda)=\\min_{\\mathbf x}L(\\mathbf x,\\lambda)\\le f^*$",
        "gradient descent: $f(\\mathbf x_k)-f^*\\le\\frac{L\\|\\mathbf x_0-\\mathbf x^*\\|^2}{2k}$; strongly convex rate $\\frac{\\kappa-1}{\\kappa+1}$",
      ],
      deep: {
        intro: [
          "**Acceleration.** Nesterov's accelerated gradient method adds a momentum term and achieves the optimal $O\\left(\\frac1{k^2}\\right)$ rate for smooth convex functions (and $\\left(\\frac{\\sqrt\\kappa-1}{\\sqrt\\kappa+1}\\right)^k$ for strongly convex ones), a provable improvement over plain gradient descent that matches the conjugate gradient rate for quadratics.",
          "**Stochastic and proximal methods.** Stochastic gradient descent uses a cheap noisy gradient estimate, which is how large-scale learning problems are solved; convergence is $O\\left(\\frac1{\\sqrt k}\\right)$ in general. Proximal methods handle nonsmooth terms such as $\\lambda\\|\\mathbf x\\|_1$ by an explicit 'shrinkage' step $\\operatorname{soft}(x,\\lambda)=\\operatorname{sign}(x)\\max(|x|-\\lambda,0)$.",
          "**Semidefinite programming and conic duality.** Replacing the nonnegativity cone by the cone of positive semidefinite matrices gives semidefinite programs, still convex and solvable by interior-point methods. They give the best known approximations for problems like MAX-CUT (the Goemans-Williamson $0.878$ guarantee).",
        ],
        key: [
          "**Nesterov acceleration** achieves $O(1/k^2)$.",
          "**Proximal gradient** with soft-thresholding solves the LASSO.",
          "**Semidefinite programs** extend convex optimization to matrices.",
        ],
        example: [
          "**Soft-threshold.** $\\operatorname{soft}(3,1)=2$, $\\operatorname{soft}(0.5,1)=0$.",
          "**Rates.** To reach error $10^{-6}$ with $L/\\mu=100$, plain GD needs about $700$ steps, accelerated about $70$.",
          "**MAX-CUT.** Rounding the SDP solution cuts at least $0.878$ of the optimum.",
        ],
        mistakes: [
          "Using the plain gradient step on an $\\ell^1$ term (not differentiable at $0$).",
          "Expecting SGD to converge with a constant step to the exact optimum.",
          "Confusing the semidefinite cone with entrywise nonnegativity.",
        ],
        formulas: [
          "$\\operatorname{soft}(x,\\lambda)=\\operatorname{sign}(x)\\max(|x|-\\lambda,0)$",
          "accelerated: $O(1/k^2)$; plain: $O(1/k)$",
          "SDP: $\\min\\operatorname{tr}(CX)$, $X\\succeq0$",
        ],
      },
      quiz: [
        mc("Basics", "A twice-differentiable function of one variable is convex iff", "$f''\\ge0$", ["$f'\\ge0$", "$f\\ge0$", "$f'''\\ge0$"], "The graph bends upward."),
        mc("Basics", "In a convex optimization problem every local minimum is", "a global minimum", ["a maximum", "a saddle point", "not a minimum"], "No spurious local minima."),
        mc("Key ideas", "The minimum of $x^2+y^2$ subject to $x+y\\ge2$ is", "$2$ at $(1,1)$", ["$0$ at $(0,0)$", "$4$ at $(2,2)$", "$1$ at $(1,0)$"], "The nearest point of the half-plane to the origin."),
        mc("Key ideas", "The KKT conditions include complementary slackness, which says", "$\\lambda_ig_i(\\mathbf x)=0$", ["$\\lambda_i=g_i$", "$\\lambda_i+g_i=1$", "$g_i=0$ for all $i$"], "Either the constraint is tight or its multiplier is zero."),
        mc("Worked examples", "For the example the multiplier is", "$\\lambda=2$", ["$0$", "$1$", "$4$"], "$2x=\\lambda$ with $x=1$."),
        mc("Worked examples", "The dual function of the example is", "$d(\\lambda)=2\\lambda-\\frac{\\lambda^2}2$", ["$d(\\lambda)=\\lambda$", "$d(\\lambda)=\\lambda^2$", "$d(\\lambda)=2-\\lambda$"], "Maximized at $\\lambda=2$ with value $2$."),
        mc("Worked examples", "Gradient descent on $\\frac12(x^2+10y^2)$ with step $\\frac1{10}$ kills the $y$ coordinate in", "one step", ["ten steps", "never", "two steps"], "$y\\leftarrow y-10\\cdot0.1\\cdot y=0$.", true),
        mc("Theory and proofs", "Local minima of convex functions are global because", "a better point would give a better point arbitrarily close, by convexity", ["the function is bounded", "the gradient is zero", "the domain is compact"], "Contradicts local minimality."),
        mc("Theory and proofs", "For differentiable convex $f$, $\\nabla f(\\mathbf x^*)=0$ implies", "$\\mathbf x^*$ is a global minimizer", ["a local maximum", "a saddle", "nothing"], "The tangent plane underestimates $f$."),
        mc("Theory and proofs", "Weak duality for the Lagrangian dual says $d(\\lambda)$ is", "a lower bound on the primal optimum", ["an upper bound", "equal to it always", "unrelated"], "$d(\\lambda)\\le f^*$.", true),
        mc("Common mistakes", "For a non-convex function a critical point", "may be a local minimum, maximum or saddle", ["is always the global minimum", "is always a maximum", "cannot exist"], "Convexity is needed."),
        mc("Common mistakes", "Gradient descent with a step larger than $\\frac2L$", "can diverge", ["always converges faster", "converges to a maximum", "is unaffected"], "The iteration overshoots."),
        mc("Common mistakes", "A poorly conditioned convex problem makes gradient descent", "very slow (rate $\\frac{\\kappa-1}{\\kappa+1}$ close to $1$)", ["fail to be convex", "exact in one step", "unstable always"], "Scaling matters.", true),
        mc("Quick reference", "For $L$-smooth convex $f$ and step $\\frac1L$, gradient descent has error", "$O\\left(\\frac1k\\right)$", ["$O\\left(\\frac1{k^2}\\right)$", "$O(2^{-k})$ always", "no bound"], "$\\frac{L\\|\\mathbf x_0-\\mathbf x^*\\|^2}{2k}$."),
        mc("Quick reference", "Interior-point methods handle inequality constraints with", "a logarithmic barrier", ["random restarts", "integer rounding", "momentum"], "They follow the central path."),
      ],
    },
  );

  // ---- LP: the feasible polygon and level lines; the two pivots. ----
  const lpRegion = (() => {
    const ox = 40; const oy = 150; const s = 24;
    const P = (x, y) => [ox + x * s, oy - y * s];
    let inner = text(240, 14, "max 5x + 4y: the optimum is at the vertex (3, 1.5)", label("fg-ta", "middle", 12));
    inner += arrow(ox - 6, oy, ox + 170, oy, "fg-axis") + arrow(ox, oy + 6, ox, oy - 124, "fg-axis");
    inner += poly([P(0, 0), P(4, 0), P(3, 1.5), P(0, 3)], "fg-fill-a") + poly([P(0, 0), P(4, 0), P(3, 1.5), P(0, 3)], "fg-a");
    [[0, 0, "0"], [4, 0, "20"], [3, 1.5, "21"], [0, 3, "12"]].forEach(([x, y, v], i) => {
      inner += circle(...P(x, y), i === 2 ? 5 : 3.5, i === 2 ? "fg-solid-b" : "fg-solid-a");
      inner += text(P(x, y)[0] + (i === 0 ? -10 : 8), P(x, y)[1] + (i === 0 ? 14 : -6), `(${x}, ${y}): ${v}`, label(i === 2 ? "fg-tb" : "fg-t", i === 0 ? "start" : "start", 9));
    });
    inner += line(...P(0, 5.25), ...P(4.2, 0), "fg-b", true);
    inner += text(P(2.6, 3)[0] + 4, P(2.6, 3)[1], "5x + 4y = 21", label("fg-tb", "start", 9));
    inner += text(392, 56, "constraints:", label("fg-t", "middle", 11)) + text(392, 72, "6x + 4y <= 24", label("fg-t", "middle", 10)) + text(392, 86, "x + 2y <= 6", label("fg-t", "middle", 10)) + text(392, 110, "vertex values:", label("fg-t", "middle", 11)) + text(392, 126, "0, 20, 21, 12", label("fg-tb", "middle", 11));
    return FG.svg(inner, "The feasible quadrilateral with vertices 0 0, 4 0, 3 1.5 and 0 3 for the constraints 6x plus 4y at most 24 and x plus 2y at most 6, with the objective 5x plus 4y evaluated at each vertex as 0, 20, 21 and 12; a dashed objective line touches the region only at the vertex 3 comma 1.5, the optimum with value 21", { w: 480, h: 176 });
  })();
  const simplexPath = (() => {
    const steps = [["start", "(0, 0)", "z = 0", "x enters, s1 leaves (ratio 4)"], ["pivot 1", "(4, 0)", "z = 20", "y enters, s2 leaves (ratio 1.5)"], ["pivot 2", "(3, 1.5)", "z = 21", "all costs >= 0: optimal"]];
    let inner = text(240, 14, "the simplex method climbs along edges", label("fg-ta", "middle", 12));
    steps.forEach(([a, v, z, n], i) => {
      const x = 14 + i * 156;
      inner += rect(x, 34, 146, 82, i === 2 ? "fg-fill-c" : "fg-fill-a", 8) + text(x + 73, 52, a, label(i === 2 ? "fg-tc" : "fg-ta", "middle", 12)) + text(x + 73, 72, v, label("fg-t", "middle", 13)) + text(x + 73, 90, z, label(i === 2 ? "fg-tc" : "fg-ta", "middle", 12)) + text(x + 73, 106, n, label("fg-tm", "middle", 8));
      if (i < 2) inner += arrow(x + 148, 75, x + 154, 75, "fg-ink");
    });
    inner += text(240, 138, "final objective row: 3/4 and 1/2, the shadow prices of the resources", label("fg-t", "middle", 11));
    inner += text(240, 158, "each pivot moves to a neighbouring vertex with a better objective", label("fg-tm", "middle", 10));
    return FG.svg(inner, "Three boxes showing the progress of the simplex method on the example: the start at the vertex 0 0 with objective 0, after the first pivot the vertex 4 0 with objective 20, after the second pivot the vertex 3 comma 1.5 with objective 21 and all reduced costs nonnegative; the final objective row entries 3 over 4 and 1 over 2 are the shadow prices", { w: 480, h: 176 });
  })();
  FIGURES["linear-programs-feasible-polytope-vertices-simplex-tableau-degeneracy-complexity"] = [
    { section: "Key ideas", caption: "The best point of a polygon in the direction of a linear objective is a corner.", svg: lpRegion },
    { section: "Worked examples", caption: "Two pivots take the simplex method from the origin to the optimum, each along an edge.", svg: simplexPath },
  ];

  // ---- Duality: the primal and dual values squeezed together; the shadow price line. ----
  const dualitySqueeze = (() => {
    const ox = 60; const w = 330; const y0 = 96;
    const X = (v) => ox + (v - 10) * (w / 22);
    let inner = text(240, 14, "weak duality squeezes the optimum between feasible values", label("fg-ta", "middle", 12));
    inner += line(ox - 10, y0, ox + w + 10, y0, "fg-axis");
    [[12, "primal (0,3)", "fg-ta"], [20, "primal (4,0)", "fg-ta"]].forEach(([v, t, c]) => { inner += circle(X(v), y0, 4, "fg-solid-a") + text(X(v), y0 + 20, `${v}`, label(c, "middle", 11)) + text(X(v), y0 + 34, t, label("fg-tm", "middle", 9)); });
    [[24, "dual (1, 0)", "fg-tb"], [30, "dual (1, 1)", "fg-tb"]].forEach(([v, t, c]) => { inner += circle(X(v), y0, 4, "fg-solid-b") + text(X(v), y0 - 14, `${v}`, label(c, "middle", 11)) + text(X(v), y0 - 28, t, label("fg-tm", "middle", 9)); });
    inner += circle(X(21), y0, 6, "fg-solid-c") + text(X(21), y0 - 14, "21", label("fg-tc", "middle", 12)) + text(X(21), y0 - 26, "optimum", label("fg-tc", "middle", 9));
    inner += text(X(14) , 46, "primal values (max) rise", label("fg-ta", "middle", 10)) + text(X(28), 46, "dual values (min) fall", label("fg-tb", "middle", 10));
    inner += text(240, 156, "every primal value <= 21 <= every dual value; they meet at the optimum", label("fg-t", "middle", 11));
    return FG.svg(inner, "A number line with feasible primal values 12 and 20 on the left, feasible dual values 24 and 30 on the right, and the common optimum 21 in between; by weak duality every primal value is at most every dual value, and strong duality says the best primal and best dual values meet at 21", { w: 480, h: 176 });
  })();
  const shadowPrice = (() => {
    const ox = 50; const oy = 140; const sx = 8; const sy = 4;
    const P = (b, z) => [ox + (b - 10) * sx, oy - (z - 8) * sy];
    let inner = text(240, 14, "optimal profit as resource 1 grows: slope 3/4 on [12, 36]", label("fg-ta", "middle", 12));
    inner += arrow(ox - 6, oy, ox + 250, oy, "fg-axis") + arrow(ox, oy + 6, ox, oy - 118, "fg-axis");
    const z = (b) => (b <= 12 ? b : b <= 36 ? 21 + 0.75 * (b - 24) : 30);
    let d = ""; for (let b = 10; b <= 36; b += 0.5) { d += `${d ? "L" : "M"}${P(b, z(b))[0].toFixed(1)},${P(b, z(b))[1].toFixed(1)}`; }
    inner += FG.path(d, "fg-a");
    inner += circle(...P(24, 21), 4.5, "fg-solid-b") + circle(...P(25, 21.75), 3, "fg-solid-c");
    inner += text(P(24, 21)[0] - 4, P(24, 21)[1] + 18, "b1 = 24: 21", label("fg-tb", "middle", 10)) + text(P(25, 21.75)[0] + 8, P(25, 21.75)[1] - 6, "b1 = 25: 21.75", label("fg-tc", "start", 10));
    inner += text(P(12, 0)[0], oy + 14, "12", label("fg-tm", "middle", 10)) + text(P(36, 0)[0], oy + 14, "36", label("fg-tm", "middle", 10)) + text(P(24, 0)[0], oy + 14, "24", label("fg-tm", "middle", 10));
    inner += text(400, 60, "shadow price y1 = 3/4", label("fg-tb", "middle", 12)) + text(400, 80, "one more unit of", label("fg-t", "middle", 10)) + text(400, 94, "resource 1 adds 0.75", label("fg-t", "middle", 10)) + text(400, 118, "valid while the optimal", label("fg-tm", "middle", 9)) + text(400, 130, "basis stays feasible", label("fg-tm", "middle", 9));
    return FG.svg(inner, "A graph of the optimal profit as the first resource limit b1 increases: for b1 between 12 and 36 the profit is a straight line of slope 3 over 4 passing through 21 at b1 equal 24 and 21.75 at b1 equal 25; this slope is the shadow price of resource 1, valid while the same constraints stay tight", { w: 480, h: 176 });
  })();
  FIGURES["lp-duality-weak-strong-shadow-prices-complementary-slackness-farkas-matrix-games"] = [
    { section: "Key ideas", caption: "Feasible primal values sit below and feasible dual values above the common optimum.", svg: dualitySqueeze },
    { section: "Worked examples", caption: "The optimal profit rises with slope equal to the shadow price while the basis is unchanged.", svg: shadowPrice },
  ];

  // ---- Convex optimization: a convex function above its tangent; gradient descent on a valley. ----
  const tangentBelow = (() => {
    const ox = 50; const oy = 150; const sx = 52; const sy = 28;
    const P = (x, y) => [ox + (x + 1.8) * sx, oy - y * sy];
    let inner = text(240, 14, "a convex function lies above every tangent line", label("fg-ta", "middle", 12));
    inner += arrow(ox - 6, oy, ox + 210, oy, "fg-axis") + arrow(ox + 1.8 * sx, oy + 6, ox + 1.8 * sx, oy - 116, "fg-axis");
    inner += FG.path(curve((x) => x * x, -1.8, 1.8, P), "fg-a");
    const tg = (a) => (x) => a * a + 2 * a * (x - a);
    inner += FG.path(curve(tg(1), 0.1, 2.2, P, 2), "fg-b") + FG.path(curve(tg(-1), -2.2, -0.1, P, 2), "fg-c");
    inner += circle(...P(1, 1), 4, "fg-solid-b") + circle(...P(-1, 1), 4, "fg-solid-c") + circle(...P(0, 0), 5, "fg-solid-a");
    inner += text(P(0, 0)[0], P(0, 0)[1] + 16, "minimum: f' = 0", label("fg-ta", "middle", 10));
    inner += text(392, 56, "f(y) >= f(x) + f'(x)(y - x)", label("fg-t", "middle", 11)) + text(392, 80, "where the slope is 0,", label("fg-t", "middle", 11)) + text(392, 96, "the tangent is flat and", label("fg-t", "middle", 11)) + text(392, 112, "f(y) >= f(x) for all y:", label("fg-t", "middle", 11)) + text(392, 130, "a global minimum", label("fg-ta", "middle", 12));
    return FG.svg(inner, "The parabola y equals x squared with two tangent lines drawn at x equal 1 and x equal minus 1, both lying below the curve, and the minimum at the origin where the tangent is horizontal; for a convex function the graph lies above every tangent line, so a point with zero slope is a global minimum", { w: 480, h: 176 });
  })();
  const gradientDescentFigure = (() => {
    const ox = 40; const oy = 96; const sx = 14; const sy = 24;
    const P = (x, y) => [ox + x * sx, oy - y * sy];
    let inner = text(240, 14, "gradient descent on (x^2 + 10 y^2)/2, two step sizes", label("fg-ta", "middle", 12));
    inner += arrow(ox - 4, oy, ox + 250, oy, "fg-axis") + arrow(ox, oy + 50, ox, oy - 60, "fg-axis");
    [10, 30, 50].forEach((c) => { inner += FG.ellipse(ox, oy, sx * Math.sqrt(2 * c), sy * Math.sqrt((2 * c) / 10), "fg-ink"); });
    const run = (alpha) => { let x = 10; let y = 1; const pts = [[x, y]]; for (let i = 0; i < 10; i++) { x -= alpha * x; y -= alpha * 10 * y; pts.push([x, y]); } return pts; };
    const A = run(0.1); const B = run(2 / 11);
    inner += FG.path(A.map(([x, y], i) => `${i ? "L" : "M"}${P(x, y)[0].toFixed(1)},${P(x, y)[1].toFixed(1)}`).join(""), "fg-b") + FG.path(B.map(([x, y], i) => `${i ? "L" : "M"}${P(x, y)[0].toFixed(1)},${P(x, y)[1].toFixed(1)}`).join(""), "fg-a");
    A.forEach(([x, y]) => { inner += circle(...P(x, y), 2.4, "fg-solid-b"); }); B.forEach(([x, y]) => { inner += circle(...P(x, y), 2.4, "fg-solid-a"); });
    inner += text(392, 54, "step 1/L = 0.1", label("fg-tb", "middle", 11)) + text(392, 70, "kills y at once, x shrinks", label("fg-tb", "middle", 9)) + text(392, 84, "by 0.9 each step", label("fg-tb", "middle", 9)) + text(392, 108, "step 2/(L+mu) = 0.18", label("fg-ta", "middle", 11)) + text(392, 124, "both shrink by 9/11", label("fg-ta", "middle", 9)) + text(392, 140, "(zigzag in y)", label("fg-ta", "middle", 9));
    return FG.svg(inner, "Two gradient descent paths from the point 10 comma 1 on the function x squared plus 10 y squared over 2, whose level sets are elongated ellipses: with step 0.1 the path drops straight to the x axis and then creeps along it, shrinking x by 0.9 per step; with the optimal step 2 over 11 both coordinates shrink by 9 over 11 per step with y alternating in sign", { w: 480, h: 176 });
  })();
  FIGURES["convex-optimization-convex-functions-kkt-conditions-lagrangian-duality-gradient-descent"] = [
    { section: "Key ideas", caption: "Because the graph lies above its tangents, a flat tangent marks a global minimum.", svg: tangentBelow },
    { section: "Worked examples", caption: "The step size and the conditioning decide how fast gradient descent converges.", svg: gradientDescentFigure },
  ];
})();
