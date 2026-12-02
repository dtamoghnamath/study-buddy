// Free-response questions for guides added after the first library (batch 52: computer science, undergraduate, databases).

(() => {

  Object.assign(FREE_RESPONSE, {
    "database-normalization-functional-dependencies": [
      fr(
        "A relation $R(A,B,C,D,E)$ has the functional dependencies $AB\\to C$, $C\\to D$, $D\\to E$. (a) Compute the closures $\\{A,B\\}^+$, $\\{C\\}^+$ and $\\{D\\}^+$ and find the candidate key. (b) Which normal form does $R$ satisfy? Identify the problem dependencies. (c) Decompose it into 3NF and say why the result is lossless.",
        "**(a)** $\\{A,B\\}^+$: start $\\{A,B\\}$; $AB\\to C$ adds $C$; $C\\to D$ adds $D$; $D\\to E$ adds $E$. The closure is all of $R$. $\\{C\\}^+=\\{C,D,E\\}$ and $\\{D\\}^+=\\{D,E\\}$. Since $\\{A\\}^+=\\{A\\}$ and $\\{B\\}^+=\\{B\\}$ are not enough, the only candidate key is $AB$.",
        "**(b)** $R$ is in 2NF: there is no partial dependency on the key $AB$ (neither $A$ nor $B$ alone determines anything else). It is **not** in 3NF: $C\\to D$ has a non-superkey left side with a non-key attribute $D$ on the right (a transitive dependency $AB\\to C\\to D$), and similarly $D\\to E$.",
        "**(c)** Split along the dependencies: $R_1(A,B,C)$, $R_2(C,D)$, $R_3(D,E)$. Joining $R_1$ and $R_2$ on $C$ is lossless because $C$ is a key of $R_2$ ($C\\to D$), and joining the result with $R_3$ on $D$ is lossless because $D$ is a key of $R_3$. All three FDs are preserved, each inside one table.",
      ),
      fr(
        "(a) A relation $R(A,B,C)$ has the rows $(1,x,p)$ and $(2,x,q)$. Split it into $R_1(A,B)$ and $R_2(B,C)$ and join them back. What do you get and what does it show? (b) `Teaching(Student, Course, Instructor)` has $\\text{Instructor}\\to\\text{Course}$ and $(\\text{Student},\\text{Course})\\to\\text{Instructor}$. List the candidate keys and say whether it is in 3NF and in BCNF. (c) Give the BCNF decomposition and what it loses. (d) A column `Phones` holds `555-1234, 555-9876`; why is this a problem and what is the fix?",
        "**(a)** $R_1=\\{(1,x),(2,x)\\}$ and $R_2=\\{(x,p),(x,q)\\}$. Their join has **four** rows: $(1,x,p)$, $(1,x,q)$, $(2,x,p)$, $(2,x,q)$, of which $(1,x,q)$ and $(2,x,p)$ are **spurious**. The decomposition is lossy because the shared attribute $B$ determines neither $A$ nor $C$.",
        "**(b)** The candidate keys are $\\{\\text{Student},\\text{Course}\\}$ and $\\{\\text{Student},\\text{Instructor}\\}$. Every attribute is part of some key, so the relation is in 3NF. It is **not** in BCNF, because $\\text{Instructor}\\to\\text{Course}$ has a left side that is not a superkey ($\\text{Instructor}^+=\\{\\text{Instructor},\\text{Course}\\}$).",
        "**(c)** Decompose into $(\\text{Instructor},\\text{Course})$ and $(\\text{Student},\\text{Instructor})$. The join is lossless (the shared $\\text{Instructor}$ determines $\\text{Course}$), and the redundancy of repeating the instructor's course for every student is gone. But the dependency $(\\text{Student},\\text{Course})\\to\\text{Instructor}$ can no longer be checked inside one table, so it is not preserved.",
        "**(d)** The column violates 1NF (it holds a list, not an atomic value), so individual numbers cannot be searched, indexed or constrained properly. Move the phones to a table `Phone(PersonID, Number)` with one row per number.",
      ),
    ],
    "transactions-acid-isolation-concurrency-control": [
      fr(
        "Two transactions each add $10$ to account $A$, which holds $100$: $T_1$ and $T_2$ each do read $A$, then write $A=A+10$. (a) For the schedule $R_1(A),R_2(A),W_1(A),W_2(A)$ give the precedence graph, the final value of $A$ and whether it is serializable. (b) How many of the $6$ interleavings are conflict serializable? (c) Name two ways to prevent the problem.",
        "**(a)** $R_1(A)$ precedes $W_2(A)$, giving the edge $T_1\\to T_2$; $R_2(A)$ precedes $W_1(A)$, giving $T_2\\to T_1$. The graph has a cycle, so the schedule is **not** serializable. Both read $100$ and both write $110$: the final value is $110$, not the $120$ of any serial execution. This is a **lost update**.",
        "**(b)** Only the $2$ serial schedules ($T_1T_2$ and $T_2T_1$) are conflict serializable; the other $4$ interleavings all put both reads before the writes or otherwise create a cycle.",
        "**(c)** Use locking: take a write (exclusive) lock when reading with the intent to update (`SELECT ... FOR UPDATE`), so $T_2$ waits for $T_1$; or run at the serializable isolation level; or use an atomic update (`UPDATE accounts SET balance = balance + 10 WHERE id = 'A'`), which reads and writes in one operation; or optimistic control with a version column and a retry.",
      ),
      fr(
        "(a) Two doctors are on call and the rule is that at least one must stay on call. Each runs a transaction that counts the doctors on call and, if there are two, takes themselves off. Under snapshot isolation, what happens and why can't write-write conflict detection prevent it? (b) For each of dirty read, non-repeatable read and phantom, say which isolation levels of the SQL standard prevent it. (c) After a crash, a log shows $T_1$ committed, $T_2$ with no commit record. What does recovery do? (d) Why is two-phase commit called blocking?",
        "**(a)** Both transactions read a snapshot in which two doctors are on call, so both decide to go off call and each updates a **different** row. Snapshot isolation only checks for conflicts on the **same** row (write-write), so it detects none, and both commit: nobody is on call, violating the rule. This is **write skew**. Prevent it with serializable isolation, by locking the rows read, or by an explicit constraint check on a shared row.",
        "**(b)** Dirty reads are prevented from read committed upwards. Non-repeatable reads are prevented from repeatable read upwards. Phantoms are prevented only by serializable (in the SQL standard definition; some systems prevent them earlier).",
        "**(c)** Recovery **redoes** $T_1$'s changes (they were committed, so durability requires them, even if the data pages were not yet written), and **undoes** $T_2$'s changes using the old values in the log (it never committed, so atomicity requires it to leave no trace).",
        "**(d)** After voting yes in the prepare phase, a participant has promised to commit if told to and holds its locks. If the coordinator then crashes before announcing the decision, the participant cannot commit or abort on its own, so it must wait (holding locks) until the coordinator recovers: it is **blocked**.",
      ),
    ],
    "database-indexes-query-plans-joins": [
      fr(
        "A table has $5\\times10^6$ rows, $50$ rows per $8$ KB page, and a B+ tree index with fan-out $200$. Disk streams at $200$ MB/s and a random read takes $10$ ms (hard disk) or $0.1$ ms (SSD). (a) How long does a full scan take and how many levels does the index have? (b) At how many returned rows does a non-clustered index stop beating a scan, on each disk? (c) The query returns $2\\%$ of the rows: what plan should the optimizer choose?",
        "**(a)** There are $\\frac{5\\times10^6}{50}=10^5$ pages, $819$ MB, so a scan takes about $\\frac{819}{200}=4.1$ s. The tree needs $\\lceil\\log_{200}(5\\times10^6)\\rceil=3$ levels ($200^3=8\\times10^6$).",
        "**(b)** Each row fetched through the index costs about one random read. Hard disk: $\\frac{4.1\\text{ s}}{0.01\\text{ s}}\\approx410$ rows ($0.008\\%$ of the table). SSD: $\\frac{4.1}{0.0001}\\approx41{,}000$ rows ($0.8\\%$).",
        "**(c)** $2\\%$ is $100{,}000$ rows, far above both crossover points, so the optimizer should choose a **sequential scan** (about $4$ s) rather than $100{,}000$ random reads ($1000$ s on a hard disk, $10$ s on an SSD).",
      ),
      fr(
        "(a) An index exists on $(a,b,c)$. Which of these conditions can use it effectively: `a = 1`, `a = 1 AND b = 2`, `b = 2`, `a = 1 AND c = 3`, `b = 2 AND c = 3`? (b) Join tables with $2\\times10^6$ and $10^4$ rows on a key: compare the cost of a naive nested loop and a hash join. (c) Why can `WHERE LOWER(email) = 'x'` fail to use an index on `email`, and what is the fix? (d) The optimizer expects $1$ row but the query returns $500{,}000$ and is slow. Give two likely causes.",
        "**(a)** `a = 1` and `a = 1 AND b = 2` use the index fully. `a = 1 AND c = 3` uses it only for `a` (then checks `c` among the matches). `b = 2` and `b = 2 AND c = 3` cannot use it effectively because they skip the leftmost column.",
        "**(b)** A naive nested loop makes $2\\times10^6\\times10^4=2\\times10^{10}$ comparisons. A hash join builds a hash table on the $10^4$-row table and probes it with the other table: about $2\\times10^6+10^4=2.01\\times10^6$ row operations, roughly $10{,}000$ times less.",
        "**(c)** The index is sorted by `email` itself, not by `LOWER(email)`; applying a function to the column hides its order from the optimizer. Create an **expression index** on `LOWER(email)` (or store a normalized copy of the column).",
        "**(d)** (1) **Stale statistics**: the table has changed since the last `ANALYZE`, so the row-count estimate is wrong. (2) **Correlated columns**: the optimizer multiplies selectivities of two conditions as if independent, underestimating the result when they are related (such as city and postcode). A wrong estimate leads it to choose a nested loop or index lookup that is far too slow for $500{,}000$ rows. Compare `EXPLAIN` estimates with `EXPLAIN ANALYZE` actual counts to find it.",
      ),
    ],
    "nosql-databases-cap-theorem-consistency-sharding": [
      fr(
        "A store keeps $N=5$ replicas. (a) For $W=3,R=3$ and for $W=2,R=2$, say whether reads are guaranteed to see the latest write and how many replicas can fail while reads and writes still succeed. (b) Servers go from $6$ to $7$ using modulo hashing: what fraction of keys moves? And with consistent hashing? (c) A Bloom filter uses $8$ bits per key and $5$ hash functions. Find its false-positive rate and the optimal number of hash functions.",
        "**(a)** $W=3,R=3$: $R+W=6>5$, so the sets overlap in at least $1$ replica and reads see the latest write; with $5-3=2$ replicas down, both reads and writes still succeed. $W=2,R=2$: $R+W=4\\not>5$, so a read set and write set may be disjoint, and a read can return stale data; availability is higher (up to $3$ replicas can fail).",
        "**(b)** A key stays only if $k\\bmod6=k\\bmod7$. Over one cycle of $42$ values this holds for $k=0,\\dots,5$: $\\frac{6}{42}=14.3\\%$ stay, so about $85.7\\%$ of the keys move. With consistent hashing the new server takes over about $\\frac17=14.3\\%$ of the keys, all from neighbors.",
        "**(c)** $p\\approx(1-e^{-5/8})^5=(1-0.535)^5=0.0217$, about $2.2\\%$. The optimal $k=\\frac mn\\ln2=8\\times0.693=5.5$, so $5$ or $6$ hash functions; the best possible rate with $8$ bits per key is about $2.2\\%$ (compared with $0.8\\%$ at $10$ bits per key).",
      ),
      fr(
        "(a) During a network partition a client reads from a replica that cannot reach the others. Describe the response of a CP system and of an AP system, and give an example application of each. (b) An order system stores orders with their items. Contrast a relational design with a document design and say which queries each favors. (c) LSM tree: a memtable flushes at $64$ MB. How many SSTables result from $1$ GB of writes, and why is compaction needed? (d) Why is the choice of partition key important?",
        "**(a)** A **CP** system refuses (or delays) the read until it can confirm the latest value, so it stays consistent but is unavailable to that client; suitable for bank balances or inventory counts. An **AP** system answers with the local, possibly stale value, so it stays available but may be inconsistent; suitable for a social feed or a shopping-cart service where brief staleness is acceptable and conflicts are merged later.",
        "**(b)** A relational design has `orders` and `order_items` tables joined by order id; it supports flexible queries (any combination of columns), strong constraints and transactions across tables. A document design embeds the items in the order document, so reading an order is one lookup with no join, which suits \"show this order\"; but queries across orders (for example total sales per product) and consistency of duplicated data (product names) are harder.",
        "**(c)** $1$ GB $=1024$ MB, so $\\frac{1024}{64}=16$ SSTables. Reads must check the memtable and each SSTable (newest first), so more files means slower reads and more space for overwritten or deleted entries. **Compaction** merges SSTables into fewer, larger sorted files, dropping obsolete versions, restoring read speed at the cost of extra writes (write amplification). Bloom filters reduce the cost of checking each file.",
        "**(d)** The partition key decides which shard holds each record and how load spreads. A key with few or skewed values (a country, a date) creates a **hot shard** that receives most of the traffic while others sit idle; a high-cardinality key (a user id) spreads the load. It also decides which queries can be answered from one shard (those that include the key) and which need to ask every shard.",
      ),
    ],
  });
})();
