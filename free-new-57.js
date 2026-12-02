// Free-response questions for guides added after the first library (batch 57: computer science, graduate, advanced algorithms).

(() => {
  Object.assign(FREE_RESPONSE, {
    "amortized-analysis-aggregate-accounting-potential": [
      fr(
        "A dynamic array starts with capacity $1$ and doubles when full. (a) Find the total cost of $9$ appends (one unit per write, plus one per item copied). (b) Show with the accounting method why a charge of $3$ per append is enough. (c) Using $\\Phi=2\\,\\text{size}-\\text{capacity}$, compute the amortized cost of the append that triggers a resize from capacity $8$. (d) Why does growing by a constant $+10$ instead of doubling break the bound?",
        "**(a)** The appends $2,3,5,9$ trigger copies of $1,2,4,8$ items, so the total is $9+(1+2+4+8)=24\\leq3\\cdot9=27$.",
        "**(b)** Each append pays $1$ for its own write and stores $2$ credits: one on the new item (to pay for copying itself) and one on an older item (to pay for copying an item whose credit is spent). When an array of capacity $m$ fills, the $m/2$ items added since the last resize hold $2$ credits each, $m$ in all, which exactly pays to copy all $m$ items. Credit never goes negative.",
        "**(c)** The ninth append has size $8$, capacity $8$ before and $16$ after. Actual cost $8+1=9$. $\\Phi$ before: $2\\cdot8-8=8$; after: $2\\cdot9-16=2$. Amortized cost $=9+(2-8)=3$.",
        "**(d)** With $+10$ growth the copies are $10+20+\\dots+n\\approx n^2/20$ in total, so the amortized cost per append is $\\Theta(n)$, not $O(1)$. Geometric growth makes the copy costs a geometric series bounded by a constant multiple of $n$.",
      ),
      fr(
        "(a) For a binary counter started at $0$, compute the total number of bit flips for $8$ increments and compare with $2n$. (b) Using $\\Phi=$ number of ones, find the amortized cost of an increment that turns $0111$ into $1000$. (c) A stack supports push, pop and multipop($k$). Why is the total cost of $n$ operations $O(n)$ although one multipop may cost $n$? (d) Is an amortized $O(1)$ bound the same as average-case $O(1)$?",
        "**(a)** The counter goes through $1,2,\\dots,8$: bit $0$ flips $8$ times, bit $1$ $4$ times, bit $2$ $2$ times, bit $3$ once: $15$ flips, below $2n=16$.",
        "**(b)** Actual cost is $4$ flips ($3$ ones to zero, one zero to one). $\\Phi$ goes from $3$ to $1$, a change of $-2$. Amortized cost $=4-2=2$.",
        "**(c)** Each item can be popped (by pop or multipop) at most once after being pushed, so the total number of pops is at most the number of pushes, which is at most $n$. The total cost is at most $2n$, so each operation is $O(1)$ amortized (with $\\Phi=$ stack size, multipop has amortized cost $0$).",
        "**(d)** No. Average-case analysis takes an expectation over a distribution of inputs, whereas the amortized bound holds for **every** sequence of operations with no probability. It still allows one individual operation to be very expensive.",
      ),
    ],
    "randomized-algorithms-las-vegas-monte-carlo-freivalds-karger": [
      fr(
        "(a) Classify randomized quicksort, Freivalds' check and Miller-Rabin as Las Vegas or Monte Carlo. (b) A Monte Carlo test has one-sided error $\\leq\\frac12$. How many independent runs give error below $10^{-6}$? (c) Compute the expected number of comparisons of randomized quicksort for $n=10$ using $2(n+1)H_n-4n$ ($H_{10}=2.929$). (d) Two distinct elements $z_i<z_j$ are compared with probability $\\frac{2}{j-i+1}$: what is it for adjacent elements and for the smallest and largest of $n$?",
        "**(a)** Randomized quicksort: Las Vegas (always sorted, random time). Freivalds and Miller-Rabin: Monte Carlo with one-sided error (fixed time, may accept a wrong answer).",
        "**(b)** Need $2^{-k}<10^{-6}$, i.e. $k>6/\\log_{10}2=19.9$, so $k=20$ runs.",
        "**(c)** $2\\cdot11\\cdot2.929-40=64.4-40=24.4$ comparisons, against $n\\log_2n\\approx33$.",
        "**(d)** For adjacent elements $j-i=1$, so the probability is $\\frac22=1$: they must be compared (one is pivot before they can be separated). For the smallest and largest, $j-i+1=n$, so the probability is $\\frac2n$.",
      ),
      fr(
        "(a) Show that Karger's algorithm finds a given minimum cut with probability at least $\\frac{2}{n(n-1)}$. (b) How many repetitions give failure at most $\\frac1{100}$ for $n=20$? (c) In Freivalds' check with $A=\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}$, $B=\\begin{pmatrix}2&3\\\\4&5\\end{pmatrix}$ and claimed $C=\\begin{pmatrix}2&3\\\\4&6\\end{pmatrix}$, which $r\\in\\{0,1\\}^2$ detect the error? (d) Why can randomization beat an adversary that knows the algorithm?",
        "**(a)** If $C$ has $k$ edges every vertex has degree $\\geq k$, so with $m$ vertices left there are $\\geq mk/2$ edges and a random edge lies in $C$ with probability $\\leq2/m$. The cut survives with probability $\\prod_{m=3}^n(1-\\frac2m)=\\prod\\frac{m-2}{m}=\\frac2{n(n-1)}$ (telescoping).",
        "**(b)** $p=\\frac{2}{20\\cdot19}=\\frac1{190}$, so $T=190\\ln100\\approx875$ runs give failure $\\leq e^{-T/190}=\\frac1{100}$.",
        "**(c)** $AB=B$, and $B-C=\\begin{pmatrix}0&0\\\\0&-1\\end{pmatrix}$. $(B-C)r=(0,-r_2)$, which is nonzero exactly when $r_2=1$: the vectors $(0,1)$ and $(1,1)$ detect it, $(0,0)$ and $(1,0)$ do not. Error probability $\\frac12$.",
        "**(d)** The guarantee is over the algorithm's coins, not the input: the adversary may choose the worst input, but cannot predict the random choices, so no input is bad for the algorithm on average. A deterministic algorithm has a fixed worst-case input that an adversary can find.",
      ),
    ],
    "approximation-algorithms-vertex-cover-set-cover-scheduling-tsp": [
      fr(
        "(a) Run the matching algorithm for vertex cover on the path $1-2-3-4-5$ (edges $12,23,34,45$), picking edges in the order $12,34$. Give the cover and compare with the optimum. (b) Prove that the output is a cover and at most twice the optimum. (c) Why does picking only one endpoint of each matched edge not work? (d) Give a family showing the factor $2$ is tight.",
        "**(a)** Pick $12$ (take $1,2$), then $23$ is already covered, pick $34$ (take $3,4$), then $45$ is covered by $4$. The cover is $\\{1,2,3,4\\}$ of size $4$. The optimum is $\\{2,4\\}$ of size $2$. The ratio is $2$.",
        "**(b)** An uncovered edge at the end would have been picked, so every edge is covered. The picked edges $M$ are disjoint, and any cover needs one endpoint of each, so $\\text{OPT}\\geq|M|$ while the output has $2|M|$ vertices.",
        "**(c)** Taking one endpoint can be arbitrarily bad. On a star with a centre and $n$ leaves, choosing the leaf of each picked edge ends with all $n$ leaves, while the centre alone is a cover of size $1$. Taking **both** endpoints of a maximal matching is what makes the lower bound $\\text{OPT}\\geq|M|$ match the output size $2|M|$.",
        "**(d)** The complete bipartite graph $K_{n,n}$: a perfect matching has $n$ edges, so the algorithm outputs $2n$ vertices, while one side ($n$ vertices) is a cover. The ratio is $2$ for every $n$.",
      ),
      fr(
        "(a) Show that list scheduling on $m=4$ machines can be $1.75$ times optimal. (b) State and explain the lower bounds on the optimal makespan used in the $2-\\frac1m$ proof. (c) For set cover with $n=1000$ elements, what is the greedy guarantee? (d) Why does MST doubling need the triangle inequality, and what does Christofides improve?",
        "**(a)** Give $12$ unit jobs then one job of length $4$. Greedy makes loads $(3,3,3,3)$ and puts the long job on one machine: makespan $7$. The optimum: the long job alone and the $12$ units on the other three machines ($4$ each): makespan $4$. Ratio $\\frac74=1.75=2-\\frac14$.",
        "**(b)** $\\text{OPT}\\geq\\frac1m\\sum p_i$ (the average load) and $\\text{OPT}\\geq\\max p_j$ (the longest job must run somewhere). The last job to finish starts no later than the average of the others' loads, so the makespan is at most $\\frac1m\\sum p_i+(1-\\frac1m)p_j\\leq(2-\\frac1m)\\text{OPT}$.",
        "**(c)** $H_{1000}\\approx7.49$, so greedy uses at most $7.49$ times the optimal number of sets.",
        "**(d)** Shortcutting an Euler tour to a Hamiltonian tour only keeps its length (or reduces it) if the triangle inequality holds. Christofides adds a minimum matching on the odd-degree vertices instead of doubling every edge, reducing the ratio from $2$ to $\\frac32$.",
      ),
    ],
    "network-flow-max-flow-min-cut-matching": [
      fr(
        "A network has edges $s\\to a:3$, $s\\to b:2$, $a\\to b:1$, $a\\to t:2$, $b\\to t:3$. (a) Find a maximum flow with augmenting paths. (b) Find a minimum cut and verify the theorem. (c) Draw the residual graph after the path $s,a,t$ with $2$ units. (d) Why do residual graphs have backward edges?",
        "**(a)** Path $s,a,t$ with $2$; path $s,b,t$ with $2$; path $s,a,b,t$ with $1$ ($s\\to a$ has $1$ left, $a\\to b$ has $1$, $b\\to t$ has $1$ left). Total $5$.",
        "**(b)** The cut $S=\\{s\\}$ has capacity $3+2=5$, equal to the flow $5$, so the flow is maximum and the cut is minimum.",
        "**(c)** After pushing $2$ along $s,a,t$: $s\\to a$ has residual $1$ and backward $a\\to s$ has $2$; $a\\to t$ has residual $0$ and backward $t\\to a$ has $2$. Other edges are unchanged.",
        "**(d)** They allow later augmenting paths to cancel flow sent earlier along a bad route, so a greedy choice never blocks the optimum; without them the algorithm could stop at a flow that is not maximum.",
      ),
      fr(
        "(a) Four workers $1$-$4$ and jobs $A$-$D$: $1\\{A,B\\}$, $2\\{A\\}$, $3\\{A,B\\}$, $4\\{C,D\\}$. Find a maximum matching and a Hall violator if it is not perfect. (b) Model the matching as a flow network. (c) Why can Ford-Fulkerson be slow and how does Edmonds-Karp fix it? (d) What is the value of the minimum number of edge-disjoint $s$-$t$ paths in terms of cuts?",
        "**(a)** Workers $1,2,3$ can only use jobs $A,B$: $|N(\\{1,2,3\\})|=2<3$, a Hall violator, so no perfect matching exists. A maximum matching has size $3$: $1B$, $2A$, $4C$ (worker $3$ is left out).",
        "**(b)** Add $s$ with edges of capacity $1$ to every worker, edges of capacity $1$ from each worker to its acceptable jobs, and edges of capacity $1$ from every job to $t$. Integer maximum flows correspond to matchings and the flow value is the matching size ($3$ here).",
        "**(c)** Ford-Fulkerson with bad path choices needs as many augmentations as the flow value (for example $2\\times10^9$ on a diamond with capacities $10^9$ and a unit middle edge). Edmonds-Karp always augments along a shortest path (BFS), which gives $O(VE)$ augmentations and $O(VE^2)$ time regardless of capacities.",
        "**(d)** By Menger's theorem (max-flow min-cut with unit capacities), it equals the minimum number of edges whose removal disconnects $s$ from $t$.",
      ),
    ],
    "linear-programming-simplex-duality-complementary-slackness": [
      fr(
        "Maximize $2x+y$ subject to $x+y\\leq5$, $x\\leq3$, $x,y\\geq0$. (a) List the vertices and find the optimum. (b) Write the dual and give an optimal dual solution. (c) Verify complementary slackness. (d) What does the dual variable of $x\\leq3$ mean?",
        "**(a)** The vertices are $(0,0)$, $(3,0)$, $(3,2)$, $(0,5)$ with values $0,6,8,5$. The optimum is $8$ at $(3,2)$.",
        "**(b)** Minimize $5u+3w$ subject to $u+w\\geq2$ (for $x$), $u\\geq1$ (for $y$), $u,w\\geq0$. Take $u=1$, $w=1$: objective $5+3=8$, which equals the primal optimum, so both are optimal.",
        "**(c)** At $(3,2)$ both constraints are tight, so $u,w$ may be positive; both $x,y>0$, so both dual constraints must be tight: $u+w=2$ and $u=1$, which hold.",
        "**(d)** $w=1$ is the shadow price: raising the right-hand side from $3$ to $4$ increases the optimum by $1$ (new optimum $(4,1)$ with value $9$).",
      ),
      fr(
        "(a) Prove weak duality in one line. (b) What are the three possible outcomes for an LP? (c) The LP relaxation of vertex cover on a triangle has optimum $1.5$ but the integer optimum is $2$. What is the integrality gap and what does it show? (d) Why is max-flow min-cut a case of LP duality?",
        "**(a)** For feasible $x,y$: $c^\\top x\\leq(A^\\top y)^\\top x=y^\\top Ax\\leq y^\\top b$, using $A^\\top y\\geq c,x\\geq0$ for the first step and $Ax\\leq b,y\\geq0$ for the second.",
        "**(b)** The LP is infeasible (no point satisfies all constraints), unbounded (the objective can grow without limit), or has an optimal solution, attained at a vertex.",
        "**(c)** The gap is $\\frac{2}{1.5}=\\frac43$. It shows that the LP value can be strictly below the integer optimum, so a solution obtained by rounding can be worse than the LP bound; on complete graphs the gap approaches $2$, which limits LP-rounding algorithms for vertex cover.",
        "**(d)** The max-flow LP has capacity constraints and conservation; its dual asks for edge and vertex variables minimizing total capacity subject to covering every path, which is a minimum cut. Total unimodularity makes both optima integral, so strong duality gives max flow $=$ min cut.",
      ),
    ],
  });
})();
