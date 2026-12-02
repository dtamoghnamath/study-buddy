// Built-in topics (Computer Science, graduate, batch 1: advanced algorithms): amortized analysis,
// randomized algorithms, approximation algorithms, network flow, linear programming and duality.
(() => {
  const { chart, text, line, arrow, rect, circle, poly } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const GRAD_NOTE = "Graduate-level guide. Definitions and theorems are standard; for full proofs and more examples, use a textbook alongside it.";

  TOPICS.push(
    {
      id: "amortized-analysis-aggregate-accounting-potential",
      subject: "Computer Science",
      stage: "Graduate",
      review: GRAD_NOTE,
      title: "Amortized Analysis: Aggregate, Accounting and Potential Methods",
      keywords: ["amortized analysis of data structures", "aggregate method accounting method potential method", "dynamic array doubling amortized cost", "binary counter increment amortized cost", "potential function for amortized bounds", "what is amortized time complexity", "what is amortized analysis", "multipop stack amortized analysis"],
      intro: [
        "Some operations are usually cheap and occasionally very expensive, such as appending to a dynamic array, which sometimes has to copy everything into a bigger array. Worst-case analysis of a single operation is then too pessimistic: it says $O(n)$ for every append. **Amortized analysis** bounds the **average cost per operation over a worst-case sequence** of operations, with no probability involved: the guarantee is for every sequence.",
        "If a sequence of $n$ operations costs at most $T(n)$ in total, the **amortized cost** per operation is $T(n)/n$. A single operation may still be expensive, but the expensive ones are paid for by the many cheap ones before them. Dynamic arrays, binary counters, splay trees, Fibonacci heaps and union-find are all analyzed this way.",
        "There are three standard techniques, all proving the same kind of bound: the **aggregate method** (bound the total directly), the **accounting method** (charge each operation a fixed amount and keep the unspent part as credit) and the **potential method** (define a function of the data structure's state that stores the saved work).",
      ],
      key: [
        "**Amortized cost** is an upper bound on the average cost per operation over **any** sequence, so $\\sum_i\\text{actual}_i\\leq\\sum_i\\text{amortized}_i$.",
        "**Aggregate method:** compute the total cost of $n$ operations directly and divide by $n$.",
        "**Accounting method:** give each operation a charge; cheap operations are overcharged and the surplus (credit) is stored on items, to pay for later expensive operations. The credit must never go negative.",
        "**Potential method:** pick $\\Phi\\geq0$ with $\\Phi(\\text{start})=0$. Then $\\hat c_i=c_i+\\Phi(D_i)-\\Phi(D_{i-1})$, and $\\sum\\hat c_i\\geq\\sum c_i$ because the potential never ends below its start.",
        "**Dynamic array:** doubling the capacity when full makes append cost $O(1)$ amortized, even though one append costs $\\Theta(n)$.",
        "**Binary counter:** $n$ increments flip fewer than $2n$ bits in total, so an increment costs $O(1)$ amortized, although one increment can flip $\\log n$ bits.",
        "**Amortized is not average-case:** no distribution over inputs is assumed, and it is not a bound on each operation.",
      ],
      theory: [
        "**Why the three methods agree.** Each assigns every operation an amortized cost whose sum bounds the true total. In the accounting method the credit is the potential $\\Phi=$ (total stored credit); in the potential method the same quantity is a function of the state. The aggregate method is simplest but gives every operation the same cost, so it cannot price different operations (push, pop, multipop) separately.",
        "**Choosing the growth factor.** If a dynamic array grows by a factor $g>1$ whenever it is full, the total copying over $n$ appends is about $n/(g-1)$: for $g=2$ it is $n$, for $g=1.5$ it is $2n$ and for $g=1.1$ it is $10n$. A larger factor means fewer copies but more unused memory (up to a fraction $1-1/g$ of the array). Growing by a **constant increment** instead of a factor costs $\\Theta(n^2)$ in total, which is why geometric growth matters.",
        "**Designing a potential.** The potential should be large just before an expensive operation and drop sharply during it, so that the drop pays for the cost. For a binary counter, $\\Phi=$ the number of $1$ bits works: an increment that flips $t$ trailing ones to zero and one zero to one costs $t+1$ and changes $\\Phi$ by $1-t$, so the amortized cost is $(t+1)+(1-t)=2$. For the dynamic array, $\\Phi=2\\cdot\\text{size}-\\text{capacity}$ is $0$ right after a doubling and grows by $2$ per append.",
        "**Limits of the idea.** Amortized bounds say nothing about the latency of one operation, so they are unsuitable for real-time systems, and with **persistent** data structures (where old versions can be reused) the same expensive operation can be repeated many times, so the argument can break. Randomized or de-amortized variants exist when each operation must be fast.",
      ],
      proofs: [
        "**Dynamic array by aggregate.** Appending $17$ items starting from capacity $1$: an append costs $1$, plus the size when it triggers a doubling. The resizing appends are the 2nd, 3rd, 5th, 9th and 17th, copying $1,2,4,8,16$ items. The total is $17+(1+2+4+8+16)=48\\leq3\\cdot17=51$. In general the copies sum to $1+2+4+\\dots<2n$, so $n$ appends cost less than $3n$ and each append is $O(1)$ amortized (3).",
        "**Dynamic array by accounting.** Charge $3$ per append: $1$ pays for writing the item, $1$ is stored on the new item as credit for copying **itself** at the next resize, and $1$ is stored on an old item, to pay for copying an item that already used up its own credit. When the array of capacity $m$ fills up, the $m/2$ items added since the last resize hold $2$ credits each, which is exactly $m$, the cost of copying all $m$ items. The credit never goes negative, so $3$ per append suffices.",
        "**Dynamic array by potential.** Let $\\Phi=2\\,\\text{size}-\\text{capacity}$ (nonnegative once the array is at least half full). A cheap append adds $1$ to the cost and $2$ to $\\Phi$: amortized $3$. A resizing append with size $=m$ and capacity $m$ costs $m+1$ and moves $\\Phi$ from $2m-m=m$ to $2(m+1)-2m=2$, a change of $2-m$: amortized $(m+1)+(2-m)=3$. The values of $\\Phi$ for the first $17$ appends are $1,2,2,4,2,4,6,8,2,4,6,8,10,12,14,16,2$.",
        "**Binary counter.** In $n$ increments bit $0$ flips every time, bit $1$ every second time, bit $j$ every $2^j$th time, so the total is at most $n\\sum_j2^{-j}<2n$. For $16$ increments from zero the total is $31$ flips and for $1000$ increments it is $1994<2000$. The potential argument gives the same: amortized cost $2$ per increment.",
        "**Multipop stack.** Operations: push, pop and multipop($k$), which pops up to $k$ items. A multipop can cost $n$, so a naive bound for $n$ operations is $O(n^2)$. But every item is popped at most once after it is pushed, so the total number of pops is at most the number of pushes $\\leq n$. The total cost is $O(n)$ and each operation is $O(1)$ amortized. With $\\Phi=$ stack size: push has amortized cost $1+1=2$; pop and multipop have amortized cost $0$.",
        "**A wrong growth rule.** Growing the array by $+10$ slots instead of doubling: the resizes after $10,20,30,\\dots$ items copy $10+20+\\dots+n=\\Theta(n^2/20)$ items in total. For $n=10^6$ that is about $5\\times10^{10}$ copies, so appends are $\\Theta(n)$ amortized, not $O(1)$.",
      ],
      example: [
        "**Python lists and C++ vectors** keep spare capacity (Python grows by about $1.125\\times$, C++ implementations by $1.5\\times$ to $2\\times$) so that a loop of appends is linear overall.",
        "**Hash table rehashing.** Doubling the table when it becomes too full makes insertion $O(1)$ amortized (expected) with the same argument as for the array.",
        "**Union-find with path compression** has amortized cost $O(\\alpha(n))$ per operation, a bound that cannot be seen from any single operation, only from the whole sequence.",
      ],
      mistakes: [
        "Calling amortized analysis \"average case\": it makes no probabilistic assumption and holds for every sequence.",
        "Using the amortized bound as if it limited each single operation.",
        "Defining a potential that can go negative, or that is not zero at the start, so the sum of amortized costs no longer bounds the true total.",
        "Growing a dynamic array by a constant instead of a constant factor.",
        "Using amortized bounds in a real-time setting, or with persistent versions of the structure, where one expensive operation can be repeated.",
      ],
      formulas: [
        "amortized cost: $\\hat c_i=c_i+\\Phi(D_i)-\\Phi(D_{i-1})$, with $\\Phi(D_0)=0$ and $\\Phi\\geq0$",
        "$\\sum_i c_i=\\sum_i\\hat c_i-\\Phi(D_n)\\leq\\sum_i\\hat c_i$",
        "doubling array: $\\Phi=2\\,\\text{size}-\\text{capacity}$, amortized cost $3$ per append",
        "binary counter: $\\Phi=$ number of ones, amortized cost $2$ per increment",
        "growth factor $g$: total copying $\\approx n/(g-1)$",
      ],
      deep: {
        intro: [
          "**Splay trees.** A splay tree moves every accessed node to the root by rotations. A single access can take $\\Theta(n)$ time, but a sequence of $m$ operations on $n$ keys costs $O((m+n)\\log n)$ amortized. The proof uses the potential $\\Phi=\\sum_x\\log(\\text{size of the subtree at }x)$ (the **rank** of each node), and it is one of the best-known uses of the potential method.",
          "**Fibonacci heaps.** Insert and decrease-key take $O(1)$ amortized and extract-min $O(\\log n)$ amortized, using a potential equal to the number of trees in the root list plus twice the number of marked nodes. This gives Dijkstra's algorithm in $O(E+V\\log V)$.",
          "**De-amortization.** To get worst-case bounds, the expensive work (such as copying) is spread over many operations, for example by building the new array incrementally while the old one is still used. Amortized bounds are easier to prove, worst-case bounds are what real-time systems need.",
        ],
        key: [
          "**Splay trees:** $O(\\log n)$ amortized with rank potential.",
          "**Fibonacci heap:** decrease-key $O(1)$ amortized.",
          "**De-amortization:** spread the costly step over many operations.",
        ],
        example: [
          "**Fibonacci heap and Dijkstra.** With $V$ extract-mins at $O(\\log V)$ and $E$ decrease-keys at $O(1)$, the total is $O(E+V\\log V)$, better than $O(E\\log V)$ with a binary heap on dense graphs.",
          "**Incremental resizing.** Instead of copying $m$ items at once, move $2$ items to the new array on every append; the move finishes before the new array fills, so every append is $O(1)$ in the worst case.",
          "**Splay potential.** A path of $n$ nodes has potential about $\\sum\\log k=\\log n!\\approx n\\log n$: an initial access to the bottom costs $\\Theta(n)$ but flattens the tree, lowering the potential.",
        ],
        mistakes: [
          "Assuming splay trees are $O(\\log n)$ per operation in the worst case; the bound is amortized.",
          "Forgetting that persistence can defeat amortized bounds.",
          "Choosing a potential without checking that it covers every operation of the structure.",
        ],
        formulas: [
          "splay: $m$ operations cost $O((m+n)\\log n)$",
          "Fibonacci heap: extract-min $O(\\log n)$ amortized, decrease-key $O(1)$ amortized",
          "Dijkstra with Fibonacci heap: $O(E+V\\log V)$",
        ],
      },
      quiz: [
        mc("Basics", "Amortized analysis bounds", "the average cost per operation over the worst-case sequence", ["the cost of every single operation", "the expected cost over random inputs", "only the cheapest operations"], "It is deterministic, with no probability."),
        mc("Basics", "Appending to a dynamic array that doubles when full is", "$O(1)$ amortized", ["$O(n)$ amortized", "$O(\\log n)$ worst case", "$O(n^2)$ amortized"], "Copying costs sum to less than $2n$."),
        mc("Key ideas", "In the potential method the amortized cost is", "$c_i+\\Phi(D_i)-\\Phi(D_{i-1})$", ["$c_i-\\Phi(D_i)$", "$\\Phi(D_i)\\cdot c_i$", "$c_i/\\Phi$"], "Actual cost plus the change in potential."),
        mc("Key ideas", "The potential must satisfy", "$\\Phi\\geq0$ and $\\Phi(\\text{start})=0$", ["$\\Phi<0$ at the end", "$\\Phi$ constant", "$\\Phi=$ the cost"], "So the amortized total bounds the actual total."),
        mc("Worked examples", "Appending $17$ items to a doubling array costs in total", "$48$", ["$17$", "$34$", "$289$"], "$17+1+2+4+8+16$."),
        mc("Worked examples", "For $16$ increments of a binary counter from $0$ the number of bit flips is", "$31$", ["$16$", "$64$", "$15$"], "Below $2n=32$."),
        mc("Worked examples", "In the multipop stack with $\\Phi=$ stack size, the amortized cost of a multipop is", "$0$", ["$k$", "$n$", "$2$"], "The cost is paid by the drop in potential.", true),
        mc("Theory and proofs", "A growth factor $g=1.5$ gives total copying of about", "$2n$", ["$n$", "$10n$", "$n^2$"], "$n/(g-1)$."),
        mc("Theory and proofs", "Growing the array by a constant increment makes $n$ appends cost", "$\\Theta(n^2)$ in total", ["$\\Theta(n)$", "$\\Theta(\\log n)$", "$O(1)$"], "Copies $10+20+30+\\dots$."),
        mc("Theory and proofs", "For the binary counter the potential is", "the number of $1$ bits", ["the number of bits", "the counter value", "the number of zeros flipped"], "An increment with $t$ carries changes $\\Phi$ by $1-t$.", true),
        mc("Common mistakes", "Amortized analysis is the same as average-case analysis", "false: it assumes no input distribution", ["true", "true for hash tables only", "true for sorting"], "It holds for every sequence."),
        mc("Common mistakes", "An amortized bound of $O(1)$ guarantees that", "a sequence of $n$ operations costs $O(n)$, not that each one is fast", ["each operation is $O(1)$", "no operation costs more than $3$", "the structure is real-time"], "One operation can be $\\Theta(n)$."),
        mc("Common mistakes", "Amortized bounds can fail for", "persistent structures where an expensive state is reused", ["arrays", "stacks", "counters"], "The same costly operation repeats from the old version.", true),
        mc("Quick reference", "Amortized cost per append for the doubling array (accounting) is", "$3$", ["$1$", "$2n$", "$\\log n$"], "One to write, two stored as credit."),
        mc("Quick reference", "Fibonacci heaps give decrease-key in", "$O(1)$ amortized", ["$O(n)$", "$O(\\log n)$ worst case", "$O(n\\log n)$"], "This improves Dijkstra."),
      ],
    },
    {
      id: "randomized-algorithms-las-vegas-monte-carlo-freivalds-karger",
      subject: "Computer Science",
      stage: "Graduate",
      review: GRAD_NOTE,
      title: "Randomized Algorithms: Las Vegas, Monte Carlo, Freivalds and Karger",
      keywords: ["las vegas and monte carlo algorithms", "freivalds algorithm for matrix product verification", "karger random contraction minimum cut", "randomized quickselect expected time", "probability amplification by repetition", "one sided error randomized algorithm", "what is a randomized algorithm", "why use randomness in algorithms", "miller rabin primality test error"],
      intro: [
        "A **randomized algorithm** flips coins while it runs. The randomness is **inside the algorithm**, not in the input: the guarantees hold for **every** input, with the probability taken over the algorithm's own random choices. Randomness often gives algorithms that are simpler or faster than the best known deterministic ones, and sometimes (as in cryptography) it is essential.",
        "There are two classic kinds. A **Las Vegas** algorithm always returns the correct answer, but its running time is a random variable (randomized quicksort and quickselect). A **Monte Carlo** algorithm always runs within a fixed time but may return a wrong answer with small probability (Freivalds' check, Miller-Rabin primality, Karger's minimum cut).",
        "The key technique for Monte Carlo algorithms is **amplification**: if one run is wrong with probability at most $\\frac12$, then $k$ independent runs are all wrong with probability at most $2^{-k}$. A few dozen repetitions make the error smaller than the chance of a hardware fault.",
      ],
      key: [
        "**Las Vegas:** correct always, running time random; analyzed by **expected** time.",
        "**Monte Carlo:** time fixed, answer correct with probability at least $1-\\varepsilon$. **One-sided error:** a \"no\" is always right, a \"yes\" may be wrong (or the reverse).",
        "**Linearity of expectation:** $E[X+Y]=E[X]+E[Y]$ even when $X,Y$ are dependent; it is the main tool for expected running times.",
        "**Amplification:** $k$ independent runs with one-sided error $\\leq\\frac12$ fail with probability $\\leq2^{-k}$.",
        "**Randomized quicksort/quickselect:** a random pivot gives expected $O(n\\log n)$ (quicksort) and $O(n)$ (quickselect) comparisons on **every** input.",
        "**Freivalds:** check $AB=C$ for $n\\times n$ matrices in $O(n^2)$ time by testing $A(Br)=Cr$ for a random $0/1$ vector $r$; error $\\leq\\frac12$.",
        "**Karger:** repeatedly contract a random edge until two vertices remain; the cut that is left is a minimum cut with probability $\\geq\\frac{2}{n(n-1)}$.",
      ],
      theory: [
        "**Expected time of randomized quicksort.** The number of comparisons is the sum over pairs of elements $(z_i,z_j)$ (in sorted order) of the indicator that they are ever compared. Two elements are compared exactly when one of them is the first pivot chosen among $z_i,\\dots,z_j$, which happens with probability $\\frac{2}{j-i+1}$. By linearity of expectation the total is $\\sum_{i<j}\\frac2{j-i+1}=2(n+1)H_n-4n\\approx2n\\ln n$. The bound holds for every input, since the randomness is in the pivots, so there is no bad input.",
        "**Why amplification is cheap.** For one-sided error the runs are independent, so the probability that all $k$ say the wrong thing is the product $\\leq\\varepsilon^k$. Reducing the error from $\\frac12$ to $2^{-20}\\approx10^{-6}$ takes only $20$ runs. Miller-Rabin errs with probability at most $\\frac14$ per random base, so $10$ bases give error below $10^{-6}$.",
        "**Random choice as a defense against adversaries.** A deterministic algorithm has a worst-case input that an adversary can find; a randomized one has none, because the adversary does not know the coins. This is the idea behind universal hashing and randomized pivots. The formal statement is **Yao's principle**: the best expected time of a randomized algorithm on a worst-case input equals the best deterministic time against a worst-case input **distribution**.",
        "**Derandomization.** It is open whether randomness helps asymptotically in time: $\\mathsf{BPP}$ (problems solved with bounded error in polynomial time) is conjectured to equal $\\mathsf P$. Primality testing was a famous example: the randomized Miller-Rabin test was joined by the deterministic AKS algorithm in 2002, but Miller-Rabin is still used because it is far faster.",
      ],
      proofs: [
        "**Freivalds is correct.** Let $D=AB-C$. If $AB=C$ then $D=0$ and $A(Br)=Cr$ for every $r$: the algorithm never rejects a correct product. If $D\\neq0$, some entry $D_{ij}\\neq0$, and the $i$th coordinate of $Dr$ is $D_{ij}r_j+(\\text{terms with the other }r_k)$. Fix all the other $r_k$: at most one of the two values $r_j\\in\\{0,1\\}$ makes the sum zero. So $\\Pr[Dr=0]\\leq\\frac12$: one-sided error at most $\\frac12$.",
        "**Freivalds on numbers.** $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$, $B=\\begin{pmatrix}5&6\\\\7&8\\end{pmatrix}$, true product $\\begin{pmatrix}19&22\\\\43&50\\end{pmatrix}$, claimed $C'=\\begin{pmatrix}19&22\\\\43&51\\end{pmatrix}$ (wrong only in the last entry). For $r=(0,0)$ both sides are $(0,0)$: missed. For $r=(0,1)$: $A(Br)=(22,50)$ but $C'r=(22,51)$: caught. For $r=(1,0)$ both are $(19,43)$: missed. For $r=(1,1)$: $(41,93)$ against $(41,94)$: caught. The error is exactly $\\frac12$, and $20$ repetitions reduce it to $2^{-20}\\approx10^{-6}$ while costing only $O(20n^2)$ against $O(n^3)$ for recomputing.",
        "**Karger's success probability.** Let $C$ be a fixed minimum cut with $k$ edges. Every vertex has degree $\\geq k$ (otherwise its edges would form a smaller cut), so with $m$ vertices left there are at least $mk/2$ edges, and a random edge is in $C$ with probability at most $\\frac{k}{mk/2}=\\frac2m$. The cut survives all contractions down to $2$ vertices with probability $\\geq\\prod_{m=3}^{n}\\left(1-\\frac2m\\right)=\\prod_{m=3}^n\\frac{m-2}m=\\frac{2}{n(n-1)}$ (the product telescopes).",
        "**Karger in numbers.** For $n=100$ vertices one run succeeds with probability at least $\\frac{2}{100\\cdot99}=\\frac1{4950}$, which looks tiny. Repeating $T=4950\\ln100\\approx22{,}800$ times makes the failure probability at most $(1-\\frac1{4950})^T\\leq e^{-T/4950}=\\frac1{100}$. Each run takes $O(n^2)$ time, and the Karger-Stein recursion improves the total to $O(n^2\\log^3n)$.",
        "**Quickselect.** To find the median of $n$ numbers, pick a random pivot, partition, and recurse into the side that contains the target. A pivot is \"good\" if it falls in the middle half (probability $\\frac12$), which shrinks the problem to at most $\\frac34$ of its size. Each round of partitioning costs at most $n$ and a good pivot appears after $2$ tries on average, so the expected total is at most $2n(1+\\frac34+(\\frac34)^2+\\dots)=8n$ comparisons, which is $O(n)$. For quicksort with $n=100$ the expected number of comparisons is $2\\cdot101\\cdot H_{100}-400=647.9$, against $n\\log_2n\\approx664$.",
        "**Linearity of expectation without independence.** Throwing $n$ balls into $n$ bins, let $X_i=1$ if bin $i$ is empty. Then $E[X_i]=(1-\\frac1n)^n\\approx e^{-1}$, so the expected number of empty bins is $n/e\\approx0.37n$, although the $X_i$ are dependent. For $n=100$ it is $100(0.99)^{100}=36.6$.",
      ],
      example: [
        "**Randomized pivot in a library sort.** A median-of-three or random pivot protects against sorted or adversarial inputs that would make a fixed-pivot quicksort quadratic.",
        "**Primality testing for cryptography.** RSA key generation picks a random large number and runs Miller-Rabin with $40$ or more random bases; the chance of a composite passing is below $4^{-40}$.",
        "**Checking a result instead of recomputing it.** Freivalds' idea underlies verification of large matrix computations, and its cousins check polynomial identities with random evaluations.",
      ],
      mistakes: [
        "Confusing Las Vegas (always correct, random time) with Monte Carlo (fixed time, may be wrong).",
        "Thinking the probability is over the input: it is over the algorithm's random choices, for every fixed input.",
        "Amplifying with repetitions that are **not independent** (reusing the same random bits), so the $\\varepsilon^k$ bound fails.",
        "Using a one-sided error test the wrong way round, for example trusting a \"composite\" answer from a test whose errors are on the \"composite\" side.",
        "Assuming a $\\frac1{n^2}$ success probability is useless: repetition amplifies it.",
      ],
      formulas: [
        "randomized quicksort: $E[\\text{comparisons}]=2(n+1)H_n-4n\\approx2n\\ln n$",
        "amplification: failure after $k$ independent runs $\\leq\\varepsilon^k$",
        "Karger: $\\Pr[\\text{min cut found}]\\geq\\frac{2}{n(n-1)}=1/\\binom n2$",
        "Freivalds: error $\\leq\\frac12$, time $O(n^2)$",
        "repetitions for failure $\\delta$ with success $p$: $T\\geq\\ln(1/\\delta)/p$",
      ],
      deep: {
        intro: [
          "**Complexity classes.** $\\mathsf{RP}$ is the class decided with one-sided error (never accepts a no-instance, accepts a yes-instance with probability $\\geq\\frac12$); $\\mathsf{ZPP}$ is Las Vegas (zero error, expected polynomial time) and equals $\\mathsf{RP}\\cap\\mathsf{coRP}$; $\\mathsf{BPP}$ allows two-sided error $\\leq\\frac13$. Known: $\\mathsf P\\subseteq\\mathsf{ZPP}\\subseteq\\mathsf{RP}\\subseteq\\mathsf{BPP}$.",
          "**Chernoff bounds.** For a sum of independent $0/1$ variables with mean $\\mu$, the probability of deviating by a fraction $\\delta$ is at most $2e^{-\\delta^2\\mu/3}$: errors fall exponentially, which is why majority voting over repeated runs works for two-sided-error algorithms too.",
          "**Hashing.** A **universal family** of hash functions guarantees that any two distinct keys collide with probability $\\leq1/m$ over the random choice of function, so a hash table with chaining has expected $O(1)$ operations on every set of keys.",
        ],
        key: [
          "**ZPP = RP ∩ coRP**, Las Vegas.",
          "**Chernoff bounds:** exponential concentration of sums.",
          "**Universal hashing:** collision probability $\\leq1/m$ per pair.",
        ],
        example: [
          "**Majority vote.** A two-sided-error algorithm correct with probability $\\frac23$, run $101$ times with a majority vote, errs with probability about $0.0003$ (summing the binomial tail for at least $51$ wrong runs); with only $11$ runs the error is already down to $0.12$, and it falls exponentially as runs are added.",
          "**Universal hash.** $h(x)=((ax+b)\\bmod p)\\bmod m$ with random $a\\neq0,b$ is universal; a table of $m=1000$ slots with $500$ keys has expected chain length $0.5$ for any key set.",
          "**ZPP from RP and coRP.** Run the RP test and the coRP test alternately until one gives a certain answer (a \"yes\" from RP or a \"no\" from coRP); each round succeeds with probability $\\geq\\frac12$, so the expected number of rounds is $\\leq2$.",
        ],
        mistakes: [
          "Believing $\\mathsf{BPP}=\\mathsf P$ is proved; it is only conjectured.",
          "Applying Chernoff bounds to dependent variables.",
          "Using a fixed hash function and expecting the average-case guarantee against adversarial keys.",
        ],
        formulas: [
          "$\\mathsf{ZPP}=\\mathsf{RP}\\cap\\mathsf{coRP}$",
          "Chernoff: $\\Pr[|X-\\mu|\\geq\\delta\\mu]\\leq2e^{-\\delta^2\\mu/3}$",
          "universal: $\\Pr[h(x)=h(y)]\\leq1/m$",
        ],
      },
      quiz: [
        mc("Basics", "A Las Vegas algorithm", "always gives the correct answer, but its running time is random", ["may give wrong answers in fixed time", "uses no randomness", "is always linear time"], "Quicksort with a random pivot."),
        mc("Basics", "A Monte Carlo algorithm", "runs in bounded time but may be wrong with small probability", ["never errs", "has random running time and is always right", "is deterministic"], "Freivalds' check."),
        mc("Key ideas", "$k$ independent runs of a one-sided-error algorithm with error $\\leq\\frac12$ fail with probability at most", "$2^{-k}$", ["$k/2$", "$\\frac12$", "$2k$"], "The errors multiply."),
        mc("Key ideas", "Linearity of expectation requires", "no independence between the variables", ["independent variables", "equal variables", "bounded variables"], "$E[X+Y]=E[X]+E[Y]$ always."),
        mc("Worked examples", "In the Freivalds example the vector $r=(1,0)$", "does not detect the error", ["detects the error", "gives an error in $A$", "is not allowed"], "Both sides equal $(19,43)$."),
        mc("Worked examples", "Karger's single-run success probability for $n=100$ is at least", "$1/4950$", ["$\\frac12$", "$1/100$", "$1/10^6$"], "$2/(n(n-1))$."),
        mc("Worked examples", "The expected number of empty bins when $n$ balls go into $n$ bins is about", "$n/e\\approx0.37n$", ["$0$", "$n/2$", "$\\sqrt n$"], "Each bin is empty with probability $(1-1/n)^n$.", true),
        mc("Theory and proofs", "In randomized quicksort $z_i$ and $z_j$ are compared with probability", "$\\frac{2}{j-i+1}$", ["$\\frac1n$", "$\\frac12$", "$\\frac1{j-i}$"], "One of them must be the first pivot among $z_i,\\dots,z_j$."),
        mc("Theory and proofs", "The Karger success probability comes from the telescoping product", "$\\prod_{m=3}^{n}\\frac{m-2}{m}=\\frac{2}{n(n-1)}$", ["$\\prod\\frac1m$", "$\\sum\\frac2m$", "$\\frac1n$"], "Each contraction survives with probability $1-\\frac2m$."),
        mc("Theory and proofs", "Randomization helps against adversaries because", "the adversary does not know the coin flips", ["the input becomes random", "it removes all worst cases of the problem", "it makes the algorithm deterministic"], "There is no fixed bad input.", true),
        mc("Common mistakes", "In the guarantee of a randomized algorithm the probability is over", "the algorithm's own random choices", ["the choice of input", "the hardware", "the programmer"], "The guarantee holds for every input."),
        mc("Common mistakes", "Amplification by repetition requires the runs to be", "independent", ["identical", "sorted", "deterministic"], "Reusing the same random bits breaks $\\varepsilon^k$."),
        mc("Common mistakes", "A success probability of $1/n^2$ per run is", "enough, since $O(n^2\\log n)$ repetitions amplify it", ["useless", "impossible", "the same as certainty"], "Repetition raises it.", true),
        mc("Quick reference", "ZPP equals", "$\\mathsf{RP}\\cap\\mathsf{coRP}$", ["$\\mathsf{BPP}$", "$\\mathsf{NP}$", "$\\mathsf P$ exactly"], "Las Vegas = both one-sided error types."),
        mc("Quick reference", "Freivalds' algorithm runs in", "$O(n^2)$ per trial", ["$O(n^3)$", "$O(n)$", "$O(\\log n)$"], "Three matrix-vector products."),
      ],
    },
    {
      id: "approximation-algorithms-vertex-cover-set-cover-scheduling-tsp",
      subject: "Computer Science",
      stage: "Graduate",
      review: GRAD_NOTE,
      title: "Approximation Algorithms: Vertex Cover, Set Cover, Scheduling and TSP",
      keywords: ["approximation ratio of an algorithm", "2 approximation for vertex cover by maximal matching", "greedy set cover harmonic number bound", "list scheduling makespan graham bound", "metric tsp mst doubling and christofides", "polynomial time approximation scheme ptas fptas", "what is an approximation algorithm", "how to deal with np hard optimization problems"],
      intro: [
        "Many optimization problems are $\\mathsf{NP}$-hard, so no fast exact algorithm is expected. An **approximation algorithm** runs in polynomial time and returns a solution that is **provably close to optimal**: for a minimization problem, an **$\\alpha$-approximation** always returns a solution of cost at most $\\alpha\\cdot\\text{OPT}$ (with $\\alpha\\geq1$), for every input.",
        "The challenge is that we must compare our answer with $\\text{OPT}$ without knowing it. The standard method is to find an easily computed **lower bound** $L\\leq\\text{OPT}$ (a matching, a minimum spanning tree, the average load) and show that the algorithm's cost is at most $\\alpha L$. Then the ratio follows with no knowledge of the optimum.",
        "The best possible ratio depends on the problem: some have a **polynomial-time approximation scheme** ($1+\\varepsilon$ for any $\\varepsilon>0$), some have a constant factor and no better, some have only a logarithmic factor, and some cannot be approximated within any reasonable factor unless $\\mathsf P=\\mathsf{NP}$.",
      ],
      key: [
        "**Approximation ratio:** a minimization algorithm is an $\\alpha$-approximation if $\\text{ALG}\\leq\\alpha\\cdot\\text{OPT}$ on every input; for maximization, $\\text{ALG}\\geq\\text{OPT}/\\alpha$.",
        "**Vertex cover, 2-approximation:** repeatedly pick an uncovered edge and take **both** its endpoints. The picked edges form a matching, and any cover needs one endpoint per matching edge, so $\\text{OPT}\\geq|M|$ while the algorithm outputs $2|M|$.",
        "**Greedy set cover:** repeatedly take the set that covers the most uncovered elements; the ratio is $H_n=1+\\frac12+\\dots+\\frac1n\\approx\\ln n$.",
        "**List scheduling (Graham):** give each job to the machine with the smallest load; the makespan is at most $\\left(2-\\frac1m\\right)\\text{OPT}$ on $m$ machines.",
        "**Metric TSP:** doubling a minimum spanning tree and shortcutting gives a $2$-approximation; **Christofides** adds a minimum matching on odd-degree vertices for $\\frac32$.",
        "**PTAS / FPTAS:** a family of algorithms with ratio $1+\\varepsilon$; time polynomial in $n$ for each fixed $\\varepsilon$ (PTAS) or in $n$ and $1/\\varepsilon$ (FPTAS). Knapsack has an FPTAS.",
        "**Inapproximability:** some problems cannot be approximated below a threshold unless $\\mathsf P=\\mathsf{NP}$ (general TSP: no constant factor at all).",
      ],
      theory: [
        "**Lower bounds drive the proofs.** Every analysis follows the chain $\\text{ALG}\\leq\\alpha L\\leq\\alpha\\,\\text{OPT}$. Different problems supply different bounds: a maximal matching for vertex cover, $\\max(\\text{average load},\\text{longest job})$ for scheduling, the weight of a minimum spanning tree for TSP (deleting one edge from the optimal tour leaves a spanning tree). Finding a good lower bound is the creative step, and linear programming relaxations (next guides) are the most general source.",
        "**Tightness.** An analysis is **tight** if some input achieves the ratio. For the matching algorithm the complete bipartite graph $K_{n,n}$ gives cost $2n$ against $\\text{OPT}=n$. Tight examples show that a better ratio needs a different algorithm or a better lower bound, not a sharper analysis of the same method.",
        "**Why set cover's $\\ln n$ is the truth.** The greedy argument charges each newly covered element a price; the $k$th last element to be covered costs at most $\\text{OPT}/k$, summing to $\\text{OPT}\\cdot H_n$. And Dinur and Steurer proved that no polynomial algorithm achieves $(1-\\varepsilon)\\ln n$ unless $\\mathsf P=\\mathsf{NP}$: this simple greedy rule is **optimal**.",
        "**Metric versus general TSP.** If distances obey the triangle inequality, shortcutting a walk never increases its length, which makes the MST-doubling and Christofides algorithms work. Without the triangle inequality any constant-factor approximation would decide the $\\mathsf{NP}$-complete Hamiltonian cycle problem (give edges of the graph weight $1$ and non-edges a huge weight), so none exists unless $\\mathsf P=\\mathsf{NP}$.",
      ],
      proofs: [
        "**Vertex cover is 2-approximated.** Let $M$ be the set of edges picked (no two share a vertex, because after picking an edge both its endpoints are covered). Output the $2|M|$ endpoints. It is a cover: an edge not covered when the loop ends would still have been picked. Any cover must contain at least one endpoint of each of the $|M|$ disjoint edges, so $\\text{OPT}\\geq|M|$, giving $\\text{ALG}=2|M|\\leq2\\,\\text{OPT}$.",
        "**An example.** The graph is a $6$-cycle $1\\!-\\!2\\!-\\!3\\!-\\!4\\!-\\!5\\!-\\!6\\!-\\!1$ with the chord $2\\!-\\!5$. Picking the edges $(1,2),(3,4),(5,6)$ gives the cover $\\{1,\\dots,6\\}$ of size $6$. The optimum is $\\{1,3,5\\}$ of size $3$ (it touches all seven edges): the ratio is exactly $2$, as the bound allows.",
        "**List scheduling.** Let the machine that finishes last end with job $j$, which started at time $s$. At that moment every machine had load at least $s$, so $s\\leq\\frac1m\\sum_{i\\neq j}p_i\\leq\\frac{1}{m}(\\sum p_i-p_j)$. The makespan is $s+p_j\\leq\\frac1m\\sum p_i+\\left(1-\\frac1m\\right)p_j$. Both $\\frac1m\\sum p_i$ and $p_j$ are at most $\\text{OPT}$, so the makespan is at most $\\left(2-\\frac1m\\right)\\text{OPT}$.",
        "**Scheduling is tight.** With $m=3$, give the list six jobs of length $1$ followed by one job of length $3$. Greedy makes the loads $(2,2,2)$ and then puts the long job on one machine: makespan $5$. The optimum puts the long job alone and the six short ones on the other two machines: makespan $3$. The ratio is $\\frac53=2-\\frac13$. In general $m(m-1)$ unit jobs followed by one job of length $m$ gives $\\frac{2m-1}{m}$: $1.9$ for $m=10$.",
        "**Greedy set cover is $H_n$.** Let $\\text{OPT}$ be the number of sets in an optimum cover. When $r$ elements remain uncovered, some optimal set covers at least $r/\\text{OPT}$ of them, so greedy covers at least that many. Charge each newly covered element $1/(\\text{number it covers})\\leq\\text{OPT}/r$. The $k$th last element is charged at most $\\text{OPT}/k$, so the total is at most $\\text{OPT}\\,H_n$. Numerically $H_{10}=2.93$, $H_{100}=5.19$ and $H_{1000}=7.49$: a cover of $1000$ elements is never worse than $7.5$ times the optimum.",
        "**Doubling the tree for metric TSP.** Removing one edge from an optimal tour leaves a spanning tree, so $\\text{MST}\\leq\\text{OPT}$. Double every edge of the MST: the doubled graph has an Euler tour of length $2\\,\\text{MST}$. Walk it and skip repeated vertices; by the triangle inequality shortcuts do not lengthen the tour. So the tour has length $\\leq2\\,\\text{MST}\\leq2\\,\\text{OPT}$. Christofides replaces the doubling by a minimum perfect matching on the odd-degree vertices of the MST, which weighs at most $\\frac12\\text{OPT}$, giving $\\frac32$.",
      ],
      example: [
        "**Network monitoring.** Placing the fewest sensors so that every link has a sensor at one end is vertex cover; the matching algorithm gives a placement at most twice as large as necessary, instantly.",
        "**Server load balancing.** Assigning jobs to the least loaded server as they arrive is list scheduling: online, simple and never more than $2\\times$ the best possible makespan.",
        "**Delivery routes.** A route through $n$ stops with road distances is metric TSP; Christofides plus local search is a standard starting point for vehicle routing.",
      ],
      mistakes: [
        "Comparing the output with OPT without a lower bound, so that nothing is proved.",
        "Stating the ratio for a minimization problem as less than $1$ (it is at least $1$ by convention).",
        "Applying the MST-doubling algorithm to distances that do not satisfy the triangle inequality.",
        "Taking one endpoint of the matched edge instead of both in the vertex cover algorithm: the result may not be a cover.",
        "Assuming a good worst-case ratio means good typical performance: the greedy or the local-search solution is often much closer to OPT in practice.",
      ],
      formulas: [
        "$\\alpha$-approximation (min): $\\text{ALG}\\leq\\alpha\\,\\text{OPT}$",
        "vertex cover: $\\text{ALG}=2|M|\\leq2\\,\\text{OPT}$",
        "greedy set cover: $\\text{ALG}\\leq H_n\\,\\text{OPT}$, $H_n\\approx\\ln n+0.58$",
        "list scheduling: $C_{\\max}\\leq(2-\\tfrac1m)\\,\\text{OPT}$",
        "metric TSP: MST doubling $2$, Christofides $\\tfrac32$",
      ],
      deep: {
        intro: [
          "**LP rounding.** Write the problem as an integer linear program, relax it to a linear program (solvable in polynomial time), and round the fractional solution. For vertex cover, solve $\\min\\sum x_v$ subject to $x_u+x_v\\geq1$ and take every vertex with $x_v\\geq\\frac12$: this is again a $2$-approximation, and it extends to the weighted version.",
          "**PCP theorem and hardness.** The PCP theorem implies that many problems have a hardness-of-approximation threshold: for example, $\\mathsf{MAX\\text{-}3SAT}$ cannot be approximated better than $\\frac78$ unless $\\mathsf P=\\mathsf{NP}$, and a random assignment already achieves $\\frac78$. The next complexity guides develop this.",
          "**Unique Games.** Under the Unique Games Conjecture the $2$-approximation for vertex cover is optimal: no $(2-\\varepsilon)$ algorithm exists. Whether the conjecture is true is a central open problem.",
        ],
        key: [
          "**LP rounding:** relax, solve, round.",
          "**MAX-3SAT:** $\\frac78$ is tight.",
          "**UGC:** vertex cover's factor $2$ is optimal.",
        ],
        example: [
          "**Rounding example.** On a triangle, the LP solution $x_v=\\frac12$ for all three vertices costs $1.5$ and rounds to the cover of all $3$ vertices; the optimum is $2$, so the rounded cost $3\\leq2\\times1.5$.",
          "**Random MAX-3SAT.** Each clause with three distinct variables is satisfied by a random assignment with probability $1-\\frac18=\\frac78$, so on average $\\frac78$ of the clauses are satisfied: a randomized $\\frac87$-approximation.",
          "**Knapsack FPTAS.** Round the item values down to multiples of $\\varepsilon V/n$ and run dynamic programming; the loss is at most $\\varepsilon V$ and the time is $O(n^3/\\varepsilon)$.",
        ],
        mistakes: [
          "Thinking LP rounding always gives a constant factor: for set cover the integrality gap is $\\Theta(\\log n)$.",
          "Treating an FPTAS and a PTAS as the same: only the first is polynomial in $1/\\varepsilon$.",
          "Assuming UGC is a theorem.",
        ],
        formulas: [
          "MAX-3SAT: random assignment $\\frac78$, optimal unless $\\mathsf P=\\mathsf{NP}$",
          "knapsack FPTAS: time $O(n^3/\\varepsilon)$",
          "set cover integrality gap $\\Theta(\\log n)$",
        ],
      },
      quiz: [
        mc("Basics", "A $2$-approximation for a minimization problem always returns a solution of cost", "at most twice the optimum", ["exactly twice the optimum", "at least half the optimum", "equal to the optimum"], "$\\text{ALG}\\leq2\\,\\text{OPT}$."),
        mc("Basics", "Approximation algorithms are used mainly for", "$\\mathsf{NP}$-hard optimization problems", ["sorting", "problems with no solution", "decision problems in $\\mathsf P$"], "Exact solutions are believed too slow."),
        mc("Key ideas", "The vertex cover algorithm takes", "both endpoints of each picked edge", ["one endpoint", "the highest-degree vertex only", "a random vertex"], "The picked edges form a matching."),
        mc("Key ideas", "The lower bound used for the vertex cover proof is", "the size of the matching", ["the number of vertices", "the number of edges", "zero"], "Any cover needs one endpoint per matched edge."),
        mc("Worked examples", "On the $6$-cycle with a chord the matching algorithm outputs a cover of size", "$6$, where the optimum is $3$", ["$3$", "$4$", "$7$"], "The ratio is exactly $2$."),
        mc("Worked examples", "List scheduling on $3$ machines with six unit jobs then a job of length $3$ has makespan", "$5$ (optimum $3$)", ["$3$", "$4$", "$9$"], "Ratio $\\frac53$."),
        mc("Worked examples", "The greedy set cover guarantee for $n=100$ elements is a factor of about", "$5.19$", ["$2$", "$100$", "$1.5$"], "$H_{100}=5.187$.", true),
        mc("Theory and proofs", "The MST is a lower bound for the optimal TSP tour because", "removing one edge of the tour leaves a spanning tree", ["the tour is a tree", "the tour has no cycles", "every tour is an MST"], "A spanning tree weighs at least the MST."),
        mc("Theory and proofs", "General TSP (no triangle inequality) has no constant-factor approximation unless", "$\\mathsf P=\\mathsf{NP}$", ["$\\mathsf P\\neq\\mathsf{NP}$", "never", "$n$ is small"], "It would decide Hamiltonian cycle."),
        mc("Theory and proofs", "The Christofides algorithm reaches ratio $\\frac32$ by", "adding a minimum matching on the odd-degree vertices of the MST", ["doubling the MST", "running greedy set cover", "using LP duality"], "The matching weighs at most $\\frac12\\text{OPT}$.", true),
        mc("Common mistakes", "Comparing an algorithm's answer with OPT requires", "a provable lower bound on OPT", ["knowing OPT exactly", "a larger input", "running it twice"], "$\\text{ALG}\\leq\\alpha L\\leq\\alpha\\,\\text{OPT}$."),
        mc("Common mistakes", "MST doubling with shortcuts needs", "the triangle inequality", ["a directed graph", "negative weights", "an even number of vertices"], "Shortcuts must not lengthen the tour."),
        mc("Common mistakes", "A good worst-case ratio", "does not mean the algorithm is that far from OPT in typical cases", ["is attained on every input", "is always tight", "makes the problem easy"], "The ratio is a guarantee.", true),
        mc("Quick reference", "The graham list scheduling ratio on $m$ machines is", "$2-\\frac1m$", ["$2m$", "$\\frac12$", "$m$"], "Tight."),
        mc("Quick reference", "An FPTAS has running time polynomial in", "$n$ and $1/\\varepsilon$", ["$n$ only", "$2^n$", "$1/\\varepsilon$ only"], "Knapsack has one."),
      ],
    },
    {
      id: "network-flow-max-flow-min-cut-matching",
      subject: "Computer Science",
      stage: "Graduate",
      review: GRAD_NOTE,
      title: "Network Flow: Max-Flow Min-Cut, Augmenting Paths and Matching",
      keywords: ["maximum flow minimum cut theorem", "ford fulkerson augmenting path residual graph", "edmonds karp shortest augmenting path", "bipartite matching by maximum flow", "halls marriage theorem", "flow network capacity and conservation", "what is a maximum flow problem", "what is a residual graph", "max flow min cut", "max flow algorithm", "maximum bipartite matching"],
      intro: [
        "A **flow network** is a directed graph in which each edge has a **capacity** and two special vertices, a **source** $s$ and a **sink** $t$. A **flow** sends material from $s$ to $t$ without exceeding any capacity and without losing or creating material at the other vertices. The **maximum flow problem** asks for the largest total amount that can be sent. It models pipes, traffic, data in a network, and, through reductions, a surprising range of other problems.",
        "The central theorem is **max-flow min-cut**: the largest flow equals the capacity of the smallest **cut**, a set of edges whose removal disconnects $s$ from $t$. A flow is a certificate that you can send this much, and a cut is a certificate that you cannot send more: when the two numbers meet, both are proved optimal.",
        "The algorithms are built on one idea, the **augmenting path**: look for a path from $s$ to $t$ that still has spare capacity, push as much flow as possible along it, and repeat. The twist is the **residual graph**, which also lets the algorithm take back flow it sent earlier.",
      ],
      key: [
        "**Flow:** $0\\leq f(e)\\leq c(e)$ (capacity) and, at every vertex other than $s,t$, flow in $=$ flow out (conservation). The **value** is the net flow leaving $s$.",
        "**Cut:** a partition $(S,T)$ with $s\\in S$, $t\\in T$; its capacity is the sum of capacities of edges from $S$ to $T$.",
        "**Residual graph:** for each edge $u\\to v$ with flow $f$ and capacity $c$, a forward edge of residual capacity $c-f$ and a backward edge $v\\to u$ of capacity $f$ (undoing flow).",
        "**Augmenting path:** an $s$-$t$ path in the residual graph; pushing its bottleneck capacity increases the flow.",
        "**Max-flow min-cut theorem:** a flow is maximum exactly when its residual graph has no augmenting path, and then max flow $=$ min cut.",
        "**Ford-Fulkerson** runs in $O(E\\cdot\\text{value})$ with integer capacities; **Edmonds-Karp** chooses a shortest augmenting path (breadth-first search) and runs in $O(VE^2)$ for any capacities.",
        "**Integrality:** if all capacities are integers there is a maximum flow with integer values on every edge.",
      ],
      theory: [
        "**Why backward edges are needed.** A greedy algorithm that only adds flow along forward edges can get stuck at a flow that is not maximum, because an early choice blocks a better arrangement. The backward edge lets a later path reroute earlier flow: pushing flow along $v\\to u$ in the residual graph means reducing the flow on $u\\to v$. With backward edges, the only flows that cannot be improved are the maximum ones.",
        "**Proof idea of the min-cut theorem.** Any flow has value at most the capacity of any cut (every unit crossing the cut uses capacity of a cut edge, and nothing crosses backward in net terms). Conversely, when no augmenting path exists, let $S$ be the set of vertices reachable from $s$ in the residual graph. Every edge leaving $S$ must be saturated and every edge entering $S$ must carry zero flow, so the flow value equals the capacity of the cut $(S,T)$: an equality, hence both are optimal.",
        "**Running time.** With integer capacities each augmentation raises the value by at least $1$, so Ford-Fulkerson can need as many augmentations as the value, which may be huge: capacities like $10^9$ on a diamond with a unit middle edge give $2\\times10^9$ augmentations if paths are chosen badly. Edmonds-Karp avoids this: shortest paths never get shorter, and each augmentation saturates an edge that can be critical at most $V/2$ times, so there are $O(VE)$ augmentations of $O(E)$ each. Modern algorithms (Dinic, push-relabel, and recent almost-linear-time results) are much faster.",
        "**Flow as a modeling tool.** Bipartite matching, disjoint paths, project selection, image segmentation and baseball elimination all become max-flow problems by building a network where capacities encode the constraints. Integrality is what makes this work: a maximum flow with integer values corresponds directly to an actual matching or set of paths.",
      ],
      proofs: [
        "**The network.** Vertices $s,a,b,c,d,t$ with capacities $s\\to a:10$, $s\\to b:10$, $a\\to b:2$, $a\\to c:4$, $a\\to d:8$, $b\\to d:9$, $c\\to t:10$, $d\\to c:6$, $d\\to t:10$. Augmenting paths found by breadth-first search: $s,b,d,t$ with bottleneck $9$; $s,a,c,t$ with $4$; $s,a,d,t$ with $1$ (the edge $d\\to t$ has only $1$ left); $s,a,d,c,t$ with $5$ (bottleneck $d\\to c$ residual $6$ and $s\\to a$ residual $5$). The total is $9+4+1+5=19$.",
        "**The minimum cut matches.** After the last augmentation, the vertices reachable from $s$ in the residual graph are $S=\\{s,b\\}$ (the edge $s\\to a$ is saturated, and $b\\to d$ is saturated). The edges from $S$ to the rest are $s\\to a$ ($10$) and $b\\to d$ ($9$): capacity $19$, equal to the flow. So $19$ is optimal, certified by the cut, and the edge $a\\to b$ (capacity $2$) does not count because it goes **into** $S$.",
        "**The final flow.** On the edges: $s\\to a:10/10$, $s\\to b:9/10$, $a\\to b:0/2$, $a\\to c:4/4$, $a\\to d:6/8$, $b\\to d:9/9$, $c\\to t:9/10$, $d\\to c:5/6$, $d\\to t:10/10$. Conservation holds at $a$ ($10$ in, $0+4+6$ out), $b$ ($9$ in, $9$ out), $c$ ($4+5=9$ in, $9$ out) and $d$ ($6+9=15$ in, $5+10$ out).",
        "**Matching as flow.** Workers $1,2,3$ and jobs $A,B$ with edges $1A,1B,2A,3B$ (worker $2$ can only do $A$, worker $3$ only $B$). Build $s\\to$ workers, workers $\\to$ jobs, jobs $\\to t$, all capacity $1$. The maximum flow is $2$ (for example $2A,3B$), so the maximum matching has size $2$ and worker $1$ stays unmatched. The min cut gives a **Hall violator**: the workers $\\{1,2,3\\}$ have only $|\\{A,B\\}|=2<3$ neighbors, so no perfect matching exists.",
        "**Hall's theorem from min-cut.** A bipartite graph with sides $L,R$ has a matching covering $L$ exactly when $|N(X)|\\geq|X|$ for every $X\\subseteq L$. In the flow network a minimum cut of capacity less than $|L|$ cuts some workers $L\\setminus X$ from the source and the neighbors $N(X)$ from the sink, with capacity $|L|-|X|+|N(X)|$; this is below $|L|$ exactly when $|N(X)|<|X|$.",
        "**Bad Ford-Fulkerson.** Take $s\\to a$, $s\\to b$, $a\\to t$, $b\\to t$ with capacity $10^9$ each and $a\\to b$ with capacity $1$. If every augmenting path alternates $s,a,b,t$ and $s,b,a,t$ (using the middle edge forward and then backward), each pushes $1$ unit, requiring $2\\times10^9$ augmentations. Edmonds-Karp picks the shortest paths $s,a,t$ and $s,b,t$ first: two augmentations of $10^9$ each.",
      ],
      example: [
        "**Assigning students to projects.** Each student has a list of acceptable projects and each project takes one student: maximum matching by flow; a Hall violator explains who cannot be placed.",
        "**Network reliability.** The smallest number of links whose failure disconnects two data centers is a min-cut with unit capacities; by Menger's theorem it equals the number of edge-disjoint paths.",
        "**Image segmentation.** Pixels are vertices, similar neighbors are joined by high-capacity edges, and a min cut separating foreground seeds from background seeds gives the segmentation with the smallest total boundary cost.",
      ],
      mistakes: [
        "Counting the capacity of edges going **into** $S$ when computing a cut: only edges from $S$ to $T$ count.",
        "Omitting the backward residual edges, so the algorithm stops at a flow that is not maximum.",
        "Assuming Ford-Fulkerson is always polynomial: with bad path choices or irrational capacities it may be slow or may not terminate.",
        "Forgetting capacities on vertices or undirected edges when modeling (they need a split vertex or two opposite edges).",
        "Reading a matching directly from a fractional flow; integrality holds only when capacities are integers and an integral algorithm is used.",
      ],
      formulas: [
        "capacity of a cut: $c(S,T)=\\sum_{u\\in S,v\\in T}c(u,v)$",
        "residual capacity: forward $c-f$, backward $f$",
        "max-flow min-cut: $\\max|f|=\\min c(S,T)$",
        "Edmonds-Karp: $O(VE^2)$; Ford-Fulkerson: $O(E\\cdot|f^*|)$",
        "Hall: matching covers $L$ iff $|N(X)|\\geq|X|$ for all $X\\subseteq L$",
      ],
      deep: {
        intro: [
          "**Faster algorithms.** Dinic's algorithm builds a **level graph** by BFS and finds a **blocking flow**, in $O(V^2E)$ time and $O(E\\sqrt V)$ on unit-capacity networks. Push-relabel works locally and is the fastest in practice. In 2022 Chen, Kyng, Liu, Peng, Probst Gutenberg and Sachdeva gave an **almost-linear-time** algorithm $O(E^{1+o(1)})$.",
          "**Min-cost flow and circulations.** Giving each edge a cost per unit and asking for the cheapest flow of a given value generalizes shortest paths, assignment and transportation problems; it is solved by repeatedly augmenting along cheapest residual paths.",
          "**Hopcroft-Karp.** Bipartite matching is the unit-capacity special case, solved in $O(E\\sqrt V)$ by finding many shortest augmenting paths at once, much better than the $O(VE)$ of running one augmenting path at a time.",
        ],
        key: [
          "**Dinic:** blocking flows on level graphs.",
          "**Min-cost flow:** cheapest of all flows of a given value.",
          "**Hopcroft-Karp:** $O(E\\sqrt V)$ matching.",
        ],
        example: [
          "**Assignment.** Three workers and three tasks with costs; the min-cost perfect matching is a min-cost flow of value $3$ on a network of unit capacities.",
          "**Level graph.** In the $s,a,b,c,d,t$ network the first level graph contains only edges that go forward by exactly one BFS level; Dinic saturates all shortest paths together before building the next level graph.",
          "**Unit capacities.** A matching in a bipartite graph with $1000$ vertices per side and $5000$ edges takes about $E\\sqrt V\\approx5000\\times45\\approx2\\times10^5$ steps with Hopcroft-Karp.",
        ],
        mistakes: [
          "Using Dijkstra on residual graphs with negative-cost backward edges without potentials.",
          "Assuming almost-linear-time max-flow algorithms are practical today; the best practical codes are push-relabel and Dinic variants.",
          "Treating min-cost flow as unrelated to shortest paths.",
        ],
        formulas: [
          "Dinic: $O(V^2E)$, unit capacities $O(E\\sqrt V)$",
          "Hopcroft-Karp: $O(E\\sqrt V)$",
          "min-cost flow: augment along cheapest residual path",
        ],
      },
      quiz: [
        mc("Basics", "In a flow network, conservation means that at every vertex other than $s$ and $t$", "flow in equals flow out", ["flow in exceeds flow out", "flow equals the capacity", "no flow passes"], "Nothing is created or lost."),
        mc("Basics", "A cut separating $s$ from $t$ has capacity equal to", "the sum of capacities of edges from $S$ to $T$", ["the sum of all capacities", "the number of vertices in $S$", "the flow value"], "Edges from $T$ to $S$ do not count."),
        mc("Key ideas", "The max-flow min-cut theorem says", "the maximum flow value equals the minimum cut capacity", ["flow is always greater than any cut", "cuts are larger than flows", "flows ignore capacities"], "They meet."),
        mc("Key ideas", "A backward residual edge $v\\to u$ has capacity", "the current flow on $u\\to v$", ["the capacity of $u\\to v$", "infinity", "zero"], "It allows undoing flow."),
        mc("Worked examples", "The maximum flow in the six-vertex example is", "$19$", ["$20$", "$10$", "$23$"], "$9+4+1+5$."),
        mc("Worked examples", "The minimum cut in the example consists of the edges", "$s\\to a$ and $b\\to d$", ["$a\\to b$ and $a\\to c$", "$c\\to t$ and $d\\to t$", "$s\\to b$ only"], "$10+9=19$."),
        mc("Worked examples", "In the matching example the Hall violator is", "workers $1,2,3$ with only $2$ neighbors", ["the jobs $A,B$", "worker $1$ alone", "no violator exists"], "$|N(X)|=2<3$.", true),
        mc("Theory and proofs", "When no augmenting path exists, the set $S$ of vertices reachable from $s$ in the residual graph", "defines a cut whose capacity equals the flow value", ["is empty", "contains $t$", "is the set of all vertices"], "Edges leaving $S$ are saturated."),
        mc("Theory and proofs", "Edmonds-Karp uses", "shortest augmenting paths found by BFS", ["random paths", "longest paths", "the widest path only"], "Giving $O(VE^2)$ time."),
        mc("Theory and proofs", "If all capacities are integers there is a maximum flow", "with an integer value on every edge", ["that is always fractional", "that is unique", "with value zero"], "Augmentations stay integral.", true),
        mc("Common mistakes", "When computing the capacity of a cut, an edge from $T$ to $S$", "is not counted", ["is counted twice", "is subtracted", "is counted once"], "Only $S\\to T$ edges count."),
        mc("Common mistakes", "Ford-Fulkerson with bad path choices", "can take as many steps as the flow value", ["is always $O(V)$ steps", "never terminates on integers", "fails to find the maximum"], "Capacities $10^9$ give $2\\times10^9$ steps."),
        mc("Common mistakes", "Omitting backward residual edges", "can leave the algorithm stuck at a non-maximum flow", ["speeds it up with no cost", "changes nothing", "makes the flow negative"], "Earlier choices could not be corrected.", true),
        mc("Quick reference", "Hopcroft-Karp finds a maximum bipartite matching in", "$O(E\\sqrt V)$", ["$O(V^3)$", "$O(E^2)$", "$O(V)$"], "It augments many shortest paths per phase."),
        mc("Quick reference", "By Menger's theorem the number of edge-disjoint $s$-$t$ paths equals", "the minimum number of edges whose removal disconnects $s$ from $t$", ["the number of vertices", "the longest path", "the maximum degree"], "Unit-capacity max-flow min-cut."),
      ],
    },
    {
      id: "linear-programming-simplex-duality-complementary-slackness",
      subject: "Computer Science",
      stage: "Graduate",
      review: GRAD_NOTE,
      title: "Linear Programming: Simplex, Duality and Complementary Slackness",
      keywords: ["linear programming and the simplex method", "linear programming duality theorem", "weak duality and strong duality", "complementary slackness conditions", "feasible region vertices of a polytope", "lp relaxation of an integer program", "what is linear programming", "what is the dual of a linear program"],
      intro: [
        "A **linear program** (LP) maximizes or minimizes a **linear objective** over the set of points satisfying **linear inequalities**. Despite the simple form, LPs model production planning, diets, network flows, scheduling and portfolio choice, and they are solved in polynomial time. They are also the main tool for proving bounds in algorithms, because every LP comes with a mirror problem, its **dual**.",
        "The feasible set $\\{x:Ax\\leq b,\\ x\\geq0\\}$ is a **convex polytope**. Since the objective is linear, an optimum, if one exists, is attained at a **vertex** (a corner). The **simplex method** walks from vertex to vertex along edges, improving the objective each time. In the worst case it can take exponential time, but in practice it is extremely fast; **interior-point methods** and the ellipsoid method are polynomial in the worst case.",
        "**Duality** says that for every maximization LP (the primal) there is a minimization LP (the dual) whose feasible solutions give **upper bounds** on the primal. The strong duality theorem states that at the optimum the two values are **equal**. So a dual solution is a short proof of optimality, just as a cut proves a flow optimal.",
      ],
      key: [
        "**Standard form:** maximize $c^\\top x$ subject to $Ax\\leq b$, $x\\geq0$.",
        "**Dual:** minimize $b^\\top y$ subject to $A^\\top y\\geq c$, $y\\geq0$; one dual variable per primal constraint and one dual constraint per primal variable.",
        "**Weak duality:** every primal feasible $x$ and dual feasible $y$ satisfy $c^\\top x\\leq b^\\top y$.",
        "**Strong duality:** if either problem has an optimal solution, so does the other and the optimal values are equal.",
        "**Complementary slackness:** optimal $x^*,y^*$ satisfy $y^*_i(b-Ax^*)_i=0$ for every constraint and $x^*_j(A^\\top y^*-c)_j=0$ for every variable: if a constraint has slack its dual variable is $0$, and if a dual variable is positive its constraint is tight.",
        "**Three outcomes:** an LP is infeasible, unbounded, or has an optimal vertex. If the primal is unbounded the dual is infeasible, and vice versa.",
        "**Relaxation:** dropping the requirement that variables be integers turns an integer program into an LP whose optimum bounds the original (for maximization it is an upper bound).",
      ],
      theory: [
        "**Why an optimum is at a vertex.** The objective is linear, so moving in a direction that increases it keeps increasing it until a constraint is hit. If the optimum were strictly inside an edge or face, the objective would be constant along it (and a vertex of that face is equally good), or could be improved by moving along it. Hence checking the vertices suffices, and simplex checks them in a clever order: from a vertex it moves to an adjacent vertex with a better objective until none exists.",
        "**Weak duality in one line.** For feasible $x$ and $y$: $c^\\top x\\leq(A^\\top y)^\\top x=y^\\top Ax\\leq y^\\top b$. The first step uses $A^\\top y\\geq c$ and $x\\geq0$; the second uses $Ax\\leq b$ and $y\\geq0$. Therefore if we find feasible $x$ and $y$ with equal objective values, both must be optimal. Strong duality says such a pair always exists, and it can be proved by Farkas' lemma (a separating-hyperplane argument).",
        "**Dual variables are prices.** In a production problem the dual variable $y_i$ is the **shadow price** of resource $i$: how much the optimal profit would rise per extra unit of that resource. Complementary slackness explains why a resource that is not fully used has price $0$, and why a product is made only if its price is exactly paid by the resources it consumes.",
        "**Complexity and integrality.** LP is in $\\mathsf P$ (Khachiyan 1979, ellipsoid; Karmarkar 1984, interior-point), but **integer** programming is $\\mathsf{NP}$-hard. For some problems, such as network flow and bipartite matching, the constraint matrix is **totally unimodular**, so the LP has integral vertices and the relaxation solves the integer problem exactly; for others (vertex cover, set cover) the gap between the LP and the integer optimum is exactly what approximation algorithms must manage.",
      ],
      proofs: [
        "**A small LP.** Maximize $3x+2y$ subject to $x+y\\leq4$, $x+3y\\leq7$, $x\\leq3$, $x,y\\geq0$. The feasible region has the vertices $(0,0)$, $(3,0)$, $(3,1)$, $(2.5,1.5)$ and $(0,\\frac73)$, with objective values $0,9,11,10.5$ and $4.67$. The maximum is $11$ at $(3,1)$.",
        "**The dual proves optimality.** The dual is: minimize $4u+7v+3w$ subject to $u+v+w\\geq3$ (for $x$), $u+3v\\geq2$ (for $y$), $u,v,w\\geq0$. Take $u=2$, $v=0$, $w=1$: the constraints give $2+0+1=3\\geq3$ and $2+0=2\\geq2$, and the objective is $8+0+3=11$. By weak duality every primal solution is at most $11$, so $11$ is optimal; the primal point $(3,1)$ reaches it.",
        "**Complementary slackness on the example.** At $(3,1)$ the constraint $x+y=4$ is tight and $x=3$ is tight, but $x+3y=6<7$ has slack, so its dual variable must be $0$: indeed $v=0$. Both $x=3>0$ and $y=1>0$, so both dual constraints must be tight: $u+v+w=3$ and $u+3v=2$, which indeed hold. Reading the dual: one extra unit of the first resource would add $2$ to the optimum, one extra unit of the third constraint $1$, and the second is worth nothing.",
        "**Vertices and simplex.** Starting from $(0,0)$ (value $0$), simplex can move along the $x$-axis to $(3,0)$ (value $9$, the improvement rate is $3$ per unit of $x$), then up along the edge $x=3$ to $(3,1)$ (value $11$, rate $2$ per unit of $y$). At $(3,1)$ every adjacent vertex ($(3,0)$ and $(2.5,1.5)$) has a lower objective, so the algorithm stops: $11$ is optimal.",
        "**Max-flow as an LP and its dual.** The max-flow LP has a variable per edge, capacity constraints and conservation equalities. Its dual has a variable per edge and per vertex and asks for a **minimum cut**: the dual optimum is the min-cut capacity. So max-flow min-cut is a special case of LP strong duality, and total unimodularity makes the cut variables $0/1$.",
        "**An integer gap.** Vertex cover on the triangle: the LP $\\min x_1+x_2+x_3$ with $x_i+x_j\\geq1$ has the fractional solution $x=(\\frac12,\\frac12,\\frac12)$ of value $1.5$, but any integral cover needs $2$ vertices. The ratio $\\frac{2}{1.5}=\\frac43$ is the **integrality gap** on this graph, and on the complete graph $K_n$ it approaches $2$, which is why LP rounding cannot beat $2$ for vertex cover.",
      ],
      example: [
        "**Production planning.** A factory chooses how many units of each product to make, subject to limited hours and materials; the optimum and the shadow prices tell it which resource is worth expanding.",
        "**The diet problem.** Choose foods to meet nutrient minimums at the lowest cost: a minimization LP in which the dual prices the nutrients.",
        "**Game theory.** The optimal mixed strategy of a zero-sum game is an LP and its dual is the other player's problem: duality is the minimax theorem.",
      ],
      mistakes: [
        "Forgetting that an LP can be infeasible or unbounded, not only have an optimum.",
        "Writing the dual with the wrong inequality directions or forgetting non-negativity of a variable (a free primal variable gives an equality in the dual).",
        "Assuming the LP relaxation of an integer program has an integral optimum: it does so only for special structures like network flow.",
        "Believing simplex is polynomial in the worst case: it is exponential on carefully built instances, though fast in practice.",
        "Rounding an LP solution to the nearest integer and assuming it is feasible or optimal.",
      ],
      formulas: [
        "primal: $\\max c^\\top x$ s.t. $Ax\\leq b$, $x\\geq0$; dual: $\\min b^\\top y$ s.t. $A^\\top y\\geq c$, $y\\geq0$",
        "weak duality: $c^\\top x\\leq y^\\top Ax\\leq b^\\top y$",
        "strong duality: $\\max c^\\top x=\\min b^\\top y$",
        "complementary slackness: $y_i(b-Ax)_i=0$, $x_j(A^\\top y-c)_j=0$",
        "integrality gap $=\\text{IP optimum}/\\text{LP optimum}$ (minimization)",
      ],
      deep: {
        intro: [
          "**Farkas' lemma.** Exactly one of the following holds: $Ax=b$ has a solution $x\\geq0$, or there is $y$ with $A^\\top y\\geq0$ and $b^\\top y<0$. It is the algebraic form of the separating hyperplane theorem and the standard route to strong duality.",
          "**Interior-point methods.** Instead of walking along the boundary, they follow a smooth path through the interior of the polytope (the **central path**) towards the optimum, using Newton's method on a barrier function. They solve LPs in polynomial time and dominate for large problems.",
          "**Primal-dual approximation.** Algorithms for set cover, Steiner forest and facility location raise dual variables until constraints become tight and then build a primal solution from the tight ones, using complementary slackness to bound its cost without ever solving the LP.",
        ],
        key: [
          "**Farkas:** a solution exists or a certificate of infeasibility does.",
          "**Interior point:** Newton steps along the central path.",
          "**Primal-dual method:** grow dual variables, build the primal from tight constraints.",
        ],
        example: [
          "**Farkas certificate.** The system $x_1+x_2=-1$ with $x\\geq0$ is infeasible; $y=1$ gives $A^\\top y=(1,1)\\geq0$ and $b^\\top y=-1<0$.",
          "**Primal-dual vertex cover.** Raise the dual variable of an uncovered edge until some endpoint's constraint becomes tight and add that vertex; each edge pays for at most two vertices, so the cost is at most $2\\times$ the dual value $\\leq2\\,\\text{OPT}$.",
          "**Scale.** Interior-point solvers handle LPs with millions of variables, where the number of simplex vertices ($\\binom{m}{n}$-sized) is astronomical.",
        ],
        mistakes: [
          "Forgetting that the simplex path can cycle without an anti-cycling rule.",
          "Reading Farkas' lemma as a statement about optimization rather than feasibility.",
          "Using an interior-point solution as a vertex without a clean-up step.",
        ],
        formulas: [
          "Farkas: $\\exists x\\geq0:Ax=b$ xor $\\exists y:A^\\top y\\geq0,\\ b^\\top y<0$",
          "primal-dual approximation: $\\text{cost}\\leq\\alpha\\cdot\\text{dual value}\\leq\\alpha\\,\\text{OPT}$",
          "interior-point: Newton steps on a barrier, polynomial iterations",
        ],
      },
      quiz: [
        mc("Basics", "The feasible region of a linear program is", "a convex polytope", ["a circle", "always empty", "a single point"], "Defined by linear inequalities."),
        mc("Basics", "If an LP has an optimal solution, one is attained at", "a vertex of the feasible region", ["the center", "every point", "the origin only"], "The objective is linear."),
        mc("Key ideas", "Weak duality says that for feasible $x$ and $y$", "$c^\\top x\\leq b^\\top y$", ["$c^\\top x\\geq b^\\top y$", "$c^\\top x=0$", "$x=y$"], "Dual solutions bound the primal."),
        mc("Key ideas", "By complementary slackness, if a primal constraint has slack at the optimum then", "its dual variable is $0$", ["its dual variable is positive", "the problem is infeasible", "the primal is unbounded"], "$y_i(b-Ax)_i=0$."),
        mc("Worked examples", "The optimum of $\\max3x+2y$ with $x+y\\leq4$, $x+3y\\leq7$, $x\\leq3$ is", "$11$", ["$10.5$", "$12$", "$9$"], "At $(3,1)$."),
        mc("Worked examples", "The dual solution $(u,v,w)=(2,0,1)$ has objective", "$11$", ["$14$", "$8$", "$7$"], "$4\\cdot2+3\\cdot1$."),
        mc("Worked examples", "In the example the dual variable $v$ is $0$ because", "the constraint $x+3y\\leq7$ has slack ($6<7$)", ["it is infeasible", "it is the objective", "$y=0$"], "Complementary slackness.", true),
        mc("Theory and proofs", "Strong duality states that", "the optimal primal and dual values are equal", ["the primal is always larger", "the dual is always infeasible", "they differ by a constant"], "A dual solution certifies optimality."),
        mc("Theory and proofs", "LP is solvable in polynomial time by", "the ellipsoid and interior-point methods", ["only simplex", "brute force", "it is $\\mathsf{NP}$-hard"], "Khachiyan 1979, Karmarkar 1984."),
        mc("Theory and proofs", "Max-flow min-cut is", "a special case of LP strong duality", ["unrelated to LP", "a consequence of simplex only", "false for integers"], "The dual of max-flow is min-cut.", true),
        mc("Common mistakes", "An LP can fail to have an optimal solution because it may be", "infeasible or unbounded", ["linear", "convex", "bounded"], "Three outcomes."),
        mc("Common mistakes", "The LP relaxation of an integer program", "need not have an integral optimum", ["always has an integral optimum", "is $\\mathsf{NP}$-hard", "is infeasible"], "The integrality gap measures this."),
        mc("Common mistakes", "Simplex is", "exponential in the worst case but fast in practice", ["polynomial in the worst case", "slow in practice", "an interior-point method"], "Klee-Minty cubes.", true),
        mc("Quick reference", "The dual of $\\max c^\\top x$, $Ax\\leq b$, $x\\geq0$ is", "$\\min b^\\top y$, $A^\\top y\\geq c$, $y\\geq0$", ["$\\max b^\\top y$, $Ay\\leq c$", "$\\min c^\\top y$, $Ay\\geq b$", "$\\max c^\\top y$"], "One dual variable per primal constraint."),
        mc("Quick reference", "A dual variable can be read as", "the shadow price of its constraint", ["the slack", "the objective", "an integer count"], "The marginal value of one more unit."),
      ],
    },
  );

  // ---- Amortized analysis: cost of each of 17 appends, and the potential. ----
  const appendCosts = (() => {
    const c = chart({ x: [0, 18], y: [0, 20], pad: { l: 40, r: 16, t: 24, b: 40 } });
    const cost = (i) => (i > 1 && ((i - 1) & (i - 2)) === 0 ? i : 1);
    let inner = c.axes({ xlabel: "append number i", ylabel: "actual cost", origin: false, xticks: [[1], [5], [9], [13], [17]], yticks: [[5], [10], [15]] });
    for (let i = 1; i <= 17; i++) {
      inner += c.rect(i - 0.35, 0, i + 0.35, cost(i), cost(i) > 1 ? "fg-fill-b" : "fg-fill-a");
      if (cost(i) > 1) inner += c.text(i, cost(i) + 1.2, String(cost(i)), label("fg-tb", "middle", 11));
    }
    inner += c.line(0, 3, 18, 3, "fg-c", true) + c.text(7, 4.4, "amortized 3", label("fg-tc", "middle", 11));
    return c.wrap(inner, "Bar chart of the actual cost of each of the first 17 appends to a doubling array: cost 1 for most appends and spikes of 2, 3, 5, 9 and 17 at appends 2, 3, 5, 9 and 17, with a dashed line at the amortized cost 3");
  })();
  const potential = (() => {
    const c = chart({ x: [0, 18], y: [0, 18], pad: { l: 40, r: 16, t: 24, b: 40 } });
    const phi = [1, 2, 2, 4, 2, 4, 6, 8, 2, 4, 6, 8, 10, 12, 14, 16, 2];
    let inner = c.axes({ xlabel: "append number i", ylabel: "potential", origin: false, xticks: [[1], [5], [9], [13], [17]], yticks: [[5], [10], [15]] });
    phi.slice(1).forEach((v, i) => { inner += c.line(i + 1, phi[i], i + 2, v, "fg-a"); });
    phi.forEach((v, i) => { inner += c.point(i + 1, v, "fg-dot", 3.5); });
    inner += c.text(8.5, 17.2, "potential 2 size - capacity", label("fg-ta", "middle", 11));
    inner += c.text(10.6, 1.0, "drops to 2 at every resize (appends 3, 5, 9, 17)", label("fg-tm", "middle", 10));
    return c.wrap(inner, "Line chart of the potential 2 times size minus capacity over the first 17 appends of a doubling array: it climbs by 2 per append and falls back to 2 at each resize, at appends 3, 5, 9 and 17");
  })();
  FIGURES["amortized-analysis-aggregate-accounting-potential"] = [
    { section: "Key ideas", caption: "Rare expensive appends (orange) are paid for by the cheap ones: the average stays at 3.", svg: appendCosts },
    { section: "Worked examples", caption: "The potential stores the work saved by cheap appends and pays for each resize.", svg: potential },
  ];

  // ---- Randomized algorithms: Las Vegas versus Monte Carlo; Freivalds on four test vectors. ----
  const twoKinds = (() => {
    let inner = rect(20, 20, 200, 120, "fg-box", 8) + rect(260, 20, 200, 120, "fg-box", 8);
    inner += text(120, 44, "Las Vegas", label("fg-ta", "middle", 14)) + text(360, 44, "Monte Carlo", label("fg-tb", "middle", 14));
    inner += text(120, 72, "answer: always correct", label("fg-t", "middle", 12)) + text(360, 72, "answer: wrong with prob. ε", label("fg-t", "middle", 12));
    inner += text(120, 98, "time: random", label("fg-t", "middle", 12)) + text(360, 98, "time: fixed", label("fg-t", "middle", 12));
    inner += text(120, 124, "random-pivot quicksort", label("fg-tm", "middle", 11)) + text(360, 124, "Freivalds, Miller-Rabin, Karger", label("fg-tm", "middle", 11));
    inner += text(240, 168, "k independent Monte Carlo runs: error ≤ ε^k", label("fg-tc", "middle", 13));
    inner += text(240, 192, "Las Vegas can be cut off and restarted to give Monte Carlo", label("fg-tm", "middle", 11));
    return FG.svg(inner, "Two boxes comparing Las Vegas algorithms, which are always correct with random running time, and Monte Carlo algorithms, which have fixed running time and a small error probability; repeating a Monte Carlo algorithm k times reduces the error to epsilon to the power k", { w: 480, h: 210 });
  })();
  const freivalds = (() => {
    const rows = [["(0, 0)", "(0, 0)", "(0, 0)", "missed", false], ["(0, 1)", "(22, 50)", "(22, 51)", "caught", true], ["(1, 0)", "(19, 43)", "(19, 43)", "missed", false], ["(1, 1)", "(41, 93)", "(41, 94)", "caught", true]];
    let inner = text(240, 18, "Freivalds: is AB = C' ? (C' is wrong in one entry)", label("fg-ta", "middle", 13));
    ["r", "A(Br)", "C'r", "result"].forEach((h, i) => { inner += text([60, 170, 290, 410][i], 44, h, label("fg-tm", "middle", 12)); });
    rows.forEach(([r, left, right, result, caught], k) => {
      const y = 54 + k * 38;
      inner += rect(20, y, 440, 30, caught ? "fg-fill-b" : "fg-fill-a", 4);
      [r, left, right].forEach((v, i) => { inner += text([60, 170, 290][i], y + 20, v, label("fg-t", "middle", 12)); });
      inner += text(410, y + 20, result, label(caught ? "fg-tb" : "fg-ta", "middle", 12));
    });
    inner += text(240, 232, "2 of 4 vectors catch the error: error probability 1/2 per trial", label("fg-tm", "middle", 11));
    return FG.svg(inner, "Table of four test vectors r for Freivalds' check on a product with one wrong entry: for r equal to (0,0) and (1,0) both sides agree and the error is missed, for (0,1) and (1,1) the two sides differ and the error is caught, so half of the vectors detect it", { w: 480, h: 246 });
  })();
  FIGURES["randomized-algorithms-las-vegas-monte-carlo-freivalds-karger"] = [
    { section: "Key ideas", caption: "Las Vegas: random time, always right. Monte Carlo: fixed time, small chance of error.", svg: twoKinds },
    { section: "Worked examples", caption: "Freivalds' test: half of the random vectors expose a wrong product.", svg: freivalds },
  ];

  // ---- Approximation: vertex cover on the hexagon with a chord; list scheduling Gantt. ----
  const hexagon = (() => {
    const pts = [1, 2, 3, 4, 5, 6].map((v, i) => [345 + 85 * Math.cos((Math.PI / 3) * i - Math.PI / 2), 118 + 85 * Math.sin((Math.PI / 3) * i - Math.PI / 2)]);
    const edges = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [1, 4]];
    const matched = new Set(["0-1", "2-3", "4-5"]);
    let inner = "";
    edges.forEach(([a, b]) => { inner += line(pts[a][0], pts[a][1], pts[b][0], pts[b][1], matched.has(`${a}-${b}`) ? "fg-b" : "fg-ink"); });
    pts.forEach(([x, y], i) => { inner += circle(x, y, 15, i % 2 === 0 ? "fg-fill-c" : "fg-fill-a") + text(x, y + 4, String(i + 1), label("fg-t", "middle", 12)); });
    inner += text(14, 60, "orange edges: matching M", label("fg-tb", "start", 12)) + text(14, 80, "algorithm takes all 6 endpoints", label("fg-t", "start", 11));
    inner += text(14, 100, "green vertices: optimal cover", label("fg-tc", "start", 12)) + text(14, 120, "{1, 3, 5} has size 3", label("fg-t", "start", 11));
    inner += text(240, 232, "ALG = 2|M| = 6, OPT = 3, ratio 2 (tight)", label("fg-tm", "middle", 12));
    return FG.svg(inner, "A hexagon with vertices 1 to 6 and a chord between 2 and 5; the matching edges 1-2, 3-4 and 5-6 are highlighted, the algorithm takes all six endpoints, and the optimal cover is the vertices 1, 3 and 5", { w: 480, h: 246 });
  })();
  const gantt = (() => {
    const unit = 56;
    const bar = (x0, y, len, cls, str) => rect(x0, y, len * unit, 24, cls, 3) + text(x0 + (len * unit) / 2, y + 16, str, label("fg-t", "middle", 11));
    let inner = text(240, 16, "6 unit jobs then one job of length 3, m = 3 machines", label("fg-ta", "middle", 13));
    inner += text(20, 48, "list scheduling", label("fg-tb", "start", 12));
    [0, 1, 2].forEach((m) => { inner += text(34, 76 + m * 30, "M" + (m + 1), label("fg-tm", "middle", 11)) + bar(60, 62 + m * 30, 1, "fg-fill-a", "1") + bar(60 + unit, 62 + m * 30, 1, "fg-fill-a", "1"); });
    inner += bar(60 + 2 * unit, 62, 3, "fg-fill-b", "3");
    inner += text(60 + 5 * unit + 6, 78, "makespan 5", label("fg-tb", "start", 11));
    inner += text(20, 168, "optimal", label("fg-tc", "start", 12));
    inner += text(34, 196, "M1", label("fg-tm", "middle", 11)) + bar(60, 182, 3, "fg-fill-b", "3");
    [1, 2].forEach((m) => { inner += text(34, 196 + m * 30, "M" + (m + 1), label("fg-tm", "middle", 11)); [0, 1, 2].forEach((k) => { inner += bar(60 + k * unit, 182 + m * 30, 1, "fg-fill-a", "1"); }); });
    inner += text(60 + 3 * unit + 6, 198, "makespan 3", label("fg-tc", "start", 11));
    inner += text(240, 284, "ratio 5/3 = 2 - 1/3", label("fg-tm", "middle", 12));
    return FG.svg(inner, "Two schedules on three machines: list scheduling gives each machine two unit jobs and then puts the length three job on the first machine for a makespan of five, while the optimal schedule puts the long job alone on one machine and three unit jobs on each of the others for a makespan of three", { w: 480, h: 294 });
  })();
  FIGURES["approximation-algorithms-vertex-cover-set-cover-scheduling-tsp"] = [
    { section: "Key ideas", caption: "The matching algorithm takes both endpoints of each matched edge; any cover needs one per edge.", svg: hexagon },
    { section: "Worked examples", caption: "Greedy list scheduling is at most 2 - 1/m times optimal, and this input attains it.", svg: gantt },
  ];

  // ---- Network flow: the network with its capacities, and the final flow with the minimum cut. ----
  const flowNet = (final) => {
    const P = { s: [50, 120], a: [170, 50], b: [170, 190], c: [320, 50], d: [320, 190], t: [440, 120] };
    const E = [["s", "a", 10, 10], ["s", "b", 10, 9], ["a", "b", 2, 0], ["a", "c", 4, 4], ["a", "d", 8, 6], ["b", "d", 9, 9], ["c", "t", 10, 9], ["d", "c", 6, 5], ["d", "t", 10, 10]];
    const off = { "s-a": [-10, -6], "s-b": [-10, 12], "a-b": [12, 4], "a-c": [0, -8], "a-d": [-14, -14], "b-d": [0, 14], "c-t": [12, -6], "d-c": [14, 0], "d-t": [12, 12] };
    let inner = "";
    E.forEach(([u, v, cap, flow]) => {
      const [x1, y1] = P[u]; const [x2, y2] = P[v];
      const dx = x2 - x1; const dy = y2 - y1; const len = Math.hypot(dx, dy);
      const sx = x1 + (dx / len) * 18; const sy = y1 + (dy / len) * 18; const ex = x2 - (dx / len) * 20; const ey = y2 - (dy / len) * 20;
      const saturated = flow === cap;
      inner += arrow(sx, sy, ex, ey, final && saturated ? "fg-b" : "fg-ink");
      const [ox, oy] = off[`${u}-${v}`];
      inner += text((x1 + x2) / 2 + ox, (y1 + y2) / 2 + oy, final ? `${flow}/${cap}` : String(cap), label(final && saturated ? "fg-tb" : "fg-t", "middle", 11));
    });
    Object.entries(P).forEach(([name, [x, y]]) => { inner += circle(x, y, 16, name === "s" || name === "t" ? "fg-fill-c" : "fg-fill-a") + text(x, y + 4, name, label("fg-t", "middle", 12)); });
    if (final) {
      inner += '<ellipse cx="110" cy="155" rx="100" ry="62" class="fg-d" stroke-dasharray="5 4"/>';
      inner += text(110, 232, "S = {s, b}", label("fg-tc", "middle", 11));
      inner += text(240, 246, "flow 19 = cut s→a (10) + b→d (9); saturated edges in orange", label("fg-tm", "middle", 11));
    } else {
      inner += text(240, 246, "edge labels are capacities; find the largest flow from s to t", label("fg-tm", "middle", 11));
    }
    return inner;
  };
  FIGURES["network-flow-max-flow-min-cut-matching"] = [
    { section: "Key ideas", caption: "A flow network: each edge has a capacity.", svg: FG.svg(flowNet(false), "A flow network with source s, sink t and four inner vertices a, b, c and d, with the capacities s to a 10, s to b 10, a to b 2, a to c 4, a to d 8, b to d 9, c to t 10, d to c 6 and d to t 10", { w: 480, h: 260 }) },
    { section: "Worked examples", caption: "The maximum flow of 19, and the minimum cut that proves it.", svg: FG.svg(flowNet(true), "The same network with the maximum flow written as flow over capacity on each edge, the saturated edges highlighted, and a dashed minimum cut separating s and b from the rest with capacity 19", { w: 480, h: 260 }) },
  ];

  // ---- Linear programming: weak duality sandwich; the feasible polygon. ----
  const sandwich = (() => {
    let inner = text(240, 20, "weak duality: every primal value ≤ every dual value", label("fg-ta", "middle", 13));
    inner += arrow(30, 132, 450, 132, "fg-ink");
    inner += rect(40, 70, 160, 44, "fg-fill-a", 6) + text(120, 97, "primal feasible values", label("fg-ta", "middle", 12));
    inner += rect(280, 70, 160, 44, "fg-fill-b", 6) + text(360, 97, "dual feasible values", label("fg-tb", "middle", 12));
    inner += circle(240, 132, 7, "fg-fill-c") + text(240, 160, "optimum: both meet at 11", label("fg-tc", "middle", 12));
    inner += text(120, 62, "(3,1): 11  (0,0): 0", label("fg-tm", "middle", 10)) + text(360, 62, "(2,0,1): 11  (4,0,0): 16", label("fg-tm", "middle", 10));
    inner += text(240, 190, "max 3x+2y  ≤  min 4u+7v+3w, and strong duality makes them equal", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A number line with the values of primal feasible solutions on the left, dual feasible solutions on the right, and the common optimal value 11 where they meet", { w: 480, h: 206 });
  })();
  const polygon = (() => {
    const c = chart({ x: [-0.5, 4.5], y: [-0.5, 4], pad: { l: 40, r: 16, t: 20, b: 40 } });
    const verts = [[0, 0], [3, 0], [3, 1], [2.5, 1.5], [0, 7 / 3]];
    let inner = c.axes({ xlabel: "x", ylabel: "y", xticks: [[1], [2], [3], [4]], yticks: [[1], [2], [3]] });
    inner += poly(verts.map(([x, y]) => [c.X(x), c.Y(y)]), "fg-fill-a");
    inner += c.line(0, 11 / 2, 3.67, 0, "fg-b", true);
    verts.forEach(([x, y]) => { inner += c.point(x, y, "fg-dot", 4); });
    inner += c.text(3.12, 1.2, "(3,1)  value 11", label("fg-tb", "start", 11)) + c.text(2.05, 1.9, "(2.5,1.5)  10.5", label("fg-t", "end", 10));
    inner += c.text(3.1, -0.3, "(3,0)  9", label("fg-t", "start", 10)) + c.text(0.1, 2.75, "(0,2.33)  4.67", label("fg-t", "start", 10));
    inner += c.text(0.2, 0.25, "(0,0)  0", label("fg-t", "start", 10));
    return c.wrap(inner, "The feasible region of the example linear program as a polygon with vertices (0,0), (3,0), (3,1), (2.5,1.5) and (0, 2.33), each labelled with its objective value 3x plus 2y; the dashed objective line 3x plus 2y equals 11 touches the polygon at the vertex (3,1)");
  })();
  FIGURES["linear-programming-simplex-duality-complementary-slackness"] = [
    { section: "Key ideas", caption: "Any dual solution is an upper bound for every primal solution; at the optimum they meet.", svg: sandwich },
    { section: "Worked examples", caption: "The optimum is at a vertex: the line 3x + 2y = 11 just touches the region at (3,1).", svg: polygon },
  ];
})();
