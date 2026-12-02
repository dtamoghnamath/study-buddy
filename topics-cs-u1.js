// Built-in topics (Computer Science, undergraduate, batch 1: algorithms): greedy algorithms,
// divide and conquer.
(() => {
  const { text, line, rect, circle } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const python = (...lines) => "```python\n" + lines.join("\n") + "\n```";

  TOPICS.push(
    {
      id: "greedy-algorithms-exchange-argument",
      subject: "Computer Science",
      stage: "Undergraduate",
      title: "Greedy Algorithms: Activity Selection, Knapsack and Huffman Codes",
      keywords: ["greedy algorithm", "greedy choice property", "exchange argument proof", "activity selection earliest finish time", "fractional knapsack by value per weight", "huffman coding tree", "coin change greedy counterexample", "kruskal minimum spanning tree greedy", "interval scheduling", "greedy stays ahead", "huffman coding", "how does huffman coding work", "what is huffman coding", "what is the knapsack problem", "how do greedy algorithms work"],
      intro: [
        "A **greedy algorithm** builds a solution one step at a time and, at each step, makes the choice that looks best **right now**, never reconsidering it. Greedy algorithms are usually simple and fast, but for many problems they are **wrong**, so the real work is deciding when a greedy rule is correct and proving it.",
        "Greedy works when a problem has two properties. The **greedy-choice property** says some optimal solution contains the greedy first choice. **Optimal substructure** says that after making that choice, what remains is a smaller problem of the same kind, whose optimal solution combines with the choice to give an optimal solution overall.",
        "Famous greedy algorithms include activity selection, fractional knapsack, Huffman coding, Dijkstra's shortest paths and the minimum spanning tree algorithms of Kruskal and Prim.",
      ],
      key: [
        "**Activity selection (interval scheduling):** to schedule the maximum number of non-overlapping activities, repeatedly pick the activity that **finishes earliest** among those compatible with what has been chosen. Time $O(n\\log n)$ (sorting).",
        "**Fractional knapsack:** items may be split; take items in decreasing order of **value per unit weight** until the bag is full. Optimal. For the $0/1$ knapsack (take or leave whole items) the same rule can fail.",
        "**Huffman coding:** build a prefix code by repeatedly merging the two **least frequent** symbols; frequent symbols get short codes. It produces an optimal prefix code.",
        "**Kruskal's algorithm:** sort edges by weight and add each edge that does not create a cycle. It builds a minimum spanning tree.",
        "**Coin change:** taking the largest coin first is optimal for some coin systems (such as US coins) but not all: with coins $\\{1,3,4\\}$ and amount $6$, greedy gives $4+1+1$ ($3$ coins) while $3+3$ uses $2$.",
        "**Proof tools:** an **exchange argument** (show any optimal solution can be changed step by step into the greedy one without getting worse) or **greedy stays ahead** (show the greedy partial solution is never behind any other).",
      ],
      theory: [
        "**Why greed can fail.** A locally best choice can block better global options. In the $0/1$ knapsack the highest value per weight item may leave the bag with wasted space that no remaining item fits. Problems like this need **dynamic programming**, which considers choices systematically instead of committing.",
        "**Matroids.** Many greedy-optimal problems (such as spanning trees) share an abstract structure called a **matroid**. For problems with this structure, the greedy method that picks elements in weight order and keeps them when the set stays independent is always optimal.",
        "**Cut property for spanning trees.** For any way of splitting the vertices into two groups, the lightest edge crossing between them belongs to some minimum spanning tree (if edge weights are distinct, to every one). Kruskal's and Prim's algorithms are both repeated applications of this fact.",
        "**Greedy as an approximation.** When the exact problem is too hard (NP-hard), a greedy rule can still give a guaranteed-quality answer. For example the greedy algorithm for set cover is within a factor of about $\\ln n$ of optimal.",
      ],
      proofs: [
        "**Activity selection is optimal (exchange argument).** Let the activities be sorted by finish time and let $g$ be the one that finishes first. Take any optimal schedule $O$ and let $a$ be its first activity. Since $g$ finishes no later than $a$, replacing $a$ by $g$ in $O$ creates no conflicts with the rest (they all start after $a$ finishes, hence after $g$ finishes), and the schedule has the same size. So some optimal schedule begins with $g$. After choosing $g$, the remaining compatible activities form a smaller instance, and induction finishes the proof.",
        "**A worked example.** The activities (start, finish) $(1,4),(3,5),(0,6),(5,7),(3,9),(5,9),(6,10),(8,11),(8,12),(2,14),(12,16)$ sorted by finish time: pick $(1,4)$; the activities $(3,5)$ and $(0,6)$ start before $4$ and conflict with it, so the next compatible one in finish order is $(5,7)$; then $(8,11)$; then $(12,16)$. The schedule $(1,4),(5,7),(8,11),(12,16)$ has $4$ activities, which is the maximum.\n" + python("def select(acts):", "    chosen, last_end = [], float('-inf')", "    for s, f in sorted(acts, key=lambda a: a[1]):", "        if s >= last_end:", "            chosen.append((s, f))", "            last_end = f", "    return chosen"),
        "**Greedy fails for some coin systems.** With coins $\\{1,3,4\\}$ and amount $6$, greedy takes $4$, then $1$, then $1$: three coins. The optimum is $3+3$, two coins. Greedy is correct for the US system $\\{1,5,10,25\\}$ (amount $63$: $25+25+10+1+1+1$, six coins, which is optimal), but that needs its own proof, since the exchange argument does not hold in general.",
        "**Fractional knapsack is optimal.** Suppose item values and weights are such that value per weight is decreasing: $v_1/w_1\\geq v_2/w_2\\geq\\dots$. If an optimal solution takes less of item $1$ than possible while taking some of an item $j$ with a lower ratio, move a small weight $\\delta$ from $j$ to $1$: the value changes by $\\delta(v_1/w_1-v_j/w_j)\\geq0$. Repeating this changes any optimal solution into the greedy one without losing value.",
        "**The $0/1$ knapsack counterexample.** Items (weight, value): $(10,60),(20,100),(30,120)$ and capacity $50$. The ratios are $6,5,4$. Fractional greedy takes items $1$ and $2$ and $\\frac{20}{30}$ of item $3$, for value $60+100+80=240$. For the $0/1$ version, greedy takes items $1$ and $2$ (value $160$) and has no room for item $3$, but the optimum takes items $2$ and $3$, with value $220$.",
        "**Huffman coding.** With symbol frequencies $a{:}45$, $b{:}13$, $c{:}12$, $d{:}16$, $e{:}9$, $f{:}5$ (per $100$), the merges are $f+e=14$, $c+b=25$, $14+d=30$, $25+30=55$, $45+55=100$. The codes are $a=0$, $c=100$, $b=101$, $d=111$, $f=1100$, $e=1101$. The expected length is $45\\cdot1+13\\cdot3+12\\cdot3+16\\cdot3+9\\cdot4+5\\cdot4=224$ bits per $100$ symbols, $2.24$ bits per symbol, compared with $3$ bits for a fixed-length code. The optimality proof shows that the two least frequent symbols can be assumed to be siblings at the deepest level.",
        "**Kruskal on a small graph.** Edges $AB{:}1$, $BC{:}2$, $CE{:}2$, $AC{:}3$, $CD{:}4$, $BD{:}5$, $DE{:}6$. Sorted by weight, Kruskal takes $AB$, $BC$, $CE$, rejects $AC$ (it would make the cycle $A,B,C$), takes $CD$, and then has $4$ edges for $5$ vertices. The tree has weight $1+2+2+4=9$. With a union-find structure the cost is $O(m\\log m)$, dominated by the sort.",
      ],
      example: [
        "**Scheduling lectures in one room.** Given requests with start and finish times, choosing by earliest finish time maximizes the number of lectures. Choosing by earliest start or by shortest duration can fail.",
        "**Compressing text.** A file where `e` appears $12\\%$ of the time and `z` $0.1\\%$ is compressed by giving `e` a short code and `z` a long one: Huffman coding does this automatically, and it is one stage of formats like ZIP and JPEG.",
        "**Cabling a campus.** Connecting buildings with the least total cable is a minimum spanning tree, and Kruskal's algorithm solves it directly.",
      ],
      mistakes: [
        "Assuming a plausible greedy rule is correct without proof or a counterexample. Test it on small cases first.",
        "Choosing the wrong greedy criterion: for activity selection, earliest **start** or **shortest** activity are not optimal.",
        "Using the fractional knapsack greedy rule on the $0/1$ knapsack.",
        "Forgetting the sort in the running time: greedy algorithms are often $O(n\\log n)$ because they sort first.",
        "Applying the largest-coin-first rule to coin systems it does not suit.",
      ],
      formulas: [
        "activity selection: sort by finish time, take each compatible activity; $O(n\\log n)$",
        "fractional knapsack: sort by $v/w$ descending; $O(n\\log n)$",
        "Huffman: merge the two smallest weights $n-1$ times; $O(n\\log n)$ with a heap",
        "Kruskal: sort edges, add if no cycle; $O(m\\log m)$",
        "average code length $=\\sum p_i\\cdot\\text{length}_i$",
      ],
      deep: {
        intro: [
          "**Greedy stays ahead.** A second proof style shows that after $k$ steps the greedy partial solution is at least as good as any other solution's first $k$ steps by some measure. For interval scheduling, the greedy $k$th activity finishes no later than the $k$th activity of any other schedule, so greedy can fit as many.",
          "**Dijkstra's algorithm.** For non-negative edge weights, repeatedly finalize the closest unreached vertex. It is greedy: the nearest vertex's tentative distance cannot be improved, since any path through an unvisited vertex is at least as long.",
          "**Scheduling to minimize lateness.** For jobs with processing times and deadlines, sorting by **earliest deadline first** minimizes the maximum lateness, shown by an exchange argument on adjacent out-of-order jobs.",
        ],
        key: [
          "**Greedy stays ahead:** the greedy partial solution is never behind.",
          "**Dijkstra:** finalize the nearest unreached vertex; needs non-negative weights.",
          "**Earliest deadline first:** minimizes the maximum lateness.",
        ],
        example: [
          "**Earliest deadline first.** Jobs $(\\text{time},\\text{deadline})=(2,3),(1,2),(3,8)$. Ordered by deadline: $(1,2)$ finishes at $1$, $(2,3)$ at $3$, $(3,8)$ at $6$: all on time. Order $(3,8),(2,3),(1,2)$ finishes at $3,5,6$ with lateness $2,4$.",
          "**Dijkstra needs non-negative weights.** With a negative edge a vertex's distance could still decrease after being finalized, so the greedy step fails and Bellman-Ford is needed.",
          "**Set cover.** Repeatedly choosing the set that covers the most uncovered elements gives a cover at most about $\\ln n$ times the optimal size, and no polynomial algorithm can do much better unless P equals NP.",
        ],
        mistakes: [
          "Using Dijkstra's algorithm on graphs with negative edge weights.",
          "Proving optimality of a greedy rule by showing it works on a few examples.",
          "Believing a greedy approximation guarantee implies the answer is close to optimal for every instance.",
        ],
        formulas: [
          "earliest deadline first minimizes maximum lateness",
          "greedy set cover: ratio $\\leq H_n\\approx\\ln n+0.58$",
          "Dijkstra: $O((V+E)\\log V)$ with a heap",
        ],
      },
      quiz: [
        mc("Basics", "A greedy algorithm", "makes the locally best choice at each step without reconsidering it", ["tries every possibility", "always gives an approximate answer", "uses recursion only"], "It commits to each choice."),
        mc("Basics", "In activity selection, which rule is optimal?", "pick the compatible activity that finishes earliest", ["pick the one that starts earliest", "pick the shortest one", "pick the longest one"], "It leaves the most room for the rest."),
        mc("Key ideas", "Greedy needs which two properties to be correct?", "the greedy-choice property and optimal substructure", ["sorting and hashing", "recursion and memoization", "randomness and averaging"], "Both are needed for the proof."),
        mc("Key ideas", "The fractional knapsack is solved optimally by taking items in order of", "decreasing value per unit weight", ["decreasing value", "increasing weight", "random order"], "The ratio decides."),
        mc("Worked examples", "With coins $\\{1,3,4\\}$ and amount $6$, greedy uses", "$3$ coins, but $2$ suffice", ["$2$ coins, which is optimal", "$1$ coin", "$6$ coins"], "$4+1+1$ versus $3+3$."),
        mc("Worked examples", "The Huffman average code length for frequencies $45,13,12,16,9,5$ (percent) is", "$2.24$ bits per symbol", ["$3$ bits", "$1.5$ bits", "$4$ bits"], "$224/100$."),
        mc("Worked examples", "For the $0/1$ knapsack with items $(10,60),(20,100),(30,120)$ and capacity $50$, the optimum value is", "$220$", ["$160$", "$240$", "$280$"], "Take items $2$ and $3$.", true),
        mc("Theory and proofs", "An exchange argument shows that", "an optimal solution can be changed into the greedy one without getting worse", ["greedy is always fastest", "every solution is optimal", "the problem has no solution"], "Step by step, with no loss."),
        mc("Theory and proofs", "The cut property says the lightest edge across any cut", "belongs to some minimum spanning tree", ["is never in the tree", "forms a cycle", "has weight zero"], "Kruskal's and Prim's rely on it."),
        mc("Theory and proofs", "The running time of the activity selection algorithm is dominated by", "sorting, $O(n\\log n)$", ["the selection loop, $O(n^2)$", "recursion", "hashing"], "The selection pass is linear.", true),
        mc("Common mistakes", "Using the fractional-knapsack rule for the $0/1$ knapsack", "can give a non-optimal answer", ["always works", "is faster and exact", "is impossible to implement"], "The $160$ versus $220$ example."),
        mc("Common mistakes", "Choosing the activity with the earliest start time", "is not optimal for activity selection", ["is optimal", "is the same as earliest finish", "always picks the shortest"], "A long early activity can block many."),
        mc("Common mistakes", "To show that a greedy rule is wrong, it is enough to", "give one counterexample", ["test it on three examples", "show it is fast", "prove it is recursive"], "One failure suffices.", true),
        mc("Quick reference", "Kruskal's algorithm adds an edge when it", "does not create a cycle", ["is the heaviest", "touches vertex $A$", "is the longest"], "Union-find tests this."),
        mc("Quick reference", "Huffman coding repeatedly merges", "the two least frequent symbols or subtrees", ["the two most frequent", "any two at random", "the first and last"], "Rare symbols end up deepest."),
      ],
    },
    {
      id: "divide-and-conquer-recurrences-master-theorem",
      subject: "Computer Science",
      stage: "Undergraduate",
      title: "Divide and Conquer: Recurrences and the Master Theorem",
      keywords: ["divide and conquer algorithm design", "recurrence relation for running time", "master theorem for recurrences", "recursion tree method", "karatsuba fast multiplication", "strassen matrix multiplication", "counting inversions with merge sort", "merge sort recurrence 2t of n over 2", "maximum subarray divide and conquer", "quickselect and median finding", "master theorem", "explain the master theorem", "what is the master theorem", "what is divide and conquer", "how does divide and conquer work", "how to solve a recurrence"],
      intro: [
        "**Divide and conquer** solves a problem in three steps: **divide** it into smaller subproblems of the same kind, **conquer** them recursively, and **combine** their answers. Merge sort, quicksort, binary search, fast integer multiplication and the fast Fourier transform all fit this pattern.",
        "The running time of such an algorithm satisfies a **recurrence** such as $T(n)=2T(n/2)+n$: two subproblems of half the size plus linear work to divide and combine. Solving recurrences, by the recursion-tree method, substitution or the **master theorem**, is the main analysis tool.",
        "Divide and conquer is not just for speed. It also gives clean proofs of correctness by induction, and its structure suits parallel computers, since the subproblems are independent.",
      ],
      key: [
        "**General recurrence:** $T(n)=aT(n/b)+f(n)$, where $a\\geq1$ subproblems each of size $n/b$, and $f(n)$ is the cost of dividing and combining.",
        "**Master theorem.** Compare $f(n)$ with $n^{\\log_ba}$. If $f(n)=O(n^{\\log_ba-\\varepsilon})$ then $T(n)=\\Theta(n^{\\log_ba})$. If $f(n)=\\Theta(n^{\\log_ba})$ then $T(n)=\\Theta(n^{\\log_ba}\\log n)$. If $f(n)=\\Omega(n^{\\log_ba+\\varepsilon})$ and $af(n/b)\\leq cf(n)$ for some $c<1$, then $T(n)=\\Theta(f(n))$.",
        "**Examples:** merge sort $T(n)=2T(n/2)+n$ gives $\\Theta(n\\log n)$; binary search $T(n)=T(n/2)+1$ gives $\\Theta(\\log n)$; Karatsuba multiplication $T(n)=3T(n/2)+n$ gives $\\Theta(n^{\\log_23})\\approx n^{1.585}$; Strassen $T(n)=7T(n/2)+n^2$ gives $\\Theta(n^{\\log_27})\\approx n^{2.807}$.",
        "**Recursion tree method:** draw the tree of calls, sum the work at each level, then sum over levels. Merge sort has $\\log_2n+1$ levels, each costing $n$.",
        "**Karatsuba's trick:** to multiply two $n$-digit numbers with three half-size multiplications instead of four, use $ad+bc=(a+b)(c+d)-ac-bd$.",
        "**Counting inversions:** the number of pairs out of order in a list can be counted during merge sort in $O(n\\log n)$ instead of $O(n^2)$.",
      ],
      theory: [
        "**Why the three cases.** The recursion tree has $\\log_bn$ levels, and level $i$ has $a^i$ subproblems of size $n/b^i$. If the work per level **grows** toward the leaves (the first case), the leaves dominate and the total is the number of leaves, $n^{\\log_ba}$. If it is the **same** on each level (second case), the total is that amount times the number of levels. If it **shrinks** going down (third case), the root dominates.",
        "**Correctness by induction.** To prove a divide-and-conquer algorithm correct, assume (strong induction) that it is correct on smaller inputs, and show the combine step produces a correct answer for the whole. For merge sort, the induction hypothesis says both halves come back sorted, and the merge of two sorted lists is sorted.",
        "**When divide and conquer does not help.** If the subproblems overlap heavily (Fibonacci by plain recursion recomputes the same values), the tree is exponential, and **dynamic programming** is the right tool. Divide and conquer fits when subproblems are independent.",
        "**Practice versus theory.** Asymptotically faster algorithms are not always faster in practice. Karatsuba beats schoolbook multiplication only above a threshold of tens to hundreds of digits, and Strassen's method has larger constants and worse numerical stability, so libraries switch to the simple method for small subproblems.",
      ],
      proofs: [
        "**Merge sort recurrence.** For $n$ a power of $2$, with $T(1)=0$ and $T(n)=2T(n/2)+n$: unrolling gives $T(n)=n+2\\cdot\\frac n2+4\\cdot\\frac n4+\\dots$, which is $n$ per level for $\\log_2n$ levels, so $T(n)=n\\log_2n$ exactly. Check with $n=8$: $T(2)=2$, $T(4)=2\\cdot2+4=8$, $T(8)=2\\cdot8+8=24=8\\cdot3$ ✓.",
        "**Verifying by induction (substitution).** Claim $T(n)=n\\log_2n$. Base: $T(1)=0=1\\cdot0$. Step: if $T(n/2)=\\frac n2\\log_2\\frac n2=\\frac n2(\\log_2n-1)$, then $T(n)=2\\cdot\\frac n2(\\log_2n-1)+n=n\\log_2n-n+n=n\\log_2n$ ✓.",
        "**Master theorem applied.** (1) $T(n)=4T(n/2)+n$: $\\log_24=2$ and $f(n)=n=O(n^{2-1})$, case $1$, so $\\Theta(n^2)$. (2) $T(n)=2T(n/2)+n$: $\\log_22=1$ and $f(n)=\\Theta(n)$, case $2$, so $\\Theta(n\\log n)$. (3) $T(n)=T(n/2)+n$: $\\log_21=0$, and $f(n)=n=\\Omega(n^{0+1})$ with $f(n/2)=\\frac12f(n)$, case $3$, so $\\Theta(n)$. (4) $T(n)=3T(n/2)+n$: $\\log_23=1.585$, case $1$, so $\\Theta(n^{1.585})$.",
        "**Karatsuba on a small example.** To multiply $12\\times34$: split $12=1\\cdot10+2$ and $34=3\\cdot10+4$, so $a=1,b=2,c=3,d=4$. Compute $ac=3$, $bd=8$ and $(a+b)(c+d)=3\\cdot7=21$. Then $ad+bc=21-3-8=10$ and the product is $ac\\cdot100+(ad+bc)\\cdot10+bd=300+100+8=408$ ✓. Only three multiplications of small numbers were needed.",
        "**Karatsuba's saving.** For $n=2^{10}=1024$ digits, schoolbook multiplication needs about $n^2=1{,}048{,}576$ digit multiplications, while Karatsuba's recurrence unrolls to $3^{10}=59{,}049$, about $18$ times fewer. The gap grows with $n$ because the exponent $\\log_23\\approx1.585$ is below $2$.",
        "**Counting inversions.** An inversion is a pair $i<j$ with $a_i>a_j$. During merge sort's merge step, whenever an element of the right half is placed before the remaining $k$ elements of the left half, those $k$ pairs are inversions. For $[2,4,1,3,5]$ the count is $3$ (the pairs $(2,1),(4,1),(4,3)$) and for the reversed list $[5,4,3,2,1]$ it is $10=\\frac{5\\cdot4}{2}$, found in $O(n\\log n)$.\n" + python("def sort_count(a):", "    if len(a) <= 1:", "        return a, 0", "    mid = len(a) // 2", "    left, x = sort_count(a[:mid])", "    right, y = sort_count(a[mid:])", "    merged, z, i, j = [], 0, 0, 0", "    while i < len(left) and j < len(right):", "        if left[i] <= right[j]:", "            merged.append(left[i]); i += 1", "        else:", "            merged.append(right[j]); j += 1", "            z += len(left) - i", "    merged += left[i:] + right[j:]", "    return merged, x + y + z"),
        "**Maximum subarray.** Splitting the array in half, the best subarray lies entirely in the left half, entirely in the right half, or **crosses the middle**; the crossing case is found in linear time by extending outward from the middle. This gives $T(n)=2T(n/2)+O(n)=O(n\\log n)$. (A linear-time scan exists too: for $[-2,1,-3,4,-1,2,1,-5,4]$ the answer is $6$, the sum of $4,-1,2,1$.)",
      ],
      example: [
        "**Binary search.** Each step halves the range, $T(n)=T(n/2)+O(1)$, which is $\\Theta(\\log n)$: about $20$ comparisons for $10^6$ items.",
        "**Fast Fourier transform.** The FFT splits a polynomial into even and odd parts and recurses, giving $T(n)=2T(n/2)+O(n)=O(n\\log n)$ for work that would take $O(n^2)$ directly. It underlies audio and image processing and fast polynomial multiplication.",
        "**Quickselect.** To find the median, partition around a pivot as in quicksort and recurse into only **one** side, giving expected $O(n)$ time instead of the $O(n\\log n)$ of sorting everything.",
      ],
      mistakes: [
        "Forgetting the cost of the divide and combine steps when writing the recurrence.",
        "Applying the master theorem when $f(n)$ falls between the cases (for example $f(n)=n\\log n$ with $a=b=2$), or when the subproblems have unequal sizes.",
        "Comparing $f(n)$ with $n^{\\log_ba}$ using the wrong logarithm base or confusing $a$ and $b$.",
        "Using divide and conquer on problems with overlapping subproblems, where the recursion recomputes the same work.",
        "Ignoring the base case, so the recursion never ends.",
      ],
      formulas: [
        "$T(n)=aT(n/b)+f(n)$; compare $f(n)$ with $n^{\\log_ba}$",
        "merge sort: $T(n)=2T(n/2)+n=\\Theta(n\\log n)$",
        "binary search: $T(n)=T(n/2)+1=\\Theta(\\log n)$",
        "Karatsuba: $T(n)=3T(n/2)+n=\\Theta(n^{\\log_23})$, $\\log_23\\approx1.585$",
        "Strassen: $T(n)=7T(n/2)+n^2=\\Theta(n^{\\log_27})$, $\\log_27\\approx2.807$",
      ],
      deep: {
        intro: [
          "**Akra-Bazzi.** A generalization of the master theorem handles unequal subproblem sizes, as in $T(n)=T(n/3)+T(2n/3)+n$, which solves to $\\Theta(n\\log n)$.",
          "**Closest pair of points.** Sort the points by $x$, split in half, find the closest pair in each half, then check only the narrow strip around the dividing line, where each point needs to be compared with a constant number of neighbors. The result is $O(n\\log n)$, instead of the $O(n^2)$ of checking all pairs.",
          "**Parallelism and cache.** The independent subproblems of a divide-and-conquer algorithm can run on different processors, and the recursion naturally fits data into the cache at some level (cache-oblivious algorithms).",
        ],
        key: [
          "**Akra-Bazzi:** handles subproblems of different sizes.",
          "**Closest pair:** divide by $x$, check a strip: $O(n\\log n)$.",
          "**Parallel:** independent subproblems run concurrently.",
        ],
        example: [
          "**Unequal split.** $T(n)=T(n/3)+T(2n/3)+n$: every level of the tree costs at most $n$ and the depth is $\\log_{3/2}n$, so $T(n)=O(n\\log n)$.",
          "**Strassen in numbers.** For $1024\\times1024$ matrices, standard multiplication uses $1024^3\\approx10^9$ multiplications and Strassen's $7^{10}\\approx2.8\\times10^8$, roughly $3.8$ times fewer, with more additions.",
          "**Threshold.** Real implementations stop recursing at a small size (say $32$ elements) and use insertion sort or schoolbook multiplication there, because it is faster for small inputs.",
        ],
        mistakes: [
          "Using the master theorem on an unequal split instead of the recursion tree or Akra-Bazzi.",
          "Assuming an asymptotically faster algorithm is faster at every input size.",
          "Forgetting that matrix algorithms such as Strassen can lose numerical accuracy.",
        ],
        formulas: [
          "$T(n)=T(n/3)+T(2n/3)+n=\\Theta(n\\log n)$",
          "closest pair: $T(n)=2T(n/2)+O(n)=O(n\\log n)$",
          "Strassen on $n=2^{10}$: $7^{10}$ versus $8^{10}$ multiplications",
        ],
      },
      quiz: [
        mc("Basics", "The three steps of divide and conquer are", "divide, conquer and combine", ["sort, search and store", "read, write and print", "guess, check and repeat"], "Split, solve recursively, merge."),
        mc("Basics", "Which recurrence describes merge sort?", "$T(n)=2T(n/2)+n$", ["$T(n)=T(n-1)+n$", "$T(n)=T(n/2)+1$", "$T(n)=3T(n/2)+n$"], "Two halves plus a linear merge."),
        mc("Key ideas", "By the master theorem, $T(n)=2T(n/2)+n$ is", "$\\Theta(n\\log n)$", ["$\\Theta(n)$", "$\\Theta(n^2)$", "$\\Theta(\\log n)$"], "Case $2$: $f(n)=n^{\\log_22}$."),
        mc("Key ideas", "Karatsuba multiplies two $n$-digit numbers in about", "$n^{1.585}$ steps", ["$n^2$ steps", "$n\\log n$ steps", "$n$ steps"], "$\\log_23$."),
        mc("Worked examples", "In Karatsuba's example $12\\times34$, the value of $ad+bc$ is", "$10$", ["$21$", "$3$", "$8$"], "$21-3-8$."),
        mc("Worked examples", "The number of inversions in $[5,4,3,2,1]$ is", "$10$", ["$5$", "$4$", "$15$"], "$\\frac{5\\cdot4}{2}$."),
        mc("Worked examples", "$T(n)=4T(n/2)+n$ solves to", "$\\Theta(n^2)$", ["$\\Theta(n\\log n)$", "$\\Theta(n)$", "$\\Theta(n^3)$"], "$\\log_24=2$ and $n=O(n^{1})$.", true),
        mc("Theory and proofs", "In the master theorem's first case, which part of the recursion tree dominates?", "the leaves", ["the root", "all levels equally", "none"], "Work grows toward the leaves."),
        mc("Theory and proofs", "To prove a divide-and-conquer algorithm correct, one usually uses", "induction on the input size", ["testing a few inputs", "random sampling", "a diagram"], "Assume the subproblems are right."),
        mc("Theory and proofs", "The recurrence $T(n)=T(n/2)+1$ solves to", "$\\Theta(\\log n)$", ["$\\Theta(n)$", "$\\Theta(1)$", "$\\Theta(n\\log n)$"], "Binary search.", true),
        mc("Common mistakes", "Divide and conquer is a poor fit when", "subproblems overlap heavily", ["the problem is large", "the input is sorted", "there is a base case"], "Dynamic programming is better then."),
        mc("Common mistakes", "The master theorem does not apply directly to", "$T(n)=T(n/3)+T(2n/3)+n$", ["$T(n)=2T(n/2)+n$", "$T(n)=4T(n/2)+n$", "$T(n)=T(n/2)+1$"], "The subproblems are unequal."),
        mc("Common mistakes", "A faster asymptotic algorithm", "may be slower on small inputs because of larger constants", ["is always faster", "is always simpler", "uses no memory"], "Libraries switch methods at a threshold.", true),
        mc("Quick reference", "Binary search has running time", "$\\Theta(\\log n)$", ["$\\Theta(n)$", "$\\Theta(n^2)$", "$\\Theta(1)$"], "It halves the range each step."),
        mc("Quick reference", "Strassen's matrix multiplication runs in about", "$n^{2.81}$", ["$n^3$", "$n^2$", "$n\\log n$"], "$\\log_27$."),
      ],
    },
  );

  // ---------------------------------------------------------------- diagrams
  // Activity selection: the eleven activities as bars, with the earliest-finish schedule highlighted.
  const activityBars = (() => {
    const acts = [[1, 4], [3, 5], [0, 6], [5, 7], [3, 9], [5, 9], [6, 10], [8, 11], [8, 12], [2, 14], [12, 16]];
    const chosen = new Set(["1,4", "5,7", "8,11", "12,16"]);
    const sorted = [...acts].sort((a, b) => a[1] - b[1]);
    const x0 = 40, k = 25;
    let inner = text(240, 14, "activities sorted by finish time; orange = chosen by the greedy rule", label("fg-tm", "middle", 11));
    sorted.forEach(([s, f], i) => {
      const y = 24 + i * 20;
      const picked = chosen.has(`${s},${f}`);
      inner += rect(x0 + s * k, y, (f - s) * k, 15, picked ? "fg-fill-b" : "fg-fill-a", 3) + text(x0 + s * k + (f - s) * k / 2, y + 12, `${s}-${f}`, label("fg-t", "middle", 10));
    });
    for (let t = 0; t <= 16; t += 2) inner += line(x0 + t * k, 246, x0 + t * k, 252, "fg-ink") + text(x0 + t * k, 266, String(t), label("fg-tm", "middle", 10));
    inner += line(x0, 246, x0 + 16 * k, 246, "fg-ink");
    return FG.svg(inner, "Eleven activities drawn as bars on a time axis from zero to sixteen, sorted by finish time, with the four chosen by the earliest finish time rule highlighted: 1 to 4, 5 to 7, 8 to 11 and 12 to 16", { w: 480, h: 274 });
  })();
  // Huffman tree for frequencies a:45 b:13 c:12 d:16 e:9 f:5.
  const huffmanTree = (() => {
    const node = (x, y, txt, leaf) => circle(x, y, 17, leaf ? "fg-fill-c" : "fg-fill-a") + text(x, y + 4, txt, label("fg-ta", "middle", 11));
    const edgeLabel = (x, y, bit) => text(x, y, bit, label("fg-tb", "middle", 11));
    return FG.svg(
      line(240, 34, 120, 68, "fg-ink") + line(240, 34, 330, 68, "fg-ink") +
      line(330, 90, 270, 124, "fg-ink") + line(330, 90, 400, 124, "fg-ink") +
      line(270, 146, 230, 180, "fg-ink") + line(270, 146, 310, 180, "fg-ink") +
      line(400, 146, 370, 180, "fg-ink") + line(400, 146, 440, 180, "fg-ink") +
      line(370, 202, 350, 232, "fg-ink") + line(370, 202, 394, 232, "fg-ink") +
      edgeLabel(166, 46, "0") + edgeLabel(298, 46, "1") + edgeLabel(290, 100, "0") + edgeLabel(376, 100, "1") + edgeLabel(244, 158, "0") + edgeLabel(300, 158, "1") + edgeLabel(380, 158, "0") + edgeLabel(430, 158, "1") + edgeLabel(354, 214, "0") + edgeLabel(396, 214, "1") +
      node(240, 24, "100", false) + node(120, 76, "a:45", true) + node(330, 76, "55", false) + node(270, 134, "25", false) + node(400, 134, "30", false) +
      node(230, 192, "c:12", true) + node(310, 192, "b:13", true) + node(370, 192, "14", false) + node(440, 192, "d:16", true) + node(350, 246, "f:5", true) + node(396, 246, "e:9", true) +
      text(20, 120, "a = 0", label("fg-t", "start", 12)) + text(20, 140, "c = 100", label("fg-t", "start", 12)) + text(20, 160, "b = 101", label("fg-t", "start", 12)) + text(20, 180, "d = 111", label("fg-t", "start", 12)) + text(20, 200, "f = 1100", label("fg-t", "start", 12)) + text(20, 220, "e = 1101", label("fg-t", "start", 12)) +
      text(20, 252, "2.24 bits per symbol (fixed: 3)", label("fg-ta", "start", 11)),
      "A Huffman tree for six symbols: the root 100 splits into a with weight 45 on the zero branch and a node of weight 55 on the one branch, which splits into 25 and 30; the leaves give the codes a equals 0, c equals 100, b equals 101, d equals 111, f equals 1100 and e equals 1101", { w: 480, h: 266 });
  })();
  FIGURES["greedy-algorithms-exchange-argument"] = [
    { section: "Key ideas", caption: "Choosing by earliest finish time leaves the most room: four activities fit.", svg: activityBars },
    { section: "Worked examples", caption: "A Huffman tree: frequent symbols sit near the root and get short codes.", svg: huffmanTree },
  ];

  // Recursion tree of merge sort for n = 8: every level costs n.
  const mergeTree = (() => {
    const rows = [[8, 1], [4, 2], [2, 4], [1, 8]];
    let inner = text(240, 14, "merge sort on n = 8: cost of splitting and merging at each level", label("fg-tm", "middle", 11));
    rows.forEach(([size, count], r) => {
      const y = 26 + r * 52;
      const gap = 360 / count;
      for (let i = 0; i < count; i++) {
        const cx = 20 + gap * (i + 0.5);
        const w = Math.min(gap - 8, 60);
        inner += rect(cx - w / 2, y, w, 28, r === 3 ? "fg-fill-c" : "fg-fill-a", 5) + text(cx, y + 19, "n=" + size, label("fg-t", "middle", 11));
        if (r < 3) { const child = 360 / (count * 2); inner += line(cx, y + 28, 20 + child * (2 * i + 0.5), y + 52, "fg-ink") + line(cx, y + 28, 20 + child * (2 * i + 1.5), y + 52, "fg-ink"); }
      }
      inner += text(472, y + 20, `${count} × ${size} = 8`, label("fg-ta", "end", 11));
    });
    inner += text(240, 246, "3 levels of merging × 8 work = 24 = n log₂ n, in general Θ(n log n)", label("fg-ta", "middle", 12));
    return FG.svg(inner, "The recursion tree of merge sort for eight items with four levels of one, two, four and eight subproblems, each level doing eight units of work in total", { w: 480, h: 262 });
  })();
  // Schoolbook versus Karatsuba multiplication counts (log scale) for n = 2^6, 2^8, 2^10.
  const karatsubaBars = (() => {
    const groups = [[6, 4096, 729], [8, 65536, 6561], [10, 1048576, 59049]];
    const scale = 38;
    let inner = text(20, 18, "digit multiplications needed (bar length = log₁₀)", label("fg-tm", "start", 11));
    groups.forEach(([k, school, kara], i) => {
      const y = 34 + i * 62;
      inner += text(20, y + 10, `n = 2^${k} = ${2 ** k} digits`, label("fg-t", "start", 12));
      inner += rect(20, y + 16, Math.log10(school) * scale, 14, "fg-fill-b", 3) + text(26 + Math.log10(school) * scale, y + 28, `schoolbook n² = ${school.toLocaleString("en-US")}`, label("fg-tm", "start", 10));
      inner += rect(20, y + 34, Math.log10(kara) * scale, 14, "fg-fill-a", 3) + text(26 + Math.log10(kara) * scale, y + 46, `Karatsuba 3^${k} = ${kara.toLocaleString("en-US")}`, label("fg-tm", "start", 10));
    });
    return FG.svg(inner, "Bars comparing the number of digit multiplications used by schoolbook multiplication and by Karatsuba's method for numbers of 64, 256 and 1024 digits, with Karatsuba using about eighteen times fewer at 1024 digits", { w: 480, h: 226 });
  })();
  FIGURES["divide-and-conquer-recurrences-master-theorem"] = [
    { section: "Key ideas", caption: "In the recursion tree for merge sort every level does n work, and there are about log n levels.", svg: mergeTree },
    { section: "Worked examples", caption: "Three multiplications instead of four give n^1.585 instead of n²: about 18 times fewer at 1024 digits.", svg: karatsubaBars },
  ];
})();
