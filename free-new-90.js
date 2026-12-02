// Free-response questions for guides added after the first library (batch 90: mathematics, undergraduate, Optimization and operations research).

(() => {
  Object.assign(FREE_RESPONSE, {
    "linear-programs-feasible-polytope-vertices-simplex-tableau-degeneracy-complexity": [
      fr(
        "(a) Solve $\\max5x+4y$ subject to $6x+4y\\le24$, $x+2y\\le6$, $x,y\\ge0$ graphically. (b) Why is an optimum at a vertex? (c) What happens for the objective $6x+4y$?",
        "**(a)** The vertices are $(0,0),(4,0),(3,1.5),(0,3)$ with objective values $0,20,21,12$, so the maximum is $21$ at $(3,1.5)$.",
        "**(b)** Any feasible point is a convex combination of vertices and the objective is linear, so $\\mathbf c\\cdot\\mathbf x=\\sum\\lambda_i\\mathbf c\\cdot\\mathbf v_i\\le\\max_i\\mathbf c\\cdot\\mathbf v_i$.",
        "**(c)** The objective is parallel to the first constraint, giving value $24$ at both $(4,0)$ and $(3,1.5)$, so the whole edge between them is optimal (multiple optima).",
      ),
      fr(
        "(a) Carry out the two simplex pivots on that problem. (b) State the optimality test. (c) What is degeneracy and how does Bland's rule help?",
        "**(a)** Pivot 1: $x$ enters, ratio $\\min(\\frac{24}6,\\frac61)=4$, giving $(4,0)$ with $z=20$. Pivot 2: $y$ enters, ratios $6$ and $1.5$, giving $x=3$, $y=1.5$, $z=21$ with objective-row entries $\\frac34,\\frac12$.",
        "**(b)** A maximization tableau is optimal when every objective-row entry is nonnegative.",
        "**(c)** A degenerate vertex has more active constraints than the dimension, so ratio-test ties give pivots that do not improve the objective and the method may cycle; Bland's rule (choose the lowest index) prevents cycling.",
      ),
    ],
    "lp-duality-weak-strong-shadow-prices-complementary-slackness-farkas-matrix-games": [
      fr(
        "(a) Write the dual of $\\max5x+4y$ subject to $6x+4y\\le24$, $x+2y\\le6$, $x,y\\ge0$. (b) Verify weak duality with a feasible pair and strong duality at the optimum. (c) Interpret the optimal dual variables.",
        "**(a)** $\\min24y_1+6y_2$ subject to $6y_1+y_2\\ge5$, $4y_1+2y_2\\ge4$, $y_1,y_2\\ge0$.",
        "**(b)** The primal point $(4,0)$ (value $20$) and the dual point $(1,1)$ (value $30$) satisfy $20\\le30$. At the optimum $(3,1.5)$ has value $21$ and $\\mathbf y^*=(\\frac34,\\frac12)$ has value $18+3=21$.",
        "**(c)** They are shadow prices: one more unit of resource $1$ raises the optimum by $\\frac34$ (e.g. $b_1=25$ gives $21.75$) and one more unit of resource $2$ by $\\frac12$, within their valid ranges.",
      ),
      fr(
        "(a) State and verify complementary slackness for the example. (b) Find the range of $b_1$ for which the shadow price $\\frac34$ is valid. (c) Solve the zero-sum game $\\begin{pmatrix}3&-1\\\\-2&1\\end{pmatrix}$.",
        "**(a)** Positive $x,y$ force tight dual constraints: $6\\cdot\\frac34+\\frac12=5$ and $4\\cdot\\frac34+2\\cdot\\frac12=4$; positive $y_i$ force tight primal constraints ($24=24$, $6=6$).",
        "**(b)** With $b_1=24+\\Delta$: $x=3+\\frac\\Delta4$ and $y=\\frac32-\\frac\\Delta8$ stay nonnegative for $-12\\le\\Delta\\le12$, so the price is valid for $12\\le b_1\\le36$.",
        "**(c)** Row mix $p=\\frac37$ (from $5p-2=1-2p$), column mix $q=\\frac27$, value $\\frac17$.",
      ),
    ],
    "convex-optimization-convex-functions-kkt-conditions-lagrangian-duality-gradient-descent": [
      fr(
        "(a) Define convex functions and give a test. (b) Prove that a local minimum of a convex function is global. (c) Why does $\\nabla f(\\mathbf x^*)=0$ imply a global minimum for convex $f$?",
        "**(a)** $f(t\\mathbf x+(1-t)\\mathbf y)\\le tf(\\mathbf x)+(1-t)f(\\mathbf y)$; test $f''\\ge0$ (Hessian positive semidefinite).",
        "**(b)** If $f(\\mathbf y)<f(\\mathbf x)$ for a local minimum $\\mathbf x$, then points $t\\mathbf y+(1-t)\\mathbf x$ near $\\mathbf x$ have $f<f(\\mathbf x)$ by convexity, a contradiction.",
        "**(c)** Convexity gives $f(\\mathbf y)\\ge f(\\mathbf x^*)+\\nabla f(\\mathbf x^*)\\cdot(\\mathbf y-\\mathbf x^*)=f(\\mathbf x^*)$ for every $\\mathbf y$.",
      ),
      fr(
        "(a) Solve $\\min x^2+y^2$ subject to $x+y\\ge2$ with KKT conditions. (b) Find the dual function and verify strong duality. (c) Run gradient descent on $\\frac12(x^2+10y^2)$ from $(10,1)$ with step $\\frac1{10}$.",
        "**(a)** Stationarity gives $x=y=\\frac\\lambda2$; the constraint is tight, so $x+y=2$, $\\lambda=2$, $(x,y)=(1,1)$, value $2$.",
        "**(b)** $d(\\lambda)=2\\lambda-\\frac{\\lambda^2}2$, maximized at $\\lambda=2$ with value $2$, equal to the primal optimum.",
        "**(c)** $x\\leftarrow0.9x$ and $y\\leftarrow y-y=0$, so after $10$ steps $x=10\\cdot0.9^{10}=3.49$ and $y=0$; the optimal step $\\frac2{11}$ shrinks both by $\\frac9{11}$ per step.",
      ),
    ],
    "network-flows-max-flow-min-cut-augmenting-paths-bipartite-matching-halls-theorem": [
      fr(
        "(a) Find the maximum flow and a minimum cut in the network with edges $s\\to a$ ($3$), $s\\to b$ ($2$), $a\\to b$ ($1$), $a\\to t$ ($2$), $b\\to t$ ($3$). (b) Show the augmenting paths. (c) State the max-flow min-cut theorem.",
        "**(a)** Maximum flow $5$ (flows $3,2,1,2,3$); a minimum cut is $S=\\{s,a,b\\}$ with capacity $2+3=5$.",
        "**(b)** $s,a,t$ (push $2$), then $s,b,t$ (push $2$), then $s,a,b,t$ (push $1$); no further path exists.",
        "**(c)** The value of a maximum flow equals the capacity of a minimum $s$-$t$ cut.",
      ),
      fr(
        "(a) Prove max-flow min-cut from the absence of an augmenting path. (b) State Hall's theorem and show it fails for $1$-$x$, $1$-$y$, $2$-$x$, $3$-$x$. (c) Why do integer capacities give integer flows?",
        "**(a)** Let $S$ be the vertices reachable from $s$ in the residual graph. Edges from $S$ to $T$ are saturated and edges from $T$ to $S$ carry no flow, so the flow value equals the capacity of $(S,T)$; weak duality then shows the flow is maximum and the cut minimum.",
        "**(b)** A matching saturating the left side exists iff $|N(S)|\\ge|S|$ for every subset $S$. Here $N(\\{2,3\\})=\\{x\\}$ has size $1<2$; the maximum matching has size $2$.",
        "**(c)** Each augmenting path has an integer bottleneck, so the flow stays integral after every augmentation.",
      ),
    ],
    "dynamic-programming-bellman-principle-knapsack-coin-change-optimal-stopping-value-iteration": [
      fr(
        "(a) State Bellman's principle of optimality. (b) Solve the knapsack with items $(10,60),(20,100),(30,120)$ and capacity $50$ and compare with greedy. (c) Solve coin change for $6$ with coins $\\{1,3,4\\}$.",
        "**(a)** The remaining decisions of an optimal policy must be optimal for the state that results from the first decision; hence $V(s)=\\max_a[r(s,a)+V(s')]$.",
        "**(b)** The table gives $220$ (items $2$ and $3$); greedy by value per weight takes items $1$ and $2$ for only $160$.",
        "**(c)** $dp=[0,1,2,1,1,2,2]$ so $2$ coins ($3+3$), whereas greedy uses $4+1+1=3$ coins.",
      ),
      fr(
        "(a) Explain why memoization makes the Fibonacci recursion fast. (b) State the secretary rule and its success probability. (c) Why does value iteration converge?",
        "**(a)** The naive recursion makes $242{,}785$ calls for $F_{25}$ but there are only $26$ distinct subproblems; caching each makes the work linear.",
        "**(b)** Reject the first $r$ candidates, then accept the first one better than all seen so far. For $n=10$ the best $r$ is $3$ (probability $0.399$); for large $n$ skip $\\frac ne$ and succeed with probability $\\frac1e\\approx0.368$.",
        "**(c)** The Bellman operator is a contraction with factor $\\gamma<1$ in the sup norm, so by Banach's fixed point theorem the iterates converge geometrically to the unique fixed point.",
      ),
    ],
  });
})();
