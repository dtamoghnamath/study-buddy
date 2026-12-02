// Built-in topics (Mathematics, undergraduate, Optimization and operations research, part 2): network flows;
// dynamic programming.
(() => {
  const { text, line, arrow, circle, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "network-flows-max-flow-min-cut-augmenting-paths-bipartite-matching-halls-theorem",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Network Flows: Max-Flow Min-Cut, Augmenting Paths, Bipartite Matching and Hall's Theorem",
      keywords: ["max flow min cut theorem proof", "residual network augmenting paths worked example", "hall's theorem", "halls theorem", "konig theorem", "konig's theorem", "konigs theorem", "edmonds karp algorithm", "flow conservation and capacity constraints", "integral flow theorem", "min cost flow", "bipartite matching and vertex cover", "project selection with min cut", "maximum flow in a small network"],
      intro: [
        "A **flow network** is a directed graph in which each edge has a capacity, like pipes that can carry a limited amount of water, roads with limited traffic, or links with limited bandwidth. The question is how much can be sent from a **source** $s$ to a **sink** $t$. The answer turns out to equal the capacity of the narrowest bottleneck, the **minimum cut**: the **max-flow min-cut theorem**.",
        "Flow problems are among the most useful in optimization. Many apparently different problems, such as assigning workers to jobs (**bipartite matching**), scheduling, image segmentation and baseball elimination, reduce to maximum flow, and the integrality of flows gives clean combinatorial theorems like **Hall's marriage theorem** and **Konig's theorem**.",
        "This guide defines flows and cuts, proves the max-flow min-cut theorem, works the **augmenting path** method on a small network, explains why shortest augmenting paths matter, and applies flows to matching.",
      ],
      key: [
        "**Flow network.** A directed graph with edge capacities $c(e)\\ge0$, a source $s$ and a sink $t$. A flow assigns $0\\le f(e)\\le c(e)$ to each edge so that, at every vertex other than $s$ and $t$, **flow in equals flow out** (conservation). The value of the flow is the net flow leaving $s$.",
        "**A small network.** Edges $s\\to a$ (capacity $3$), $s\\to b$ ($2$), $a\\to b$ ($1$), $a\\to t$ ($2$), $b\\to t$ ($3$). A flow of value $5$: send $3$ along $s\\to a$ and $2$ along $s\\to b$; from $a$ send $2$ to $t$ and $1$ to $b$; from $b$ send $3$ to $t$. This is the maximum.",
        "**Cuts.** A cut $(S,T)$ splits the vertices with $s\\in S$, $t\\in T$; its capacity is the total capacity of edges going from $S$ to $T$. Here the cut $S=\\{s,a,b\\}$, $T=\\{t\\}$ has capacity $2+3=5$; $S=\\{s\\}$ has capacity $3+2=5$; $S=\\{s,a\\}$ has $2+1+2=5$; $S=\\{s,b\\}$ has $3+3=6$. Any flow value is at most any cut capacity.",
        "**Max-flow min-cut theorem.** The maximum flow value equals the minimum cut capacity. In the example both are $5$.",
        "**Residual graph and augmenting paths.** Given a flow $f$, the residual graph has capacity $c-f$ on forward edges and $f$ on reverse edges (allowing flow to be cancelled). An **augmenting path** is an $s$-$t$ path with positive residual capacity; pushing its bottleneck amount increases the flow. **Ford-Fulkerson:** augment while such a path exists.",
        "**Tracing the method.** Path $s\\to a\\to t$ with bottleneck $2$; then $s\\to b\\to t$ with bottleneck $2$; then $s\\to a\\to b\\to t$ with bottleneck $1$ (using the remaining capacities $1,1,1$). Total $5$; now no augmenting path exists and the reachable set from $s$ gives a minimum cut.",
        "**Running time.** Choosing augmenting paths badly can be slow (or, with irrational capacities, never terminate). Edmonds-Karp picks the **shortest** augmenting path by breadth-first search and takes $O(VE^2)$ time; Dinic's algorithm takes $O(V^2E)$. For integer capacities, Ford-Fulkerson takes at most (max flow value) augmentations.",
        "**Integrality.** If all capacities are integers, there is a maximum flow with an integer flow on every edge, and augmenting paths find one. This makes flows a tool for combinatorial problems where fractional answers are meaningless.",
        "**Bipartite matching.** To find a maximum matching in a bipartite graph $(L,R)$, add a source joined to every left vertex and a sink joined from every right vertex, all with capacity $1$. Integer maximum flows correspond to matchings, so max matching $=$ max flow. **Hall's theorem:** $L$ can be matched into $R$ iff $|N(S)|\\ge|S|$ for every $S\\subseteq L$. **Konig's theorem:** in a bipartite graph the maximum matching equals the minimum vertex cover.",
      ],
      theory: [
        "**Weak duality for flows.** For any flow and any cut $(S,T)$, the value equals the net flow across the cut (by summing conservation over $S$): the flow out of $S$ minus the flow into $S$. The flow out is at most the capacity of the cut and the flow in is nonnegative, so value $\\le$ cut capacity.",
        "**Proof of max-flow min-cut.** Suppose $f$ has no augmenting path. Let $S$ be the set of vertices reachable from $s$ in the residual graph. Then $t\\notin S$. Every edge from $S$ to $T$ is saturated ($f=c$) and every edge from $T$ to $S$ carries zero flow (else the residual graph would reach out of $S$). So the flow across the cut equals its capacity, and the value of $f$ equals the capacity of $(S,T)$. Hence a flow with no augmenting path is a maximum flow, and equality holds.",
        "**Why the integrality theorem holds.** Each augmenting path has an integer bottleneck when capacities and the current flow are integers, so the flow stays integral after each augmentation. The theorem also follows from the total unimodularity of the incidence matrix: the flow LP has integral vertices.",
        "**Max-flow min-cut is LP duality.** The maximum flow problem is a linear program; its dual is a fractional version of the minimum cut problem; total unimodularity makes the dual optimum integral, so strong duality becomes the combinatorial theorem. Hall's and Konig's theorems are the same fact for unit capacities.",
      ],
      proofs: [
        "**Checking the flow.** At $a$: in $3$, out $2+1=3$. At $b$: in $2+1=3$, out $3$. At $s$: out $3+2=5$. At $t$: in $2+3=5$. All capacities respected: $3\\le3$, $2\\le2$, $1\\le1$, $2\\le2$, $3\\le3$. Value $5$.",
        "**The cuts.** $S=\\{s\\}$: edges out are $s\\to a$ ($3$) and $s\\to b$ ($2$): $5$. $S=\\{s,a,b\\}$: edges $a\\to t$ ($2$) and $b\\to t$ ($3$): $5$. $S=\\{s,a\\}$: $s\\to b$ ($2$), $a\\to b$ ($1$), $a\\to t$ ($2$): $5$. $S=\\{s,b\\}$: $s\\to a$ ($3$), $b\\to t$ ($3$): $6$. The minimum is $5$, equal to the max flow.",
        "**The augmentations.** Start with $f=0$. (1) Shortest path $s,a,t$: bottleneck $\\min(3,2)=2$; flow $2$. (2) $s,b,t$: $\\min(2,3)=2$; flow $4$. (3) Residual capacities: $s\\to a:1$, $a\\to b:1$, $b\\to t:1$, so $s,a,b,t$ has bottleneck $1$; flow $5$. Now $s\\to a$ has residual $0$ and $s\\to b$ has $0$, so no path leaves $s$: the reachable set is $\\{s\\}$ and the cut has capacity $5$.",
        "**A bad augmenting choice.** Take $s\\to a$, $s\\to b$, $a\\to t$, $b\\to t$ all of capacity $1000$ and $a\\to b$ of capacity $1$. If augmentation alternates through $s,a,b,t$ and $s,b,a,t$ (using the reverse residual of $a\\to b$), each adds just $1$, so reaching $2000$ takes $2000$ augmentations; Edmonds-Karp finds the two shortest paths $s,a,t$ and $s,b,t$ in $2$ steps.",
        "**Hall's condition fails.** Let $L=\\{1,2,3\\}$, $R=\\{x,y,z\\}$ with edges $1$-$x$, $1$-$y$, $2$-$x$, $3$-$x$. For $S=\\{2,3\\}$, $N(S)=\\{x\\}$ has size $1<2$, so no matching covers $L$. The maximum matching has size $2$, for example $1$-$y$ and $2$-$x$.",
        "**Konig's theorem.** In that graph the vertex cover $\\{1,x\\}$ (every edge touches $1$ or $x$) has size $2$, equal to the maximum matching. No cover of size $1$ exists since two disjoint edges ($1$-$y$ and $2$-$x$) need two vertices.",
      ],
      example: [
        "**Transportation and logistics.** Moving goods through a network of roads, pipelines or data links with limited capacities is a max-flow problem; the minimum cut identifies the bottleneck links to upgrade.",
        "**Assignment and scheduling.** Matching workers to tasks, students to projects, or kidney donors to patients is bipartite matching; Hall's theorem says exactly when a perfect assignment exists.",
        "**Vision and data.** Image segmentation separates foreground from background by a minimum cut in a graph of pixels; baseball elimination and project selection (choose a set of projects with prerequisites to maximize profit) are solved by min cuts.",
      ],
      mistakes: [
        "Forgetting reverse residual edges, which allow earlier choices to be undone. Without them the method can get stuck below the maximum.",
        "Taking the cut capacity to include edges from $T$ back to $S$; only edges from $S$ to $T$ count.",
        "Checking Hall's condition only for single vertices instead of all subsets.",
        "Assuming the minimum cut is unique or that any saturated edge belongs to a minimum cut.",
        "Using Ford-Fulkerson with arbitrary paths and large capacities, which can take very many augmentations.",
      ],
      formulas: [
        "capacity: $0\\le f(e)\\le c(e)$; conservation at internal vertices",
        "value $=\\sum f(s\\to\\cdot)$; cut capacity $=\\sum_{u\\in S,v\\in T}c(u,v)$",
        "max flow $=$ min cut",
        "residual: $c_f(u,v)=c(u,v)-f(u,v)$, reverse edge $f(u,v)$",
        "Hall: $|N(S)|\\ge|S|$ for all $S\\subseteq L$; Konig: max matching $=$ min vertex cover",
      ],
      deep: {
        intro: [
          "**Minimum cost flow.** Each edge also has a cost per unit; find a flow of a given value of least total cost. It includes shortest paths, the assignment problem and transportation problems as special cases, and has efficient algorithms (successive shortest paths, network simplex) that also yield integral solutions.",
          "**Circulations and lower bounds.** Edges may carry lower bounds, and the problem of finding a feasible circulation reduces to max flow. It is used for scheduling with release times and for airline crew assignment.",
          "**Multicommodity flows.** When several commodities share the same capacities, the problem is a larger linear program with no integrality guarantee and no simple min-cut duality; even deciding whether an integer solution exists is NP-hard for general graphs.",
        ],
        key: [
          "**Min-cost flow** generalizes shortest paths and assignment.",
          "**Circulations with lower bounds** reduce to max flow.",
          "**Multicommodity flow** loses integrality and exact duality.",
        ],
        example: [
          "**Shortest path.** A unit of flow from $s$ to $t$ at minimum cost follows a shortest path.",
          "**Assignment.** Match $n$ workers to $n$ jobs at minimum total cost: min-cost flow with unit capacities.",
          "**Two commodities.** Two flows sharing capacity-$1$ edges can each be fractional with value $\\frac12$ while integral solutions fail.",
        ],
        mistakes: [
          "Assuming multicommodity max flow equals a min cut.",
          "Ignoring lower bounds when modelling.",
          "Expecting fractional solutions to be integral without total unimodularity.",
        ],
        formulas: [
          "min cost flow: $\\min\\sum c_ef_e$ subject to conservation and capacities",
          "circulation: conservation at every vertex",
          "multicommodity: shared capacity $\\sum_kf^k_e\\le c_e$",
        ],
      },
      quiz: [
        mc("Basics", "In a flow network, conservation means that at every vertex other than $s$ and $t$,", "flow in equals flow out", ["flow in exceeds flow out", "flow out equals capacity", "flow in is zero"], "Nothing is stored or created."),
        mc("Basics", "The max-flow min-cut theorem says that the maximum flow value equals", "the capacity of a minimum $s$-$t$ cut", ["the sum of all capacities", "the largest capacity", "the number of paths"], "The bottleneck."),
        mc("Key ideas", "In the example network the maximum flow is", "$5$", ["$3$", "$6$", "$8$"], "Equal to the cut $\\{s\\}$."),
        mc("Key ideas", "The residual graph includes reverse edges so that", "earlier flow can be cancelled", ["capacities double", "edges disappear", "the graph becomes undirected"], "Without them the method can stall below the optimum."),
        mc("Worked examples", "The capacity of the cut $S=\\{s,a\\}$ in the example is", "$5$", ["$3$", "$6$", "$2$"], "$s\\to b$ ($2$) plus $a\\to b$ ($1$) plus $a\\to t$ ($2$)."),
        mc("Worked examples", "After augmenting $s,a,t$ and $s,b,t$ (flow $4$), the third augmenting path is", "$s,a,b,t$ with bottleneck $1$", ["$s,b,a,t$", "$s,t$", "none exists"], "Residuals $1,1,1$."),
        mc("Worked examples", "In the bipartite example with edges $1$-$x$, $1$-$y$, $2$-$x$, $3$-$x$, the maximum matching has size", "$2$", ["$3$", "$1$", "$4$"], "Hall's condition fails for $\\{2,3\\}$.", true),
        mc("Theory and proofs", "If there is no augmenting path, the set $S$ of vertices reachable from $s$ in the residual graph", "defines a cut whose capacity equals the flow value", ["is empty", "contains $t$", "has capacity $0$"], "Forward edges are saturated and backward edges empty."),
        mc("Theory and proofs", "Every flow value is at most every cut capacity because", "the flow value equals the net flow across any cut", ["capacities are integers", "flows are positive", "the graph is acyclic"], "Weak duality."),
        mc("Theory and proofs", "With integer capacities, the integrality theorem says", "an integer maximum flow exists", ["every maximum flow is integral", "no integer flow exists", "the cut is fractional"], "Augmenting paths keep the flow integral.", true),
        mc("Common mistakes", "When computing the capacity of a cut, you add the capacities of edges going", "from $S$ to $T$ only", ["in both directions", "from $T$ to $S$", "within $S$"], "Edges back into $S$ do not count."),
        mc("Common mistakes", "Hall's condition must be checked for", "every subset $S$ of the left side", ["each single vertex only", "the whole set only", "pairs only"], "$|N(S)|\\ge|S|$."),
        mc("Common mistakes", "Ford-Fulkerson with arbitrary augmenting paths", "can be very slow (or non-terminating with irrational capacities)", ["is always fast", "always finds the min cut instantly", "needs no residual graph"], "Edmonds-Karp fixes this.", true),
        mc("Quick reference", "Konig's theorem says in a bipartite graph the maximum matching equals", "the minimum vertex cover", ["the number of edges", "the maximum degree", "the number of vertices"], "A min-max theorem from flows."),
        mc("Quick reference", "Edmonds-Karp augments along", "shortest paths (found by BFS)", ["longest paths", "random paths", "cheapest edges"], "Running time $O(VE^2)$."),
      ],
    },
    {
      id: "dynamic-programming-bellman-principle-knapsack-coin-change-optimal-stopping-value-iteration",
      subject: "Mathematics",
      stage: "Undergraduate",
      title: "Dynamic Programming: Bellman's Principle, Knapsack, Coin Change, Optimal Stopping and Value Iteration",
      keywords: ["bellman equation and the principle of optimality", "coin change dynamic programming example 1 3 4", "secretary problem optimal stopping", "0 1 knapsack table", "finite horizon dynamic programming backward induction", "dynamic programming versus greedy", "curse of dimensionality", "longest common subsequence and edit distance tables", "value iteration contraction", "overlapping subproblems and optimal substructure", "held karp traveling salesman dynamic programming"],
      intro: [
        "Some optimization problems can be solved by breaking them into smaller versions of the same problem, solving each small version once, and combining the answers. **Dynamic programming** (DP) is this strategy made systematic. It works when the problem has **optimal substructure** (an optimal solution contains optimal solutions to subproblems) and **overlapping subproblems** (the same subproblem arises many times, so storing its answer saves repeated work).",
        "Richard Bellman's **principle of optimality** states the idea for sequential decisions: whatever the first decision, the remaining decisions must be optimal for the situation that results. This turns a search over exponentially many plans into a recursion over states, working backward in time.",
        "This guide gives Bellman's recursion, worked examples (knapsack, coin change, the secretary problem, sequence comparison), the difference between DP and greedy algorithms, the costs of DP (the curse of dimensionality), and the extension to random transitions and value iteration.",
      ],
      key: [
        "**The idea.** Define a table of answers to subproblems and fill it in an order where each entry depends only on entries already computed. The naive recursion for Fibonacci numbers makes $242{,}785$ calls to compute $F_{25}=75025$, but there are only $26$ distinct subproblems; storing them (memoization) reduces the work to $26$ additions.",
        "**Bellman's recursion.** If $V(s)$ is the best value obtainable from state $s$, then $V(s)=\\max_a[r(s,a)+V(s')]$ where $s'$ is the next state after action $a$. For finite-horizon problems solve backward from the final time.",
        "**The $0/1$ knapsack.** Items with weights $10,20,30$ and values $60,100,120$, capacity $50$. With $dp[c]$ the best value for capacity $c$, process each item: $dp[c]\\leftarrow\\max(dp[c],dp[c-w]+v)$ for $c$ from high to low. After item $1$: $dp=[60,60,60,60,60]$ at $c=10,\\ldots,50$; after item $2$: $[60,100,160,160,160]$; after item $3$: $[60,100,160,180,220]$. The optimum is $220$ (items $2$ and $3$).",
        "**DP versus greedy.** Choosing items by value per weight ($6,5,4$) takes items $1$ and $2$ (weight $30$, value $160$) and cannot fit item $3$: greedy gives $160<220$. Greedy works only when a locally best choice is always safe (as for the fractional knapsack or minimum spanning trees); DP considers all subproblem outcomes.",
        "**Coin change.** With coins $\\{1,3,4\\}$ and amount $6$: $dp[a]=1+\\min dp[a-c]$ gives $dp=[0,1,2,1,1,2,2]$ for $a=0,\\ldots,6$, so $6$ needs $2$ coins ($3+3$), while the greedy strategy ($4+1+1$) uses $3$.",
        "**Sequence comparison.** The longest common subsequence of $\\text{ABCBDAB}$ and $\\text{BDCABA}$ has length $4$ (for example BCBA), filled by $dp[i][j]=dp[i-1][j-1]+1$ if the letters match and $\\max(dp[i-1][j],dp[i][j-1])$ otherwise: $O(mn)$ time. The edit distance between 'kitten' and 'sitting' is $3$.",
        "**Optimal stopping: the secretary problem.** Candidates arrive in random order and must be accepted or rejected on the spot; the goal is to choose the best. The optimal rule rejects the first $r$ candidates and then accepts the first one better than all previous. For $n=10$ the best $r$ is $3$, with success probability $0.3987$; for $n=100$, $r=37$ and probability $0.371$; as $n\\to\\infty$ the rule skips $\\frac ne$ candidates and succeeds with probability $\\frac1e\\approx0.368$.",
        "**Random transitions and value iteration.** For a Markov decision process, $V(s)=\\max_a\\left[r(s,a)+\\gamma\\sum_{s'}P(s'\\mid s,a)V(s')\\right]$. The right-hand side is a **contraction** with factor $\\gamma<1$ in the sup norm, so value iteration converges to the unique fixed point (the Banach fixed point theorem), the basis of reinforcement learning.",
        "**Cost and limits.** DP time is the number of states times the work per state: knapsack $O(nW)$ (pseudo-polynomial, since $W$ is a number), shortest paths $O(n^3)$ (Floyd-Warshall). The **curse of dimensionality**: the number of states grows exponentially in the number of variables; the Held-Karp DP for the traveling salesman problem takes $O(n^22^n)$ time, far better than $n!$ but still exponential.",
      ],
      theory: [
        "**The cut-and-paste argument.** To show optimal substructure, suppose an optimal solution contained a suboptimal solution to a subproblem; replacing it by an optimal one would improve the whole solution, a contradiction. This is how one proves that a recurrence is correct.",
        "**Why storing answers helps.** The recursion tree for $F_n=F_{n-1}+F_{n-2}$ has about $\\varphi^n$ nodes but only $n+1$ distinct arguments. When subproblems overlap, a table turns exponential recursion into a polynomial algorithm: work $=$ (number of states) $\\times$ (transitions per state).",
        "**Top-down versus bottom-up.** Top-down (memoization) writes the recursion and caches results, computing only the subproblems actually needed. Bottom-up (tabulation) fills the table in a safe order, usually faster in practice and allowing the table to be compressed (the knapsack needs only one row). To recover the solution itself, store which choice achieved each maximum and trace back.",
        "**Why value iteration converges.** The Bellman operator $T$ satisfies $\\|TV-TW\\|_\\infty\\le\\gamma\\|V-W\\|_\\infty$: the maximization is $1$-Lipschitz and the discounted expectation shrinks differences by $\\gamma$. So $V_{k+1}=TV_k$ converges geometrically to the fixed point with error at most $\\frac{\\gamma^k}{1-\\gamma}\\|V_1-V_0\\|_\\infty$.",
      ],
      proofs: [
        "**The knapsack table.** Item $1$ (weight $10$, value $60$) fills every capacity $\\ge10$ with $60$. Item $2$ (weight $20$, value $100$) gives $dp[20]=\\max(60,dp[0]+100)=100$ and $dp[30]=\\max(60,dp[10]+100)=160$. Item $3$ (weight $30$, value $120$) gives $dp[40]=\\max(160,dp[10]+120)=180$ and $dp[50]=\\max(160,dp[20]+120)=220$.",
        "**Coin change.** $dp[1]=1$; $dp[2]=2$; $dp[3]=\\min(dp[2],dp[0])+1=1$; $dp[4]=\\min(dp[3],dp[1],dp[0])+1=1$; $dp[5]=\\min(dp[4],dp[2],dp[1])+1=2$; $dp[6]=\\min(dp[5],dp[3],dp[2])+1=\\min(2,1,2)+1=2$. The minimum for $6$ is $2$, from $6=3+3$.",
        "**Fibonacci calls.** The number of calls $C_n$ to compute $F_n$ recursively satisfies $C_n=C_{n-1}+C_{n-2}+1$, giving $C_n=2F_{n+1}-1$: for $n=25$, $2\\cdot121393-1=242{,}785$. Memoization computes each of the $26$ distinct values once.",
        "**The secretary rule.** Reject the first $r$ of $n$ candidates, then take the next record. The probability of success is $\\frac rn\\sum_{k=r}^{n-1}\\frac1k$ for $r\\ge1$. For $n=10$: $r=1$: $0.283$; $r=2$: $0.366$; $r=3$: $0.399$; $r=4$: $0.398$; $r=5$: $0.373$. The maximum is at $r=3$. As $n\\to\\infty$ with $r=xn$ the probability tends to $-x\\ln x$, maximized at $x=\\frac1e$ with value $\\frac1e$.",
        "**Longest common subsequence.** For ABCBDAB and BDCABA the last table entry is $4$. The string BCBA is a subsequence of both: in ABCBDAB it uses positions $2,3,4,6$ and in BDCABA positions $1,3,5,6$. No common subsequence of length $5$ exists.",
        "**Why greedy fails for coins.** Greedy takes the largest coin not exceeding the remainder: $6\\to4\\to2\\to1\\to1$, three coins. Choosing $3$ twice is globally better because choosing $4$ leaves a remainder ($2$) that needs two coins, which a locally best choice cannot foresee.",
      ],
      example: [
        "**Routing and bioinformatics.** Shortest paths (Bellman-Ford, Floyd-Warshall), DNA sequence alignment (Needleman-Wunsch, edit distance) and speech recognition (Viterbi) are dynamic programs.",
        "**Economics and operations.** Optimal inventory policies, equipment replacement, capital budgeting and the consumption-savings problem in macroeconomics are solved by Bellman equations, backward in time for finite horizons.",
        "**Reinforcement learning and games.** Value iteration, Q-learning and the evaluation functions of game-playing programs are approximations of the Bellman equation for huge state spaces, using function approximation to tame the curse of dimensionality.",
      ],
      mistakes: [
        "Applying DP to a problem without optimal substructure, for instance when subproblems interact through shared resources not captured in the state.",
        "Defining the state too coarsely so that different histories with different futures share a table entry.",
        "Iterating the knapsack capacity upward when each item may be used only once (it would reuse items).",
        "Assuming a greedy rule is optimal because it works on examples; coins $\\{1,3,4\\}$ are a counterexample.",
        "Forgetting that pseudo-polynomial time $O(nW)$ is exponential in the number of bits of $W$.",
      ],
      formulas: [
        "$V(s)=\\max_a[r(s,a)+V(s')]$ (finite horizon: backward from the end)",
        "knapsack: $dp[c]=\\max(dp[c],dp[c-w]+v)$, $O(nW)$",
        "coin change: $dp[a]=1+\\min_cdp[a-c]$",
        "LCS: $dp[i][j]=dp[i-1][j-1]+1$ or $\\max(dp[i-1][j],dp[i][j-1])$",
        "MDP: $V=TV$, $\\|TV-TW\\|\\le\\gamma\\|V-W\\|$",
      ],
      deep: {
        intro: [
          "**Held-Karp and bitmask DP.** To find the shortest tour through $n$ cities, let $D(S,j)$ be the shortest path starting at city $1$, visiting exactly the set $S$ and ending at $j$. Then $D(S,j)=\\min_{i\\in S\\setminus\\{j\\}}[D(S\\setminus\\{j\\},i)+d_{ij}]$, with $O(n2^n)$ states and $O(n)$ work per state: $O(n^22^n)$ in all, versus $(n-1)!$ for brute force. For $n=20$ this is about $4\\times10^8$ against $10^{17}$.",
          "**Approximate and neural DP.** When the state space is too large to tabulate, one approximates $V$ by a parametric function (a linear combination of features, or a neural network) and fits it to Bellman targets. This is approximate dynamic programming and underlies modern reinforcement learning, though convergence guarantees weaken.",
          "**Continuous time and the HJB equation.** As the time step shrinks, Bellman's recursion becomes the Hamilton-Jacobi-Bellman partial differential equation for the value function, the fundamental equation of optimal control, linking dynamic programming to the calculus of variations.",
        ],
        key: [
          "**Held-Karp:** $O(n^22^n)$ for the traveling salesman problem.",
          "**Approximate DP** fits a function to Bellman targets.",
          "**HJB equation** is the continuous-time Bellman equation.",
        ],
        example: [
          "**Held-Karp count.** $n=10$ gives $\\approx10^5$ operations against $9!=362{,}880$ tours.",
          "**Features.** $V(s)\\approx\\theta^T\\phi(s)$ with $\\phi$ hand-chosen features.",
          "**Optimal control.** Minimizing fuel for a rocket satisfies an HJB equation in position and velocity.",
        ],
        mistakes: [
          "Assuming bitmask DP removes exponential cost; it only reduces the base.",
          "Treating approximate DP as having the same guarantees as exact DP.",
          "Confusing the Bellman equation with the HJB equation (discrete versus continuous time).",
        ],
        formulas: [
          "$D(S,j)=\\min_{i\\in S\\setminus\\{j\\}}[D(S\\setminus\\{j\\},i)+d_{ij}]$",
          "$V(s)\\approx\\theta^T\\phi(s)$",
          "HJB: $0=\\min_u[r+\\nabla V\\cdot f]+\\partial_tV$",
        ],
      },
      quiz: [
        mc("Basics", "Dynamic programming applies when a problem has", "optimal substructure and overlapping subproblems", ["no structure", "only one subproblem", "random data"], "Store solutions to reuse them."),
        mc("Basics", "Bellman's principle of optimality says the remaining decisions must be", "optimal for the situation that results from the first decision", ["the same as the first", "random", "greedy"], "Tail optimality."),
        mc("Key ideas", "The $0/1$ knapsack with items $(10,60),(20,100),(30,120)$ and capacity $50$ has optimum", "$220$", ["$160$", "$280$", "$180$"], "Items $2$ and $3$."),
        mc("Key ideas", "Greedy by value per weight gives for that knapsack", "$160$, which is not optimal", ["$220$", "$120$", "$280$"], "It takes items $1$ and $2$."),
        mc("Worked examples", "The minimum number of coins from $\\{1,3,4\\}$ for the amount $6$ is", "$2$", ["$3$", "$1$", "$6$"], "$3+3$."),
        mc("Worked examples", "The longest common subsequence of ABCBDAB and BDCABA has length", "$4$", ["$3$", "$5$", "$6$"], "For example BCBA."),
        mc("Worked examples", "For $n=10$ candidates the best secretary rule skips the first", "$3$ candidates", ["$1$ candidate", "$5$ candidates", "$9$ candidates"], "Success probability $0.399$.", true),
        mc("Theory and proofs", "Memoization speeds up the Fibonacci recursion because", "there are only $n+1$ distinct subproblems", ["$F_n$ is small", "addition is cheap", "recursion is slow in general"], "$242{,}785$ calls collapse to $26$ values."),
        mc("Theory and proofs", "Optimal substructure is proved by", "a cut-and-paste argument", ["induction on weights", "a counting argument", "convexity"], "A better subsolution would improve the whole."),
        mc("Theory and proofs", "Value iteration converges because the Bellman operator is", "a contraction with factor $\\gamma<1$", ["linear", "monotone only", "the identity"], "Banach's fixed point theorem.", true),
        mc("Common mistakes", "In the $0/1$ knapsack, looping capacities upward would", "allow an item to be used more than once", ["be correct", "lower the optimum", "be faster only"], "Loop from high to low."),
        mc("Common mistakes", "A greedy rule for coin change", "can fail, e.g. coins $\\{1,3,4\\}$ and amount $6$", ["always works", "works only for even amounts", "is always optimal for any coins"], "Greedy gives $3$ coins, optimum is $2$."),
        mc("Common mistakes", "The knapsack running time $O(nW)$ is", "pseudo-polynomial (exponential in the bits of $W$)", ["polynomial in the input size", "constant", "logarithmic"], "$W$ is a number, not a count."),
        mc("Quick reference", "The curse of dimensionality refers to", "the state space growing exponentially with the number of variables", ["too many constraints", "slow computers", "negative costs"], "Tables become too large."),
        mc("Quick reference", "The Held-Karp DP for the traveling salesman problem takes", "$O(n^22^n)$ time", ["$O(n!)$", "$O(n^2)$", "$O(2^{2^n})$"], "States are (subset, last city)."),
      ],
    },
  );

  // ---- Network flows: the example network with the maximum flow; the augmenting steps. ----
  const flowNetwork = (() => {
    const N = { s: [50, 94], a: [190, 46], b: [190, 142], t: [330, 94] };
    let inner = text(240, 14, "max flow 5 = min cut 5 (flow / capacity on each edge)", label("fg-ta", "middle", 12));
    const E = [["s", "a", "3 / 3", -10], ["s", "b", "2 / 2", 14], ["a", "b", "1 / 1", 0], ["a", "t", "2 / 2", -10], ["b", "t", "3 / 3", 14]];
    E.forEach(([u, v, t, off]) => {
      const [x1, y1] = N[u]; const [x2, y2] = N[v]; const dx = x2 - x1; const dy = y2 - y1; const len = Math.hypot(dx, dy);
      inner += arrow(x1 + (dx / len) * 16, y1 + (dy / len) * 16, x2 - (dx / len) * 16, y2 - (dy / len) * 16, "fg-a");
      inner += text((x1 + x2) / 2 + (v === "b" && u === "a" ? 22 : 0), (y1 + y2) / 2 + (v === "b" && u === "a" ? 4 : off - (u === "s" && v === "b" ? 4 : 0)), t, label("fg-tb", "middle", 10));
    });
    Object.entries(N).forEach(([k, [x, y]]) => { inner += circle(x, y, 15, k === "s" || k === "t" ? "fg-fill-c" : "fg-fill-a") + text(x, y + 5, k, label("fg-t", "middle", 13)); });
    inner += line(300, 24, 300, 168, "fg-c", true) + text(312, 28, "min cut: 2 + 3 = 5", label("fg-tc", "start", 10));
    inner += text(412, 70, "every edge is full:", label("fg-t", "middle", 10)) + text(412, 86, "no augmenting path", label("fg-t", "middle", 10)) + text(412, 114, "cut S = {s, a, b}", label("fg-tc", "middle", 10)) + text(412, 130, "T = {t}", label("fg-tc", "middle", 10));
    return FG.svg(inner, "A small flow network with source s, vertices a and b and sink t; edges s to a, s to b, a to b, a to t and b to t carry flows 3, 2, 1, 2 and 3 out of capacities 3, 2, 1, 2 and 3, for a flow value of 5; a dashed minimum cut separating t from the rest has capacity 2 plus 3 equals 5, matching the flow", { w: 480, h: 176 });
  })();
  const matchingFigure = (() => {
    const L = [[110, 46, "1"], [110, 94, "2"], [110, 142, "3"]]; const R = [[250, 46, "x"], [250, 94, "y"], [250, 142, "z"]];
    let inner = text(240, 14, "Hall's condition fails: {2, 3} have only one neighbour (x)", label("fg-ta", "middle", 12));
    const edges = [[0, 0, true], [0, 1, true], [1, 0, true], [2, 0, false]];
    edges.forEach(([i, j, m]) => { inner += line(L[i][0] + 16, L[i][1], R[j][0] - 16, R[j][1], m && ((i === 0 && j === 1) || (i === 1 && j === 0)) ? "fg-c" : "fg-axis"); });
    L.forEach(([x, y, t]) => { inner += circle(x, y, 14, "fg-fill-a") + text(x, y + 5, t, label("fg-ta", "middle", 13)); });
    R.forEach(([x, y, t]) => { inner += circle(x, y, 14, "fg-fill-b") + text(x, y + 5, t, label("fg-tb", "middle", 13)); });
    inner += text(110, 168, "left side", label("fg-tm", "middle", 10)) + text(250, 168, "right side", label("fg-tm", "middle", 10));
    inner += text(380, 56, "green: a maximum matching", label("fg-tc", "middle", 10)) + text(380, 72, "1-y and 2-x: size 2", label("fg-tc", "middle", 10)) + text(380, 100, "N({2,3}) = {x}: 1 < 2", label("fg-tb", "middle", 10)) + text(380, 122, "min vertex cover {1, x}", label("fg-t", "middle", 10)) + text(380, 138, "also has size 2 (Konig)", label("fg-t", "middle", 10));
    return FG.svg(inner, "A bipartite graph with left vertices 1, 2, 3 and right vertices x, y, z and edges 1 to x, 1 to y, 2 to x and 3 to x; the neighbours of the set 2, 3 are only x, so Hall's condition fails and no matching covers all three left vertices; the green edges 1 to y and 2 to x form a maximum matching of size 2, equal to the minimum vertex cover 1 and x", { w: 480, h: 176 });
  })();
  FIGURES["network-flows-max-flow-min-cut-augmenting-paths-bipartite-matching-halls-theorem"] = [
    { section: "Key ideas", caption: "Every edge into the sink is saturated, and those edges form the minimum cut.", svg: flowNetwork },
    { section: "Worked examples", caption: "Hall's condition fails for two left vertices that share one neighbour, so the matching cannot cover them all.", svg: matchingFigure },
  ];

  // ---- Dynamic programming: the knapsack table; the secretary problem. ----
  const knapsackTable = (() => {
    const caps = [10, 20, 30, 40, 50]; const rows = [["start", [0, 0, 0, 0, 0]], ["item 1 (10, 60)", [60, 60, 60, 60, 60]], ["item 2 (20, 100)", [60, 100, 160, 160, 160]], ["item 3 (30, 120)", [60, 100, 160, 180, 220]]];
    let inner = text(240, 14, "knapsack table: best value for each capacity", label("fg-ta", "middle", 12));
    caps.forEach((c, j) => { inner += text(190 + j * 52, 34, `c=${c}`, label("fg-tm", "middle", 10)); });
    rows.forEach(([n, vals], i) => {
      const y = 40 + i * 24;
      inner += text(10, y + 15, n, label("fg-t", "start", 10));
      vals.forEach((v, j) => { const hot = i === 3 && j === 4; inner += rect(166 + j * 52, y, 48, 21, hot ? "fg-fill-b" : "fg-fill-a", 3) + text(190 + j * 52, y + 15, String(v), label(hot ? "fg-tb" : "fg-ta", "middle", 12)); });
    });
    inner += text(240, 152, "optimum 220 = items 2 and 3; greedy by ratio only reaches 160", label("fg-tb", "middle", 11));
    inner += text(240, 168, "each cell: max(value without the item, value with it)", label("fg-tm", "middle", 9));
    return FG.svg(inner, "A table of the best knapsack value for capacities 10, 20, 30, 40 and 50 after adding each of three items: after item 1 all capacities give 60, after item 2 the row is 60, 100, 160, 160, 160, and after item 3 it is 60, 100, 160, 180, 220, so the optimum for capacity 50 is 220, compared with 160 from the greedy ratio rule", { w: 480, h: 176 });
  })();
  const secretary = (() => {
    const ox = 50; const oy = 140; const sx = 36; const sy = 240;
    const p = (n, r) => (r === 0 ? 1 / n : (r / n) * Array.from({ length: n - r }, (_, i) => 1 / (r + i)).reduce((a, b) => a + b, 0));
    const vals = Array.from({ length: 9 }, (_, i) => p(10, i + 1));
    let inner = text(240, 14, "secretary problem, n = 10: skip r, then take the next record", label("fg-ta", "middle", 12));
    inner += line(ox - 6, oy, ox + 9 * sx, oy, "fg-axis") + line(ox, oy, ox, 24, "fg-axis");
    vals.forEach((v, i) => { const hot = i === 2; inner += rect(ox + 6 + i * sx, oy - v * sy, sx - 12, v * sy, hot ? "fg-fill-b" : "fg-fill-a", 2) + text(ox + 6 + i * sx + (sx - 12) / 2, oy - v * sy - 5, v.toFixed(3), label(hot ? "fg-tb" : "fg-ta", "middle", 9)) + text(ox + 6 + i * sx + (sx - 12) / 2, oy + 14, String(i + 1), label("fg-tm", "middle", 10)); });
    inner += text(ox + 4 * sx, oy + 28, "number skipped r", label("fg-tm", "middle", 10));
    inner += text(430, 60, "best: r = 3", label("fg-tb", "middle", 12)) + text(430, 80, "probability 0.399", label("fg-tb", "middle", 11)) + text(430, 106, "large n: skip n/e,", label("fg-t", "middle", 10)) + text(430, 122, "success 1/e = 0.368", label("fg-tc", "middle", 10));
    return FG.svg(inner, "A bar chart of the success probability of the secretary rule for 10 candidates as a function of the number r skipped, for r from 1 to 9: 0.283, 0.366, 0.399, 0.398, 0.373, 0.327, 0.265, 0.189 and 0.100, peaking at r equal 3 with probability 0.399; for large n the best rule skips n over e candidates and succeeds with probability 1 over e", { w: 480, h: 176 });
  })();
  FIGURES["dynamic-programming-bellman-principle-knapsack-coin-change-optimal-stopping-value-iteration"] = [
    { section: "Key ideas", caption: "Each row of the table builds on the previous one, adding one item at a time.", svg: knapsackTable },
    { section: "Worked examples", caption: "The success probability rises and falls with the number of candidates skipped, peaking at three.", svg: secretary },
  ];
})();
