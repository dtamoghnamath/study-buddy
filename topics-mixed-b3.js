// Built-in topics: graph search (BFS and DFS), dynamic programming, finite automata, t-tests,
// consumer choice, slavery, the Civil War and Reconstruction.
(() => {
  const { chart, text, line, arrow, circle, rect, poly, path } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "graph-search-bfs-dfs",
      subject: "Computer Science",
      stage: "Undergraduate",
      title: "Graph Search: Breadth-First and Depth-First",
      keywords: ["breadth-first search", "depth-first search", "bfs", "dfs", "graph traversal", "shortest path unweighted", "connected components", "topological sort", "cycle detection", "bipartite graph", "graph algorithms", "adjacency list"],
      intro: [
        "A **graph** $G=(V,E)$ is a set of vertices $V$ joined by edges $E$. It is usually stored as an **adjacency list**: for each vertex, the list of its neighbors, which takes $O(V+E)$ space.",
        "**Breadth-first search (BFS)** explores the graph in layers: first the start vertex, then all its neighbors, then their neighbors, using a **queue**. **Depth-first search (DFS)** follows one path as deep as possible before backing up, using a **stack** (or recursion).",
        "Both visit every vertex reachable from the start in $O(V+E)$ time, but they find different things: BFS finds shortest paths in unweighted graphs, and DFS reveals structure such as cycles and ordering.",
      ],
      key: [
        "**BFS:** keep a queue. Pop a vertex, push each unvisited neighbor and mark it with distance $+1$. The distance recorded for each vertex is its shortest path length (in edges) from the start.",
        "**DFS:** recursively visit each unvisited neighbor, recording a **discovery time** and a **finish time** for each vertex.",
        "**Connected components:** run a search from each unvisited vertex; each run discovers one component.",
        "**Cycle detection:** in an undirected graph, DFS finds a cycle exactly when it meets an already visited vertex other than its parent (a back edge).",
        "**Topological sort:** in a directed acyclic graph (DAG), listing vertices in decreasing DFS finish time gives an order in which every edge goes from earlier to later.",
      ],
      theory: [
        "**BFS invariant.** The queue always contains vertices at distance $d$ followed by vertices at distance $d+1$, never anything further. So vertices are removed in nondecreasing order of distance.",
        "**DFS edge types.** In a directed graph, edges are tree edges, back edges (to an ancestor, which means a cycle), forward edges or cross edges. A DAG is exactly a directed graph with no back edges.",
        "**Bipartite test.** A graph is bipartite (its vertices split into two sets with edges only between them) if and only if it has no odd cycle. BFS layers give a $2$-coloring when it works.",
        "**Weighted graphs.** BFS fails when edges have different costs. Dijkstra's algorithm replaces the queue with a priority queue.",
      ],
      proofs: [
        "**Running time.** Each vertex is enqueued (or recursed into) at most once. Each edge is examined once from each endpoint in an undirected graph (once in a directed graph). So the total work is $O(V+E)$.",
        "**BFS example.** Edges $A\\text{-}B$, $A\\text{-}C$, $B\\text{-}D$, $C\\text{-}D$, $D\\text{-}E$ with start $A$: the queue starts $[A]$, then $[B,C]$, then $[C,D]$, then $[D]$, then $[E]$. Distances: $A=0$, $B=C=1$, $D=2$, $E=3$.",
        "**Cycle detection in an undirected graph.** Suppose DFS from a vertex $u$ finds an already visited neighbor $w$ that is not its parent. Then there are two different paths between $w$ and $u$ (the tree path and the new edge), so a cycle exists. If no such edge exists, the graph traversed is a tree, which has no cycle.",
        "**Topological sort works.** In a DAG with edge $u\\to v$, DFS finishes $v$ before $u$. Either $v$ is explored while $u$ is still active (so $v$ finishes first), or $v$ was already finished. A back edge would be needed for $u$ to finish first, and a DAG has none. So decreasing finish order puts $u$ before $v$.",
        "**Topological example.** DAG with edges $a\\to b$, $a\\to c$, $b\\to d$, $c\\to d$. A DFS from $a$ finishes $d$ (time $4$), $b$ ($5$), $c$ ($7$), then $a$ ($8$). Decreasing finish times give $a,c,b,d$, and every edge points forward.",
        "**Odd cycles and bipartiteness.** Color each BFS layer alternately. If an edge joined two vertices in the same layer, together with the tree paths to their common ancestor it would form an odd cycle. So when the coloring fails there is an odd cycle, and when there is an odd cycle the coloring must fail (alternating colors around an odd cycle must clash).",
      ],
      example: [
        "A social network: BFS from a person gives the \"degrees of separation\" to everyone else (a friend is $1$, a friend of a friend is $2$).",
        "A maze: BFS finds the shortest route, while DFS finds some route and uses less memory on very deep mazes.",
        "A build system: files depend on other files, forming a DAG, and a topological sort gives an order to compile them.",
      ],
      mistakes: [
        "Using BFS to find shortest paths in a graph with weighted edges. It counts edges, not total cost.",
        "Forgetting to mark vertices as visited when they are enqueued, which lets the same vertex enter the queue many times.",
        "Running DFS cycle detection on a directed graph with the undirected rule. In a directed graph a cycle needs a back edge to a vertex still on the recursion stack.",
      ],
      formulas: [
        "BFS: queue; distance $=$ shortest number of edges",
        "DFS: stack or recursion; discovery and finish times",
        "time $O(V+E)$ with adjacency lists",
        "topological order $=$ decreasing DFS finish time (DAG)",
        "bipartite $\\iff$ no odd cycle",
      ],
      deep: {
        intro: [
          "**Graphs model relationships.** Roads, networks, dependencies, friendships and states of a puzzle are all graphs, and search is how we explore them.",
          "**Two orders of discovery.** BFS spreads like ripples in a pond, DFS like a person exploring a cave and backtracking at dead ends.",
          "**Same skeleton.** Replace the queue by a stack in BFS and you get (a version of) DFS.",
        ],
        key: [
          "**Parent pointers** let you rebuild the path: follow parents from the target back to the start.",
          "**Strongly connected components** of a directed graph can be found with two DFS passes (Kosaraju's algorithm).",
          "**Memory:** BFS may hold a whole layer in the queue (wide graphs), while DFS holds one path (deep graphs).",
        ],
        example: [
          "**Path recovery.** After BFS from $A$, the path to $E$ is found by following parents: $E\\leftarrow D\\leftarrow B\\leftarrow A$.",
          "**Components.** A graph with vertex sets $\\{1,2,3\\}$ and $\\{4,5\\}$ needs two searches to reach everything.",
          "**Puzzle solving.** The $15$-puzzle state graph has about $10^{13}$ states, so BFS needs huge memory but DFS (with limits) can be used.",
        ],
        mistakes: [
          "Forgetting to search from every unvisited vertex when the graph is disconnected.",
          "Recursing too deeply in DFS on a long path, which can overflow the call stack.",
          "Assuming DFS finds the shortest path.",
        ],
        formulas: [
          "path recovery: follow parent pointers",
          "BFS memory: widest layer; DFS memory: deepest path",
          "strongly connected components: two DFS passes",
        ],
      },
      quiz: [
        mc("Basics", "Breadth-first search uses a", "queue", ["stack", "heap", "hash table"], "It explores in layers."),
        mc("Basics", "Depth-first search follows", "one path as deep as possible before backing up", ["all neighbors first", "the shortest edge", "random edges"], "Recursion or a stack."),
        mc("Key ideas", "BFS finds shortest paths in graphs that are", "unweighted", ["weighted", "directed only", "cyclic only"], "It counts edges."),
        mc("Key ideas", "A topological order of a DAG lists vertices by", "decreasing DFS finish time", ["increasing discovery time", "alphabet", "degree"], "Every edge then points forward."),
        mc("Worked examples", "In the example graph, the BFS distance of $E$ from $A$ is", "$3$", ["$1$", "$2$", "$4$"], "$A\\to B\\to D\\to E$."),
        mc("Worked examples", "The running time of BFS with adjacency lists is", "$O(V+E)$", ["$O(V^2)$", "$O(E^2)$", "$O(\\log V)$"], "Each vertex and edge handled a constant number of times."),
        mc("Worked examples", "For edges $a\\to b$, $a\\to c$, $b\\to d$, $c\\to d$, a valid topological order is", "$a,c,b,d$", ["$d,b,c,a$", "$b,a,d,c$", "$c,d,a,b$"], "All edges go forward.", true),
        mc("Theory and proofs", "A back edge in a directed graph means", "there is a cycle", ["the graph is a DAG", "the graph is connected", "there is a shortest path"], "It leads to an ancestor."),
        mc("Theory and proofs", "A graph is bipartite exactly when it has no", "odd cycle", ["even cycle", "tree", "loop of length two"], "Alternating colors clash on odd cycles."),
        mc("Theory and proofs", "Topological sort is correct because in a DAG DFS finishes $v$ before $u$ for every edge $u\\to v$", "since there are no back edges", ["since all edges are weighted", "since the graph is undirected", "since BFS was used"], "Otherwise a cycle would exist.", true),
        mc("Common mistakes", "BFS gives the cheapest path in a weighted graph", "false: it counts edges, not cost", ["true", "true if weights are positive", "true for trees only"], "Use Dijkstra's algorithm."),
        mc("Common mistakes", "A vertex should be marked visited when it is", "enqueued (or first discovered)", ["dequeued only", "finished only", "never"], "Otherwise it can be enqueued many times."),
        mc("Common mistakes", "For a disconnected graph you must", "start a search from every unvisited vertex", ["start once", "use only BFS", "give up"], "Each search finds one component.", true),
        mc("Quick reference", "DFS recursion uses", "the call stack", ["a queue", "a heap", "a table"], "A stack, implicit or explicit."),
        mc("Quick reference", "Parent pointers let you", "rebuild the path from the target to the start", ["sort the vertices", "delete edges", "find cycles only"], "Follow parents backward."),
      ],
    },
    {
      id: "dynamic-programming",
      subject: "Computer Science",
      stage: "Undergraduate",
      title: "Dynamic Programming",
      keywords: ["dynamic programming", "memoization", "tabulation", "optimal substructure", "overlapping subproblems", "knapsack problem", "longest common subsequence", "coin change", "recurrence relation", "bottom-up", "top-down", "fibonacci dynamic programming"],
      intro: [
        "**Dynamic programming (DP)** solves a problem by breaking it into **overlapping subproblems**, solving each one **once**, and storing the answers so they never need to be recomputed.",
        "It works when a problem has **optimal substructure** (the best answer is built from best answers to smaller pieces) and **overlapping subproblems** (the same smaller piece appears many times in a plain recursion).",
        "There are two styles: **top-down** (recursion with a cache, called **memoization**) and **bottom-up** (fill a table from the smallest subproblem up, called **tabulation**).",
      ],
      key: [
        "**Recipe:** (1) define the subproblem, (2) write a recurrence, (3) give base cases, (4) choose an order so dependencies are ready, (5) read the answer from the table.",
        "**Fibonacci:** the plain recursion $F(n)=F(n-1)+F(n-2)$ takes exponential time, but storing results takes $O(n)$.",
        "**Coin change:** $\\text{best}(a)=1+\\min_c\\text{best}(a-c)$ over coins $c\\le a$, with $\\text{best}(0)=0$.",
        "**Longest common subsequence (LCS):** if the last characters match, $L(i,j)=L(i-1,j-1)+1$; otherwise $L(i,j)=\\max(L(i-1,j),L(i,j-1))$.",
        "**Cost:** the running time is (number of subproblems) $\\times$ (work per subproblem).",
      ],
      theory: [
        "**Why greedy can fail.** A greedy algorithm commits to a locally best choice and never reconsiders. DP considers all choices for each subproblem, so it is correct whenever optimal substructure holds.",
        "**Pseudo-polynomial time.** The $0/1$ knapsack DP runs in $O(nW)$ for $n$ items and capacity $W$. This is not polynomial in the number of bits of $W$, so the problem is still NP-hard.",
        "**Space optimization.** If row $i$ depends only on row $i-1$, two rows suffice instead of the whole table.",
        "**Recovering the solution.** Store the choice made in each cell (or re-derive it) and trace back from the final cell to list the actual items, coins or characters.",
      ],
      proofs: [
        "**Plain recursion is exponential.** Let $T(n)$ be the number of calls for $F(n)$. Then $T(n)=T(n-1)+T(n-2)+1\\ge F(n)$, which grows like $\\varphi^n$ with $\\varphi=\\frac{1+\\sqrt5}2\\approx1.618$. With a table each $F(k)$ is computed once, so the time is $O(n)$.",
        "**Greedy fails for coin change.** With coins $\\{1,3,4\\}$ and amount $6$, greedy takes $4+1+1$ ($3$ coins) but $3+3$ uses $2$. The DP gives $\\text{best}(0..6)=0,1,2,1,1,2,2$, and for $6$: $\\min(1+\\text{best}(5),\\,1+\\text{best}(3),\\,1+\\text{best}(2))=\\min(3,2,3)=2$.",
        "**LCS example.** For $X=\\text{ABCBDAB}$ and $Y=\\text{BDCABA}$ the LCS length is $4$ (for instance BCBA). The table fills in $7\\times6$ cells, each in constant time, so the time is $O(mn)$.",
        "**Knapsack example.** Capacity $5$ and items (weight, value) $=(2,3),(3,4),(4,5),(5,6)$. The best value is $7$ from the first two items ($2+3=5$), beating the single item of weight $5$ (value $6$).",
        "**Grid paths.** The number of paths from the top-left corner to a cell moving only right or down satisfies $P(i,j)=P(i-1,j)+P(i,j-1)$ with $P=1$ on the edges. For a $3\\times3$ grid the table is $\\begin{smallmatrix}1&1&1\\\\1&2&3\\\\1&3&6\\end{smallmatrix}$, so there are $6$ paths.",
        "**Correctness by induction.** Each table entry is computed from entries that are already correct (smaller subproblems), using a recurrence that considers every possibility for the last decision. By induction on the order of filling, all entries, and so the final answer, are correct.",
      ],
      example: [
        "Spell-checkers measure the **edit distance** between two words with a DP table over prefixes.",
        "Route planners and genome alignment programs use DP: DNA sequences are aligned by a table much like LCS.",
        "A company choosing projects under a fixed budget to maximize profit is solving a knapsack problem.",
      ],
      mistakes: [
        "Writing the recursion without checking that subproblems actually overlap. Without overlap, a table gives no speedup.",
        "Filling the table in the wrong order so that an entry is used before it is computed.",
        "Assuming a greedy rule works because it works on small examples.",
      ],
      formulas: [
        "time $=$ (#subproblems) $\\times$ (work per subproblem)",
        "coin change: $\\text{best}(a)=1+\\min_c\\text{best}(a-c)$",
        "LCS: match $\\Rightarrow L(i-1,j-1)+1$; else $\\max(L(i-1,j),L(i,j-1))$",
        "knapsack: $O(nW)$",
        "grid paths: $P(i,j)=P(i-1,j)+P(i,j-1)$",
      ],
      deep: {
        intro: [
          "**The name.** Richard Bellman coined \"dynamic programming\" in the $1950$s. \"Programming\" meant planning, not coding.",
          "**Caching.** DP is plain recursion plus a cache, so the same idea shows up wherever expensive results are reused.",
          "**Everywhere.** It underlies the Viterbi algorithm in speech recognition, shortest path algorithms like Bellman-Ford, and sequence alignment in biology.",
        ],
        key: [
          "**Top-down versus bottom-up:** top-down computes only the subproblems that are needed, bottom-up avoids recursion overhead and is easier to optimize in space.",
          "**Edit distance:** $D(i,j)=\\min\\big(D(i-1,j)+1,\\ D(i,j-1)+1,\\ D(i-1,j-1)+[x_i\\ne y_j]\\big)$.",
          "**State design:** choosing what the subproblem remembers is the hardest part; sometimes one extra parameter makes the recurrence work.",
        ],
        example: [
          "**Edit distance.** The distance from \"kitten\" to \"sitting\" is $3$ (two substitutions and one insertion).",
          "**Memoization.** In Python, decorating a function with a cache turns the exponential Fibonacci recursion into a linear one.",
          "**Space.** For LCS, keeping only the previous row reduces the memory from $O(mn)$ to $O(n)$.",
        ],
        mistakes: [
          "Memoizing a function with a huge number of different arguments, which fills the memory.",
          "Mixing up the table's indexing (0-based or 1-based), which causes off-by-one errors.",
          "Believing DP always gives a polynomial algorithm. Knapsack is only pseudo-polynomial.",
        ],
        formulas: [
          "edit distance recurrence with three moves",
          "two rows suffice when row $i$ needs only row $i-1$",
          "top-down $=$ memoization; bottom-up $=$ tabulation",
        ],
      },
      quiz: [
        mc("Basics", "Dynamic programming stores answers to subproblems so they are", "never recomputed", ["recomputed each time", "deleted", "guessed"], "That is the point of the table."),
        mc("Basics", "Memoization is the", "top-down recursive version with a cache", ["bottom-up table", "greedy method", "sorting method"], "Tabulation is bottom-up."),
        mc("Key ideas", "Optimal substructure means the best answer is built from", "best answers to smaller subproblems", ["random answers", "the largest subproblem only", "no subproblems"], "A requirement for DP."),
        mc("Key ideas", "The running time of DP is", "(number of subproblems) $\\times$ (work per subproblem)", ["always exponential", "always linear", "the number of inputs"], "Count states and transitions."),
        mc("Worked examples", "The plain recursion for Fibonacci takes", "exponential time", ["linear time", "logarithmic time", "constant time"], "$T(n)\\ge F(n)\\sim\\varphi^n$."),
        mc("Worked examples", "For coins $\\{1,3,4\\}$ and amount $6$ the minimum number of coins is", "$2$", ["$3$", "$4$", "$1$"], "$3+3$."),
        mc("Worked examples", "The number of right/down paths across a $3\\times3$ grid of cells is", "$6$", ["$3$", "$9$", "$8$"], "The table ends in $6$.", true),
        mc("Theory and proofs", "Greedy coin selection with $\\{1,3,4\\}$ for $6$ gives", "$4+1+1$, which is not optimal", ["$3+3$", "$4+2$", "the optimal answer"], "Greedy uses $3$ coins."),
        mc("Theory and proofs", "The $0/1$ knapsack DP runs in", "$O(nW)$", ["$O(n\\log n)$", "$O(2^n)$", "$O(W)$ regardless of $n$"], "Pseudo-polynomial."),
        mc("Theory and proofs", "Correctness of a DP table is proved by", "induction on the order of filling", ["testing a few cases", "greedy exchange", "contradiction on the input"], "Each entry uses correct smaller entries.", true),
        mc("Common mistakes", "DP gives a speedup only when subproblems", "overlap", ["are independent", "are disjoint", "are all different"], "Otherwise caching has no effect."),
        mc("Common mistakes", "Filling a table in the wrong order causes", "using entries before they are computed", ["faster programs", "greedy answers", "nothing"], "Dependencies must come first."),
        mc("Common mistakes", "Knapsack DP is", "pseudo-polynomial, not truly polynomial", ["exponential in $n$ and $W$", "truly polynomial", "unrelated to $W$"], "Time depends on the value of $W$.", true),
        mc("Quick reference", "The LCS recurrence for matching last characters is", "$L(i-1,j-1)+1$", ["$L(i-1,j)$", "$L(i,j-1)$", "$0$"], "Extend the common subsequence."),
        mc("Quick reference", "Space can be reduced to two rows when", "row $i$ depends only on row $i-1$", ["the table is empty", "the recursion is deep", "inputs are sorted"], "Keep only what is needed."),
      ],
    },
    {
      id: "finite-automata",
      subject: "Computer Science",
      stage: "Undergraduate",
      title: "Finite Automata and Regular Languages",
      keywords: ["finite automata", "dfa", "nfa", "deterministic finite automaton", "regular languages", "regular expressions", "pumping lemma", "subset construction", "myhill-nerode", "state machine", "theory of computation", "formal languages"],
      intro: [
        "A **deterministic finite automaton (DFA)** is a simple machine with a finite set of **states**. It reads a string one symbol at a time, moving between states according to a **transition function**, and **accepts** the string if it ends in an **accepting state**.",
        "Formally a DFA is $(Q,\\Sigma,\\delta,q_0,F)$: states $Q$, alphabet $\\Sigma$, transition function $\\delta:Q\\times\\Sigma\\to Q$, start state $q_0$ and accepting states $F\\subseteq Q$. The set of strings it accepts is its **language**.",
        "A language is **regular** if some finite automaton accepts it. Regular languages are exactly those described by **regular expressions**.",
      ],
      key: [
        "**Example:** a DFA with two states (even/odd) accepts binary strings with an even number of $1$s. Reading a $1$ flips the state, and reading a $0$ keeps it.",
        "**NFA:** a nondeterministic automaton may have several possible moves (including $\\varepsilon$-moves). It accepts if **some** sequence of choices leads to acceptance.",
        "**Equivalence:** every NFA can be converted into a DFA (the **subset construction**), possibly with exponentially many states, so NFAs and DFAs recognize the same languages.",
        "**Closure:** regular languages are closed under union, intersection, complement, concatenation and star.",
        "**Limits:** a finite automaton has only finite memory, so it cannot count without bound. The language $\\{0^n1^n\\}$ is not regular.",
      ],
      theory: [
        "**Kleene's theorem.** A language is regular if and only if it is described by a regular expression, if and only if it is recognized by a DFA, if and only if it is recognized by an NFA.",
        "**Pumping lemma.** If $L$ is regular, there is a length $p$ such that every string $s\\in L$ with $|s|\\ge p$ can be written $s=xyz$ with $|xy|\\le p$, $|y|\\ge1$, and $xy^iz\\in L$ for all $i\\ge0$. It is used to prove that languages are not regular.",
        "**Myhill-Nerode theorem.** The minimum number of states of a DFA for $L$ equals the number of equivalence classes of strings that behave the same with respect to all possible continuations.",
        "**Practical use.** Lexical analysis in compilers, text search (regular expressions), network protocols, and simple controllers such as vending machines and traffic lights are finite-state machines.",
      ],
      proofs: [
        "**A DFA for an even number of $1$s.** States $E$ (even, start and accepting) and $O$ (odd). The transitions are $E\\xrightarrow1O$, $O\\xrightarrow1E$, and $0$ loops on both states. By induction on the length, after reading a string the machine is in $E$ exactly when the number of $1$s is even.",
        "**Divisibility by $3$.** To recognize binary numbers divisible by $3$, track the remainder $r\\in\\{0,1,2\\}$. Reading a bit $b$ turns the number $n$ into $2n+b$, so the new remainder is $(2r+b)\\bmod3$. The start state is remainder $0$, which is also the only accepting state.",
        "**Closure under complement.** If a DFA accepts $L$, swapping its accepting and non-accepting states gives a DFA that accepts exactly the strings it previously rejected. A DFA has a unique run on every string, so the complement is exactly $\\Sigma^*\\setminus L$.",
        "**Subset construction example.** An NFA for strings ending in $01$ has states $q_0$ (loops on $0$ and $1$), $q_1$ (after a $0$) and $q_2$ (after $01$, accepting). The DFA's states are sets of NFA states: $\\{q_0\\}$, $\\{q_0,q_1\\}$ and $\\{q_0,q_2\\}$, three states in all.",
        "**$\\{0^n1^n\\}$ is not regular.** Suppose it were, with pumping length $p$, and take $s=0^p1^p$. In any split $s=xyz$ with $|xy|\\le p$, $y$ consists only of $0$s. Then $xy^2z$ has more $0$s than $1$s, so it is not in the language, contradicting the pumping lemma.",
        "**Why finite memory limits counting.** To accept exactly $0^n1^n$ a machine would need to remember $n$ after reading the $0$s. A machine with $k$ states cannot tell $0^i$ from $0^j$ for some $i\\ne j$ among $k+1$ different counts (pigeonhole), so it would accept $0^i1^j$ wrongly.",
      ],
      example: [
        "A vending machine that accepts exactly $25$ cents using nickels ($5$) and dimes ($10$) needs states $0,5,10,15,20,25$ and moves forward on each coin.",
        "The regular expression $(a|b)^*abb$ describes strings over $\\{a,b\\}$ ending in $abb$.",
        "A turnstile has states Locked and Unlocked: a coin unlocks it and a push locks it again.",
      ],
      mistakes: [
        "Thinking an NFA is more powerful than a DFA. They recognize the same languages, though NFAs can be smaller.",
        "Believing a finite automaton can match balanced parentheses. It needs unbounded memory, so it cannot.",
        "Forgetting that a DFA must have a transition for every state and every symbol (a dead state can handle the rest).",
      ],
      formulas: [
        "DFA $=(Q,\\Sigma,\\delta,q_0,F)$",
        "NFA $\\to$ DFA: subset construction, up to $2^{|Q|}$ states",
        "complement: swap accepting and non-accepting states (DFA)",
        "pumping lemma: $s=xyz$, $|xy|\\le p$, $|y|\\ge1$, $xy^iz\\in L$",
        "binary divisibility by $k$: $r\\mapsto(2r+b)\\bmod k$",
      ],
      deep: {
        intro: [
          "**Simplest model of a computer.** A DFA has no memory except its current state, so its power is limited and its behavior is completely predictable.",
          "**The Chomsky hierarchy.** Regular languages are the lowest level. Context-free languages (with a stack) and Turing-recognizable languages (with unlimited tape) are more powerful.",
          "**Why study it.** The ideas of states, transitions and languages reappear in compilers, hardware design and verification.",
        ],
        key: [
          "**Regular expression operations:** union $a|b$, concatenation $ab$ and star $a^*$ (zero or more).",
          "**Minimization:** every regular language has a unique smallest DFA, found by merging states that behave identically.",
          "**Products of DFAs** run two machines in parallel and prove closure under union and intersection.",
        ],
        example: [
          "**Product construction.** A DFA for \"even number of $0$s and even number of $1$s\" runs two parity machines together, with $4$ states.",
          "**Minimization.** In a DFA, two accepting states with identical transitions can be merged without changing the language.",
          "**Star.** $(ab)^*$ accepts the empty string, $ab$, $abab$, and so on.",
        ],
        mistakes: [
          "Confusing the regular expression operator $*$ (zero or more) with a wildcard.",
          "Forgetting that the empty string is accepted when the start state is accepting.",
          "Assuming the pumping lemma proves a language is regular. It can only show that one is not.",
        ],
        formulas: [
          "regular expression: union, concatenation, star",
          "product DFA has $|Q_1|\\times|Q_2|$ states",
          "pumping lemma disproves regularity only",
        ],
      },
      quiz: [
        mc("Basics", "A DFA accepts a string when it ends in", "an accepting state", ["the start state", "a dead state", "any state"], "The set $F$."),
        mc("Basics", "A language is regular if", "some finite automaton accepts it", ["it is finite only", "it has a pattern", "a Turing machine rejects it"], "Equivalently, a regular expression describes it."),
        mc("Key ideas", "NFAs and DFAs recognize", "the same class of languages", ["different classes", "NFAs more", "DFAs more"], "The subset construction converts them."),
        mc("Key ideas", "The language $\\{0^n1^n\\}$ is", "not regular", ["regular", "finite", "empty"], "A finite automaton cannot count without bound."),
        mc("Worked examples", "The DFA for binary numbers divisible by $3$ has", "$3$ states", ["$2$ states", "$6$ states", "$1$ state"], "One for each remainder."),
        mc("Worked examples", "A DFA for \"even number of $1$s\" has", "two states", ["one state", "three states", "$2^n$ states"], "Even and odd."),
        mc("Worked examples", "From remainder $1$, reading the bit $1$ goes to remainder", "$0$", ["$1$", "$2$", "$3$"], "$(2\\cdot1+1)\\bmod3=0$.", true),
        mc("Theory and proofs", "Complementing a language recognized by a DFA is done by", "swapping accepting and non-accepting states", ["reversing all arrows", "adding a new start state", "deleting the dead state"], "Each string has a unique run."),
        mc("Theory and proofs", "The pumping lemma is used to show that a language is", "not regular", ["regular", "finite", "context-free"], "By contradiction."),
        mc("Theory and proofs", "In the proof for $0^p1^p$, the pumped part $y$ consists of", "only $0$s", ["only $1$s", "both $0$s and $1$s", "nothing"], "Because $|xy|\\le p$.", true),
        mc("Common mistakes", "Can a finite automaton match balanced parentheses?", "No, it needs unbounded memory", ["Yes always", "Yes, with enough states for any depth", "Only a DFA can"], "Depth is unbounded."),
        mc("Common mistakes", "In a regular expression, $a^*$ means", "zero or more copies of $a$", ["exactly one $a$", "any character", "one or more $a$ only"], "The Kleene star."),
        mc("Common mistakes", "A DFA must have", "a transition for every state and symbol", ["one transition per state", "no dead state", "only one accepting state"], "A dead state may absorb the rest.", true),
        mc("Quick reference", "The subset construction can produce at most", "$2^{|Q|}$ states", ["$|Q|$ states", "$|Q|^2$ states", "$2|Q|$ states"], "Subsets of NFA states."),
        mc("Quick reference", "Regular languages are closed under", "union, intersection, complement and star", ["union only", "complement only", "nothing"], "Many useful operations."),
      ],
    },
    {
      id: "t-tests",
      subject: "Statistics",
      stage: "Undergraduate",
      title: "The t-Tests: One-Sample, Two-Sample and Paired",
      keywords: ["t-test", "t-tests", "student's t", "t distribution", "one-sample t-test", "two-sample t-test", "paired t-test", "welch's t-test", "degrees of freedom", "standard error of the mean", "confidence interval for a mean", "cohen's d"],
      intro: [
        "When we test a claim about a mean but do not know the population standard deviation $\\sigma$, we estimate it by the sample standard deviation $s$. The resulting test statistic follows the **$t$ distribution** instead of the normal distribution.",
        "**One-sample $t$-test:** to test $H_0:\\mu=\\mu_0$ use $t=\\dfrac{\\bar x-\\mu_0}{s/\\sqrt n}$, which has $n-1$ **degrees of freedom**.",
        "The $t$ distribution looks like the normal curve but has **heavier tails**, reflecting the extra uncertainty from estimating $\\sigma$. As the degrees of freedom grow, it approaches the normal distribution.",
      ],
      key: [
        "**Confidence interval:** $\\bar x\\pm t^*\\dfrac s{\\sqrt n}$, where $t^*$ is the critical value for $n-1$ degrees of freedom (for example $2.776$ for $95\\%$ with $4$ d.f.).",
        "**Two independent samples (Welch):** $t=\\dfrac{\\bar x_1-\\bar x_2}{\\sqrt{s_1^2/n_1+s_2^2/n_2}}$, which does not assume equal variances.",
        "**Paired $t$-test:** when the data come in natural pairs (before and after on the same subjects), take the differences and run a one-sample test on them.",
        "**Assumptions:** independent observations, and either approximately normal data or a large enough sample (by the central limit theorem).",
        "**Report an effect size** such as Cohen's $d=\\dfrac{\\bar x_1-\\bar x_2}{s_{\\text{pooled}}}$, because a $p$-value alone does not say how large the difference is.",
      ],
      theory: [
        "**Where the $t$ distribution comes from.** If the data are normal, $\\frac{\\bar x-\\mu}{\\sigma/\\sqrt n}$ is standard normal and $\\frac{(n-1)s^2}{\\sigma^2}$ is chi-square with $n-1$ degrees of freedom, independent of the first. Their ratio, with $\\sigma$ cancelling, is exactly a $t$ with $n-1$ degrees of freedom.",
        "**Degrees of freedom** count how many independent pieces of information go into $s$. Using $\\bar x$ to compute deviations uses up one, leaving $n-1$.",
        "**Robustness.** The $t$-test is fairly robust to mild non-normality, especially for moderate samples, but strong skew or outliers can mislead it. Nonparametric alternatives exist (Wilcoxon tests).",
        "**Pairing increases power** when pairs are positively correlated, because the differences remove variation between subjects.",
      ],
      proofs: [
        "**A one-sample test.** Data $12,15,11,14,13$ with $H_0:\\mu=10$. Then $\\bar x=13$, deviations $-1,2,-2,1,0$ give $s^2=\\frac{1+4+4+1+0}4=2.5$, $s=1.581$, and the standard error is $\\frac{1.581}{\\sqrt5}=0.707$. So $t=\\frac{13-10}{0.707}=4.24$ with $4$ d.f., a two-sided $p\\approx0.013$, so we reject $H_0$ at the $5\\%$ level.",
        "**The matching confidence interval.** $13\\pm2.776\\times0.707=13\\pm1.96$, that is $(11.04,\\,14.96)$. The value $10$ lies outside, consistent with the rejection. A $95\\%$ interval excludes exactly those $\\mu_0$ that a two-sided $5\\%$ test rejects.",
        "**Why $t$ and not $z$.** The statistic $\\frac{\\bar x-\\mu}{s/\\sqrt n}$ uses a random denominator. When $s$ happens to be small, the statistic is large, which gives heavier tails than the normal. Critical values show it: $2.776$ ($4$ d.f.), $2.228$ ($10$), $2.042$ ($30$), approaching $1.96$.",
        "**A paired test.** Differences $2,1,3,0,4$ have mean $2$ and $s=\\sqrt{\\frac{0+1+1+4+4}4}=1.581$, so $t=\\frac2{1.581/\\sqrt5}=2.83$ with $4$ d.f. and $p\\approx0.047$, just significant.",
        "**A Welch test.** Group $1$: $n=10$, mean $52$, $s=6$. Group $2$: $n=12$, mean $47$, $s=5$. The standard error is $\\sqrt{\\frac{36}{10}+\\frac{25}{12}}=\\sqrt{5.683}=2.384$ and $t=\\frac5{2.384}=2.10$ with about $17.6$ d.f., so $p\\approx0.05$, borderline.",
        "**Effect size.** For those groups the pooled standard deviation is $\\sqrt{\\frac{9(36)+11(25)}{20}}=5.47$, so $d=\\frac{5}{5.47}\\approx0.91$, a large effect by common rules of thumb.",
      ],
      example: [
        "A manufacturer claims bulbs last $1000$ hours. A sample of $16$ bulbs has mean $980$ and $s=40$. Then $t=\\frac{-20}{10}=-2.0$ with $15$ d.f., $p\\approx0.064$, so there is weak evidence against the claim.",
        "Students' scores before and after a tutoring program are paired by student, so a paired $t$-test is appropriate.",
        "Comparing the average wait times at two clinics uses a two-sample (Welch) test, since patients at different clinics are independent.",
      ],
      mistakes: [
        "Using a two-sample test on paired data, or the reverse. Pairs must be analyzed through their differences.",
        "Reading the $p$-value as the probability that $H_0$ is true. It is the probability of data this extreme if $H_0$ were true.",
        "Using $z$ critical values like $1.96$ with a small sample when $\\sigma$ is unknown.",
      ],
      formulas: [
        "$t=\\frac{\\bar x-\\mu_0}{s/\\sqrt n}$, $\\text{df}=n-1$",
        "Welch: $t=\\frac{\\bar x_1-\\bar x_2}{\\sqrt{s_1^2/n_1+s_2^2/n_2}}$",
        "CI: $\\bar x\\pm t^*\\frac s{\\sqrt n}$",
        "paired: one-sample test on the differences",
        "$d=\\frac{\\bar x_1-\\bar x_2}{s_{\\text{pooled}}}$",
      ],
      deep: {
        intro: [
          "**\"Student\".** William Gosset, a brewer at Guinness, published the $t$-test in $1908$ under the pen name Student, because small samples of barley and hops could not support $z$ tests.",
          "**The ratio idea.** A $t$ statistic is always a signal (difference of means) divided by noise (standard error).",
          "**Tail probabilities.** The heavier tails mean that extreme values are more common for small samples, so the test is more cautious.",
        ],
        key: [
          "**One-sided or two-sided:** a two-sided test looks for any difference, and a one-sided test only one direction; the one-sided $p$-value is half the two-sided one.",
          "**Pooled $t$-test:** if the variances are assumed equal, $s_p^2=\\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2}$ and the degrees of freedom are $n_1+n_2-2$.",
          "**Sample size:** the width of the confidence interval shrinks like $\\frac1{\\sqrt n}$, so quadrupling $n$ halves it.",
        ],
        example: [
          "**One-sided.** With $t=2.0$ and $15$ d.f., the two-sided $p\\approx0.064$ and the one-sided $p\\approx0.032$.",
          "**Pooling.** With $s_1=6,s_2=5,n_1=10,n_2=12$, $s_p^2=\\frac{9(36)+11(25)}{20}=29.95$, which gives $d$ above.",
          "**Planning.** To estimate a mean within $\\pm2$ when $s\\approx8$ at $95\\%$ confidence, $n\\approx\\left(\\frac{1.96\\cdot8}2\\right)^2\\approx62$.",
        ],
        mistakes: [
          "Choosing a one-sided test after looking at the data.",
          "Ignoring outliers that can dominate the mean and standard deviation of a small sample.",
          "Assuming a nonsignificant result means the means are equal. It may only mean the sample was too small.",
        ],
        formulas: [
          "pooled: $s_p^2=\\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2}$",
          "one-sided $p=$ half the two-sided $p$",
          "CI width $\\propto\\frac1{\\sqrt n}$",
        ],
      },
      quiz: [
        mc("Basics", "The $t$ distribution is used instead of the normal when", "$\\sigma$ is unknown and estimated by $s$", ["$\\sigma$ is known", "the sample is huge", "the data are binary"], "The estimate adds uncertainty."),
        mc("Basics", "A one-sample $t$-test has degrees of freedom", "$n-1$", ["$n$", "$n+1$", "$2n$"], "One is used up by $\\bar x$."),
        mc("Key ideas", "A paired $t$-test is equivalent to a one-sample test on", "the differences", ["the sums", "the larger values", "the first group"], "Within-pair differences."),
        mc("Key ideas", "The Welch two-sample test does not assume", "equal variances", ["independent samples", "a mean", "any data"], "It uses each group's own variance."),
        mc("Worked examples", "For data $12,15,11,14,13$ the sample mean is", "$13$", ["$12$", "$14$", "$65$"], "The sum is $65$, divided by $5$."),
        mc("Worked examples", "With $\\bar x=13$, $\\mu_0=10$, $s=1.581$, $n=5$, the statistic is about", "$4.24$", ["$1.9$", "$0.71$", "$3.0$"], "$\\frac{3}{0.707}$."),
        mc("Worked examples", "The $95\\%$ interval for that sample is about", "$(11.04,\\ 14.96)$", ["$(12,14)$", "$(10,16)$", "$(13,13)$"], "$13\\pm2.776\\times0.707$.", true),
        mc("Theory and proofs", "A $t$ statistic equals a normal divided by", "an independent estimate of its standard deviation (chi-square based)", ["another normal", "a constant", "the sample size"], "$\\sigma$ cancels."),
        mc("Theory and proofs", "As the degrees of freedom increase, the $t$ distribution approaches", "the standard normal", ["the uniform", "the exponential", "a point mass at $0$"], "Critical values approach $1.96$."),
        mc("Theory and proofs", "A $95\\%$ confidence interval excludes exactly the values rejected by", "a two-sided $5\\%$ test", ["a one-sided $5\\%$ test", "a $1\\%$ test", "no test"], "A duality.", true),
        mc("Common mistakes", "A two-sample test applied to paired data", "wastes the pairing and may lose power", ["is always better", "gives the same result", "is invalid for means"], "Use the differences instead."),
        mc("Common mistakes", "The $p$-value is", "the probability of data this extreme if $H_0$ were true", ["the probability $H_0$ is true", "the effect size", "the sample size"], "A frequent misreading."),
        mc("Common mistakes", "With a small sample and unknown $\\sigma$, using $1.96$ as the critical value", "makes the interval too narrow", ["is exactly right", "makes it too wide", "is required"], "The $t$ value is larger.", true),
        mc("Quick reference", "Cohen's $d$ measures", "the difference in means in units of standard deviation", ["the $p$-value", "the sample size", "the degrees of freedom"], "An effect size."),
        mc("Quick reference", "The standard error of the mean is", "$s/\\sqrt n$", ["$s\\sqrt n$", "$s^2/n$", "$s$"], "It shrinks as $n$ grows."),
      ],
    },
    {
      id: "consumer-choice",
      subject: "Economics and Finance",
      stage: "Undergraduate",
      title: "Consumer Choice: Utility and the Budget Constraint",
      keywords: ["consumer choice", "utility", "marginal utility", "indifference curves", "budget constraint", "marginal rate of substitution", "utility maximization", "cobb-douglas", "consumer theory", "diminishing marginal utility", "optimal bundle"],
      intro: [
        "**Consumer theory** asks how a person with limited money chooses what to buy. A **utility function** $U(x,y)$ assigns a number to each bundle of goods so that preferred bundles get higher numbers.",
        "An **indifference curve** joins all bundles with the same utility. Because people prefer more and like variety, indifference curves slope downward and bulge toward the origin (they are **convex**).",
        "The **budget constraint** $p_xx+p_yy=m$ shows the bundles the consumer can afford with income $m$. The consumer picks the affordable bundle on the highest indifference curve.",
      ],
      key: [
        "**Marginal utility** $MU_x=\\frac{\\partial U}{\\partial x}$ is the extra satisfaction from one more unit, usually falling as consumption grows (diminishing marginal utility).",
        "**Marginal rate of substitution:** $MRS=\\dfrac{MU_x}{MU_y}$, the rate at which the consumer is willing to trade $y$ for $x$, which is the absolute slope of the indifference curve.",
        "**Optimum (interior):** at the best bundle the indifference curve is tangent to the budget line, so $MRS=\\dfrac{p_x}{p_y}$, equivalently $\\dfrac{MU_x}{p_x}=\\dfrac{MU_y}{p_y}$: equal marginal utility per dollar.",
        "**Cobb-Douglas utility** $U=x^ay^{1-a}$ gives demands $x^*=\\dfrac{am}{p_x}$ and $y^*=\\dfrac{(1-a)m}{p_y}$: a fixed share of income on each good.",
        "**Demand curves** come from changing a price and recording the chosen quantity.",
      ],
      theory: [
        "**Why equal marginal utility per dollar.** If one good gave more satisfaction per dollar, the consumer could shift spending toward it and gain, until the ratios match.",
        "**Constrained optimization.** The Lagrangian $\\mathcal L=U(x,y)+\\lambda(m-p_xx-p_yy)$ gives the same first-order conditions, with $\\lambda$ the marginal utility of income.",
        "**Corner solutions.** If goods are perfect substitutes ($U=x+y$) the consumer buys only the cheaper one per unit of utility, and the tangency condition does not apply.",
        "**Income and substitution effects.** A price change alters demand because the good is relatively cheaper (substitution) and because purchasing power changes (income). For a Giffen good the income effect can even make demand rise with price.",
      ],
      proofs: [
        "**Cobb-Douglas demands.** For $U=x^ay^{1-a}$, $MU_x=ax^{a-1}y^{1-a}$ and $MU_y=(1-a)x^ay^{-a}$, so $MRS=\\frac{MU_x}{MU_y}=\\frac{a\\,y}{(1-a)\\,x}$. Setting it equal to $\\frac{p_x}{p_y}$ gives $p_yy=\\frac{1-a}ap_xx$. Substituting into the budget, $p_xx+\\frac{1-a}ap_xx=\\frac{p_xx}a=m$, so $x^*=\\frac{am}{p_x}$ and $p_yy^*=(1-a)m$.",
        "**A numerical optimum.** With $U=xy$ ($a=\\frac12$), $m=100$, $p_x=5$, $p_y=10$: $x^*=\\frac{50}5=10$ and $y^*=\\frac{50}{10}=5$, giving $U=50$. Check the tangency: $MRS=\\frac yx=0.5=\\frac{p_x}{p_y}$ ✓.",
        "**A price rise.** If $p_x$ doubles to $10$, $x^*=\\frac{50}{10}=5$ and $y^*=5$ still, so $U=25$: the consumer buys half as much $x$ and the same amount of $y$ (a Cobb-Douglas feature) and is worse off.",
        "**Why the tangency is the optimum.** If $MRS>\\frac{p_x}{p_y}$, the consumer would give up more $y$ for a unit of $x$ than the market requires, so buying more $x$ (and less $y$) raises utility. If $MRS<\\frac{p_x}{p_y}$ the reverse is true. Only at equality is there no gain from reallocating.",
        "**Convexity.** For $U=xy$ the indifference curve at level $\\bar U$ is $y=\\frac{\\bar U}x$ with slope $-\\frac{\\bar U}{x^2}$, which gets flatter as $x$ increases. The $MRS$ declines along the curve: diminishing marginal rate of substitution.",
        "**A corner solution.** For perfect substitutes $U=x+y$ with $p_x=2$, $p_y=3$, $m=12$, the consumer gets utility $\\frac m{p_x}=6$ from only $x$ but $\\frac m{p_y}=4$ from only $y$, so buys $6$ units of $x$ and none of $y$.",
      ],
      example: [
        "A student with $\\$60$ for snacks and entertainment chooses a combination so that the last dollar spent on each gives equal satisfaction.",
        "If coffee costs $\\$3$ and a sandwich $\\$6$, a person with $MRS$ (sandwich for coffee) of $2$ is exactly at the optimum.",
        "When the price of gasoline rises, consumers drive less and buy more fuel-efficient cars, a movement along a demand curve explained by the budget constraint.",
      ],
      mistakes: [
        "Thinking utility can be measured in comparable units across people. It only ranks bundles for one person.",
        "Using $MRS=\\frac{p_x}{p_y}$ for corner solutions, where the optimum is on an axis and the tangency does not hold.",
        "Forgetting that the budget line's slope is $-\\frac{p_x}{p_y}$, not $-\\frac{p_y}{p_x}$.",
      ],
      formulas: [
        "budget: $p_xx+p_yy=m$; slope $-\\frac{p_x}{p_y}$",
        "$MRS=\\frac{MU_x}{MU_y}$",
        "optimum: $MRS=\\frac{p_x}{p_y}$, i.e. $\\frac{MU_x}{p_x}=\\frac{MU_y}{p_y}$",
        "Cobb-Douglas: $x^*=\\frac{am}{p_x}$, $y^*=\\frac{(1-a)m}{p_y}$",
        "$\\mathcal L=U+\\lambda(m-p_xx-p_yy)$",
      ],
      deep: {
        intro: [
          "**Rational choice.** Economists model consumers as maximizing a utility function subject to what they can afford, a simple model that explains demand curves.",
          "**Ordinal utility.** Only the ranking of bundles matters: any increasing transformation of $U$ describes the same choices.",
          "**A building block.** Consumer choice underlies the demand side of supply and demand and models of labor supply and saving.",
        ],
        key: [
          "**Budget line shifts:** an income increase moves it outward in parallel, and a price change rotates it around the axis intercept of the other good.",
          "**Normal and inferior goods:** demand for a normal good rises with income; for an inferior good it falls.",
          "**Complements:** goods used together (shoes and laces) have L-shaped indifference curves and are bought in fixed proportions.",
        ],
        example: [
          "**Income change.** For $U=xy$ with $p_x=5$, doubling income from $100$ to $200$ doubles the demand for each good: $x^*=20$, $y^*=10$.",
          "**Rotation.** If $p_x$ rises, the budget line pivots inward on the $x$ axis, keeping the $y$-intercept $\\frac m{p_y}$.",
          "**Perfect complements.** For $U=\\min(x,y)$ the consumer buys $x=y=\\frac m{p_x+p_y}$.",
        ],
        mistakes: [
          "Confusing a movement along a demand curve (price change) with a shift of it (income or taste change).",
          "Believing that all goods are normal.",
          "Treating the consumer's utility as the same as money.",
        ],
        formulas: [
          "perfect complements: $x=y=\\frac m{p_x+p_y}$",
          "price change rotates the budget line",
          "income change shifts the budget line in parallel",
        ],
      },
      quiz: [
        mc("Basics", "An indifference curve joins bundles with", "equal utility", ["equal cost", "equal quantity", "equal price"], "The consumer is indifferent."),
        mc("Basics", "The budget constraint is", "$p_xx+p_yy=m$", ["$x+y=m$", "$p_x+p_y=m$", "$p_xp_y=m$"], "Spending equals income."),
        mc("Key ideas", "At an interior optimum", "$MRS=\\frac{p_x}{p_y}$", ["$MRS=1$", "$MU_x=p_x$", "$x=y$"], "Tangency of the curve and budget line."),
        mc("Key ideas", "The optimum also equates", "marginal utility per dollar across goods", ["total utility across goods", "prices", "quantities"], "$\\frac{MU_x}{p_x}=\\frac{MU_y}{p_y}$."),
        mc("Worked examples", "For $U=xy$, $m=100$, $p_x=5$, $p_y=10$, the optimal $x$ is", "$10$", ["$5$", "$20$", "$50$"], "$\\frac{m}{2p_x}$."),
        mc("Worked examples", "In that example the optimal $y$ is", "$5$", ["$10$", "$2$", "$20$"], "$\\frac m{2p_y}=5$."),
        mc("Worked examples", "If $p_x$ doubles to $10$ (with $U=xy$), the demand for $y$", "stays at $5$", ["doubles", "halves", "falls to $0$"], "Cobb-Douglas: a fixed share of income.", true),
        mc("Theory and proofs", "If $MRS>\\frac{p_x}{p_y}$, the consumer should", "buy more $x$ and less $y$", ["buy less $x$", "change nothing", "spend less in total"], "$x$ is worth more to them than it costs in $y$."),
        mc("Theory and proofs", "Indifference curves for $U=xy$ are", "convex (bowed toward the origin)", ["straight lines", "concave", "vertical"], "Diminishing $MRS$."),
        mc("Theory and proofs", "For perfect substitutes the consumer typically", "buys only the cheaper good per unit of utility", ["splits spending evenly", "buys nothing", "buys only the dearer good"], "A corner solution.", true),
        mc("Common mistakes", "The budget line's slope is", "$-\\frac{p_x}{p_y}$", ["$-\\frac{p_y}{p_x}$", "$\\frac{m}{p_x}$", "$p_xp_y$"], "Relative prices."),
        mc("Common mistakes", "Utility is best understood as", "a ranking of bundles for one person", ["a measure in dollars", "comparable across people", "a physical quantity"], "Ordinal, not cardinal."),
        mc("Common mistakes", "The tangency condition fails when the optimum is", "a corner solution", ["in the interior", "unique", "affordable"], "The consumer spends all on one good.", true),
        mc("Quick reference", "A rise in income shifts the budget line", "outward, in parallel", ["inward", "by rotating", "not at all"], "Same slope, larger intercepts."),
        mc("Quick reference", "$MRS$ equals", "$\\frac{MU_x}{MU_y}$", ["$\\frac{MU_y}{MU_x}$", "$MU_xMU_y$", "$MU_x-MU_y$"], "The slope of the indifference curve."),
      ],
    },
    {
      id: "civil-war-reconstruction",
      subject: "History and Social Studies",
      stage: "High school",
      title: "Slavery, the Civil War and Reconstruction",
      keywords: ["civil war", "reconstruction", "slavery", "emancipation proclamation", "abraham lincoln", "secession", "13th amendment", "14th amendment", "15th amendment", "freedmen's bureau", "dred scott", "jim crow", "compromise of 1877", "antebellum", "confederacy"],
      theoryHeading: "Theory and analysis",
      intro: [
        "From the founding of the United States, slavery divided the country. Northern states gradually ended it, while in the South it grew with the cotton economy: by $1860$ about $4$ million people were enslaved.",
        "A series of crises over whether slavery could expand into new territories (the Missouri Compromise of $1820$, the Compromise of $1850$, the Kansas-Nebraska Act of $1854$, and the Dred Scott decision of $1857$) pushed the nation toward war. After Abraham Lincoln was elected in $1860$ on a platform of stopping its spread, eleven Southern states **seceded** and formed the Confederacy.",
        "The **Civil War** ($1861$-$1865$) ended slavery and preserved the Union. **Reconstruction** ($1865$-$1877$) was the effort to rebuild the South and to define the rights of the freed people.",
      ],
      key: [
        "**War begins:** Confederate forces fired on Fort Sumter, South Carolina, in April $1861$.",
        "**Emancipation Proclamation** (January $1$, $1863$): Lincoln declared enslaved people in Confederate-held areas free, and the Union army began to accept Black soldiers; about $180{,}000$ served.",
        "**Turning points:** the Union victories at Gettysburg and Vicksburg (July $1863$); Lee surrendered to Grant at Appomattox on April $9$, $1865$. Roughly $620{,}000$ to $750{,}000$ soldiers died, the deadliest war in American history.",
        "**Reconstruction Amendments:** the $13$th ($1865$) abolished slavery, the $14$th ($1868$) guaranteed citizenship and equal protection, and the $15$th ($1870$) barred denying the vote because of race.",
        "**Reconstruction's end:** federal troops left the South in $1877$ after the disputed election of $1876$ (the Compromise of $1877$), and Southern states built the system of segregation known as **Jim Crow**.",
      ],
      theory: [
        "**Causes: slavery at the center.** Historians overwhelmingly conclude that slavery was the fundamental cause. Southern leaders' own secession statements pointed to protecting slavery, and the disputes over the territories were disputes over its expansion. \"States' rights\" was invoked mainly as a means to protect that institution.",
        "**Why the North won.** The Union had about $22$ million people to the Confederacy's $9$ million (including enslaved people), far more railroads and factories, a navy that blockaded Southern ports, and in time the military service of Black soldiers.",
        "**Presidential and Radical Reconstruction.** Lincoln and Andrew Johnson favored quick, lenient restoration. Southern states then passed **Black Codes** limiting freedom, and Congress's Radical Republicans responded with the Reconstruction Acts of $1867$, military districts, and Black male suffrage.",
        "**Meanings of freedom.** Freed people sought land, families reunited, schools, churches, wages and political rights. Many became sharecroppers when land was not redistributed.",
      ],
      proofs: [
        "**Evidence that slavery was central: the Confederacy's own words.** Mississippi's declaration of secession said its position was \"thoroughly identified\" with slavery, and Confederate Vice President Alexander Stephens said in $1861$ that the new government's foundation rested on the idea that Black people were not equal to whites. These statements come from the secessionists themselves.",
        "**Evidence from the votes and crises.** The Kansas-Nebraska Act reopened the question of slavery in the territories, and the Dred Scott decision ($1857$) held that Congress could not ban slavery there and that Black Americans could not be citizens. The new Republican Party was founded to oppose slavery's expansion, and Lincoln's election, without winning a single Southern state, triggered secession.",
        "**Evidence on the North's advantage.** In $1860$ the Union states had about $22$ million people and the Confederate states about $9$ million, of whom roughly $3.5$ million were enslaved. The North had about two and a half times the railroad mileage (roughly $22{,}000$ miles to $9{,}000$) and produced the large majority of the nation's manufactured goods. These resources made a long war winnable for the North.",
        "**Why the Emancipation Proclamation mattered despite its limits.** It applied only to areas in rebellion, so it did not free enslaved people in the border states. But it made the war a war to end slavery, cut off the Confederacy's hopes of foreign support from antislavery Britain and France, and led to Black soldiers joining the Union army. The $13$th Amendment ($1865$) completed abolition everywhere.",
        "**Evidence on Reconstruction's gains and failure.** During Reconstruction, Black men voted and held office (over $1{,}500$ held offices, including $16$ in Congress), and states set up public schools. But white paramilitary groups such as the Ku Klux Klan used violence to suppress Black voting, Northern commitment weakened, and the Compromise of $1877$ ended federal enforcement.",
        "**Evidence on the aftermath.** By the $1890$s Southern states had used poll taxes, literacy tests and violence to take away most Black voting, and the Supreme Court's decision in *Plessy v. Ferguson* ($1896$) allowed \"separate but equal\" segregation. The $14$th and $15$th Amendments were not fully enforced until the civil rights movement of the $1950$s and $1960$s.",
      ],
      example: [
        "Frederick Douglass, who had escaped slavery, argued for Black enlistment and for citizenship and the vote for freed people.",
        "The Freedmen's Bureau ($1865$) provided food, schools and help negotiating labor contracts for freed people, but was underfunded and ended in $1872$.",
        "Sharecropping tied many Black farmers to landowners through debt, because the promise of \"forty acres and a mule\" was never kept.",
      ],
      mistakes: [
        "Saying the Emancipation Proclamation freed all enslaved people. It applied only to Confederate-held areas, and the $13$th Amendment ended slavery everywhere.",
        "Describing \"states' rights\" as the main cause of the war without noting that the right most at stake was the right to hold enslaved people.",
        "Treating Reconstruction as a simple failure. It brought real legal and political gains, even though they were rolled back.",
      ],
      formulas: [
        "$1861$ Fort Sumter $\\to$ $1865$ Appomattox",
        "$1863$ Emancipation Proclamation",
        "$13$th ($1865$), $14$th ($1868$), $15$th ($1870$) Amendments",
        "Reconstruction: $1865$-$1877$",
        "Union $\\approx22$ million vs Confederacy $\\approx9$ million people (1860)",
      ],
      deep: {
        intro: [
          "**Slavery and the economy.** Cotton was the country's largest export, and enslaved people were the South's largest financial asset, worth more than all its railroads and factories combined.",
          "**Why it was a turning point.** The war made the national government much stronger, changed the meaning of the Constitution, and decided that no state could leave the Union.",
          "**An unfinished revolution.** Historian Eric Foner calls Reconstruction America's \"unfinished revolution\", because the promise of equality was made but not kept.",
        ],
        key: [
          "**Free soil and the Republicans:** many Northerners opposed expansion of slavery without being abolitionists, while abolitionists such as William Lloyd Garrison and Harriet Tubman wanted it ended at once.",
          "**Lincoln's war aims** shifted over time from restoring the Union to ending slavery as well, as expressed in the Gettysburg Address ($1863$).",
          "**Reconstruction politics:** Johnson's impeachment ($1868$) came from his conflict with Congress over Reconstruction.",
        ],
        example: [
          "**Black officeholders.** Hiram Revels of Mississippi became the first Black US senator in $1870$.",
          "**Johnson's impeachment.** The House impeached Andrew Johnson in $1868$ but the Senate fell one vote short of removing him.",
          "**Terror.** The Colfax massacre of $1873$ killed more than $60$ Black men in Louisiana, showing the violence used to overturn Reconstruction governments.",
        ],
        mistakes: [
          "Treating the North as united in support of abolition at the war's start. Many Northerners fought for the Union without opposing slavery.",
          "Forgetting that Black Americans played a role in their own emancipation by escaping to Union lines and serving as soldiers.",
          "Dating the end of segregation to the end of the Civil War.",
        ],
        formulas: [
          "Gettysburg Address: $1863$",
          "Johnson impeached $1868$; acquitted by one vote",
          "Plessy v. Ferguson: $1896$",
        ],
      },
      quiz: [
        mc("Basics", "The Civil War began in", "April $1861$ at Fort Sumter", ["$1850$ at Gettysburg", "$1865$ at Appomattox", "$1877$ in Louisiana"], "Confederate forces fired on the fort."),
        mc("Basics", "Reconstruction refers to the period", "$1865$-$1877$", ["$1850$-$1861$", "$1877$-$1900$", "$1861$-$1865$"], "Rebuilding the South and defining freedom."),
        mc("Key ideas", "The $13$th Amendment", "abolished slavery", ["gave women the vote", "ended segregation", "created the Freedmen's Bureau"], "Ratified in $1865$."),
        mc("Key ideas", "The Emancipation Proclamation applied to", "areas in rebellion", ["all states", "only border states", "only the North"], "It did not end slavery everywhere."),
        mc("Worked examples", "Lee surrendered to Grant at", "Appomattox, April $9$, $1865$", ["Gettysburg, $1863$", "Fort Sumter, $1861$", "Vicksburg, $1863$"], "The effective end of the war."),
        mc("Worked examples", "The Dred Scott decision held that", "Congress could not ban slavery in the territories", ["slavery was illegal", "Black people were citizens", "states could secede"], "It made the crisis worse."),
        mc("Worked examples", "The Compromise of $1877$ ended", "federal enforcement of Reconstruction in the South", ["the Civil War", "slavery", "the Union army"], "Troops left the South.", true),
        mc("Theory and analysis", "Historians consider the fundamental cause of the war to be", "slavery and its expansion", ["tariffs only", "disagreements over railroads", "a dispute about the Mississippi River"], "Supported by the secessionists' own statements."),
        mc("Theory and analysis", "A main advantage of the North was", "more people, railroads and factories", ["better generals only", "more cotton", "a larger navy only"], "About $22$ million people vs $9$ million."),
        mc("Theory and analysis", "Black Codes were passed by", "Southern states after the war to limit freedom", ["Congress to protect freed people", "the Freedmen's Bureau", "Lincoln"], "They triggered Radical Reconstruction.", true),
        mc("Common mistakes", "Did the Emancipation Proclamation free all enslaved people immediately?", "No, it applied only to Confederate-held areas", ["Yes, everywhere", "Yes, in the border states", "It freed none"], "The $13$th Amendment finished the job."),
        mc("Common mistakes", "Calling \"states' rights\" the main cause overlooks that", "the right most at issue was holding enslaved people", ["states had no rights", "the Union had no army", "tariffs were not debated"], "The secessionists' statements are clear."),
        mc("Common mistakes", "Reconstruction should be remembered as", "a period of real gains that were later rolled back", ["a total failure with no gains", "a complete success", "a short war"], "Black men voted and held office.", true),
        mc("Quick reference", "The $14$th Amendment ($1868$) guaranteed", "citizenship and equal protection", ["the vote for women", "the end of slavery", "Prohibition"], "A basis for later civil rights law."),
        mc("Quick reference", "*Plessy v. Ferguson* ($1896$) allowed", "\"separate but equal\" segregation", ["integration", "women's suffrage", "the end of poll taxes"], "It supported Jim Crow."),
      ],
    },
  );

  // =========================== Diagrams ===========================
  const bfsLayers = (() => {
    const N = { A: [80, 115], B: [190, 60], C: [190, 170], D: [310, 115], E: [420, 115] };
    const edges = [["A", "B"], ["A", "C"], ["B", "D"], ["C", "D"], ["D", "E"]];
    const dist = { A: 0, B: 1, C: 1, D: 2, E: 3 };
    const cls = ["fg-fill-a", "fg-fill-b", "fg-fill-c", "fg-fill-d"];
    let inner = text(250, 20, "BFS from A: vertices by distance", label("fg-ta", "middle", 14));
    edges.forEach(([a, b]) => { inner += line(N[a][0], N[a][1], N[b][0], N[b][1], "fg-ink"); });
    Object.entries(N).forEach(([k, [x, y]]) => { inner += circle(x, y, 20, cls[dist[k]]) + text(x, y + 5, k, label("fg-t", "middle", 14)); });
    [0, 1, 2, 3].forEach((d) => { const x = [80, 190, 310, 420][d]; inner += text(x, 215, `distance ${d}`, label("fg-tm", "middle", 11)); });
    inner += text(250, 238, "Queue order: A, B, C, D, E (each layer before the next)", label("fg-t", "middle", 11));
    return FG.svg(inner, "A small graph with vertices A to E colored by their breadth-first distance from A, from zero to three", { w: 500, h: 250 });
  })();
  const dfsTimes = (() => {
    const N = { a: [250, 50], b: [140, 130], c: [360, 130], d: [250, 210] };
    const edges = [["a", "b"], ["a", "c"], ["b", "d"], ["c", "d"]];
    const times = { a: "1 / 8", b: "2 / 5", d: "3 / 4", c: "6 / 7" };
    let inner = text(250, 20, "DFS on a DAG: discovery / finish times", label("fg-ta", "middle", 14));
    edges.forEach(([u, v]) => { inner += arrow(N[u][0], N[u][1] + 20, N[v][0], N[v][1] - 22, "fg-ink"); });
    Object.entries(N).forEach(([k, [x, y]]) => { inner += circle(x, y, 20, "fg-fill-a") + text(x, y + 5, k, label("fg-t", "middle", 14)) + text(x + 34, y + 4, times[k], label("fg-tb", "start", 11)); });
    inner += text(250, 246, "Topological order = decreasing finish time: a (8), c (7), b (5), d (4)", label("fg-tc", "middle", 11));
    return FG.svg(inner, "A directed acyclic graph with vertices a, b, c, d labeled with depth-first discovery and finish times and the resulting topological order", { w: 500, h: 258 });
  })();
  FIGURES["graph-search-bfs-dfs"] = [
    { section: "Key ideas", caption: "BFS explores in layers: all vertices at distance 1, then distance 2, and so on.", svg: bfsLayers },
    { section: "Worked examples", caption: "DFS finish times give a topological order of a DAG: every edge points from earlier to later.", svg: dfsTimes },
  ];

  const fibTree = (() => {
    const nodes = [["F4", 250, 36, "fg-fill-a"], ["F3", 150, 90, "fg-fill-a"], ["F2", 350, 90, "fg-fill-b"], ["F2", 90, 150, "fg-fill-b"], ["F1", 210, 150, "fg-fill-c"], ["F1", 320, 150, "fg-fill-c"], ["F0", 390, 150, "fg-fill-d"], ["F1", 60, 208, "fg-fill-c"], ["F0", 120, 208, "fg-fill-d"]];
    const edges = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6], [3, 7], [3, 8]];
    let inner = text(250, 16, "Plain recursion recomputes the same values", label("fg-ta", "middle", 13));
    edges.forEach(([a, b]) => { inner += line(nodes[a][1], nodes[a][2] + 14, nodes[b][1], nodes[b][2] - 14, "fg-ink"); });
    nodes.forEach(([t, x, y, cls]) => { inner += rect(x - 20, y - 14, 40, 26, cls, 6) + text(x, y + 4, t, label("fg-t", "middle", 12)); });
    inner += text(250, 248, "F2 is computed twice, F1 three times, F0 twice (orange boxes repeat).", label("fg-t", "middle", 11)) + text(250, 266, "Storing each value once makes it linear: O(n) instead of exponential.", label("fg-tb", "middle", 11));
    return FG.svg(inner, "The recursion tree for Fibonacci of four, showing that Fibonacci of two and one are computed more than once", { w: 500, h: 278 });
  })();
  const gridPaths = (() => {
    const vals = [[1, 1, 1], [1, 2, 3], [1, 3, 6]];
    let inner = text(250, 22, "Counting right/down paths in a 3 × 3 grid", label("fg-ta", "middle", 14));
    vals.forEach((row, i) => row.forEach((v, j) => { inner += rect(60 + j * 70, 40 + i * 54, 62, 46, v === 6 ? "fg-fill-c" : "fg-fill-a", 8) + text(91 + j * 70, 70 + i * 54, String(v), label("fg-t", "middle", 18)); }));
    inner += text(330, 80, "P(i, j) = P(i−1, j) + P(i, j−1)", label("fg-tb", "start", 13)) + text(330, 106, "Each cell adds the cell above", label("fg-t", "start", 11)) + text(330, 122, "and the cell to its left.", label("fg-t", "start", 11)) + text(330, 160, "Answer: 6 paths to the corner.", label("fg-tc", "start", 12)) + text(330, 188, "Each of 9 cells is filled once.", label("fg-tm", "start", 11));
    return FG.svg(inner, "A three by three table of path counts, one one one, one two three, one three six, filled by adding the cell above and the cell to the left", { w: 520, h: 214 });
  })();
  FIGURES["dynamic-programming"] = [
    { section: "Key ideas", caption: "Overlapping subproblems: plain recursion recomputes F2, F1 and F0 many times.", svg: fibTree },
    { section: "Worked examples", caption: "A DP table: each cell is computed once from two earlier cells.", svg: gridPaths },
  ];

  const dfaEven = (() => {
    const stateAt = (x, y, name, accepting) => circle(x, y, 28, "fg-fill-a") + (accepting ? circle(x, y, 22, "fg-ink") : "") + text(x, y + 5, name, label("fg-t", "middle", 14));
    const loop = (x, y, lbl) => path(`M ${x - 12} ${y - 26} C ${x - 40} ${y - 70}, ${x + 40} ${y - 70}, ${x + 12} ${y - 26}`, "fg-ink") + poly([[x + 12, y - 26], [x + 18, y - 38], [x + 4, y - 36]], "fg-ink") + text(x, y - 66, lbl, label("fg-tb", "middle", 12));
    return FG.svg(
      text(250, 20, "DFA for an even number of 1s", label("fg-ta", "middle", 14)) +
      arrow(30, 130, 108, 130, "fg-ink") + text(52, 120, "start", label("fg-tm", "middle", 10)) +
      stateAt(140, 130, "E", true) + stateAt(360, 130, "O", false) + loop(140, 130, "0") + loop(360, 130, "0") +
      arrow(170, 118, 330, 118, "fg-b") + text(250, 108, "1", label("fg-tb", "middle", 13)) + arrow(330, 144, 170, 144, "fg-b") + text(250, 164, "1", label("fg-tb", "middle", 13)) +
      text(250, 215, "E = even number of 1s so far (accepting), O = odd.  A 1 flips the state; a 0 keeps it.", label("fg-t", "middle", 11)),
      "A two-state deterministic finite automaton with states E and O where reading a one switches state and reading a zero stays", { w: 500, h: 232 });
  })();
  const dfaMod3 = (() => {
    const X = { 0: 90, 1: 250, 2: 410 }, Y = 120;
    const st = (r) => circle(X[r], Y, 28, "fg-fill-a") + (r === 0 ? circle(X[r], Y, 22, "fg-ink") : "") + text(X[r], Y + 5, `r=${r}`, label("fg-t", "middle", 13));
    const loop = (x, lbl) => path(`M ${x - 12} ${Y - 26} C ${x - 40} ${Y - 70}, ${x + 40} ${Y - 70}, ${x + 12} ${Y - 26}`, "fg-ink") + poly([[x + 12, Y - 26], [x + 18, Y - 38], [x + 4, Y - 36]], "fg-ink") + text(x, Y - 66, lbl, label("fg-tb", "middle", 12));
    return FG.svg(
      text(250, 20, "DFA: binary numbers divisible by 3 (state = remainder)", label("fg-ta", "middle", 13)) +
      arrow(24, Y, 60, Y, "fg-ink") + st(0) + st(1) + st(2) + loop(X[0], "0") + loop(X[2], "1") +
      arrow(120, Y - 8, 220, Y - 8, "fg-b") + text(170, Y - 14, "1", label("fg-tb", "middle", 12)) + arrow(220, Y + 8, 120, Y + 8, "fg-c") + text(170, Y + 24, "1", label("fg-tc", "middle", 12)) +
      arrow(280, Y - 8, 380, Y - 8, "fg-b") + text(330, Y - 14, "0", label("fg-tb", "middle", 12)) + arrow(380, Y + 8, 280, Y + 8, "fg-c") + text(330, Y + 24, "0", label("fg-tc", "middle", 12)) +
      text(250, 205, "Reading bit b turns n into 2n + b, so the remainder becomes (2r + b) mod 3.", label("fg-t", "middle", 11)) + text(250, 224, "Accept if the final remainder is 0.", label("fg-tb", "middle", 11)),
      "A three-state automaton with states for remainders zero, one and two modulo three, with transitions given by two r plus b mod three", { w: 500, h: 238 });
  })();
  FIGURES["finite-automata"] = [
    { section: "Key ideas", caption: "A two-state machine that tracks whether the number of 1s read is even or odd.", svg: dfaEven },
    { section: "Worked examples", caption: "Three states, one per remainder, recognize the binary multiples of 3.", svg: dfaMod3 },
  ];

  const lgamma = (x) => {
    const c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5];
    let y = x, tmp = x + 5.5;
    tmp -= (x + 0.5) * Math.log(tmp);
    let ser = 1.000000000190015;
    for (let j = 0; j < 6; j++) { y += 1; ser += c[j] / y; }
    return -tmp + Math.log((2.5066282746310005 * ser) / x);
  };
  const tpdf = (t, v) => Math.exp(lgamma((v + 1) / 2) - lgamma(v / 2)) / Math.sqrt(v * Math.PI) * Math.pow(1 + (t * t) / v, -(v + 1) / 2);
  const npdf = (t) => Math.exp(-0.5 * t * t) / Math.sqrt(2 * Math.PI);
  const tShapes = (() => {
    const c = chart({ x: [-4.5, 4.5], y: [0, 0.45], pad: { l: 40, r: 16, t: 24, b: 36 } });
    return c.wrap(c.axes({ xlabel: "t", origin: false, xticks: [[-4], [-2], [0], [2], [4]], yticks: [] }) + c.curve((t) => npdf(t), "fg-d", { from: -4.5, to: 4.5 }) + c.curve((t) => tpdf(t, 2), "fg-b", { from: -4.5, to: 4.5 }) + c.curve((t) => tpdf(t, 10), "fg-a", { from: -4.5, to: 4.5 }) +
      c.text(1.3, 0.42, "purple: normal", label("fg-t", "start", 12)) + c.text(1.3, 0.37, "blue: t with 10 d.f.", label("fg-ta", "start", 12)) + c.text(1.3, 0.32, "orange: t with 2 d.f. (heavy tails)", label("fg-tb", "start", 12)),
      "The t distribution with two and ten degrees of freedom next to the standard normal curve, with heavier tails for fewer degrees of freedom");
  })();
  const tReject = (() => {
    const c = chart({ x: [-5, 5], y: [0, 0.4], pad: { l: 40, r: 16, t: 24, b: 40 } });
    const f = (t) => tpdf(t, 4);
    return c.wrap(c.axes({ xlabel: "t (4 degrees of freedom)", origin: false, xticks: [[-2.776, "−2.776"], [0], [2.776, "2.776"], [4.24, "4.24"]], yticks: [] }) + c.area(f, -5, -2.776, "fg-fill-b") + c.area(f, 2.776, 5, "fg-fill-b") + c.curve(f, "fg-a", { from: -5, to: 5 }) + c.line(4.24, 0, 4.24, 0.05, "fg-c") + c.point(4.24, 0.0) +
      c.text(-0.9, 0.34, "middle 95%", label("fg-ta", "start", 12)) + c.text(-4.8, 0.11, "reject", label("fg-tb", "start", 11)) + c.text(3.0, 0.11, "reject", label("fg-tb", "start", 11)) + c.text(2.3, 0.2, "our t = 4.24", label("fg-tc", "start", 11)),
      "The t distribution with four degrees of freedom with the rejection regions beyond plus and minus 2.776 shaded, and the observed value 4.24 lying inside the rejection region");
  })();
  FIGURES["t-tests"] = [
    { section: "Key ideas", caption: "With fewer degrees of freedom the t curve has heavier tails than the normal curve.", svg: tShapes },
    { section: "Worked examples", caption: "A two-sided 5% test with 4 degrees of freedom rejects beyond ±2.776; t = 4.24 falls in the rejection region.", svg: tReject },
  ];

  const indiff = (() => {
    const c = chart({ x: [0, 22], y: [0, 12], pad: { l: 44, r: 16, t: 24, b: 40 } });
    return c.wrap(c.axes({ xlabel: "good x", ylabel: "good y", origin: false, xticks: [[5], [10], [15], [20]], yticks: [[5], [10]] }) + c.curve((x) => 20 / x, "fg-d", { from: 1.8, to: 21 }) + c.curve((x) => 50 / x, "fg-a", { from: 4.2, to: 21 }) + c.curve((x) => 90 / x, "fg-d", { from: 7.7, to: 21 }) + c.line(0, 10, 20, 0, "fg-b") + c.point(10, 5) +
      c.text(10.6, 5.7, "optimum (10, 5)", label("fg-ta", "start", 12)) + c.text(11, 10.4, "budget line: 5x + 10y = 100", label("fg-tb", "start", 11)) + c.text(16, 3.8, "U = 50", label("fg-ta", "start", 11)) + c.text(4, 9.2, "tangent: MRS = p_x / p_y = ½", label("fg-tm", "start", 10)),
      "Indifference curves for utility xy with the budget line five x plus ten y equals one hundred touching the middle curve at the point ten, five");
  })();
  const demandCurve = (() => {
    const c = chart({ x: [0, 26], y: [0, 11], pad: { l: 44, r: 16, t: 24, b: 40 } });
    return c.wrap(c.axes({ xlabel: "quantity of x demanded", ylabel: "price p_x", origin: false, xticks: [[5], [10], [20]], yticks: [[5], [10]] }) + c.curve((q) => 50 / q, "fg-a", { from: 4.6, to: 25 }) + c.point(10, 5) + c.point(5, 10) +
      c.text(10.4, 5.6, "p = 5: x = 10", label("fg-tb", "start", 11)) + c.text(5.3, 10.4, "p = 10: x = 5", label("fg-tb", "start", 11)) + c.text(13, 8.5, "x* = m / (2 p_x) with m = 100", label("fg-ta", "start", 11)),
      "The demand curve for good x derived from the consumer's optimum, quantity equal to fifty over the price, passing through the points ten, five and five, ten");
  })();
  FIGURES["consumer-choice"] = [
    { section: "Key ideas", caption: "The consumer chooses the affordable bundle on the highest indifference curve: tangency with the budget line.", svg: indiff },
    { section: "Worked examples", caption: "Recording the best quantity as the price changes traces out the demand curve.", svg: demandCurve },
  ];

  const warTimeline = (() => {
    const items = [[1820, "Missouri Compromise"], [1850, "Compromise of 1850"], [1857, "Dred Scott decision"], [1861, "Fort Sumter"], [1863, "Emancipation Proclamation"], [1865, "Appomattox, 13th Amendment"], [1868, "14th Amendment"], [1870, "15th Amendment"], [1877, "End of Reconstruction"]];
    let inner = text(280, 18, "Key events (evenly spaced, not to scale)", label("fg-ta", "middle", 13)) + line(30, 130, 530, 130, "fg-ink");
    items.forEach(([yr, t], i) => {
      const x = 56 + i * 56, up = i % 2 === 0, ty = up ? 80 : 180;
      inner += circle(x, 130, 5, up ? "fg-dot" : "fg-dot") + line(x, 130, x, up ? 92 : 168, "fg-grid") + text(x, up ? 72 : 190, `${yr}`, label("fg-ta", "middle", 12)) + text(x, up ? 56 : 206, t, label("fg-t", "middle", 9));
    });
    inner += rect(56 + 3 * 56, 131, 2 * 56, 5, "fg-solid-b", 0) + rect(56 + 5 * 56, 131, 3 * 56, 5, "fg-solid-c", 0) + text(56 + 4 * 56, 150, "war 1861-65", label("fg-tb", "middle", 10)) + text(56 + 6.5 * 56, 150, "Reconstruction 1865-77", label("fg-tc", "middle", 10));
    return FG.svg(inner, "A timeline of key events from the Missouri Compromise of 1820 to the end of Reconstruction in 1877, marking the Civil War years and Reconstruction years", { w: 560, h: 224 });
  })();
  const resources = (() => {
    const c = chart({ x: [0, 7.4], y: [0, 112], pad: { l: 52, r: 16, t: 28, b: 52 } });
    return c.wrap(c.axes({ ylabel: "share of the nation's total (%)", origin: false, yticks: [[25], [50], [75], [100]] }) +
      c.rect(0.4, 0, 1.4, 71, "fg-fill-a") + c.rect(1.4, 0, 2.4, 29, "fg-fill-b") + c.rect(2.8, 0, 3.8, 70, "fg-fill-a") + c.rect(3.8, 0, 4.8, 30, "fg-fill-b") + c.rect(5.2, 0, 6.2, 90, "fg-fill-a") + c.rect(6.2, 0, 7.2, 10, "fg-fill-b") +
      c.text(1.1, -9, "population", label("fg-tm", "middle", 11)) + c.text(4.1, -9, "railroad miles", label("fg-tm", "middle", 11)) + c.text(6.2, -9, "manufacturing", label("fg-tm", "middle", 11)) +
      c.text(0.9, 76, "≈71", label("fg-ta", "middle", 11)) + c.text(1.9, 34, "≈29", label("fg-tb", "middle", 11)) + c.text(3.3, 75, "≈70", label("fg-ta", "middle", 11)) + c.text(4.3, 35, "≈30", label("fg-tb", "middle", 11)) + c.text(5.7, 95, "≈90", label("fg-ta", "middle", 11)) + c.text(6.7, 15, "≈10", label("fg-tb", "middle", 11)) +
      c.text(7.3, 106, "blue: Union; orange: Confederacy", label("fg-t", "end", 11)),
      "Bars comparing the Union and the Confederacy in about 1860: roughly seventy one percent of the population, seventy percent of railroad miles and ninety percent of manufacturing were in the Union");
  })();
  FIGURES["civil-war-reconstruction"] = [
    { section: "Key ideas", caption: "From the compromises over slavery's expansion to the end of Reconstruction in 1877.", svg: warTimeline },
    { section: "Worked examples", caption: "The Union had large advantages in people, railroads and factories (approximate shares, about 1860).", svg: resources },
  ];
})();
