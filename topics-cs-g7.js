// Built-in topics (Computer Science, graduate, batch 7: databases and information): query
// optimization, distributed databases, information retrieval, data mining.
(() => {
  const { chart, text, line, arrow, rect, circle, poly } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const GRAD_NOTE = "Graduate-level guide. Definitions and theorems are standard; for full proofs and more examples, use a textbook alongside it.";

  TOPICS.push(
    {
      id: "query-optimization-join-ordering-cardinality-estimation-worst-case-optimal",
      subject: "Computer Science",
      stage: "Graduate",
      review: GRAD_NOTE,
      title: "Query Optimization: Join Ordering, Cardinality Estimation and Worst-Case Optimal Joins",
      keywords: ["selinger dynamic programming for join ordering", "cardinality estimation errors and the independence assumption", "relational algebra equivalence rules and predicate pushdown", "left deep versus bushy join trees", "histograms and sampling for selectivity estimation", "worst case optimal join and the agm bound", "logical versus physical query plans", "learned query optimizers and adaptive execution", "why does the optimizer choose a bad plan", "how many join orders are there for ten tables"],
      intro: [
        "A declarative query such as `SELECT ... FROM A JOIN B JOIN C WHERE ...` says **what** is wanted, never **how** to compute it. The **query optimizer** chooses the how: it picks among a huge space of equivalent **execution plans** the one with the lowest estimated cost. The choice can make a query run in milliseconds or in hours, so optimization is among the most valuable and most intricate components of a database system. This guide goes behind the scenes: how the plan space is searched, how costs are estimated and why the estimates are the weak point.",
        "Optimization proceeds in stages. The query is parsed into a **logical plan**, a tree of relational-algebra operators. **Rewrite rules** apply equivalences that are almost always beneficial (push selections and projections down, merge subqueries, remove redundant joins). A **cost-based** search then chooses a **physical plan**: join order and shape, access paths (index or scan) and physical operators (nested loops, hash join, merge join). The cost of a plan is predicted from a **cost model** (page I/O, CPU, network) applied to **estimated cardinalities**, the number of rows each operator produces.",
        "Two facts drive the subject. The **search space is enormous** (a ten-table join has millions of orders), so optimizers use dynamic programming and heuristics. And **cardinality estimation is hard and often wrong**, because it must predict the size of intermediate results of joins from small statistics, and errors multiply through a plan; the best search is useless if the estimates are off by a factor of a thousand. Recent research attacks both: learned estimators and **worst-case optimal joins** that avoid the problem for cyclic queries.",
      ],
      key: [
        "**Equivalences:** selection pushdown $\\sigma_p(R\\bowtie S)=\\sigma_p(R)\\bowtie S$ when $p$ mentions only $R$; join commutativity $R\\bowtie S=S\\bowtie R$ and associativity $(R\\bowtie S)\\bowtie T=R\\bowtie(S\\bowtie T)$; projection pushdown; $\\sigma_{p\\land q}=\\sigma_p\\sigma_q$.",
        "**Cost model:** page reads and writes dominate on disk; CPU, memory and network matter for in-memory and distributed systems. Costs of operators: block nested loops $|R|+\\lceil|R|/(B-2)\\rceil|S|$ pages; in-memory/grace hash join $\\approx|R|+|S|$ or $3(|R|+|S|)$; index nested loops $|R|+|R|_{tuples}\\times(\\text{probe cost})$.",
        "**Search space:** $n!$ left-deep orders; $\\frac{(2(n-1))!}{(n-1)!}$ bushy trees. **Selinger dynamic programming** keeps the best plan for every subset of tables (and every \"interesting order\"): $O(n2^{n-1})$ for left-deep, $O(3^n)$ for bushy.",
        "**Cardinality estimation:** selectivity of $a=c$ is $\\frac1{V(a)}$ (uniform assumption) or read from a **histogram**; conjunctions assume **independence** ($s_1\\cdot s_2$); equi-join size $\\frac{|R||S|}{\\max(V(R,a),V(S,a))}$.",
        "**Why estimates fail:** correlated columns, skew, stale statistics, predicates on expressions, and join-size estimates that compound errors over many joins (errors often grow exponentially with the number of joins).",
        "**Mitigations:** multi-column and sampled statistics, **adaptive execution** (re-optimize at run time when actual sizes differ), **plan hints**, and **learned** cardinality estimators and cost models.",
        "**Worst-case optimal joins:** algorithms such as **Generic Join/Leapfrog Triejoin** run in time bounded by the **AGM bound** on the output size, beating any plan of pairwise joins on cyclic queries like triangles.",
      ],
      theory: [
        "**Why push selections down.** A join produces up to $|R||S|$ rows, so reducing the inputs **before** joining shrinks everything above. Consider orders joined to customers where a filter keeps $1\\%$ of the customers: filtering first builds a hash table on $10^3$ customers instead of $10^5$ and probes it with the orders; joining first would build the table on all customers and then discard $99\\%$ of the join output. Rewrite rules like this are **heuristic** (always applied) because they almost never hurt; choices that depend on data sizes (join order, join algorithm, index use) need a cost model.",
        "**Dynamic programming and its limits.** The principle of optimality for join trees says that the best plan for a set $S$ of tables combines the best plans for two disjoint subsets whose union is $S$. Selinger's algorithm builds plans for sets of size $1,2,\\ldots,n$, keeping for each set the cheapest plan overall and the cheapest plan for each **interesting order** (a sort order useful to a later merge join, `ORDER BY` or `GROUP BY`). This examines $2^n$ subsets, not $n!$ orders, which makes up to about $15$ to $20$ tables feasible; larger queries use greedy methods, randomized search or genetic algorithms, and a pure left-deep search that avoids Cartesian products.",
        "**The estimation problem.** Statistics are small summaries: row counts, distinct counts, **equi-depth histograms** (each bucket holds the same number of rows) and most-common-value lists. They give good estimates for a single predicate on one column. But multi-column and join predicates require assumptions: **independence** between predicates, **uniformity** within buckets and **containment** of join key values (every value of the smaller key set appears in the larger). When data are correlated (city and country, make and model, shipping date and order date) the independence assumption underestimates by orders of magnitude, and the optimizer then picks nested loops for a join it believes returns $10$ rows but that returns $10^5$.",
        "**Cyclic queries and worst-case optimality.** For a query shaped as a cycle (the **triangle** $R(a,b)\\bowtie S(b,c)\\bowtie T(a,c)$) any plan that joins two tables first can create an intermediate result of size $\\Theta(N^2)$ even when the final output is at most $N^{3/2}$ (the **AGM bound** $\\prod|R_i|^{x_i}$ from the fractional edge cover). Worst-case optimal algorithms process one **variable** at a time, intersecting the possible values of $a$ from all tables that contain it, then of $b$, then of $c$, so that no intermediate result exceeds the bound. They are used for graph pattern queries and in systems like LogicBlox and some modern engines.",
      ],
      proofs: [
        "**Counting the plan space.** For $n=5$ tables there are $5!=120$ left-deep orders and $\\frac{8!}{4!}=1680$ bushy trees; for $n=10$ there are $10!=3{,}628{,}800$ left-deep orders and $\\frac{18!}{9!}=17{,}643{,}225{,}600$ bushy trees. Dynamic programming over subsets examines only $2^{10}=1024$ subsets (about $n2^{n-1}=5120$ extension steps for left-deep trees, and $3^{10}=59{,}049$ for bushy): the difference between hours and milliseconds of optimization time.",
        "**Join costs in page I/Os.** Let $R$ have $1000$ pages ($10^5$ tuples) and $S$ have $100$ pages ($10^4$ tuples), with $B=102$ buffer pages. Block nested loops with $S$ as the outer relation: $100+\\lceil100/100\\rceil\\cdot1000=1100$ reads. With $R$ outer: $1000+\\lceil1000/100\\rceil\\cdot100=2000$. Hash join building a hash table on the smaller $S$ (it fits in memory): $1000+100=1100$. If neither fits, Grace hash join costs $3(1000+100)=3300$. Index nested loops over an index on $R$ with $4$ I/Os per probe for each of $10^4$ tuples of $S$: $100+10^4\\cdot4=40{,}100$, far worse here because the join is not selective. The best algorithm depends on sizes and indexes, which is exactly why a cost model is needed.",
        "**Join order changes intermediate sizes.** Tables $R,S,T$ with $1000$, $100$ and $10$ rows and join selectivities $R\\bowtie S$: $0.01$, $S\\bowtie T$: $0.1$, $R\\bowtie T$: $0.001$. Order $(R\\bowtie S)\\bowtie T$ builds an intermediate result of $1000\\cdot100\\cdot0.01=1000$ rows; $(S\\bowtie T)\\bowtie R$ builds $100\\cdot10\\cdot0.1=100$ rows; $(R\\bowtie T)\\bowtie S$ builds only $1000\\cdot10\\cdot0.001=10$ rows. All three end with the same final result of $1$ row, but the work is proportional to the intermediate sizes: starting from the most selective pair is $100$ times cheaper than the worst order.",
        "**Independence assumption in numbers.** A table of $100{,}000$ rows has two columns with $10$ equally likely values each, with $b=a$ in every row (perfect correlation). The predicate $a=1\\land b=1$ has selectivity $0.1\\cdot0.1=0.01$ under independence, so the optimizer estimates $1000$ rows; the true count is about $10{,}000$ ($9{,}919$ in a simulation), an underestimate by a factor of $10$. Three such correlated predicates in one query would give a factor of $100$ to $1000$, enough to choose a nested loop where a hash join is needed.",
        "**Equi-join size and error compounding.** $|R|=10^5$, $|S|=10^4$, join key with $V(R,a)=V(S,a)=10^4$ distinct values: estimated size $\\frac{10^5\\cdot10^4}{10^4}=10^5$. If each of $5$ successive joins is underestimated by only a factor of $4$ the final estimate is off by $4^5=1024$: errors multiply, so the last operators of a deep plan are planned with almost arbitrary numbers. This is why adaptive execution (checking actual row counts at pipeline breakers and switching plan) pays off.",
        "**Triangle query and the AGM bound.** Let each of $R(a,b)$, $S(b,c)$, $T(a,c)$ have $N=10^6$ tuples. Any pairwise plan, for instance $(R\\bowtie S)\\bowtie T$, can produce an intermediate result of up to $N^2=10^{12}$ tuples (if all $R$ and $S$ tuples share one value of $b$), while the final output is at most $N^{3/2}=10^9$ by the AGM bound (fractional edge cover with weight $\\frac12$ on each relation). A worst-case optimal join that binds $a$, then $b$, then $c$ and intersects sorted lists at each step runs in $O(N^{3/2})$: about a thousand times fewer tuples than the pairwise plan in the worst case.",
      ],
      example: [
        "**PostgreSQL, Oracle, SQL Server.** All use cost-based optimizers with histograms, dynamic programming for small join counts (PostgreSQL's genetic optimizer takes over beyond $12$ tables by default) and hints or extended statistics (`CREATE STATISTICS` for correlated columns) to correct bad plans.",
        "**Analytics engines.** Systems like Spark SQL and Snowflake use cost-based join reordering with adaptive query execution, choosing broadcast or shuffle joins at run time from observed sizes.",
        "**Graph and knowledge-graph queries.** Triangle, clique and pattern queries benefit from worst-case optimal joins (used in engines such as Umbra and in graph databases), where classical join trees blow up.",
      ],
      mistakes: [
        "Trusting the optimizer's row estimates blindly: compare `EXPLAIN ANALYZE` actual rows with estimated rows to find the misestimate.",
        "Assuming a more complex plan space always gives a better plan when the estimates it relies on are wrong.",
        "Forgetting to refresh statistics after large data changes, so that histograms describe old data.",
        "Writing predicates on expressions or functions of a column (`WHERE lower(name)=...`), which defeats both indexes and histograms.",
        "Believing that a left-deep tree is always best: bushy trees and different join algorithms can be much cheaper for some queries.",
      ],
      formulas: [
        "left-deep orders $n!$; bushy trees $\\frac{(2(n-1))!}{(n-1)!}$; DP subsets $2^n$",
        "block nested loops: $|R|+\\lceil|R|/(B-2)\\rceil\\cdot|S|$; Grace hash join $3(|R|+|S|)$",
        "equi-join size: $|R\\bowtie S|\\approx\\frac{|R||S|}{\\max(V(R,a),V(S,a))}$",
        "independence: $\\text{sel}(p\\land q)\\approx\\text{sel}(p)\\,\\text{sel}(q)$",
        "AGM bound for the triangle query: $N^{3/2}$",
      ],
      deep: {
        intro: [
          "**Sketches and sampling.** Cardinality estimation can use probabilistic summaries: **HyperLogLog** for distinct counts, **count-min sketches** for frequencies, and **samples** of tables or join samples (index-based join sampling), which handle correlations that histograms cannot. **Query-driven** and **learned** estimators (deep autoregressive models of a table's joint distribution, graph neural networks over query plans) reduce estimation error by orders of magnitude on benchmarks, at the cost of training and robustness issues.",
          "**Robust and adaptive optimization.** Instead of the single best plan for the estimated cardinality, **robust** optimizers choose plans that behave acceptably over a range of cardinalities; **adaptive** operators (symmetric hash joins, eddies, adaptive join ordering during execution) change the plan as the true sizes appear. Interesting-orders and physical-property reasoning in Cascades and Volcano frameworks structure the search with rules and memoization (the \"memo\" table).",
          "**Yannakakis and tree-width.** For **acyclic** queries Yannakakis's algorithm (a semijoin reduction pass up and down a join tree) computes the output in time linear in the input plus output size; cyclic queries of bounded **hypertree width** reduce to acyclic ones. This theory underlies both distributed semijoin strategies and the worst-case optimal join algorithms.",
        ],
        key: [
          "**HyperLogLog, count-min, samples:** compact statistics.",
          "**Cascades/Volcano memo:** rule-based search with memoization.",
          "**Yannakakis:** acyclic queries in linear time.",
        ],
        example: [
          "**HyperLogLog.** About $1.5$ KB of registers estimate the number of distinct values of a billion-row column within about $2\\%$.",
          "**Semijoin reduction.** For the acyclic query $R(a,b)\\bowtie S(b,c)$, first remove from $R$ the tuples whose $b$ is absent from $S$ and from $S$ those absent from $R$; every remaining tuple takes part in the result, so intermediate sizes never exceed the output.",
          "**Adaptive join.** If an operator expected $10^3$ rows but sees $10^6$, it can switch from index nested loops to a hash join at run time.",
        ],
        mistakes: [
          "Expecting a learned estimator to be correct on data distributions it never saw.",
          "Applying Yannakakis's linear-time bound to cyclic queries.",
          "Treating the optimizer's cost units as seconds.",
        ],
        formulas: [
          "HyperLogLog relative error $\\approx1.04/\\sqrt m$ with $m$ registers",
          "Yannakakis: $O(|\\text{input}|+|\\text{output}|)$ for acyclic queries",
          "hypertree width $w$: time $O(N^w)$",
        ],
      },
      quiz: [
        mc("Basics", "A cost-based optimizer chooses among equivalent plans by", "estimating their costs from statistics", ["running all of them", "reading the SQL text length", "random choice"], "It uses a cost model and estimated cardinalities."),
        mc("Basics", "Pushing a selection below a join is usually good because it", "reduces the size of the inputs to the join", ["changes the result", "removes the join", "adds an index"], "Fewer rows to join."),
        mc("Key ideas", "Selinger's dynamic programming reduces the number of join orders examined from $n!$ to about", "$2^n$ subsets", ["$n$", "$n^2$", "$(2n)!$"], "Best plan per subset."),
        mc("Key ideas", "The independence assumption estimates the selectivity of $p\\land q$ as", "$\\text{sel}(p)\\cdot\\text{sel}(q)$", ["$\\text{sel}(p)+\\text{sel}(q)$", "$\\max$ of them", "$0$"], "It fails for correlated columns."),
        mc("Worked examples", "For $10$ tables the number of left-deep join orders is", "$3{,}628{,}800$", ["$100$", "$1024$", "$59{,}049$"], "$10!$."),
        mc("Worked examples", "In the page-I/O example the in-memory hash join on $S$ costs", "$1100$ page reads", ["$3300$", "$40{,}100$", "$2000$"], "$|R|+|S|=1000+100$."),
        mc("Worked examples", "The join order $(R\\bowtie T)\\bowtie S$ in the example creates an intermediate result of", "$10$ rows", ["$1000$ rows", "$100$ rows", "$1$ row"], "The most selective pair first.", true),
        mc("Theory and proofs", "A perfectly correlated pair of predicates each with selectivity $0.1$ is estimated as", "$0.01$ but is really $0.1$", ["$0.1$ and $0.1$", "$0.2$", "$1$"], "A factor of $10$ underestimate."),
        mc("Theory and proofs", "The AGM bound for the triangle query on $N$ tuples per table is", "$N^{3/2}$", ["$N^2$", "$N$", "$N^3$"], "Fractional edge cover with weights $\\frac12$."),
        mc("Theory and proofs", "Worst-case optimal joins avoid large intermediate results by", "binding one variable at a time and intersecting candidate values", ["joining two tables at a time", "sorting only", "using indexes only"], "Generic join / leapfrog triejoin.", true),
        mc("Common mistakes", "Comparing estimated rows with actual rows in `EXPLAIN ANALYZE` helps to", "find misestimates that cause bad plans", ["speed up queries by itself", "update statistics automatically", "choose indexes"], "Look for large ratios."),
        mc("Common mistakes", "Stale statistics lead the optimizer to", "plan for data that no longer exists", ["use better plans", "ignore indexes only", "skip the cost model"], "Refresh them after large changes."),
        mc("Common mistakes", "A left-deep tree is", "not always the cheapest; bushy trees can be better", ["always optimal", "never valid", "required for hash joins"], "Different shapes suit different queries.", true),
        mc("Quick reference", "Errors in cardinality estimates over a multi-join plan", "tend to compound, growing with the number of joins", ["cancel out", "vanish", "are constant"], "$4^5=1024$ for five factors of $4$."),
        mc("Quick reference", "Adaptive query execution", "changes the plan at run time using observed sizes", ["only uses statistics", "removes the optimizer", "is a type of index"], "It corrects bad estimates."),
      ],
    },
    {
      id: "distributed-databases-partitioning-distributed-queries-atomic-commit",
      subject: "Computer Science",
      stage: "Graduate",
      review: GRAD_NOTE,
      title: "Distributed Databases: Partitioning, Distributed Queries and Atomic Commit",
      keywords: ["hash and range partitioning of tables", "distributed query processing and data shipping", "semijoin reduction for distributed joins", "two phase commit blocking and paxos commit", "spanner truetime and external consistency", "deterministic databases and calvin", "parallel hash join and repartitioning", "partition skew and hot keys", "shared nothing database architecture", "newsql distributed sql databases", "how do distributed transactions commit across shards"],
      intro: [
        "One machine cannot store or process the data of a large service: the table is too big, the query rate too high, or the data must survive the loss of a data center and sit close to users on several continents. A **distributed database** spreads data over many nodes while presenting the **illusion of a single database** with SQL and transactions. Doing this well means answering three questions: how to **partition** the data across nodes, how to **execute queries** whose data live on several nodes without moving too many bytes, and how to **commit transactions** atomically across nodes when any of them can fail.",
        "Most systems are **shared-nothing**: each node has its own CPU, memory and disk and nodes communicate only by messages. Tables are cut into **partitions** (shards) by key; each partition is typically **replicated** with a consensus protocol (the replication and consensus guides of this level), so that a node failure does not lose data. A query is compiled into a **distributed plan** whose operators run in parallel on partitions with **data exchange** operators between stages; a transaction touching several partitions uses an **atomic commit protocol** on top.",
        "The central cost in a distributed database is **communication**, not computation: network bandwidth is far smaller than memory bandwidth and a cross-region message costs tens of milliseconds, millions of times slower than a local operation. Optimizing a distributed system is therefore largely about **moving less data** (pushing work to the data, partitioning compatibly with the queries, reducing with semijoins) and **coordinating less often** (avoiding distributed transactions, or making them cheap).",
      ],
      key: [
        "**Partitioning:** **hash** partitioning spreads keys evenly and supports point lookups but not range scans; **range** partitioning keeps neighbors together (range scans, ordering) but can create **hot spots**; **consistent hashing** with virtual nodes moves little data when nodes join or leave.",
        "**Skew:** with $n$ keys hashed to $k$ nodes the load per node is about $n/k\\pm\\sqrt{n/k}$; a single **hot key** cannot be spread by hashing and needs special handling (splitting, caching, replication).",
        "**Distributed query plans:** scan partitions in parallel, **repartition (shuffle)** or **broadcast** one side for a join, apply partial aggregation before the exchange. **Co-partitioned** tables (partitioned on the join key the same way) join locally with no data movement.",
        "**Semijoin:** to join $R$ (site $A$) and $S$ (site $B$) on $a$, ship only the join keys of $S$ to $A$, filter $R$ to the matching tuples, and ship the (smaller) result back: communication proportional to the **result**, not to the size of $R$.",
        "**Two-phase commit (2PC):** the coordinator asks all participants to **prepare** (vote yes/no, forcing a log record); if all vote yes it decides **commit**, else abort, and informs them. It is **blocking**: if the coordinator fails after participants voted yes they must hold locks until it recovers.",
        "**Beyond 2PC:** **Paxos commit** replicates the coordinator's decision to remove the single point of failure; **Spanner** runs 2PC between Paxos groups with **TrueTime** timestamps for external consistency; **Calvin** orders transactions deterministically first, so replicas execute without 2PC.",
        "**Cost of a cross-region commit:** 2PC needs about $2$ round trips plus log forces; with round trip $70$ ms this is $140$ ms or more, which is why designs try to keep each transaction inside one partition.",
      ],
      theory: [
        "**Why co-partitioning matters.** A join of two tables partitioned on the same key by the same function needs no communication: each node joins its own partitions. If they are not co-partitioned, one side must be **repartitioned** (every row sent to the node that owns its join key, moving about $\\frac{k-1}{k}$ of the data over the network for $k$ nodes) or the small side **broadcast** to all nodes ($k$ copies of the small table). The optimizer compares these costs; a good schema design chooses the partition key from the most frequent joins and lookups (for example both Orders and Customers by `customer_id`).",
        "**Semijoins and the cost of shipping.** Moving data between sites costs bandwidth and time, so distributed optimizers minimize **bytes shipped**. A semijoin sends only the join column of the smaller relation, which is much smaller than whole tuples, and uses it to discard non-matching tuples of the larger relation before shipping it. It pays off when the join is selective (few tuples match). The same idea appears as **Bloom filter pushdown**: send a compact Bloom filter of the join keys instead of the keys.",
        "**Why 2PC blocks and what is needed to fix it.** After voting \"yes\" a participant has promised to commit if told to, so it cannot unilaterally abort and must keep its locks. If the coordinator then crashes, participants cannot tell whether the decision was commit or abort without asking the coordinator or each other (and if all participants who know the decision also crashed, they wait). Three-phase commit removes blocking under pure crash failures but not under network partitions. The robust fix is to make the coordinator **fault-tolerant** by replicating its state with consensus (Paxos commit, or 2PC where every participant and the coordinator is itself a Paxos group, as in Spanner), so some replica can always finish the protocol.",
        "**Consistency without 2PC.** **Calvin** and other deterministic databases agree on a **global order** of transactions (using consensus) before executing them; each node then executes its part of every transaction in that order, so all replicas reach the same state without coordination during execution and without distributed commit; its cost is that transactions must declare their read and write sets in advance (or be run in a reconnaissance phase). **Spanner** keeps general transactions and assigns commit timestamps from **TrueTime**, a clock API with bounded uncertainty $\\varepsilon$; a transaction waits out the uncertainty ($\\approx2\\varepsilon$, about $14$ ms with $\\varepsilon=7$ ms) before releasing its locks, which ensures that timestamps respect real-time order (external consistency).",
      ],
      proofs: [
        "**Semijoin savings in bytes.** Table $R$ at site $A$ has $10^6$ tuples of $100$ bytes ($100$ MB); table $S$ at site $B$ has $10^3$ tuples. Shipping $R$ to $B$ costs $100$ MB; shipping $S$ to $A$ costs $10^3\\times100=100$ KB and is much better here. But if both are large, say $S$ has $10^6$ tuples too, use a semijoin: ship $S$'s distinct join keys ($8$ bytes each, up to $8$ MB for $10^6$ keys, or about $1.2$ MB as a Bloom filter at $10$ bits per key) to $A$; if only $1\\%$ of $R$ matches, $A$ sends back $10^4$ tuples $=1$ MB. Total traffic about $9$ MB instead of $100$ MB, an order of magnitude less.",
        "**Skew in hash partitioning.** Hash $n=10^6$ keys to $k=100$ nodes. The mean load is $10^4$ keys and the standard deviation is $\\sqrt{10^6\\cdot0.01\\cdot0.99}=99.5$, so the most loaded node is expected near $10^4+2.5\\cdot99.5\\approx10{,}250$, only $2.5\\%$ above the average (a simulation gave a maximum of $10{,}269$ and a minimum of $9{,}752$). Uniform keys balance well. But if one key accounts for $10\\%$ of the requests, its node gets $10\\%$ of the traffic by itself, $10$ times the average share of $1\\%$, whatever the hash function: skew is a property of the data, not of the partitioner.",
        "**Parallel scan and shuffle cost.** Scanning a $1$ TB table partitioned over $100$ nodes at $200$ MB/s per node takes $\\frac{10^{12}}{100\\cdot2\\times10^8}=50$ seconds, scaling linearly with nodes. A repartition join of two $1$ TB tables on a different key sends about $99\\%$ of each ($\\frac{k-1}k$) across the network, i.e. nearly $2$ TB, which at an aggregate bisection bandwidth of $100$ GB/s takes $20$ seconds more; a co-partitioned join moves nothing. This is why partition-key design dominates the performance of analytical queries.",
        "**Two-phase commit, step by step.** Coordinator $C$ and $3$ participants. Phase 1: $C$ sends **prepare** ($3$ messages); each participant forces a log record and replies **yes** ($3$ messages). Phase 2: $C$ forces its commit decision to its log, sends **commit** ($3$ messages) and collects **acks** ($3$ messages): $12$ messages in total, i.e. $4n$ for $n$ participants, and the transaction is committed from the moment the coordinator's decision is on disk. Latency is $2$ round trips plus $2$ to $3$ forced log writes: with $70$ ms round trips about $140$ ms plus disk. The participants hold their locks from the prepare phase until the commit message arrives.",
        "**The blocking scenario.** All $3$ participants vote yes, then $C$ crashes before sending any decision. Participant $P_1$ asks the others: if some participant received **commit** it can learn the outcome, but if none did, nobody can tell whether $C$ decided commit (and told no one yet) or abort, because the decision might have been written to $C$'s disk. Everyone must **wait** for $C$ to recover with all locks held, blocking other transactions on those rows. The cost scales with the length of the outage; Paxos commit avoids it since a quorum of replicas holds the decision.",
        "**Spanner's commit wait.** A transaction receives commit timestamp $s$ chosen at or after the latest time the clock could be, then waits until $\\text{TrueTime}$ guarantees that $s$ is in the past everywhere, about $2\\varepsilon$. With clock uncertainty $\\varepsilon=7$ ms, the wait is about $14$ ms, which adds to the Paxos replication latency within the group and the 2PC messages between groups. Any transaction that starts after this one finishes receives a larger timestamp, giving external consistency, and read-only transactions can read at a timestamp without locks.",
      ],
      example: [
        "**Spanner and CockroachDB.** Spanner shards data into ranges replicated by Paxos and runs 2PC across ranges with TrueTime; CockroachDB and TiDB use the same architecture with Raft, hybrid logical clocks and SQL, supporting geo-partitioned tables so that a customer's rows live near the customer.",
        "**Data warehouses.** Snowflake, BigQuery, Redshift and Presto/Trino execute SQL over data partitioned across hundreds of nodes with exchange operators (shuffle, broadcast), partial aggregation and runtime filters (Bloom filters) pushed down to scans.",
        "**Sharded MySQL and PostgreSQL.** Vitess (YouTube), Citus and application-level sharding partition by a tenant or user key; queries that touch one shard are fast, cross-shard transactions use 2PC or are avoided by design.",
      ],
      mistakes: [
        "Choosing a partition key with low cardinality or a monotonic key (a timestamp), which sends all new writes to one node.",
        "Assuming a distributed transaction is as cheap as a local one: cross-partition commits cost several round trips and hold locks across them.",
        "Joining tables partitioned on different keys without noticing the shuffle that the plan must perform.",
        "Using 2PC without a plan for coordinator failure, leading to indefinitely blocked transactions.",
        "Treating a hot key as a load-balancing problem solved by hashing.",
      ],
      formulas: [
        "load per node $\\approx\\frac nk\\pm\\sqrt{\\frac nk}$; repartition moves $\\frac{k-1}k$ of the data",
        "2PC messages $=4n$ for $n$ participants; latency $\\approx2$ round trips plus log forces",
        "semijoin traffic $\\approx$ keys of $S$ $+$ matching tuples of $R$",
        "Spanner commit wait $\\approx2\\varepsilon$",
        "scan time $=\\text{bytes}/(\\text{nodes}\\times\\text{rate})$",
      ],
      deep: {
        intro: [
          "**Parallel and distributed join algorithms.** Beyond hash repartitioning: the **radix hash join**, **sort-merge join** with range-partitioned samples, and **broadcast joins**; for skewed keys, **skew-aware** joins split the heavy keys across nodes and replicate the matching side. Hash joins and exchange can run over RDMA networks at tens of GB/s per node.",
          "**Distributed transaction protocols.** **Percolator** (Google) layers snapshot-isolation transactions with 2PC on a sorted key-value store using timestamps from a central oracle; **FaRM** and **FoundationDB** use optimistic concurrency with fast RDMA or deterministic resolvers; **Calvin** sequences transactions in batches, which gives throughput near $500{,}000$ transactions per second on $100$ machines in its evaluation.",
          "**HTAP and disaggregated storage.** Systems combine row stores for transactions and column stores for analytics with replication between them (TiDB with TiFlash), while cloud-native databases (Aurora, Snowflake, Neon) **separate compute and storage**, so that nodes are stateless and the log is the database.",
        ],
        key: [
          "**Percolator/FDB/FaRM:** different recipes for distributed transactions.",
          "**Skew-aware joins:** split heavy keys.",
          "**Disaggregated storage:** the log and storage tier replace local disks.",
        ],
        example: [
          "**Skew-aware join.** If key $k^*$ has $10^7$ of $10^8$ rows, split its $R$-rows over $10$ nodes and replicate the single matching $S$-row $10$ times: each node gets about $10^6$ extra rows instead of one node getting $10^7$.",
          "**Aurora.** A write sends only the redo log record to $6$ storage replicas in $3$ zones and waits for $4$ acknowledgements (quorum $4$ of $6$), instead of shipping whole pages.",
          "**Batching.** A sequencer collecting transactions for $10$ ms before ordering them turns many small consensus rounds into one, trading a few ms of latency for much higher throughput.",
        ],
        mistakes: [
          "Assuming serializable isolation across shards comes for free in every distributed SQL system: some offer only snapshot isolation or per-shard guarantees.",
          "Ignoring clock uncertainty when designing timestamp-based protocols.",
          "Adding a global sequencer without considering it as a throughput bottleneck.",
        ],
        formulas: [
          "Aurora quorums: write $4$ of $6$, read $3$ of $6$ ($4+3>6$)",
          "skew split: heavy key over $s$ nodes, matching side replicated $s$ times",
          "batching latency $\\approx$ batch interval",
        ],
      },
      quiz: [
        mc("Basics", "In a shared-nothing database each node", "has its own CPU, memory and disk and communicates by messages", ["shares one disk", "shares memory", "has no storage"], "Scale-out architecture."),
        mc("Basics", "Hash partitioning supports", "point lookups and even spread, but not efficient range scans", ["range scans only", "joins only", "nothing"], "Range partitioning keeps neighbors together."),
        mc("Key ideas", "Two tables co-partitioned on the join key can be joined", "locally with no data movement", ["only by broadcasting", "only by sorting", "only by 2PC"], "Each node joins its own partitions."),
        mc("Key ideas", "A semijoin ships", "only the join keys (or a Bloom filter), not whole tuples", ["the entire big table", "the results of the query", "the indexes"], "To discard non-matching tuples first."),
        mc("Worked examples", "Two-phase commit with $3$ participants uses how many messages in the failure-free case?", "$12$", ["$3$", "$6$", "$24$"], "$4n$."),
        mc("Worked examples", "Scanning $1$ TB over $100$ nodes at $200$ MB/s per node takes about", "$50$ seconds", ["$500$ seconds", "$5$ seconds", "$5000$ seconds"], "$10^{12}/(100\\cdot2\\times10^8)$."),
        mc("Worked examples", "With $10^6$ uniform keys over $100$ nodes the busiest node exceeds the mean by about", "$2.5\\%$", ["$50\\%$", "$0.01\\%$", "$100\\%$"], "Standard deviation $99.5$ on mean $10^4$.", true),
        mc("Theory and proofs", "2PC blocks because after voting yes a participant", "cannot abort or commit on its own and must hold locks until it learns the decision", ["has no locks", "forgets the transaction", "may reorder the log"], "It has promised to commit if told."),
        mc("Theory and proofs", "The way to avoid the blocking of 2PC is to", "replicate the coordinator's decision with consensus (Paxos commit)", ["add more participants", "use a faster network", "remove logging"], "A quorum always holds the decision."),
        mc("Theory and proofs", "Spanner's commit wait lasts about", "$2\\varepsilon$ (twice the clock uncertainty)", ["one hour", "zero", "the round trip to Mars"], "To make the timestamp safely in the past.", true),
        mc("Common mistakes", "A monotonic partition key such as a timestamp causes", "all new writes to go to one partition (a hot spot)", ["perfect balance", "no writes", "faster joins"], "Use hashing or a composite key."),
        mc("Common mistakes", "Hashing a hot key", "does not spread its load: skew comes from the data", ["fixes it", "removes it", "splits it automatically"], "Split or cache the hot key."),
        mc("Common mistakes", "A cross-partition transaction compared with a single-partition one is", "much more expensive (several round trips, locks held across them)", ["the same", "cheaper", "impossible"], "Design to avoid them.", true),
        mc("Quick reference", "Repartitioning $k$ nodes' data for a join on another key moves about", "$(k-1)/k$ of the data", ["none", "$1/k$", "$k$ times the data"], "Nearly everything crosses the network."),
        mc("Quick reference", "Calvin avoids distributed commit by", "agreeing on a global transaction order before execution", ["using 3PC", "avoiding transactions", "using clocks only"], "Deterministic execution."),
      ],
    },
    {
      id: "information-retrieval-inverted-index-tf-idf-bm25-pagerank-evaluation",
      subject: "Computer Science",
      stage: "Graduate",
      review: GRAD_NOTE,
      title: "Information Retrieval: Inverted Indexes, TF-IDF, BM25, PageRank and Evaluation",
      keywords: ["inverted index and posting lists", "tf idf weighting and cosine similarity ranking", "bm25 ranking function", "pagerank random surfer model", "ndcg and mean average precision evaluation", "dense retrieval and approximate nearest neighbor search", "retrieval augmented generation", "web search engine architecture", "how does a search engine rank documents", "what is tf idf", "what is pagerank"],
      intro: [
        "**Information retrieval** (IR) is the science of finding relevant documents in a very large collection in response to a user's **information need**, usually expressed as a short text query. It underlies web search, email and code search, e-commerce, question answering and the retrieval step of modern language-model applications. Unlike a database query, which returns exactly the rows that satisfy a precise condition, an IR system returns a **ranked list** of documents ordered by estimated relevance, and the quality of the ranking is judged by how many relevant documents appear near the top.",
        "A search engine rests on three ideas. First, the **inverted index**: for every term a **posting list** of the documents that contain it, so that a query touches only the lists of its terms instead of scanning the collection. Second, **scoring**: a function that turns term statistics (how often the term occurs in the document, how rare it is in the collection, how long the document is) into a relevance score, from **TF-IDF** to **BM25** and then neural models. Third, **link analysis and evaluation**: on the web the hyperlink graph gives a query-independent measure of authority (**PageRank**), and ranking quality is measured with test collections and metrics such as precision, recall, average precision and nDCG.",
        "Modern systems combine a fast first stage (an inverted index with BM25, or dense **embeddings** with approximate nearest-neighbor search) that retrieves hundreds or thousands of candidates, with slower, more accurate **re-rankers** (learning-to-rank models and neural cross-encoders) applied to the top results. The same pipeline supplies context to large language models in **retrieval-augmented generation**.",
      ],
      key: [
        "**Inverted index:** dictionary of terms $\\to$ posting lists of (document ID, term frequency, positions), sorted by document ID; queries are answered by **merging** lists (AND = intersection, OR = union). Lists are compressed by storing **gaps** between IDs with variable-length codes.",
        "**Boolean model** returns an unranked set; **vector space model** represents documents and queries as weighted term vectors and ranks by **cosine similarity**.",
        "**TF-IDF:** weight $w_{t,d}=\\text{tf}_{t,d}\\cdot\\ln\\frac N{\\text{df}_t}$: frequent in the document, rare in the collection.",
        "**BM25:** $\\sum_{t\\in q}\\text{idf}_t\\cdot\\frac{\\text{tf}_{t,d}(k_1+1)}{\\text{tf}_{t,d}+k_1(1-b+b\\,|d|/\\text{avgdl})}$ with typically $k_1\\approx1.2$ and $b\\approx0.75$: term frequency **saturates**, long documents are normalized.",
        "**PageRank:** the stationary distribution of a random surfer who follows a random link with probability $d$ (about $0.85$) and jumps to a random page with probability $1-d$: $PR(v)=\\frac{1-d}N+d\\sum_{u\\to v}\\frac{PR(u)}{\\text{outdeg}(u)}$.",
        "**Evaluation:** **precision** $=\\frac{\\text{relevant retrieved}}{\\text{retrieved}}$, **recall** $=\\frac{\\text{relevant retrieved}}{\\text{relevant}}$, **average precision** (mean of precision at each relevant rank), **nDCG** $=\\frac{DCG}{IDCG}$ with $DCG=\\sum_i\\frac{2^{rel_i}-1}{\\log_2(i+1)}$.",
        "**Dense retrieval:** encode queries and documents as vectors with a neural network and find nearest neighbors by inner product using **approximate** indexes (HNSW graphs, IVF with product quantization), trading exactness for speed.",
      ],
      theory: [
        "**Why inverted indexes work.** A collection of $10^9$ documents cannot be scanned per query, but most terms are rare and **Zipf's law** says that the $r$th most frequent term has frequency $\\propto1/r$, so most posting lists are short; only a few very common words (the stop words) have enormous lists and carry little information. A conjunctive query is the intersection of its posting lists, done in time proportional to the shorter list with **skip pointers** or galloping search. Compression (gap encoding with variable-byte, Elias or PForDelta codes) shrinks the index to roughly $10$ to $30\\%$ of the text size and, by reducing memory traffic, also speeds up queries.",
        "**Why the scoring formulas look as they do.** TF rewards documents that mention the term often, but the benefit saturates (the tenth occurrence tells less than the second), which BM25 models by the factor $\\frac{\\text{tf}(k_1+1)}{\\text{tf}+k_1\\cdot\\text{norm}}$ with an upper limit $k_1+1$. IDF rewards rare terms, since a match on \"photosynthesis\" is stronger evidence than a match on \"the\". Length normalization prevents long documents from winning simply because they contain more words, but only partly ($b<1$) since long documents may also contain more information. BM25 comes from the probabilistic relevance framework (the log odds of relevance under a term-independence model) and remains a very strong baseline.",
        "**PageRank as a Markov chain.** The web is a graph and a random surfer's long-run fraction of time at a page is its PageRank. The damping factor $1-d$ (random jump) makes the chain **irreducible and aperiodic** and handles dangling pages and rank sinks, so a unique stationary distribution exists and **power iteration** converges geometrically at rate $d$: the error after $k$ iterations is about $d^k$, so about $50$ iterations suffice for $d=0.85$. PageRank is query-independent; it is combined with text relevance and hundreds of other signals in a learned ranking function.",
        "**Evaluation is subtle.** Relevance judgments come from human assessors on a **pooled** set of results, or from click logs, which are noisy and biased toward top positions. **Precision and recall** trade off against each other; **average precision** and **nDCG** reward placing relevant documents early, with nDCG handling graded relevance and a logarithmic position discount. Metrics are averaged over many queries (MAP, mean nDCG@10) and compared with statistical significance tests, because differences between systems are often small relative to query-to-query variation.",
      ],
      proofs: [
        "**TF-IDF cosine on a toy collection.** Documents: $d_1=$ \"the cat sat on the mat\", $d_2=$ \"the dog sat on the log\", $d_3=$ \"cats and dogs are pets\", $d_4=$ \"the cat chased the dog\". Query \"cat dog\". With $N=4$: $\\text{df}(\\text{cat})=2$, $\\text{df}(\\text{dog})=2$, so $\\text{idf}=\\ln\\frac42=0.693$ for both. Cosine scores: $d_4=0.547$ (contains both terms), $d_1=0.255$, $d_2=0.255$ (one term each), $d_3=0$ (it says \"cats\" and \"dogs\", no exact match: **stemming** would fix this). The ranking is $d_4,\\{d_1,d_2\\},d_3$.",
        "**BM25 on the same collection.** Average document length $5.5$; $\\text{idf}(\\text{cat})=\\ln\\left(\\frac{4-2+0.5}{2+0.5}+1\\right)=\\ln2=0.693$ and the same for dog. With $k_1=1.2$, $b=0.75$: $d_4$ (length $5$) scores $2\\times0.693\\times\\frac{1\\cdot2.2}{1+1.2(0.25+0.75\\cdot5/5.5)}=1.44$; $d_1$ and $d_2$ (length $6$, one match) score $0.668$; $d_3$ scores $0$. The relative order agrees with TF-IDF, but BM25 scores are better calibrated across document lengths and saturate the term frequency.",
        "**Posting-list compression.** A posting list $[3,7,18,20,31]$ is stored as the first ID and the **gaps** $[3,4,11,2,11]$; small numbers need fewer bits with variable-byte codes ($1$ byte each instead of $4$). A term occurring in a fraction $p$ of documents has gaps averaging $1/p$, needing about $\\log_2(1/p)+1.5$ bits each, so rare terms cost more per posting but have fewer postings; the whole index is a few bytes per document-term pair.",
        "**PageRank by hand.** Graph: $A\\to\\{B,C\\}$, $B\\to C$, $C\\to A$, $D\\to C$ with $d=0.85$ and $N=4$ (so the jump term is $0.0375$). Starting from $0.25$ each, iteration $1$ gives $A=0.25$, $B=0.1437$, $C=0.5687$, $D=0.0375$; iteration $3$ gives $A=0.2906$, $B=0.2589$, $C=0.4130$, $D=0.0375$. The converged values are $A=0.3725$, $B=0.1958$, $C=0.3941$, $D=0.0375$, summing to $1$. $C$ ranks highest (three in-links), $A$ benefits from $C$'s only outlink, and $D$, which nobody links to, keeps only the random-jump mass $\\frac{1-d}N=0.0375$.",
        "**nDCG.** A system returns $6$ results with graded relevance $[3,2,3,0,1,2]$. $DCG=\\sum\\frac{2^{rel}-1}{\\log_2(i+1)}=\\frac7{1}+\\frac3{1.585}+\\frac7{2}+0+\\frac1{2.585}+\\frac3{2.807}=13.85$. The ideal order $[3,3,2,2,1,0]$ gives $IDCG=14.60$, so $nDCG=\\frac{13.85}{14.60}=0.949$: the ranking is close to ideal, with the second $3$ one position too low.",
        "**Precision, recall and average precision.** A query has $8$ relevant documents; the system returns $10$ results of which $6$ are relevant: precision $=0.6$, recall $=0.75$, $F_1=\\frac{2(0.6)(0.75)}{1.35}=0.667$. For a ranking with relevance pattern $[1,0,1,1,0,0,1,0]$ and $5$ relevant documents in total, the precisions at the relevant ranks are $\\frac11,\\frac23,\\frac34,\\frac47$; average precision $=\\frac{1+0.667+0.75+0.571}5=0.598$ (the fifth relevant document is never retrieved and contributes $0$).",
      ],
      example: [
        "**Web search.** A query is parsed, spell-corrected and expanded, sent to hundreds of index shards (each holding a slice of the documents), each returns its top results by a fast scorer, and an aggregator re-ranks the best few hundred with a learned model combining BM25, PageRank, freshness, click data and neural relevance.",
        "**Enterprise and code search.** Elasticsearch, Lucene and Solr implement exactly this stack (inverted index, BM25, analyzers for tokenization and stemming), used in e-commerce search, log analytics and issue trackers.",
        "**RAG and semantic search.** A question is embedded, the nearest chunks of a document collection are retrieved by approximate nearest-neighbor search (often combined with BM25 in **hybrid** retrieval) and passed to a language model that answers using them.",
      ],
      mistakes: [
        "Evaluating on training queries or on a collection the system was tuned on, which overstates quality.",
        "Using plain TF-IDF cosine without length normalization or stemming and being surprised that \"cats\" does not match \"cat\".",
        "Treating PageRank as relevance: it measures authority independent of the query, and it can be gamed by link farms.",
        "Comparing systems by precision at a fixed cutoff while ignoring recall, or by a single query.",
        "Assuming that dense embeddings replace lexical matching: exact terms, names and rare identifiers are often better matched by BM25, hence hybrid systems.",
      ],
      formulas: [
        "$\\text{idf}_t=\\ln\\frac N{\\text{df}_t}$; BM25 term score $\\text{idf}\\cdot\\frac{\\text{tf}(k_1+1)}{\\text{tf}+k_1(1-b+b|d|/\\text{avgdl})}$",
        "cosine similarity $\\frac{\\mathbf q\\cdot\\mathbf d}{\\|\\mathbf q\\|\\|\\mathbf d\\|}$",
        "$PR(v)=\\frac{1-d}N+d\\sum_{u\\to v}\\frac{PR(u)}{\\text{outdeg}(u)}$; power iteration error $\\sim d^k$",
        "$DCG=\\sum_i\\frac{2^{rel_i}-1}{\\log_2(i+1)}$; $nDCG=DCG/IDCG$",
        "precision $=\\frac{TP}{TP+FP}$; recall $=\\frac{TP}{TP+FN}$",
      ],
      deep: {
        intro: [
          "**Efficient top-$k$ query processing.** Scoring every posting for every query is wasteful when only the top $10$ matter. **WAND** and **MaxScore** keep an upper bound of each term's score contribution and skip documents that cannot enter the current top-$k$; **impact-ordered** and **block-max** indexes allow early termination. These dynamic-pruning algorithms speed up queries by $5$ to $50\\times$ with exact results.",
          "**Learning to rank and neural retrieval.** **Learning to rank** (LambdaMART, gradient-boosted trees optimizing nDCG) combines many features. **Cross-encoders** (BERT-style) read the query and document together for the most accurate scores but are too slow for first-stage retrieval; **bi-encoders** (DPR, ColBERT) embed separately so document vectors can be precomputed and searched with approximate nearest-neighbor indexes: **HNSW** (hierarchical navigable small-world graphs) gives sub-millisecond search among millions of vectors with recall above $95\\%$.",
          "**Evaluation beyond relevance.** **Click models** correct position bias in logs; **counterfactual** and **interleaving** methods compare rankers online; fairness, diversity and novelty (subtopic coverage), and the factual accuracy of generated answers extend the notion of quality.",
        ],
        key: [
          "**WAND / block-max:** exact top-$k$ with dynamic pruning.",
          "**Bi-encoder vs cross-encoder:** speed versus accuracy; HNSW for ANN.",
          "**Interleaving and click models:** online evaluation.",
        ],
        example: [
          "**WAND skipping.** If the current $10$th best score is $12$ and a document's terms can contribute at most $9$ in total, it is skipped without being scored.",
          "**Embedding size.** $10^8$ documents with $768$-dimensional float vectors need $10^8\\times768\\times4$ B $\\approx307$ GB; product quantization to $64$ bytes per vector reduces this to $6.4$ GB.",
          "**Interleaving.** Merging the results of two rankers in one list and counting which ranker's results users click gives a sensitive comparison with far fewer users than separate A/B groups.",
        ],
        mistakes: [
          "Using a cross-encoder for first-stage retrieval over millions of documents.",
          "Assuming approximate nearest-neighbor search is exact: tune the recall-speed trade-off.",
          "Interpreting raw click-through rates as relevance without correcting position bias.",
        ],
        formulas: [
          "WAND: skip if $\\sum$ upper bounds $<$ current $k$th score",
          "vector index memory $=N\\times d\\times\\text{bytes per number}$",
          "ANN recall@$k$ $=$ fraction of true neighbors found",
        ],
      },
      quiz: [
        mc("Basics", "An inverted index maps", "each term to the list of documents that contain it", ["each document to its words", "each query to a score", "each page to its links"], "Posting lists."),
        mc("Basics", "TF-IDF gives a high weight to a term that is", "frequent in the document and rare in the collection", ["frequent everywhere", "absent", "rare in the document"], "$\\text{tf}\\cdot\\ln(N/\\text{df})$."),
        mc("Key ideas", "BM25 differs from raw TF-IDF mainly by", "saturating term frequency and normalizing for document length", ["ignoring terms", "using links", "using clicks"], "Parameters $k_1$ and $b$."),
        mc("Key ideas", "PageRank is the stationary distribution of", "a random surfer following links with random jumps", ["a sorting algorithm", "a hash table", "a neural network"], "Damping $d\\approx0.85$."),
        mc("Worked examples", "In the toy collection the document with the highest TF-IDF score for \"cat dog\" is", "$d_4$ (\"the cat chased the dog\")", ["$d_1$", "$d_3$", "$d_2$"], "It contains both terms."),
        mc("Worked examples", "In the PageRank example the highest-ranked page is", "$C$", ["$A$", "$B$", "$D$"], "Three in-links; $C=0.394$."),
        mc("Worked examples", "The nDCG of relevance list $[3,2,3,0,1,2]$ is about", "$0.95$", ["$0.5$", "$1.0$", "$0.2$"], "$13.85/14.60$.", true),
        mc("Theory and proofs", "Zipf's law implies that most posting lists are", "short, with a few very long ones for common words", ["all equal", "all very long", "empty"], "Frequency $\\propto1/\\text{rank}$."),
        mc("Theory and proofs", "The random-jump term in PageRank guarantees", "a unique stationary distribution and fast convergence", ["nothing", "that all pages are equal", "exact relevance"], "Irreducible and aperiodic chain."),
        mc("Theory and proofs", "Gap encoding of posting lists saves space because", "the gaps between sorted document IDs are small numbers", ["IDs are random", "lists are empty", "the text is compressed"], "Variable-length codes for small integers.", true),
        mc("Common mistakes", "A page with no in-links in PageRank still gets", "the random-jump mass $(1-d)/N$", ["zero", "the highest rank", "the average rank"], "$0.0375$ in the example."),
        mc("Common mistakes", "Exact term matching misses \"cats\" for the query \"cat\" unless the system uses", "stemming or lemmatization", ["a faster disk", "more documents", "PageRank"], "Normalize word forms."),
        mc("Common mistakes", "PageRank is", "query-independent authority, not relevance to a query", ["the same as BM25", "a relevance score for each query", "a click model"], "It is combined with text relevance.", true),
        mc("Quick reference", "Average precision rewards", "relevant documents ranked early", ["long lists", "any order", "recall only"], "Precision at each relevant rank."),
        mc("Quick reference", "Approximate nearest-neighbor indexes such as HNSW trade", "a little recall for much faster search", ["accuracy for memory only", "nothing", "speed for exactness in the other direction"], "Sub-millisecond search over millions of vectors."),
      ],
    },
    {
      id: "data-mining-frequent-itemsets-clustering-minhash-lsh",
      subject: "Computer Science",
      stage: "Graduate",
      review: GRAD_NOTE,
      title: "Data Mining: Frequent Itemsets, Clustering, MinHash and Locality-Sensitive Hashing",
      keywords: ["apriori algorithm frequent itemsets and association rules", "support confidence and lift of a rule", "k means clustering lloyd algorithm and objective", "dbscan density based clustering", "minhash and jaccard similarity estimation", "locality sensitive hashing banding s curve", "finding near duplicate documents at scale", "reservoir sampling and stream mining", "choosing the number of clusters with the elbow method", "what is data mining", "what is market basket analysis", "count min sketch", "stream sketches", "hyperloglog distinct counting"],
      intro: [
        "**Data mining** is the extraction of useful patterns from large data sets: items that are bought together, groups of similar customers, near-duplicate web pages, unusual transactions that may be fraud. Its distinctive concern, compared with statistics and machine learning, is **scale**: the data are too large to fit in memory, often too large for one machine, and the algorithms must make **one or a few passes** and use compact summaries. Classical problems are **frequent pattern mining**, **clustering**, **similarity search**, **anomaly detection** and mining **streams**.",
        "**Frequent itemsets** ask which sets of items occur together in many baskets (transactions). From them one derives **association rules** such as \"customers who buy diapers also buy beer\", judged by **support** (how often the items appear together), **confidence** (how often the rule holds when its left side does) and **lift** (how much more often than chance). **Clustering** partitions the data into groups of similar items, without labels: k-means for compact round clusters, hierarchical methods for nested structure, density-based methods (DBSCAN) for arbitrary shapes and noise.",
        "For finding **similar items** in huge collections (duplicate web pages, similar users, plagiarism) comparing all pairs is quadratic and impossible. **MinHash** compresses each set to a short signature whose agreement estimates the set's **Jaccard similarity**, and **locality-sensitive hashing** (LSH) hashes signatures so that similar items collide with high probability and dissimilar ones rarely, so that only candidate pairs need to be compared.",
      ],
      key: [
        "**Support** $s(X)=\\frac{|\\{T:X\\subseteq T\\}|}{|\\mathcal T|}$; rule $X\\Rightarrow Y$ has **confidence** $\\frac{s(X\\cup Y)}{s(X)}$ and **lift** $\\frac{s(X\\cup Y)}{s(X)s(Y)}$; lift $>1$ means positive association, $<1$ negative.",
        "**Apriori principle:** every subset of a frequent itemset is frequent (support is **anti-monotone**), so candidate $k$-itemsets need only be built from frequent $(k-1)$-itemsets; one pass over the data per level. **FP-growth** avoids candidate generation with a compressed prefix tree.",
        "**k-means (Lloyd):** repeat (1) assign every point to the nearest centroid, (2) move each centroid to the mean of its points; it decreases the objective $\\sum_i\\|x_i-\\mu_{c(i)}\\|^2$ and stops at a **local** minimum. **k-means++** seeds spread-out initial centroids.",
        "**DBSCAN:** a point is a **core** point if at least $\\text{minPts}$ points lie within radius $\\varepsilon$; clusters are maximal sets of density-connected points; other points are **noise**. No need to choose $k$; finds arbitrary shapes.",
        "**Jaccard similarity** $J(A,B)=\\frac{|A\\cap B|}{|A\\cup B|}$. **MinHash:** for a random permutation $h$ of the universe, $\\Pr[\\min h(A)=\\min h(B)]=J(A,B)$; a signature of $m$ such minima estimates $J$ with standard error $\\sqrt{J(1-J)/m}$.",
        "**LSH banding:** split a signature into $b$ bands of $r$ rows; two items become candidates if they agree on **all** rows of **some** band: probability $1-(1-s^r)^b$ for similarity $s$, an S-shaped curve with threshold near $(1/b)^{1/r}$.",
        "**Streams:** **reservoir sampling** keeps a uniform sample of $k$ items from a stream of unknown length; sketches (count-min, HyperLogLog, Bloom filters) summarize frequencies, distinct counts and membership in small space.",
      ],
      theory: [
        "**Why Apriori prunes so effectively.** There are $2^m$ itemsets over $m$ items, but support is **anti-monotone**: adding an item can only lower the support. So if $\\{a,b\\}$ is infrequent, no superset of it needs to be counted. Level by level the algorithm counts only candidates all of whose subsets were frequent. The cost is dominated by the second pass (pairs, up to $\\binom m2$ candidates), and by the number of passes equal to the size of the largest frequent itemset. High support thresholds produce few itemsets; the interesting patterns at low support are numerous and mostly **noise**, so rules are filtered by lift, confidence and statistical tests, and the multiple-comparisons problem applies to rule mining as it does to any search over many hypotheses.",
        "**What k-means optimizes and where it fails.** Each step of Lloyd's algorithm lowers (or keeps) the sum of squared distances to centroids, so it converges, but to a **local** minimum that depends on the initialization; k-means++ chooses each new seed with probability proportional to the squared distance to the nearest chosen seed, which guarantees an expected $O(\\log k)$ approximation of the optimum. The algorithm assumes round clusters of similar size and variance, is **sensitive to outliers** (the mean is pulled toward them) and needs $k$; the **elbow** (where the objective stops dropping quickly) and the **silhouette score** help to choose it. Finding the optimal k-means clustering is $\\mathsf{NP}$-hard.",
        "**Density and the curse of dimensionality.** In high dimensions distances concentrate: the nearest and farthest neighbors of a point are almost equally far, so notions of similarity and density based on Euclidean distance lose meaning, and clustering and nearest-neighbor methods degrade. Remedies include dimensionality reduction (PCA, random projections, embeddings), feature selection, and similarity measures suited to the data (cosine similarity for text, Jaccard for sets, edit distance for strings).",
        "**Why MinHash and LSH work.** For a random permutation, the element of $A\\cup B$ that comes first is equally likely to be any of its elements, and the two minima agree exactly when that element lies in $A\\cap B$, which has probability $\\frac{|A\\cap B|}{|A\\cup B|}=J$. Averaging over $m$ independent permutations estimates $J$. To avoid comparing all $\\binom n2$ pairs, LSH uses the AND-OR amplification of banding: requiring agreement on $r$ rows makes false positives rare ($s^r$ is small for dissimilar items) and having $b$ bands recovers the similar pairs ($1-(1-s^r)^b$ is close to $1$ for $s$ above the threshold). The choice of $b$ and $r$ tunes the trade-off between missed pairs and candidates to check.",
      ],
      proofs: [
        "**Apriori on a market-basket example.** Five transactions: $T_1=\\{\\text{bread},\\text{milk}\\}$, $T_2=\\{\\text{bread},\\text{diaper},\\text{beer},\\text{eggs}\\}$, $T_3=\\{\\text{milk},\\text{diaper},\\text{beer},\\text{cola}\\}$, $T_4=\\{\\text{bread},\\text{milk},\\text{diaper},\\text{beer}\\}$, $T_5=\\{\\text{bread},\\text{milk},\\text{diaper},\\text{cola}\\}$. Minimum support $3$ of $5$. Pass 1 counts: bread $4$, milk $4$, diaper $4$, beer $3$, cola $2$, eggs $1$; the frequent items are bread, milk, diaper, beer. Pass 2 counts the $\\binom42=6$ candidate pairs: $\\{\\text{beer},\\text{diaper}\\}$, $\\{\\text{bread},\\text{diaper}\\}$, $\\{\\text{bread},\\text{milk}\\}$ and $\\{\\text{diaper},\\text{milk}\\}$ have support $3$; $\\{\\text{beer},\\text{bread}\\}$ and $\\{\\text{beer},\\text{milk}\\}$ have $2$. No triple has support $3$, so the algorithm stops after $3$ passes. Cola and eggs were never extended, by pruning.",
        "**Rule metrics.** Rule diaper $\\Rightarrow$ beer: support $\\frac35=0.6$, confidence $\\frac34=0.75$, lift $\\frac{0.75}{3/5}=1.25$. Rule beer $\\Rightarrow$ diaper: confidence $\\frac33=1.0$, lift $1.25$ (lift is symmetric). Rule bread $\\Rightarrow$ milk has support $0.6$, confidence $0.75$ and lift $\\frac{0.75}{0.8}=0.94<1$: despite a decent confidence, bread buyers are slightly **less** likely than average to buy milk. Confidence alone is misleading when the right side is common, which is why lift is reported.",
        "**k-means on one-dimensional data.** Points $1,2,3,10,11,12,25$. With $k=2$ and initial centroids $1$ and $25$: the assignment puts $\\{1,2,3,10,11,12\\}$ with centroid $1$ and $\\{25\\}$ alone; the new centroids are $6.5$ and $25$ and the assignment does not change: converged with objective $125.5$. The outlier $25$ claims a cluster of its own. With $k=3$ the clusters $\\{1,2,3\\},\\{10,11,12\\},\\{25\\}$ have objective $4$. The objective for $k=1,2,3$ is $418.9$, $125.5$, $4.0$: a sharp elbow at $k=3$, matching the structure of the data (two tight groups and an outlier).",
        "**Jaccard and MinHash.** $A=\\{a,b,c,d\\}$ and $B=\\{c,d,e,f\\}$ have $|A\\cap B|=2$ and $|A\\cup B|=6$, so $J=\\frac13$. Using $m=100$ MinHash functions the fraction of agreeing signature entries estimates $J$ with standard error $\\sqrt{\\frac{(1/3)(2/3)}{100}}=0.047$: typically $0.33\\pm0.05$. A $128$-entry signature of $4$-byte values takes $512$ bytes however large the set (a web page of $10^4$ shingles).",
        "**The LSH S-curve.** With $b=20$ bands of $r=5$ rows ($100$ signature entries), the probability that a pair of similarity $s$ becomes a candidate is $1-(1-s^5)^{20}$: $s=0.2\\to0.006$, $s=0.4\\to0.186$, $s=0.6\\to0.802$, $s=0.8\\to0.9996$. The threshold is near $(1/20)^{1/5}=0.55$. So pairs with $s\\geq0.8$ are almost never missed while pairs with $s\\leq0.2$ are almost never examined: for a corpus of $10^7$ pages, instead of $5\\times10^{13}$ comparisons only the colliding pairs in the $20$ hash tables are checked.",
        "**Reservoir sampling is uniform.** Keep the first $k$ items; for item number $n>k$ keep it with probability $\\frac kn$ replacing a uniformly random current member. By induction every item among the first $n$ is in the sample with probability $\\frac kn$: for the new item this is the rule; for an old item, probability $\\frac k{n-1}$ of being present times $\\left(1-\\frac kn\\cdot\\frac1k\\right)=\\frac{n-1}n$ of surviving gives $\\frac kn$. One pass, $O(k)$ memory, no need to know the stream length.",
      ],
      example: [
        "**Retail and recommendation.** Market-basket analysis suggests product placement and bundles; item-item similarity (co-purchase lift, cosine) is the basis of the \"customers also bought\" recommendations; segmentation of customers by clustering drives targeted offers.",
        "**Near-duplicate detection.** Web crawlers represent each page by shingles (overlapping $k$-word windows), MinHash them and use LSH to cluster near-duplicates (mirrors, boilerplate, plagiarism), keeping one representative; the same technique de-duplicates training data for language models.",
        "**Anomaly and fraud detection.** Points far from every cluster, or isolated by few random splits (**isolation forest**), are flagged: card transactions, network intrusions, sensor faults. Class imbalance and concept drift are the practical difficulties.",
      ],
      mistakes: [
        "Reporting rules by confidence alone and ignoring lift, so that rules about universally popular items look strong.",
        "Running k-means on unscaled features or categorical data, so that one large-valued feature dominates the distance.",
        "Choosing $k$ by the lowest objective (which always falls as $k$ grows) instead of an elbow, silhouette or stability criterion.",
        "Using too few hash functions or the wrong banding, giving unreliable similarity estimates or too many false candidates.",
        "Mining so many patterns that some appear significant by chance, without correcting for multiple comparisons.",
      ],
      formulas: [
        "confidence $\\frac{s(X\\cup Y)}{s(X)}$; lift $\\frac{s(X\\cup Y)}{s(X)s(Y)}$",
        "k-means objective $\\sum_i\\|x_i-\\mu_{c(i)}\\|^2$",
        "$\\Pr[\\text{MinHash agree}]=J(A,B)=\\frac{|A\\cap B|}{|A\\cup B|}$; standard error $\\sqrt{J(1-J)/m}$",
        "LSH candidate probability $1-(1-s^r)^b$; threshold $\\approx(1/b)^{1/r}$",
        "reservoir sampling: item $n$ enters with probability $k/n$",
      ],
      deep: {
        intro: [
          "**Spectral and graph-based clustering.** Spectral clustering embeds points using the leading eigenvectors of a graph Laplacian and then runs k-means, recovering non-convex clusters; community detection in networks (modularity, Louvain, stochastic block models) is the same idea on graphs. Hierarchical clustering produces a **dendrogram** with linkage criteria (single, complete, average, Ward) whose choice changes the shapes found.",
          "**Sketching for streams.** The **count-min sketch** estimates item frequencies in $O(\\frac1\\varepsilon\\ln\\frac1\\delta)$ space with additive error $\\varepsilon n$; **HyperLogLog** counts distinct items with relative error about $1.04/\\sqrt m$ using $m$ small registers; **Bloom filters** test membership with one-sided error; **Misra-Gries** finds heavy hitters. They are mergeable, which makes them ideal for distributed data.",
          "**Pattern mining beyond itemsets.** **Sequential patterns** (GSP, PrefixSpan), **graph patterns** (gSpan), **subgroup discovery** and **statistically significant pattern mining** (testing each pattern with correction for the number of candidates) reduce spurious findings; **differential privacy** adds noise so that mined statistics reveal little about any individual.",
        ],
        key: [
          "**Spectral clustering:** eigenvectors of the graph Laplacian, then k-means.",
          "**Sketches:** count-min, HyperLogLog, Bloom, Misra-Gries; mergeable.",
          "**Significant pattern mining:** control false discoveries.",
        ],
        example: [
          "**Count-min sizing.** For error $\\varepsilon n$ with $\\varepsilon=0.001$ and failure probability $\\delta=0.01$ use about $e/\\varepsilon\\approx2718$ columns and $\\ln(1/\\delta)\\approx5$ rows: $13{,}590$ counters, independent of the stream length.",
          "**Single versus complete linkage.** Single linkage chains clusters through nearby points (long thin clusters), complete linkage forms compact clusters of similar diameter: the same data give different dendrograms.",
          "**Misra-Gries.** With $k-1$ counters, any item with frequency above $n/k$ is guaranteed to survive in the summary, for instance $k=100$ finds all items above $1\\%$ of a stream with $99$ counters.",
        ],
        mistakes: [
          "Using a single linkage rule for all data and expecting the same clusters.",
          "Treating a sketch's estimate as exact, ignoring its error bound.",
          "Releasing mined statistics without considering privacy.",
        ],
        formulas: [
          "count-min: width $e/\\varepsilon$, depth $\\ln(1/\\delta)$, additive error $\\varepsilon n$",
          "HyperLogLog error $1.04/\\sqrt m$",
          "Misra-Gries: $k-1$ counters find all items with frequency $>n/k$",
        ],
      },
      quiz: [
        mc("Basics", "In association rule mining, the support of an itemset is", "the fraction of transactions that contain it", ["its price", "its length", "the number of items"], "Count divided by the number of baskets."),
        mc("Basics", "k-means alternates between", "assigning points to the nearest centroid and recomputing centroids as means", ["sorting and merging", "hashing and sampling", "training and testing"], "Lloyd's algorithm."),
        mc("Key ideas", "The Apriori principle says that", "every subset of a frequent itemset is frequent", ["every superset of a frequent set is frequent", "support never decreases", "rules have lift one"], "Support is anti-monotone."),
        mc("Key ideas", "The probability that two sets have equal MinHash values equals", "their Jaccard similarity", ["their size ratio", "their sum", "$0.5$"], "$|A\\cap B|/|A\\cup B|$."),
        mc("Worked examples", "In the market-basket example the rule diaper $\\Rightarrow$ beer has confidence", "$0.75$", ["$0.6$", "$1.0$", "$1.25$"], "$3/4$."),
        mc("Worked examples", "The lift of bread $\\Rightarrow$ milk in the example is about", "$0.94$ (slightly negative association)", ["$1.25$", "$2$", "$0$"], "$0.75/0.8$."),
        mc("Worked examples", "With $b=20$ bands of $r=5$ rows a pair with similarity $0.8$ becomes a candidate with probability about", "$0.9996$", ["$0.5$", "$0.006$", "$0.186$"], "$1-(1-0.8^5)^{20}$.", true),
        mc("Theory and proofs", "k-means can be misled by an outlier because", "the mean is pulled toward it (it may form its own cluster)", ["distances are zero", "it needs labels", "it uses medians"], "Objective $125.5$ at $k=2$ in the example."),
        mc("Theory and proofs", "The curse of dimensionality hurts distance-based clustering because", "distances between points become nearly equal in high dimensions", ["data become small", "all points coincide", "the mean disappears"], "Nearest and farthest neighbors converge."),
        mc("Theory and proofs", "Reservoir sampling keeps item number $n>k$ with probability", "$k/n$", ["$1/2$", "$1/n^2$", "$k$"], "Giving a uniform sample."),
        mc("Common mistakes", "Reporting rules by confidence alone is misleading when", "the right-hand side is very common", ["the support is high", "lift is below one", "there are few items"], "Check lift."),
        mc("Common mistakes", "Choosing $k$ by the lowest k-means objective is wrong because", "the objective always decreases as $k$ grows", ["it increases with $k$", "it is constant", "it needs labels"], "Use the elbow or the silhouette."),
        mc("Common mistakes", "Mining many patterns without correction", "produces spurious findings by chance", ["finds all true patterns only", "is always significant", "reduces support"], "Multiple comparisons.", true),
        mc("Quick reference", "DBSCAN does not require choosing", "the number of clusters $k$", ["the radius $\\varepsilon$", "the minimum points", "the data"], "It finds arbitrary shapes and noise."),
        mc("Quick reference", "A Bloom filter has", "one-sided error: no false negatives", ["no errors", "false negatives only", "no memory"], "False positives are possible."),
      ],
    },
  );

  // ---- Query optimization: three join orders; the size of the plan space. ----
  const joinOrders = (() => {
    const box = (x, y, str, cls, w = 70) => rect(x - w / 2, y - 13, w, 26, cls, 5) + text(x, y + 4, str, label("fg-t", "middle", 11));
    let inner = text(240, 14, "R (1000 rows), S (100), T (10): same result, different work", label("fg-ta", "middle", 12));
    const tree = (cx, name, a, b, c, size, cls) => {
      let s = text(cx, 34, name, label("fg-tm", "middle", 11));
      s += line(cx, 65, cx - 38, 90) + line(cx, 65, cx + 46, 130) + line(cx - 38, 113, cx - 62, 130) + line(cx - 38, 113, cx - 14, 130);
      s += box(cx, 52, "result", "fg-box", 56);
      s += box(cx - 38, 100, size + " rows", cls, 66);
      s += box(cx - 62, 143, a, "fg-fill-a", 30) + box(cx - 14, 143, b, "fg-fill-a", 30) + box(cx + 46, 143, c, "fg-fill-a", 30);
      return s;
    };
    inner += tree(85, "(R ⋈ S) ⋈ T", "R", "S", "T", "1000", "fg-fill-b");
    inner += tree(245, "(S ⋈ T) ⋈ R", "S", "T", "R", "100", "fg-fill-b");
    inner += tree(405, "(R ⋈ T) ⋈ S", "R", "T", "S", "10", "fg-fill-c");
    inner += text(240, 184, "intermediate result: 1000 rows, 100 rows, 10 rows", label("fg-t", "middle", 12));
    inner += text(240, 204, "start with the most selective join: 100 times less work than the worst order", label("fg-tc", "middle", 11));
    return FG.svg(inner, "Three join orders for the tables R, S and T with the sizes of the intermediate results 1000, 100 and 10 rows; the order that joins R and T first creates the smallest intermediate result", { w: 480, h: 216 });
  })();
  const planSpace = (() => {
    const c = chart({ x: [2, 10.5], y: [0, 11], pad: { l: 44, r: 16, t: 24, b: 40 } });
    const f = (n) => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };
    let inner = c.axes({ xlabel: "tables n", ylabel: "log10 of plans", origin: false, xticks: [[2], [4], [6], [8], [10]], yticks: [[0], [4], [8]] });
    for (let n = 2; n < 10; n++) {
      const left = (m) => Math.log10(f(m)); const bushy = (m) => Math.log10(f(2 * (m - 1)) / f(m - 1)); const dp = (m) => Math.log10(2 ** m);
      inner += c.line(n, left(n), n + 1, left(n + 1), "fg-a") + c.line(n, bushy(n), n + 1, bushy(n + 1), "fg-b") + c.line(n, dp(n), n + 1, dp(n + 1), "fg-c");
    }
    inner += c.text(6.2, 8.4, "bushy trees: 1.8e10 at n = 10", label("fg-tb", "end", 11)) + c.text(9.9, 4.2, "left-deep: 3.6e6", label("fg-ta", "end", 11)) + c.text(9.9, 1.0, "DP subsets: 2^n = 1024", label("fg-tc", "end", 11));
    return c.wrap(inner, "Chart of the log base ten of the number of plans against the number of tables: bushy trees reach 1.8 times ten to the tenth at ten tables, left-deep orders reach 3.6 million, while the dynamic programming search examines only 2 to the n subsets, 1024 for ten tables");
  })();
  FIGURES["query-optimization-join-ordering-cardinality-estimation-worst-case-optimal"] = [
    { section: "Key ideas", caption: "The join order decides the size of the intermediate results.", svg: joinOrders },
    { section: "Worked examples", caption: "The plan space explodes; dynamic programming examines only 2^n subsets.", svg: planSpace },
  ];

  // ---- Distributed databases: two-phase commit; bytes shipped. ----
  const twoPC = (() => {
    const lanes = [["Coordinator", 60], ["Participant 1", 190], ["Participant 2", 310], ["Participant 3", 430]];
    let inner = "";
    lanes.forEach(([n, x]) => { inner += text(x, 18, n, label("fg-ta", "middle", 11)) + line(x, 26, x, 196, "fg-axis", true); });
    const msg = (y, from, to, str, cls) => arrow(lanes[from][1], y, lanes[to][1], y, cls) + text((lanes[from][1] + lanes[to][1]) / 2, y - 4, str, label("fg-tm", "middle", 10));
    inner += msg(50, 0, 1, "prepare", "fg-a") + msg(62, 0, 2, "", "fg-a") + msg(74, 0, 3, "", "fg-a");
    inner += msg(96, 1, 0, "yes", "fg-b") + msg(108, 2, 0, "", "fg-b") + msg(120, 3, 0, "", "fg-b");
    inner += text(60, 138, "force log: COMMIT", label("fg-tc", "middle", 10));
    inner += msg(150, 0, 1, "commit", "fg-c") + msg(160, 0, 2, "", "fg-c") + msg(170, 0, 3, "", "fg-c");
    inner += msg(186, 1, 0, "ack", "fg-d");
    inner += text(240, 208, "4n = 12 messages, about 2 round trips (140 ms at 70 ms RTT)", label("fg-t", "middle", 11)) + text(240, 224, "locks are held from prepare until commit", label("fg-tm", "middle", 10));
    return FG.svg(inner, "A message timeline of two-phase commit with a coordinator and three participants: prepare messages, yes votes, the commit decision logged by the coordinator, commit messages and acknowledgements, twelve messages in all", { w: 480, h: 236 });
  })();
  const shipped = (() => {
    const c = chart({ x: [0, 4], y: [0, 115], pad: { l: 46, r: 16, t: 24, b: 56 } });
    const bars = [["ship all of R", 100], ["semijoin (keys)", 9], ["semijoin (Bloom)", 2.25]];
    let inner = c.axes({ ylabel: "megabytes shipped", origin: false, yticks: [[25], [50], [100]] });
    bars.forEach(([name, v], i) => {
      inner += c.rect(i + 0.6, 0, i + 1.4, v, i === 0 ? "fg-fill-b" : "fg-fill-c") + c.text(i + 1, v + 6, v + " MB", label("fg-t", "middle", 12));
      inner += FG.text(c.X(i + 1), c.h - 30, name, { cls: "fg-tm", size: 11, anchor: "middle" });
    });
    inner += FG.text(c.X(2), c.h - 10, "R: 10^6 tuples of 100 B; only 1% of R matches S", { cls: "fg-tc", size: 11, anchor: "middle" });
    return c.wrap(inner, "Bar chart of the megabytes shipped to join two tables at different sites: shipping all of R costs 100 MB, a semijoin using S's join keys costs 9 MB and a Bloom-filter semijoin costs 2.25 MB");
  })();
  FIGURES["distributed-databases-partitioning-distributed-queries-atomic-commit"] = [
    { section: "Key ideas", caption: "Two-phase commit: prepare, vote, decide, acknowledge.", svg: twoPC },
    { section: "Worked examples", caption: "Semijoins ship the join keys and the matching tuples, not the whole table.", svg: shipped },
  ];

  // ---- Information retrieval: the inverted index; PageRank. ----
  const invIndex = (() => {
    const entries = [["cat", "d1, d4"], ["dog", "d2, d4"], ["sat", "d1, d2"], ["mat", "d1"], ["log", "d2"], ["chased", "d4"], ["cats", "d3"], ["dogs", "d3"]];
    let inner = text(240, 16, "inverted index for four tiny documents", label("fg-ta", "middle", 13));
    inner += text(48, 40, "term", label("fg-tm", "start", 11)) + text(130, 40, "posting list (documents)", label("fg-tm", "start", 11));
    entries.forEach(([t, p], i) => {
      const y = 48 + i * 24;
      inner += rect(40, y, 80, 20, "fg-fill-a", 4) + text(80, y + 14, t, label("fg-t", "middle", 12));
      inner += rect(130, y, 120, 20, "fg-fill-b", 4) + text(190, y + 14, p, label("fg-t", "middle", 12));
    });
    inner += text(260, 70, "d1: the cat sat on the mat", label("fg-tm", "start", 11)) + text(260, 90, "d2: the dog sat on the log", label("fg-tm", "start", 11)) + text(260, 110, "d3: cats and dogs are pets", label("fg-tm", "start", 11)) + text(260, 130, "d4: the cat chased the dog", label("fg-tm", "start", 11));
    inner += text(260, 168, "query \"cat dog\": merge both lists", label("fg-tc", "start", 11)) + text(260, 188, "d4 first; d3 missed (no stemming)", label("fg-tb", "start", 11));
    return FG.svg(inner, "An inverted index for four tiny documents: each term points to the list of documents containing it, for example cat to d1 and d4 and dog to d2 and d4", { w: 480, h: 250 });
  })();
  const pagerank = (() => {
    const P = { A: [110, 70], B: [250, 40], C: [250, 150], D: [110, 160] };
    const pr = { A: 0.3725, B: 0.1958, C: 0.3941, D: 0.0375 };
    const E = [["A", "B"], ["A", "C"], ["B", "C"], ["C", "A"], ["D", "C"]];
    let inner = text(380, 20, "PageRank (d = 0.85)", label("fg-ta", "middle", 12));
    E.forEach(([u, v]) => {
      const [x1, y1] = P[u]; const [x2, y2] = P[v];
      const dx = x2 - x1; const dy = y2 - y1; const len = Math.hypot(dx, dy);
      const r1 = 14 + 40 * pr[u]; const r2 = 14 + 40 * pr[v];
      inner += arrow(x1 + (dx / len) * r1, y1 + (dy / len) * r1, x2 - (dx / len) * (r2 + 2), y2 - (dy / len) * (r2 + 2), "fg-ink");
    });
    Object.entries(P).forEach(([n, [x, y]]) => { inner += circle(x, y, 14 + 40 * pr[n], n === "C" ? "fg-fill-c" : "fg-fill-a") + text(x, y + 4, n, label("fg-t", "middle", 13)); });
    Object.entries(pr).forEach(([n, v], i) => { inner += text(340, 50 + i * 22, `${n}: ${v.toFixed(4)}`, label("fg-t", "start", 13)); });
    inner += text(340, 150, "C has the most in-links", label("fg-tc", "start", 11)) + text(340, 168, "D: no in-links, jump mass only", label("fg-tb", "start", 10));
    inner += text(240, 205, "circle size = rank; values sum to 1", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A four page link graph with PageRank values: C has 0.3941, A has 0.3725, B has 0.1958 and D, which has no in-links, has 0.0375", { w: 480, h: 218 });
  })();
  FIGURES["information-retrieval-inverted-index-tf-idf-bm25-pagerank-evaluation"] = [
    { section: "Key ideas", caption: "An inverted index maps each term to the documents that contain it.", svg: invIndex },
    { section: "Worked examples", caption: "PageRank of a four-page graph: rank flows along links.", svg: pagerank },
  ];

  // ---- Data mining: Apriori levels; the LSH S-curve. ----
  const apriori = (() => {
    const cell = (x, y, w, str, cls) => rect(x, y, w, 24, cls, 4) + text(x + w / 2, y + 16, str, label("fg-t", "middle", 11));
    let inner = text(240, 16, "Apriori, minimum support 3 of 5 baskets", label("fg-ta", "middle", 13));
    inner += text(20, 44, "pass 1", label("fg-tm", "start", 11));
    [["bread 4", 1], ["milk 4", 1], ["diaper 4", 1], ["beer 3", 1], ["cola 2", 0], ["eggs 1", 0]].forEach(([s, ok], i) => { inner += cell(70 + i * 66, 28, 62, s, ok ? "fg-fill-c" : "fg-box"); });
    inner += text(20, 98, "pass 2", label("fg-tm", "start", 11));
    [["beer,diaper 3", 1], ["bread,diaper 3", 1], ["bread,milk 3", 1], ["diaper,milk 3", 1], ["beer,bread 2", 0], ["beer,milk 2", 0]].forEach(([s, ok], i) => { inner += cell(70 + (i % 3) * 132, 82 + Math.floor(i / 3) * 30, 128, s, ok ? "fg-fill-c" : "fg-box"); });
    inner += text(20, 160, "pass 3", label("fg-tm", "start", 11)) + cell(70, 144, 200, "no triple reaches support 3: stop", "fg-fill-b");
    inner += text(240, 198, "green = frequent; cola and eggs are pruned and never extended", label("fg-tc", "middle", 11));
    inner += text(240, 218, "diaper → beer: support 0.6, confidence 0.75, lift 1.25", label("fg-t", "middle", 11));
    return FG.svg(inner, "The Apriori passes on five baskets: frequent single items bread, milk, diaper and beer; four frequent pairs; no frequent triple; with the rule diaper implies beer having support 0.6, confidence 0.75 and lift 1.25", { w: 480, h: 230 });
  })();
  const sCurve = (() => {
    const c = chart({ x: [0, 1.05], y: [0, 1.1], pad: { l: 46, r: 16, t: 24, b: 40 } });
    let inner = c.axes({ xlabel: "similarity s of the pair", ylabel: "P(candidate)", origin: false, xticks: [[0], [0.2], [0.4], [0.6], [0.8], [1]], yticks: [[0.5], [1]] });
    inner += c.curve((s) => 1 - (1 - s ** 5) ** 20, "fg-a", { from: 0, to: 1, steps: 200 });
    inner += c.line(0.549, 0, 0.549, 1.0, "fg-c", true) + c.text(0.56, 0.12, "threshold ≈ 0.55", label("fg-tc", "start", 11));
    [[0.4, 0.186], [0.6, 0.802], [0.8, 0.9996]].forEach(([s, p]) => { inner += c.point(s, p, "fg-dot", 4); });
    inner += c.text(0.4, 0.3, "0.186", label("fg-tb", "end", 11)) + c.text(0.6, 0.7, "0.802", label("fg-tb", "end", 11)) + c.text(0.86, 0.9, "0.9996", label("fg-tb", "start", 11));
    inner += c.text(0.5, 1.07, "b = 20 bands of r = 5 rows: 1 - (1 - s^5)^20", label("fg-tm", "middle", 11));
    return c.wrap(inner, "The S-shaped curve 1 minus (1 minus s to the fifth) to the twentieth: pairs with similarity 0.4 are candidates with probability 0.186, 0.6 with 0.802 and 0.8 with 0.9996, with a threshold near 0.55");
  })();
  FIGURES["data-mining-frequent-itemsets-clustering-minhash-lsh"] = [
    { section: "Key ideas", caption: "Apriori counts only candidates whose subsets are frequent.", svg: apriori },
    { section: "Worked examples", caption: "LSH banding: similar pairs collide, dissimilar pairs almost never.", svg: sCurve },
  ];
})();
