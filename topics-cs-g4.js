// Built-in topics (Computer Science, graduate, batch 4: distributed systems): consensus (Paxos and
// Raft), the CAP theorem and linearizability, replication and consistency models, MapReduce and
// large-scale data processing.
(() => {
  const { chart, text, line, arrow, rect, circle, poly } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const GRAD_NOTE = "Graduate-level guide. Definitions and theorems are standard; for full proofs and more examples, use a textbook alongside it.";

  TOPICS.push(
    {
      id: "consensus-paxos-raft-flp-quorums-replicated-log",
      subject: "Computer Science",
      stage: "Graduate",
      review: GRAD_NOTE,
      title: "Consensus: Paxos, Raft, Quorums and the FLP Impossibility",
      keywords: ["consensus problem agreement validity termination", "paxos prepare promise accept protocol", "raft leader election and log replication", "flp impossibility result", "majority quorums and fault tolerance 2f plus 1", "replicated state machine and replicated log", "byzantine fault tolerance 3f plus 1", "what is the paxos algorithm", "how does raft work", "how do distributed systems agree on a value", "split brain and leader election"],
      intro: [
        "A **distributed system** is a set of computers that communicate by messages, where machines can crash and messages can be delayed, lost or reordered. **Consensus** is the problem of getting such machines to **agree** on a single value (who is the leader, which transaction commits next, what is the next entry in a log) even when some of them fail. It is the foundation of reliable distributed services: replicated databases, lock services, configuration stores and coordination systems all rest on a consensus protocol.",
        "A consensus protocol must satisfy three properties. **Agreement:** no two correct nodes decide different values. **Validity:** the decided value was proposed by some node (not made up). **Termination:** every correct node eventually decides. The first two are **safety** properties (nothing bad ever happens) and the third is a **liveness** property (something good eventually happens).",
        "The main impossibility result is **FLP** (Fischer, Lynch and Paterson, 1985): in a fully **asynchronous** system, where there is no bound on message delay, no deterministic protocol can guarantee termination if even **one** node may crash. Practical protocols such as **Paxos** and **Raft** therefore always keep **safety**, whatever the failures and delays, and obtain **liveness** only when the system is eventually timely enough (**partial synchrony**), using timeouts and randomization to elect a stable leader.",
      ],
      key: [
        "**Crash model:** with $n=2f+1$ nodes a protocol can tolerate $f$ crashes, because any two **majorities** (quorums of size $f+1$) intersect in at least one node. For **Byzantine** (arbitrarily malicious) faults $n=3f+1$ is needed.",
        "**Paxos (single value):** a proposer picks a ballot number $b$ and runs **Phase 1** (prepare/promise: acceptors promise to ignore lower ballots and report the highest-ballot value they accepted) and **Phase 2** (accept/accepted). A value is **chosen** when a majority of acceptors accept it.",
        "**Paxos rule:** in Phase 2 the proposer must propose the value reported with the **highest ballot** among the promises, and only its own value if none was reported. This preserves agreement.",
        "**Multi-Paxos / Raft:** agree on a **sequence** of values, the **replicated log**, applied in order by every node's deterministic **state machine**; a stable **leader** skips Phase 1 so each command costs one round trip to a majority.",
        "**Raft:** nodes are followers, candidates or leaders; time is divided into **terms**, each with at most one leader. A follower whose randomized **election timeout** (for example $150$ to $300$ ms) expires becomes a candidate and needs a majority of votes.",
        "**Raft log rules:** the leader appends entries and replicates them with AppendEntries; an entry is **committed** once stored on a majority; the **log matching property** says that if two logs have an entry with the same index and term, all earlier entries are identical.",
        "**FLP:** no deterministic asynchronous consensus protocol is guaranteed to terminate with one crash failure; real systems rely on timeouts for liveness.",
      ],
      theory: [
        "**Why majorities.** If every decision needs acknowledgements from a majority, then any two decisions (or a decision and a later election) involve at least one common node, which can **carry the information forward**. With $n=5$, two quorums of size $3$ share at least $3+3-5=1$ node. This intersection is the single idea behind the safety of Paxos and Raft: a later leader always hears from some node that knows what was previously decided.",
        "**How Paxos stays safe.** Suppose value $v$ was chosen with ballot $b$: a majority accepted $(b,v)$. A later proposer with ballot $b'>b$ must collect promises from a majority in Phase 1; this majority intersects the one that accepted $v$, so at least one promise reports an accepted value, and the highest-ballot reported value is $v$ (an induction over ballots shows it). The proposer is therefore forced to propose $v$ again. Competing proposers can prevent progress forever (**dueling proposers**), but they can never cause two different values to be chosen.",
        "**Raft's design for understandability.** Raft splits consensus into **leader election**, **log replication** and **safety**. A candidate can win only if its log is **at least as up to date** as the logs of a majority (compare the term and then the index of the last entry), so any elected leader already contains all committed entries. A leader never overwrites its own log and forces followers' logs to match it; it commits an entry from an earlier term only indirectly, by committing an entry of its own term after it, which avoids a subtle loss of committed entries.",
        "**Failures and performance.** A leader crash causes an election of about one timeout plus a round trip, typically hundreds of milliseconds, during which the service is unavailable. Throughput is limited by the leader: batching and pipelining entries helps. Reads must also be handled carefully to be linearizable (via the leader with a lease or a read index). Membership changes need special care (joint consensus) so that two disjoint majorities never exist.",
      ],
      proofs: [
        "**Quorum intersection in numbers.** With $n=5$ and majority $3$: two quorums share at least $3+3-5=1$ node, and the system tolerates $f=2$ crashes. With $n=3$: quorum $2$, $f=1$. With $n=7$: quorum $4$, $f=3$. Four nodes tolerate no more than three (still $f=1$) and add a risk of ties, which is why clusters have an **odd** size. A Byzantine system tolerating $f=1$ needs $4$ nodes.",
        "**A Paxos run.** Acceptors $A_1,A_2,A_3$. Proposer $P_1$ sends prepare(ballot $1$) to all; all promise and none has accepted anything. $P_1$ sends accept($1,X$) and $A_1,A_2$ accept it: the value $X$ is chosen (a majority has it) even though $A_3$ has not heard. Later $P_2$ sends prepare($2$) to $A_2$ and $A_3$: $A_2$ replies \"I accepted $(1,X)$\", $A_3$ replies with nothing. The rule forces $P_2$ to propose $X$ with ballot $2$ rather than its own value $Y$. All nodes end with $X$: agreement holds.",
        "**What if the proposer ignored the rule?** If $P_2$ proposed its own $Y$ in ballot $2$ and $A_2,A_3$ accepted it, then $X$ is accepted by $\\{A_1,A_2\\}$ in ballot $1$ and $Y$ by $\\{A_2,A_3\\}$ in ballot $2$: both have a majority and two values would be chosen. Safety fails, which is why Phase 1 must read what the quorum has accepted before Phase 2 writes.",
        "**Raft commit index.** A $5$-server leader tracks the highest log index replicated on each server: $7,7,6,4,3$ (the leader is the first). An entry is committed when a majority ($3$ servers) holds it. Sorting in decreasing order the third value is $6$: entries up to index $6$ are on at least $3$ servers, so the commit index is $6$ (if entry $6$ is from the leader's current term). Index $7$ is on only $2$ servers and is not yet committed.",
        "**Split votes.** Randomized election timeouts in $[150,300]$ ms spread the candidates in time. The chance that two given followers pick timeouts within $10$ ms of each other is $1-(140/150)^2\\approx0.129$; in that case they may split the vote, no one wins and a new timeout starts, so an election takes two rounds in about $13\\%$ of the (two-candidate) cases and the number of rounds is geometric. The expected number of extra rounds is below $0.15$.",
        "**Why FLP does not stop Raft.** FLP says a deterministic protocol cannot guarantee both safety and termination in a purely asynchronous system. Raft keeps safety always and obtains termination only when the network is timely enough for one leader to be elected and to stay: randomization and timeouts give liveness with probability $1$ under partial synchrony. A permanently adversarial schedule could prevent progress forever, but never cause a wrong decision.",
      ],
      example: [
        "**Coordination services.** ZooKeeper (Zab protocol), etcd (Raft) and Consul (Raft) store configuration and locks for large systems such as Kubernetes: every change is a replicated-log entry committed by a majority.",
        "**Replicated databases.** Google Spanner uses Paxos groups for each data shard; CockroachDB and TiDB use Raft groups per range, so each shard keeps working while a minority of its replicas are down.",
        "**Blockchains.** Public chains solve consensus among untrusted parties with proof of work or stake; permissioned ledgers use Byzantine fault tolerant protocols (PBFT and descendants) with $3f+1$ nodes.",
      ],
      mistakes: [
        "Thinking consensus is possible with no failures assumptions in an asynchronous network: FLP forbids guaranteed termination.",
        "Using an **even** number of nodes and assuming the extra node adds fault tolerance: $4$ nodes tolerate no more crashes than $3$.",
        "Letting a proposer propose its own value without the Phase 1 check, which can break agreement.",
        "Reading data from a follower or an old leader and assuming it is up to date (a stale leader may exist after a partition).",
        "Confusing replication (copies) with consensus (agreement on an order); copies can still diverge without a protocol.",
      ],
      formulas: [
        "crash faults: $n\\geq2f+1$, quorum $f+1$; Byzantine: $n\\geq3f+1$, quorum $2f+1$",
        "two quorums of size $q$ in $n$ nodes overlap in at least $2q-n$ nodes",
        "Paxos rule: propose the value of the highest-ballot accepted report, else your own",
        "Raft commit: the $\\lceil n/2\\rceil$-th largest match index",
        "split-vote chance for two timers in a window $w$ of range $R$: $1-(1-w/R)^2$",
      ],
      deep: {
        intro: [
          "**Linearizable logs and state machine replication.** If every replica starts in the same state and applies the same **deterministic** commands in the same order, all replicas stay identical. Consensus on the next log entry is therefore exactly what is needed to build a fault-tolerant version of any service.",
          "**Byzantine fault tolerance.** PBFT adds a third phase and digital signatures or MACs so that a quorum of $2f+1$ out of $3f+1$ nodes cannot be fooled by $f$ liars. Modern variants (HotStuff, Tendermint) reduce the communication cost and are used in blockchains.",
          "**Beyond FLP: randomized and partially synchronous consensus.** Ben-Or's protocol uses random coin flips to circumvent FLP with probability-one termination; the DLS model of partial synchrony shows that consensus is solvable when timing bounds hold eventually. **Failure detectors** (Chandra and Toueg) characterize the weakest assumption for consensus: an eventually accurate leader detector ($\\Omega$).",
        ],
        key: [
          "**State machine replication:** same commands, same order, same state.",
          "**PBFT / HotStuff:** Byzantine consensus with $3f+1$ nodes.",
          "**$\\Omega$ failure detector** is the weakest for consensus.",
        ],
        example: [
          "**Replicated counter.** Three replicas apply the log \"+1, +2, +3\" in order and all reach $6$; a replica that applied \"+3, +1, +2\" still reaches $6$ here, but for \"set 5, add 1\" the order matters, which is why the order is agreed.",
          "**Byzantine arithmetic.** With $f=2$ liars a system needs $3f+1=7$ nodes and $2f+1=5$ matching replies; with only $6$ nodes two liars could split the honest nodes.",
          "**Ben-Or.** With random coin flips, in each round the correct nodes agree with probability at least $2^{-n}$ (a weak bound), so termination happens with probability $1$ though the expected time may be large.",
        ],
        mistakes: [
          "Using non-deterministic commands (current time, random numbers) in a replicated state machine without fixing their values first.",
          "Assuming Byzantine protocols are needed inside a single trusted data center: crash-tolerant consensus is usually enough.",
          "Treating a failure detector as perfectly accurate.",
        ],
        formulas: [
          "BFT: $n=3f+1$, quorum $2f+1$; any two quorums intersect in $\\geq f+1$ nodes, at least one honest",
          "state machine replication: deterministic commands in agreed order",
          "$\\Omega$: eventually all correct nodes trust the same correct leader",
        ],
      },
      quiz: [
        mc("Basics", "In consensus, the agreement property says that", "no two correct nodes decide different values", ["every node proposes the same value", "all nodes crash", "the decision is random"], "It is a safety property."),
        mc("Basics", "A cluster of $5$ nodes using majorities tolerates how many crash failures?", "$2$", ["$1$", "$3$", "$4$"], "Quorum $3$ remains."),
        mc("Key ideas", "Any two majorities of the same cluster", "share at least one node", ["are always disjoint", "are identical", "contain all nodes"], "$2q-n\\geq1$."),
        mc("Key ideas", "In Paxos Phase 2 the proposer must propose", "the value with the highest ballot reported by the promises (if any)", ["always its own value", "a random value", "the lowest ballot value"], "This preserves agreement."),
        mc("Worked examples", "In the Paxos run, after $A_1$ and $A_2$ accept $(1,X)$ the value $X$ is", "chosen", ["rejected", "undecided", "replaced by $Y$"], "A majority has accepted it."),
        mc("Worked examples", "With match indices $7,7,6,4,3$ on $5$ servers the Raft commit index is", "$6$", ["$7$", "$3$", "$5$"], "The third largest value."),
        mc("Worked examples", "If a proposer ignored the Phase 1 rule in the example, then", "two different values could both be chosen", ["nothing would change", "the protocol would be faster and correct", "all nodes would crash"], "$X$ at $\\{A_1,A_2\\}$ and $Y$ at $\\{A_2,A_3\\}$.", true),
        mc("Theory and proofs", "The FLP result says that in an asynchronous system with one possible crash", "no deterministic protocol can guarantee termination", ["consensus is always possible", "no protocol is safe", "crashes are impossible"], "Safety can still be kept."),
        mc("Theory and proofs", "A Raft candidate wins an election only if its log is", "at least as up to date as a majority's logs", ["empty", "the shortest", "unrelated to the others"], "So the leader has all committed entries."),
        mc("Theory and proofs", "Randomized election timeouts are used to", "avoid repeated split votes", ["speed up the network", "encrypt messages", "choose the follower"], "Candidates start at different times.", true),
        mc("Common mistakes", "Adding a $4$th node to a $3$-node majority cluster", "does not increase the number of crashes tolerated", ["tolerates $2$ crashes", "tolerates $3$ crashes", "removes the need for a leader"], "Quorum becomes $3$; still $f=1$."),
        mc("Common mistakes", "A stale old leader after a partition may still believe it is leader, so reads from it", "can return stale data unless checked", ["are always fresh", "are impossible", "are encrypted"], "Use a read index or lease."),
        mc("Common mistakes", "Replicas that apply the same commands in different orders", "can diverge", ["always agree", "agree if the log is short", "need no leader"], "That is why the order is agreed.", true),
        mc("Quick reference", "Byzantine fault tolerance requires", "$n\\geq3f+1$ nodes", ["$n\\geq2f+1$", "$n\\geq f$", "$n\\geq4f$"], "To tolerate $f$ malicious nodes."),
        mc("Quick reference", "An entry in the Raft log is committed when it is stored on", "a majority of servers", ["one server", "all servers", "the leader only"], "Plus the current-term rule."),
      ],
    },
    {
      id: "cap-theorem-linearizability-pacelc-partition-tradeoffs",
      subject: "Computer Science",
      stage: "Graduate",
      review: GRAD_NOTE,
      title: "The CAP Theorem Revisited: Linearizability, Partitions and PACELC",
      keywords: ["gilbert and lynch proof of the cap theorem", "linearizability definition and histories", "pacelc tradeoff latency versus consistency", "cp versus ap systems during a partition", "network partitions in distributed systems", "availability definition in the cap theorem", "majority quorum availability calculation", "speed of light and replication latency", "why is partition tolerance not optional"],
      intro: [
        "When data are **replicated** on several machines, the machines must sometimes disagree: a message is delayed, a link is cut, a node is slow. The **CAP theorem** (conjectured by Brewer in 2000 and proved by Gilbert and Lynch in 2002) makes the consequence precise. A service cannot simultaneously guarantee **Consistency** (in the sense of linearizability), **Availability** (every request to a working node gets a non-error answer) and **Partition tolerance** (it keeps working when the network drops messages between nodes). Since partitions do happen, the real choice is what to give up **when a partition occurs**.",
        "The meaning of the words is narrower than in everyday speech, and misreading them is the commonest mistake. **Consistency** here is **linearizability**: the system behaves as if there were a single copy of the data and each operation took effect atomically at one instant between its start and its end. **Availability** means every request to a non-failed node eventually returns a response, with no upper bound on how long. **Partition tolerance** means the system continues to meet its guarantees despite arbitrary message loss between nodes.",
        "CAP is a statement about the **worst case during a partition**; it says nothing about normal operation. A more complete picture is **PACELC** (Abadi, 2012): if there is a **P**artition, choose **A**vailability or **C**onsistency; **E**lse (no partition), choose **L**atency or **C**onsistency. Even without failures, keeping replicas strongly consistent costs coordination round trips, and the speed of light puts a floor under them.",
      ],
      key: [
        "**Linearizability:** every operation appears to take effect instantaneously at some point between its invocation and its response, and the order respects **real time**: if operation $a$ finishes before $b$ starts, then $a$ is ordered before $b$.",
        "**CAP:** in a network that can partition, a system can offer **either** linearizability **or** availability for all requests during the partition, not both.",
        "**CP systems** refuse or delay requests on the minority side of a partition (they keep consistency, lose availability there); **AP systems** answer from local data and reconcile later (they keep availability, accept stale or conflicting data).",
        "**PACELC:** PA/EL (Dynamo-style: available and low latency), PC/EC (strongly consistent, pays latency), PA/EC or PC/EL hybrids. Latency is the everyday cost of consistency.",
        "**Majority quorum availability:** with $n$ nodes each up with probability $p$ independently, a majority is up with probability $\\sum_{k\\geq\\lceil(n+1)/2\\rceil}\\binom nkp^k(1-p)^{n-k}$.",
        "**Not a three-way choice:** partitions cannot be avoided in a wide-area network, so \"CA\" systems are only single-site systems that fail entirely if the network does.",
        "**Weaker consistency** (causal, eventual) can remain available during partitions; linearizability cannot.",
      ],
      theory: [
        "**The proof, informally.** Take two nodes $N_1,N_2$ that both store a register $x=0$, and cut the link between them. A client writes $x=1$ at $N_1$. The write must be answered (availability) and, being linearizable, takes effect at once. A different client then reads $x$ at $N_2$ after the write finished. Availability requires $N_2$ to answer; linearizability requires the answer to be $1$; but $N_2$ has no way to learn about the write because the network drops all messages. Either it answers $0$ (violating consistency) or it does not answer (violating availability).",
        "**What linearizability means in practice.** A single-copy register, a lock, a unique-ID generator and a leader election all need it, because they make claims about the **current** state. In a history of operations, a read that starts after a write has returned must see that write or a later one. Concurrent operations may be ordered either way, but the order must be consistent for all clients. Linearizability is **composable** (a system built from linearizable objects is linearizable) but expensive: it essentially requires consensus or a single leader.",
        "**Why latency is the everyday trade-off.** Even with no partition, a strongly consistent write must reach a quorum before the client is told it succeeded. Signals in fibre travel at about $200$ km per millisecond, so New York to London ($5{,}600$ km) takes $28$ ms one way and $56$ ms round trip, a physical lower bound that no engineering removes. A system that replicates across continents synchronously pays this on every write; an asynchronous or weakly consistent one answers locally and reconciles later.",
        "**CAP is often misapplied.** Systems are not simply \"CP\" or \"AP\": a database can be linearizable for single-key operations and weaker for others, can serve stale reads on request, and can choose per operation. Also \"availability\" in the theorem is much stronger than \"high uptime\": a CP system with a majority quorum is still available to every client that can reach the majority, and in practice that is nearly all of them. The theorem identifies what is **impossible**, not what a good system should choose.",
      ],
      proofs: [
        "**A linearizability check.** Client $A$ writes $x=1$ from time $1$ to $2$. Client $B$ reads $x$ from time $3$ to $4$ and gets $0$. Since the write finished before the read began, real-time order forces the write first, so the read must return $1$: this history is **not** linearizable. If $B$'s read had started at time $1.5$ (overlapping the write), returning $0$ **or** $1$ would both be fine: the operations are concurrent. A sequence where one reader sees $1$ and then a later reader sees $0$ is never linearizable (the value went back in time).",
        "**Availability of a majority quorum.** Each node is up with probability $p=0.99$. A single node is down with probability $0.01$. Three nodes with a majority of $2$: $3p^2(1-p)+p^3=0.999702$, a failure probability of $0.0003$ (thirty times better). Five nodes (quorum $3$): failure $9.9\\times10^{-6}$. Seven nodes (quorum $4$): $3.4\\times10^{-7}$. With $p=0.9$: $3$ nodes give $0.972$ and $5$ nodes $0.991$. Replication buys availability, but only if failures are independent.",
        "**Where the partition hurts.** Five nodes split by a partition into $3$ and $2$. The side with $3$ holds a majority and continues serving linearizable reads and writes. The side with $2$ cannot reach a quorum: a CP system makes it reject requests (unavailable there), an AP system lets it keep accepting writes that will have to be merged later. Clients connected to the minority side see the difference, while clients on the majority side see none.",
        "**Latency of a quorum write.** Three replicas in Virginia (the leader), Ohio ($12$ ms round trip) and Oregon ($70$ ms). A commit needs acknowledgements from a majority ($2$ of $3$, counting the leader): the leader's own copy plus Ohio, so about $12$ ms. Requiring all three replicas would cost $70$ ms, nearly six times more. Placing the replicas in three distant regions makes every write wait at least the round trip to the nearest other region.",
        "**CAP in the quorum notation.** With $N=3$ replicas, write quorum $W=2$ and read quorum $R=2$, $R+W=4>3$ so every read quorum meets every write quorum and sees the latest write; if one replica is cut off, the other two still form quorums (available). If two replicas are cut off from the first, the single isolated replica cannot form a quorum: it must refuse (CP). If instead it were allowed to answer with $R=W=1$, availability would be kept but a read at one side could miss a write at the other: consistency would be lost.",
        "**Why CA is not a real option.** A system without partition tolerance would have to assume that the network never drops or delays messages arbitrarily long. In practice cables are cut, switches fail and clouds have outages (the major providers each report several partition-like events a year), so such a system would simply stop being consistent or available at the moment of the event: the designer cannot choose \"no partitions\".",
      ],
      example: [
        "**Spanner and Zookeeper (CP).** A write needs a majority; a minority partition cannot serve writes. Spanner adds synchronized clocks (TrueTime) to give external consistency across continents, accepting commit latencies of tens of milliseconds.",
        "**Dynamo, Cassandra and DNS (AP).** Every replica accepts reads and writes; conflicts are repaired later by versions, last-write-wins or merges. Shopping carts that may briefly show a stale item are a classic example where availability is worth more than perfect consistency.",
        "**Choosing per operation.** An e-commerce system keeps the **inventory decrement** linearizable (overselling is costly) but lets the **product recommendations** be stale (nobody notices), using different consistency levels in the same database.",
      ],
      mistakes: [
        "Reading \"consistency\" in CAP as the ACID consistency of databases: it means linearizability.",
        "Saying a system is \"CA\": without partition tolerance the system fails at the first partition, which will happen.",
        "Thinking CAP forces a permanent choice: it applies during partitions, and many systems are fully consistent and available the rest of the time.",
        "Equating availability with high uptime: in CAP every request to a live node must get a response, which is stronger.",
        "Ignoring latency: the more common reason for weak consistency is speed, not partitions (PACELC).",
      ],
      formulas: [
        "CAP: partition $\\Rightarrow$ not (linearizable and available)",
        "PACELC: if P then A or C; else L or C",
        "quorum intersection: $R+W>N$",
        "majority availability: $\\sum_{k\\geq\\lceil(n+1)/2\\rceil}\\binom nkp^k(1-p)^{n-k}$",
        "fibre latency $\\approx$ distance$/(200\\text{ km/ms})$ one way",
      ],
      deep: {
        intro: [
          "**Consistency hierarchy.** From strongest to weakest: **strict/linearizable**, **sequential** (all clients see the same order, not necessarily real-time order), **causal** (causally related operations are seen in the same order), **session guarantees** (read your writes, monotonic reads) and **eventual** consistency. Causal consistency is the strongest model that remains available during partitions.",
          "**Beyond CAP: the real trade-offs.** The CALM theorem says that **monotonic** programs (whose output only grows as inputs arrive, such as set union) can be implemented without coordination, so they are consistent and available even under partitions. Non-monotonic operations (counters with a bound, deletes) need coordination.",
          "**Hybrid logical clocks and TrueTime.** To order events without perfect clocks, systems use hybrid logical clocks (a physical time plus a logical counter) or bounded-uncertainty clocks (Spanner's TrueTime waits out the uncertainty interval before committing), converting clock precision into latency.",
        ],
        key: [
          "**Causal consistency:** strongest model available during partitions.",
          "**CALM:** monotonic logic needs no coordination.",
          "**TrueTime:** wait out clock uncertainty (a few ms) to order commits.",
        ],
        example: [
          "**Monotonic.** Merging two sets of seen-user IDs by union gives the same result in any order, so replicas need no coordination; checking \"balance $\\geq0$\" after withdrawals is not monotonic and needs it.",
          "**Spanner commit wait.** With clock uncertainty $\\varepsilon=7$ ms, a transaction waits about $2\\varepsilon=14$ ms before releasing its commit, guaranteeing that its timestamp is in the past everywhere.",
          "**Causal.** If Alice posts a message and Bob replies, every replica must show the post before the reply; two unrelated posts may appear in any order.",
        ],
        mistakes: [
          "Assuming causal consistency gives a single global order of all operations (it does not).",
          "Using synchronized wall-clock timestamps as proof of ordering, ignoring clock skew.",
          "Claiming that everything needs coordination for correctness: monotonic programs do not.",
        ],
        formulas: [
          "linearizable $\\Rightarrow$ sequential $\\Rightarrow$ causal $\\Rightarrow$ eventual",
          "TrueTime commit wait $\\approx2\\varepsilon$",
          "CALM: monotonic $\\Leftrightarrow$ coordination-free consistent",
        ],
      },
      quiz: [
        mc("Basics", "In the CAP theorem \"consistency\" means", "linearizability (single-copy behavior)", ["ACID consistency", "eventual consistency", "data validation"], "Operations appear atomic and in real-time order."),
        mc("Basics", "The CAP theorem says that during a network partition a system cannot guarantee both", "linearizability and availability", ["speed and size", "security and privacy", "partitions and failures"], "One must give."),
        mc("Key ideas", "A CP system, on the minority side of a partition,", "refuses or delays requests", ["answers from stale data", "accepts all writes", "shuts down the network"], "It keeps consistency."),
        mc("Key ideas", "PACELC adds that even without partitions there is a trade-off between", "latency and consistency", ["cost and size", "space and time", "speed and security"], "Quorum round trips take time."),
        mc("Worked examples", "A write to $x$ finishes at time $2$; a read starting at time $3$ returns the old value. The history is", "not linearizable", ["linearizable", "concurrent", "eventually consistent only"], "The read must see the write."),
        mc("Worked examples", "Three nodes, each up with probability $0.99$, majority quorum: the failure probability is about", "$0.0003$", ["$0.01$", "$0.03$", "$10^{-9}$"], "$1-0.999702$."),
        mc("Worked examples", "With replicas at $12$ ms and $70$ ms round trip, a majority-of-three commit needs about", "$12$ ms (leader plus the nearest replica)", ["$70$ ms", "$82$ ms", "$0$ ms"], "Two of three suffice.", true),
        mc("Theory and proofs", "In the CAP proof the isolated node $N_2$ must either", "return stale data or not answer", ["learn the write instantly", "crash", "merge with $N_1$"], "It cannot know about the write."),
        mc("Theory and proofs", "A lower bound on cross-ocean replication latency comes from", "the speed of light in fibre", ["disk speed", "memory size", "protocol versions"], "$5{,}600$ km gives about $56$ ms round trip."),
        mc("Theory and proofs", "Causal consistency is notable because it is", "the strongest model that stays available during partitions", ["the weakest model", "equivalent to linearizability", "impossible to implement"], "Weaker than linearizable, stronger than eventual.", true),
        mc("Common mistakes", "A system claiming to be \"CA\" is", "only meaningful if the network never partitions", ["the best of all", "always consistent and available", "an AP system"], "Partitions are unavoidable."),
        mc("Common mistakes", "CAP availability means", "every request to a live node gets a response", ["high uptime", "fast responses", "no downtime ever"], "No bound on the response time is allowed."),
        mc("Common mistakes", "CAP describes behavior", "during a partition", ["only at startup", "only for disks", "never in practice"], "Normal operation is the PACELC part.", true),
        mc("Quick reference", "Read quorum $R$ and write quorum $W$ among $N$ replicas always overlap if", "$R+W>N$", ["$R+W<N$", "$R=W=1$", "$N=1$ only"], "A read sees the latest write."),
        mc("Quick reference", "The CALM theorem says that monotonic programs", "can be consistent without coordination", ["always need consensus", "are impossible", "are slow"], "Set union is an example."),
      ],
    },
    {
      id: "replication-consistency-models-vector-clocks-crdts",
      subject: "Computer Science",
      stage: "Graduate",
      review: GRAD_NOTE,
      title: "Replication and Consistency: Leaders, Vector Clocks and CRDTs",
      keywords: ["single leader multi leader and leaderless replication", "vector clocks and version vectors", "crdts conflict free replicated data types", "causal consistency and session guarantees", "read your writes and monotonic reads", "last write wins and clock skew", "replication lag and failover", "anti entropy gossip and merkle trees", "synchronous versus asynchronous replication", "how do replicas converge after conflicting writes", "g counter and or set crdt"],
      intro: [
        "**Replication** keeps copies of the same data on several machines, for three reasons: **fault tolerance** (the service survives failures), **latency** (a copy close to the user) and **throughput** (many copies serve reads). The difficulty is that data change: every write must reach every copy, copies may receive writes in different orders, and clients may read from a copy that has not yet seen the latest write. The design question is how much of this difference to hide from the application, which is the choice of a **consistency model**.",
        "There are three families of replication. In **single-leader** replication all writes go to one **leader**, which sends them to **followers** in a log order; reads may go to followers. In **multi-leader** replication several nodes accept writes (for example one per data center) and exchange them; concurrent writes can **conflict**. In **leaderless** replication (Amazon's Dynamo, Cassandra, Riak) any replica accepts writes and clients use **quorums**, with background repair keeping replicas converging.",
        "When writes can be concurrent, the system needs a way to tell whether one write **happened before** another or the two are **concurrent**, and a rule for merging concurrent ones. **Vector clocks** answer the first question and **conflict-free replicated data types** (CRDTs) answer the second by design: operations that always merge to the same result, in any order.",
      ],
      key: [
        "**Synchronous vs asynchronous replication:** synchronous waits for followers before acknowledging (no lost writes, higher latency, lower availability); asynchronous acknowledges first (fast, but a leader crash can lose recent writes and followers lag).",
        "**Replication lag anomalies:** reading **your own** write from a stale replica, seeing data go **backwards** in time (monotonic reads violated), or seeing an effect before its cause (consistent prefix violated).",
        "**Session guarantees:** read-your-writes, monotonic reads, monotonic writes, writes-follow-reads; cheap to provide with sticky sessions or version tokens.",
        "**Quorums (leaderless):** $N$ replicas, write acknowledged by $W$, read from $R$; with $R+W>N$ a read overlaps the latest write. **Read repair** and **hinted handoff** fix stale replicas; **anti-entropy** with **Merkle trees** finds differences.",
        "**Vector clock:** one counter per node; $V\\leq V'$ componentwise means \"happened before\"; if neither $V\\leq V'$ nor $V'\\leq V$ the events are **concurrent** (a conflict).",
        "**Last-write-wins (LWW):** keep the write with the larger timestamp; simple, but silently **discards** concurrent writes and is sensitive to clock skew.",
        "**CRDTs:** data types with a merge that is commutative, associative and idempotent (a join-semilattice), so replicas converge without coordination: G-counter, PN-counter, grow-only sets, OR-sets, registers.",
      ],
      theory: [
        "**Why asynchronous replication loses data.** The leader acknowledges a write once it is on its own disk, then ships it to followers. If the leader fails before the shipment and a follower is promoted, the acknowledged write is gone: a failure of durability the client was never told about. Synchronous replication to all followers avoids that but makes a write wait for the slowest node and fail if any one is down: with three replicas each up with probability $0.99$ the write is available with probability $0.99^3=0.970$, while a majority quorum gives $0.9997$. Practical systems use **semi-synchronous** replication (one synchronous follower) or consensus-based replication.",
        "**Happens-before and concurrency.** Lamport's relation orders events that are causally connected: $a\\to b$ if $a$ precedes $b$ at the same node, or $a$ sends a message that $b$ receives, or by transitivity. Events not related either way are **concurrent**. Physical clocks cannot be trusted to detect this because of skew, but **vector clocks** capture it exactly: $a\\to b$ iff $V(a)<V(b)$. The cost is one integer per node (or per client) in every version, which is why large systems prune them or use **dotted version vectors**.",
        "**Resolving conflicts.** Options: (1) **LWW**: discard all but the latest timestamp (loses data, but always converges); (2) keep all concurrent versions (**siblings**) and let the **application** merge them, as Dynamo's shopping cart does; (3) use a **CRDT** so that the merge is part of the data type; (4) use **operational transformation** (collaborative editors) which transforms concurrent edits so that they converge. Which to use depends on whether losing a write is acceptable.",
        "**Strong eventual consistency.** A system is **eventually consistent** if replicas converge when updates stop. **Strong eventual consistency** adds a guarantee that any two replicas that have received the same set of updates are in the same state, whatever the order, which is what CRDTs provide. It lets replicas work offline (a phone, a data center cut off) and merge later, with no coordination and no lost updates, at the price of limiting the operations to those that commute.",
      ],
      proofs: [
        "**Vector clock comparisons.** Three nodes. Version $(2,1,0)$ versus $(2,2,0)$: every component is $\\leq$, one is smaller, so the first **happened before** the second and the second can safely replace it. Versions $(2,1,0)$ and $(1,2,0)$: neither dominates (the first is larger in component $1$, the second in component $2$), so they are **concurrent** and both must be kept or merged. Versions $(3,0,0)$ and $(0,0,1)$ are also concurrent: node $1$ and node $3$ wrote without seeing each other.",
        "**LWW loses a later write.** Node $A$'s clock is exact and node $B$'s clock is $5$ ms slow. $A$ writes $x=\\text{red}$ at real time $100.000$ (timestamp $100.000$). $B$ then writes $x=\\text{blue}$ at real time $100.003$, but stamps it $99.998$. LWW keeps the larger timestamp, so \"red\" wins everywhere and $B$'s **later** write silently vanishes: clock skew of a few milliseconds is enough. A vector clock would at least have flagged the two writes as concurrent.",
        "**A G-counter CRDT.** Each replica $i$ keeps an array of per-replica counts and increments only its own slot; the value is the sum, and merge takes the **componentwise maximum**. Replica 1 has $[3,0,0]$, replica 2 has $[1,4,0]$ (it has seen one increment of replica 1), replica 3 has $[0,0,2]$. Merging in any order gives $[3,4,2]$ with value $9$. The merge is commutative, associative and idempotent (merging the same state twice changes nothing), so replicas converge however the messages are reordered or duplicated.",
        "**Why a plain counter fails.** If replicas simply sent \"+1\" messages and a duplicate message was delivered twice, the counter would be wrong; if replicas exchanged the **values** and took the maximum, concurrent increments would be lost ($5$ and $5$ merge to $5$ instead of $10$). The G-counter avoids both by keeping one slot per replica, so max-merging never drops anyone's increments.",
        "**Dynamo-style quorums.** With $N=5$, $W=3$, $R=3$ we have $R+W=6>5$: any $3$ replicas read overlap any $3$ replicas written in at least $1$ node, which has the latest version (identified by its vector clock or timestamp). With $W=2,R=2$ ($R+W=4\\leq5$) a read can miss the latest write entirely. A **sloppy quorum** (accepting writes on stand-in nodes during failures) improves availability but gives up the overlap guarantee until hinted handoff completes.",
        "**Gossip convergence.** If every replica that has an update sends it to one random peer per round, the number of informed replicas roughly doubles each round at the start, so about $\\log_2n$ rounds spread an update to $n$ replicas: $10$ rounds for $n=1000$. With a Merkle tree over $10^6$ keys (depth $20$) two replicas find a single differing key by comparing about $20$ hashes along one path instead of transferring $10^6$ values.",
      ],
      example: [
        "**Shopping cart (Dynamo).** Two concurrent additions create siblings; the application merges them by taking the union, so an item added is never lost, though a removed item may reappear.",
        "**Collaborative editing.** Google Docs uses operational transformation and many newer editors (Figma, Automerge, Yjs) use CRDTs so users can edit simultaneously, even offline, and always converge to the same document.",
        "**Social feeds and counters.** Like counts and view counts are PN-counters, where slightly stale values are fine; a bank balance needs stronger guarantees because of the invariant \"never below zero\".",
      ],
      mistakes: [
        "Assuming that reading from a follower returns your latest write: with lag you may not see it (read-your-writes violation).",
        "Using timestamps from unsynchronized clocks to order writes, and losing data to skew.",
        "Treating $R+W>N$ as a guarantee of linearizability: sloppy quorums, concurrent writes and failures can still produce stale reads.",
        "Designing a counter or set merge that is not idempotent or not commutative, so duplicated or reordered messages corrupt it.",
        "Believing eventual consistency means \"consistent soon\": it says nothing about how long or what the intermediate states look like.",
      ],
      formulas: [
        "vector clocks: $V\\leq V'$ iff $V_i\\leq V'_i$ for all $i$; concurrent iff neither holds",
        "quorum overlap: $R+W>N$",
        "CRDT merge: commutative, associative, idempotent",
        "G-counter: value $=\\sum_ic_i$, merge $=\\max$ componentwise",
        "gossip spread time $\\approx\\log_2n$ rounds",
      ],
      deep: {
        intro: [
          "**State-based and operation-based CRDTs.** In a **state-based** CRDT (CvRDT) replicas send their whole state and merge with a semilattice join; in an **operation-based** CRDT (CmRDT) they send operations, which must commute and be delivered exactly once in causal order. Delta-state CRDTs send only the recent changes.",
          "**The OR-Set.** A set that supports removal: each addition is tagged with a unique ID, and a removal deletes only the tags it has **observed**. A concurrent add and remove of the same element resolve with \"add wins\", and the set never loses an addition that the remover did not see.",
          "**Limits of CRDTs.** They cannot enforce global invariants (a bank balance that must stay non-negative, unique usernames) without coordination, because that would need agreement on a total order; systems combine CRDTs for the common case with consensus or **escrow** (reserving part of a limit per replica) for the invariants.",
        ],
        key: [
          "**CvRDT vs CmRDT:** state-merge or commutative operations.",
          "**OR-Set:** unique tags, remove only observed adds.",
          "**Escrow:** split a limited resource among replicas.",
        ],
        example: [
          "**OR-Set.** Replica 1 adds $x$ with tag $t_1$; replica 2 (which has seen $t_1$) removes $x$, deleting $t_1$; replica 3 concurrently adds $x$ with tag $t_3$. After merging, $t_3$ remains, so $x$ is in the set: the concurrent add survived.",
          "**Escrow.** A flash sale with $100$ items split into $25$ per replica (four replicas): each sells locally with no coordination until its $25$ run out, and only then asks others to transfer stock.",
          "**PN-counter.** A like counter with an increment-array and a decrement-array; the value is the sum of one minus the sum of the other, both merged with componentwise maxima.",
        ],
        mistakes: [
          "Using an OR-Set tag scheme where tags are reused, which breaks the \"observed\" semantics.",
          "Expecting a CRDT to maintain a uniqueness constraint.",
          "Sending operations of an operation-based CRDT without causal delivery.",
        ],
        formulas: [
          "OR-Set: add$(x,\\text{tag})$; remove deletes the observed tags; merge $=$ union with removals",
          "PN-counter value $=\\sum P_i-\\sum N_i$",
          "state-based CRDT: join of a semilattice",
        ],
      },
      quiz: [
        mc("Basics", "Asynchronous replication can lose acknowledged writes because", "the leader may fail before sending them to followers", ["followers write too fast", "writes are encrypted", "disks are small"], "The client was told it succeeded."),
        mc("Basics", "Read-your-writes consistency means", "a client always sees its own earlier writes", ["all clients see all writes at once", "writes are never lost by anyone", "reads are never stale for anyone"], "A session guarantee."),
        mc("Key ideas", "Two vector clocks are concurrent when", "neither is componentwise $\\leq$ the other", ["they are equal", "one is larger in every component", "they have different lengths"], "Neither write saw the other."),
        mc("Key ideas", "A CRDT merge function must be", "commutative, associative and idempotent", ["random", "non-deterministic", "monotonically decreasing"], "So any delivery order converges."),
        mc("Worked examples", "Version $(2,1,0)$ compared with $(2,2,0)$ is", "earlier (happened before)", ["later", "concurrent", "equal"], "Every component $\\leq$."),
        mc("Worked examples", "Merging G-counter states $[3,0,0]$, $[1,4,0]$ and $[0,0,2]$ gives value", "$9$", ["$10$", "$6$", "$4$"], "$[3,4,2]$ summed."),
        mc("Worked examples", "In the LWW example the later write is lost because", "the writer's clock was a few milliseconds slow", ["the network failed", "the disk was full", "the vector clock was too large"], "Its timestamp was smaller.", true),
        mc("Theory and proofs", "Vector clocks capture exactly the", "happens-before relation", ["wall-clock time", "network distance", "number of messages"], "$a\\to b$ iff $V(a)<V(b)$."),
        mc("Theory and proofs", "Taking the maximum of two plain counters instead of using per-replica slots would", "lose concurrent increments", ["double count", "never converge", "be exact"], "$5$ and $5$ merge to $5$."),
        mc("Theory and proofs", "Strong eventual consistency guarantees that replicas that received the same updates", "have the same state", ["are always up to date", "never conflict", "use a leader"], "Regardless of the order.", true),
        mc("Common mistakes", "With $N=5$, $W=2$, $R=2$ a read", "may miss the latest write", ["always sees it", "is impossible", "is always linearizable"], "$R+W=4\\leq5$."),
        mc("Common mistakes", "Timestamps from unsynchronized clocks used to order writes", "can silently discard the later write", ["are exact", "need no repair", "give causal order"], "Skew."),
        mc("Common mistakes", "CRDTs cannot by themselves enforce", "global invariants like a non-negative balance", ["convergence", "commutativity", "idempotence"], "That needs coordination.", true),
        mc("Quick reference", "An update spreads by gossip to $n=1000$ replicas in about", "$10$ rounds ($\\log_2n$)", ["$1000$ rounds", "$1$ round", "$100$ rounds"], "Doubling each round."),
        mc("Quick reference", "In an OR-Set a concurrent add and remove of an element resolve to", "the element present (add wins)", ["the element absent", "an error", "a random choice"], "The remove only deletes observed tags."),
      ],
    },
    {
      id: "mapreduce-large-scale-data-processing-shuffle-fault-tolerance",
      subject: "Computer Science",
      stage: "Graduate",
      review: GRAD_NOTE,
      title: "MapReduce and Large-Scale Data Processing: Shuffle, Skew and Fault Tolerance",
      keywords: ["mapreduce programming model map shuffle reduce", "combiner and shuffle cost in mapreduce", "stragglers and backup tasks", "data skew and partitioning in distributed processing", "spark rdd lineage and fault tolerance", "data locality in distributed computing", "amdahls law and parallel speedup limits", "how does mapreduce count words on a cluster", "what is the shuffle phase", "dataflow engines versus mapreduce"],
      intro: [
        "A single machine reads a disk at about $100$ MB/s, so scanning a petabyte ($10^{15}$ bytes) takes $10^8$ seconds, over three years. The only way to process data at that scale is to spread it over thousands of machines and work on the pieces **in parallel**. The difficulty is not the arithmetic but everything around it: splitting the work, moving data, balancing load, and **surviving failures**, since with thousands of machines something is always broken.",
        "**MapReduce** (Dean and Ghemawat, Google, 2004) gave programmers a simple model that hides this machinery. The user writes two functions. **Map** takes one input record and emits any number of **key-value pairs**. The system then **shuffles**: it groups all pairs with the same key and brings them to one place. **Reduce** takes a key and the list of all its values and emits the result. Everything else (partitioning the input, scheduling, data transfer, retries) is done by the framework, which is why a programmer with no distributed-systems experience can run a job on thousands of machines.",
        "Many computations fit the model: counting, indexing, sorting, joins, building inverted indexes and graph algorithms such as PageRank (as repeated rounds). Its descendants (Hadoop, Spark, Flink and the dataflow engines of cloud warehouses) keep the same ideas of **partitioned data**, **deterministic functions that can be re-run** and **fault tolerance by recomputation**, but allow many chained stages and keep data in memory between them.",
      ],
      key: [
        "**Pipeline:** input splits $\\to$ map tasks $\\to$ **shuffle and sort** by key $\\to$ reduce tasks $\\to$ output files. Reduce task of key $k$: $\\text{hash}(k)\\bmod R$.",
        "**Word count:** map emits $(\\text{word},1)$ for each word; reduce sums the list of ones for each word.",
        "**Combiner:** a local reduce applied to each mapper's output before the shuffle (valid when the reduction is associative and commutative), cutting network traffic.",
        "**Fault tolerance:** map and reduce are **deterministic and side-effect free**, so a failed task is simply **re-executed** on another machine; input data are replicated in a distributed file system (HDFS/GFS, typically $3$ copies).",
        "**Stragglers:** a few slow machines delay the whole job; the framework launches **backup copies** of the last tasks and takes whichever finishes first.",
        "**Data locality:** schedule a map task on a machine (or rack) that already stores its input block, so that data move less than code.",
        "**Skew:** if one key has far more values than others, one reducer becomes the bottleneck; mitigated by combiners, salting hot keys or sampling-based partitioners.",
      ],
      theory: [
        "**Why the model works.** Because tasks are deterministic functions of their input, **recomputation** is a correct and cheap recovery mechanism: no distributed transactions, no checkpointing of every step, no coordination between tasks beyond the shuffle. A map task reads a block, writes its output to local disk and nothing else; if the machine dies the task is run again elsewhere. The price is the restrictive form (only map-shuffle-reduce) and the cost of writing intermediate results to disk between stages.",
        "**The shuffle dominates the cost.** Maps read data locally at disk speed, but the shuffle moves data across the network: if each of $M$ mappers sends data to each of $R$ reducers, there are $M\\times R$ transfers. Data volume after the map is often the same as the input volume, so the network (an oversubscribed switch fabric shared by all machines) becomes the bottleneck. Hence the design rules: reduce data **early** (filter, project, combine) and avoid unnecessary shuffles by **co-partitioning** datasets that will be joined.",
        "**Beyond MapReduce: dataflow and Spark.** Writing every stage to disk and chaining many jobs is slow for iterative algorithms (machine learning, PageRank) that reuse the same data. **Spark** keeps data in memory as **resilient distributed datasets** (RDDs), immutable partitioned collections whose **lineage** (the transformations that produced them) is recorded; a lost partition is recomputed from its lineage, and long lineages are cut by checkpoints. Narrow dependencies (map, filter) pipeline within a task; wide dependencies (group, join) require a shuffle.",
        "**Limits of parallel speedup.** **Amdahl's law**: if a fraction $s$ of the work is serial, the speedup on $P$ machines is at most $\\frac1{s+(1-s)/P}$, and at most $\\frac1s$ however many machines are used. In practice coordination, shuffle, stragglers and skew reduce it further. Scaling out works best for **embarrassingly parallel** work with little communication.",
      ],
      proofs: [
        "**Word count, step by step.** Input lines: \"the cat sat\", \"the dog sat\", \"the cat ran\". Map emits $(\\text{the},1)$, $(\\text{cat},1)$, $(\\text{sat},1)$ for line $1$, and so on: $9$ pairs. The shuffle groups by key: the$\\to[1,1,1]$, cat$\\to[1,1]$, sat$\\to[1,1]$, dog$\\to[1]$, ran$\\to[1]$. Reduce sums each list: the $=3$, cat $=2$, sat $=2$, dog $=1$, ran $=1$. In pseudocode the user writes only:\n```python\ndef map(line):\n    for word in line.split():\n        emit(word, 1)\n\ndef reduce(word, counts):\n    emit(word, sum(counts))\n```",
        "**Scan time.** One terabyte read by $1000$ machines each at $100$ MB/s takes $\\frac{10^{12}}{1000\\cdot10^8}=10$ seconds. One petabyte takes $10{,}000$ seconds, about $2.8$ hours. With a single machine the same petabyte takes $10^7$ seconds, over a hundred days: parallelism turns an impossible computation into a lunch break.",
        "**The combiner in numbers.** A job counts $10^9$ words with $10^5$ distinct words, on $1000$ mappers. Without a combiner the shuffle moves $10^9$ pairs. With a combiner each mapper sends at most one pair per distinct word it saw, at most $10^5$, so at most $1000\\times10^5=10^8$ pairs: a $10$-fold reduction at worst. Real text follows a Zipf distribution (a few words are very common), so each mapper sees far fewer than $10^5$ distinct words and the saving is usually much larger.",
        "**Failures are routine.** If each machine fails on average once in $3$ years ($1095$ days), a cluster of $1000$ machines sees about $\\frac{1000}{1095}=0.91$ failures **per day**, and a job running for hours will usually see one. Re-executing the few lost tasks costs little. A model that required restarting the whole job after each failure would almost never finish; the same logic explains why input is replicated $3$ times.",
        "**Stragglers.** If each task independently has a $1\\%$ chance of running slowly (a failing disk, a busy neighbor), a job with $1000$ tasks has no slow task with probability $0.99^{1000}=4\\times10^{-5}$: almost every job has stragglers. Launching backup copies of the last few percent of tasks costs a few percent more work and cuts the tail dramatically (the original MapReduce paper reported that a large sort took 44% longer with backup tasks disabled).",
        "**Amdahl's law in numbers.** A job whose serial part (reading a config, final merge) is $5\\%$ of the work has speedup at most $\\frac1{0.05}=20$, and with $1000$ machines only $\\frac1{0.05+0.95/1000}=19.6$. Adding more machines beyond about a hundred barely helps. To scale further the serial fraction itself must shrink: parallelize the merge, pipeline stages, or reduce the data before the bottleneck.",
      ],
      example: [
        "**Inverted index.** Map emits $(\\text{word},\\text{docID})$ for every word of every page; reduce collects the sorted list of documents for each word. This was the original job that indexed the web for search.",
        "**Joins.** A reduce-side join maps both tables to $(\\text{joinKey},\\text{row})$ so rows with the same key meet at one reducer; a **broadcast (map-side) join** copies the small table to every mapper and avoids the shuffle of the big one.",
        "**Log analysis and ML pipelines.** Daily jobs aggregating billions of events, computing features, or training models with data-parallel gradient averaging all use partitioned dataflows with the same recomputation-based fault tolerance.",
      ],
      mistakes: [
        "Putting side effects (writing to a database) inside map or reduce functions: retries would repeat them.",
        "Using a combiner for a non-associative operation (an average of averages is wrong; emit sums and counts instead).",
        "Ignoring data skew: a single hot key can make one reducer run for hours while the others finish in minutes.",
        "Assuming adding machines gives linear speedup, ignoring the serial fraction and the shuffle.",
        "Moving the data to the code instead of the code to the data, wasting the network.",
      ],
      formulas: [
        "reducer of key $k$: $\\text{hash}(k)\\bmod R$",
        "scan time $=\\text{bytes}/(\\text{machines}\\times\\text{disk rate})$",
        "shuffle transfers: $M\\times R$ (map tasks times reduce tasks)",
        "Amdahl: speedup $\\leq1/(s+(1-s)/P)\\leq1/s$",
        "expected failures per day $\\approx N/\\text{MTBF in days}$",
      ],
      deep: {
        intro: [
          "**Lineage, checkpoints and exactly-once.** Recomputation requires deterministic functions. Non-deterministic or side-effecting code needs checkpoints or **idempotent** output (writing results with a deterministic file name so a retry overwrites it). Streaming engines (Flink, Kafka Streams) combine checkpointed state with replayable logs to give effectively exactly-once results.",
          "**Cost models and the shuffle.** The cost of a join or aggregation is dominated by bytes shuffled. Systems estimate sizes and choose between broadcast, partitioned hash and sort-merge strategies; they also exploit **partial aggregation** and **predicate pushdown**, the same ideas as query optimizers, now across the cluster.",
          "**Communication lower bounds and the MPC model.** The **massively parallel computation** model counts rounds of communication; many problems (sorting, connectivity, matrix multiplication) have algorithms with few rounds, and lower bounds relate rounds to the memory per machine.",
        ],
        key: [
          "**Idempotent output** makes retries safe.",
          "**Broadcast, hash and sort-merge joins** trade bytes shuffled.",
          "**MPC model:** few communication rounds, limited memory per machine.",
        ],
        example: [
          "**Broadcast join.** Joining a $10$ TB table with a $50$ MB table: broadcasting the small table to $1000$ mappers moves $50$ GB total, while shuffling the large table would move $10{,}000$ GB.",
          "**Salting a hot key.** If $40\\%$ of events have key \"null\", append a random suffix $0$ to $9$ to the key, aggregate in $10$ pieces in parallel, then merge the $10$ partial results.",
          "**MPC sorting.** With memory $n^{\\varepsilon}$ per machine, sorting $n$ items takes $O(1/\\varepsilon)$ rounds.",
        ],
        mistakes: [
          "Broadcasting a table that does not fit in each mapper's memory.",
          "Salting a key without merging the partial results afterwards.",
          "Assuming output files written by a retried task are always overwritten without a deterministic name.",
        ],
        formulas: [
          "broadcast join cost $\\approx$ small table $\\times$ machines; hash join $\\approx$ both tables",
          "salting with $s$ suffixes: $s$ partial aggregates per hot key",
          "MPC sorting: $O(1/\\varepsilon)$ rounds with memory $n^\\varepsilon$",
        ],
      },
      quiz: [
        mc("Basics", "In MapReduce the user supplies", "a map function and a reduce function", ["a scheduler", "a network protocol", "a file system"], "The framework does the rest."),
        mc("Basics", "The shuffle phase", "groups all values with the same key and sends them to one reducer", ["sorts the input file", "writes the output", "deletes the data"], "Between map and reduce."),
        mc("Key ideas", "A combiner is correct only if the reduction is", "associative and commutative", ["random", "an average", "non-deterministic"], "It is applied to partial data."),
        mc("Key ideas", "A failed MapReduce task is handled by", "re-executing it on another machine", ["restarting the whole job", "ignoring it", "asking the user"], "Tasks are deterministic."),
        mc("Worked examples", "In the word-count example the key \"the\" gets the final count", "$3$", ["$1$", "$9$", "$2$"], "Three lines contain it."),
        mc("Worked examples", "Scanning $1$ TB on $1000$ machines at $100$ MB/s takes about", "$10$ seconds", ["$10$ hours", "$1$ second", "$1000$ seconds"], "$10^{12}/(10^3\\cdot10^8)$."),
        mc("Worked examples", "With a serial fraction of $5\\%$ the maximum speedup is", "$20$", ["$1000$", "$5$", "infinite"], "$1/0.05$.", true),
        mc("Theory and proofs", "Recomputation works as fault tolerance because tasks are", "deterministic and free of side effects", ["slow", "replicated four times", "run on one machine"], "Rerunning gives the same output."),
        mc("Theory and proofs", "The bottleneck of many MapReduce jobs is", "the shuffle across the network", ["the CPU", "the user code", "the keyboard"], "Data move between all maps and reducers."),
        mc("Theory and proofs", "Spark recovers a lost partition using", "its lineage of transformations", ["a backup tape", "a database", "user input"], "Recompute from the source.", true),
        mc("Common mistakes", "An average of averages computed in a combiner is", "wrong; emit sums and counts instead", ["correct", "faster and exact", "required"], "Averaging is not associative."),
        mc("Common mistakes", "A hot key with $40\\%$ of the data causes", "one reducer to be a bottleneck (skew)", ["no problem", "faster jobs", "memory savings"], "Salting helps."),
        mc("Common mistakes", "Side effects (such as database writes) inside map or reduce are dangerous because", "retries repeat them", ["they are slow to write", "they are forbidden syntax", "they use the network"], "Tasks may run more than once.", true),
        mc("Quick reference", "Backup tasks are launched to deal with", "stragglers", ["skew", "network cuts", "bugs"], "Take whichever copy finishes first."),
        mc("Quick reference", "A broadcast join sends", "the small table to every mapper", ["the big table to one machine", "nothing", "the keys only"], "Avoids shuffling the large table."),
      ],
    },
  );

  // ---- Consensus: Raft roles; overlapping majorities. ----
  const raftRoles = (() => {
    const node = (x, y, str, cls) => rect(x - 55, y - 20, 110, 40, cls, 8) + text(x, y + 5, str, label("fg-t", "middle", 13));
    let inner = node(90, 60, "Follower", "fg-fill-a") + node(240, 60, "Candidate", "fg-fill-b") + node(390, 60, "Leader", "fg-fill-c");
    inner += arrow(145, 52, 185, 52, "fg-ink") + text(165, 40, "timeout", label("fg-tm", "middle", 10));
    inner += arrow(295, 52, 335, 52, "fg-ink") + text(315, 40, "majority", label("fg-tm", "middle", 10));
    inner += `<path d="M390 80 V130 H90 V82" class="fg-ink" fill="none"/>` + text(240, 124, "discovers a higher term: steps down", label("fg-tm", "middle", 11));
    inner += `<path d="M215 40 V14 H265 V40" class="fg-ink" fill="none"/>` + text(240, 10, "split vote: new term", label("fg-tm", "middle", 10));
    inner += text(240, 170, "one leader per term; entries are committed once on a majority", label("fg-t", "middle", 12));
    inner += text(240, 192, "election timeouts are random (150-300 ms) to avoid split votes", label("fg-tm", "middle", 11));
    return FG.svg(inner, "The three Raft roles: a follower becomes a candidate when its election timeout expires, a candidate becomes leader with a majority of votes or starts a new term after a split vote, and a leader or candidate steps down to follower when it sees a higher term", { w: 480, h: 206 });
  })();
  const quorums = (() => {
    const pos = [[70, 100], [170, 100], [240, 100], [310, 100], [410, 100]];
    let inner = `<ellipse cx="170" cy="100" rx="130" ry="46" class="fg-fill-a"/><ellipse cx="310" cy="100" rx="130" ry="46" class="fg-fill-b"/>`;
    pos.forEach(([x, y], i) => { inner += circle(x, y, 17, i === 2 ? "fg-fill-c" : "fg-box") + text(x, y + 5, String(i + 1), label("fg-t", "middle", 13)); });
    inner += text(120, 40, "quorum {1,2,3}", label("fg-ta", "middle", 12)) + text(360, 40, "quorum {3,4,5}", label("fg-tb", "middle", 12));
    inner += text(240, 168, "node 3 is in both: it carries what the first quorum decided", label("fg-tc", "middle", 12));
    inner += text(240, 190, "2q - n = 3 + 3 - 5 = 1 node always overlaps; 5 nodes tolerate 2 crashes", label("fg-tm", "middle", 11));
    return FG.svg(inner, "Five nodes with two overlapping majority quorums, nodes one, two and three and nodes three, four and five, which share node three", { w: 480, h: 206 });
  })();
  FIGURES["consensus-paxos-raft-flp-quorums-replicated-log"] = [
    { section: "Key ideas", caption: "Raft's three roles and how a node moves between them.", svg: raftRoles },
    { section: "Worked examples", caption: "Any two majorities share a node, which carries earlier decisions forward.", svg: quorums },
  ];

  // ---- CAP: the partition argument; majority availability. ----
  const partition = (() => {
    const node = (x, str, cls) => rect(x - 60, 70, 120, 50, cls, 8) + text(x, 92, str, label("fg-t", "middle", 13)) + text(x, 110, "x = 0", label("fg-tm", "middle", 11));
    let inner = node(110, "Node N1", "fg-fill-a") + node(370, "Node N2", "fg-fill-b");
    inner += line(170, 95, 310, 95, "fg-ink", true) + text(240, 86, "✕ partition", label("fg-tb", "middle", 12));
    inner += text(110, 40, "client A: write x = 1", label("fg-ta", "middle", 11)) + arrow(110, 46, 110, 68, "fg-a");
    inner += text(370, 40, "client B: read x → ?", label("fg-tb", "middle", 11)) + arrow(370, 46, 370, 68, "fg-b");
    inner += text(240, 156, "answer 0: stale, not linearizable      no answer: not available", label("fg-t", "middle", 12));
    inner += text(240, 180, "N2 cannot learn about the write: it must give up C or A", label("fg-tc", "middle", 12));
    return FG.svg(inner, "Two nodes cut off from each other by a partition; client A writes x equal to 1 at node N1 and client B then reads x at node N2, which must either return the stale value 0 or refuse to answer", { w: 480, h: 196 });
  })();
  const availability = (() => {
    const c = chart({ x: [0, 8], y: [0, 7.5], pad: { l: 50, r: 16, t: 24, b: 44 } });
    const data = [[1, 2.0, "1 node: 1e-2"], [3, 3.53, "3: 3e-4"], [5, 5.0, "5: 1e-5"], [7, 6.47, "7: 3e-7"]];
    let inner = c.axes({ xlabel: "replicas n (majority quorum)", ylabel: "-log10 of failure probability", origin: false, xticks: [[1], [3], [5], [7]], yticks: [[2], [4], [6]] });
    data.forEach(([n, v, t]) => { inner += c.rect(n - 0.4, 0, n + 0.4, v, "fg-fill-a") + c.text(n, v + 0.5, t, label("fg-t", "middle", 10)); });
    inner += c.text(1.2, 6.4, "each node up with probability 0.99", label("fg-tm", "start", 11));
    return c.wrap(inner, "Bar chart of minus log base ten of the failure probability of a majority quorum with each node up with probability 0.99: 2 for one node, 3.5 for three nodes, 5 for five nodes and 6.5 for seven nodes");
  })();
  FIGURES["cap-theorem-linearizability-pacelc-partition-tradeoffs"] = [
    { section: "Key ideas", caption: "The CAP argument: a partitioned node cannot be both consistent and available.", svg: partition },
    { section: "Worked examples", caption: "More replicas make a majority quorum far more available (if failures are independent).", svg: availability },
  ];

  // ---- Replication: three topologies; G-counter merge. ----
  const topologies = (() => {
    const n = (x, y, str, cls) => circle(x, y, 15, cls) + text(x, y + 4, str, label("fg-t", "middle", 11));
    let inner = text(80, 20, "single leader", label("fg-ta", "middle", 12)) + text(240, 20, "multi leader", label("fg-tb", "middle", 12)) + text(400, 20, "leaderless", label("fg-tc", "middle", 12));
    inner += n(80, 60, "L", "fg-fill-a") + n(40, 140, "F", "fg-box") + n(120, 140, "F", "fg-box") + arrow(72, 74, 46, 126, "fg-ink") + arrow(88, 74, 114, 126, "fg-ink");
    inner += text(80, 176, "writes to L only", label("fg-tm", "middle", 10));
    inner += n(200, 70, "L1", "fg-fill-b") + n(280, 70, "L2", "fg-fill-b") + n(240, 140, "F", "fg-box") + arrow(216, 70, 264, 70, "fg-ink") + arrow(264, 78, 216, 78, "fg-ink") + arrow(204, 84, 232, 128, "fg-ink") + arrow(276, 84, 248, 128, "fg-ink");
    inner += text(240, 176, "writes to any leader; conflicts", label("fg-tm", "middle", 10));
    inner += n(370, 60, "A", "fg-fill-c") + n(440, 60, "B", "fg-fill-c") + n(405, 140, "C", "fg-fill-c") + line(385, 60, 425, 60, "fg-ink") + line(378, 74, 397, 126, "fg-ink") + line(432, 74, 413, 126, "fg-ink");
    inner += text(400, 176, "quorum R + W > N", label("fg-tm", "middle", 10));
    return FG.svg(inner, "Three replication topologies: single leader with followers, multi-leader where leaders exchange writes, and leaderless where any replica accepts writes and quorums are used", { w: 480, h: 196 });
  })();
  const gcounter = (() => {
    const rows = [["replica 1", "[3, 0, 0]"], ["replica 2", "[1, 4, 0]"], ["replica 3", "[0, 0, 2]"]];
    let inner = text(240, 18, "G-counter: each replica increments only its own slot", label("fg-ta", "middle", 13));
    rows.forEach(([r, v], i) => { inner += rect(60, 34 + i * 44, 360, 34, "fg-fill-a", 6) + text(120, 56 + i * 44, r, label("fg-t", "middle", 12)) + text(320, 56 + i * 44, v, label("fg-t", "middle", 14)); });
    inner += arrow(240, 170, 240, 186, "fg-ink");
    inner += rect(60, 190, 360, 36, "fg-fill-c", 6) + text(120, 213, "merge = max", label("fg-tc", "middle", 12)) + text(320, 213, "[3, 4, 2]  value 9", label("fg-t", "middle", 14));
    inner += text(240, 252, "commutative, associative, idempotent: any delivery order converges", label("fg-tm", "middle", 11));
    return FG.svg(inner, "Three replicas of a G-counter holding the arrays 3,0,0 and 1,4,0 and 0,0,2, merged by the componentwise maximum into 3,4,2 with total value nine", { w: 480, h: 264 });
  })();
  FIGURES["replication-consistency-models-vector-clocks-crdts"] = [
    { section: "Key ideas", caption: "Three ways to replicate: one leader, several leaders, or none.", svg: topologies },
    { section: "Worked examples", caption: "A G-counter merges by componentwise maximum, so replicas converge.", svg: gcounter },
  ];

  // ---- MapReduce: the word-count pipeline; Amdahl's law. ----
  const pipeline = (() => {
    const col = (x, title, items, cls) => {
      let s = text(x + 45, 16, title, label("fg-ta", "middle", 12));
      items.forEach((it, i) => { s += rect(x, 26 + i * 34, 90, 28, cls, 5) + text(x + 45, 45 + i * 34, it, label("fg-t", "middle", 10)); });
      return s;
    };
    let inner = col(10, "input", ["the cat sat", "the dog sat", "the cat ran"], "fg-fill-a");
    inner += col(130, "map", ["the,1 cat,1 sat,1", "the,1 dog,1 sat,1", "the,1 cat,1 ran,1"], "fg-fill-b");
    inner += col(250, "shuffle (by key)", ["the: 1,1,1", "cat: 1,1", "sat: 1,1", "dog: 1  ran: 1"], "fg-fill-d");
    inner += col(370, "reduce", ["the 3", "cat 2", "sat 2", "dog 1  ran 1"], "fg-fill-c");
    [100, 220, 340].forEach((x) => { inner += arrow(x, 80, x + 28, 80, "fg-ink"); });
    inner += text(240, 178, "the framework splits input, moves data, re-runs failed tasks", label("fg-tm", "middle", 11));
    return FG.svg(inner, "The word-count pipeline: three input lines are mapped to word and one pairs, shuffled by key into the three ones, cat two ones, sat two ones, dog and ran one each, and reduced to counts the three, cat two, sat two, dog one and ran one", { w: 480, h: 190 });
  })();
  const amdahl = (() => {
    const c = chart({ x: [0, 3.2], y: [0, 22], pad: { l: 44, r: 16, t: 24, b: 44 } });
    let inner = c.axes({ xlabel: "machines P (log scale)", ylabel: "speedup", origin: false, xticks: [[0, "1"], [1, "10"], [2, "100"], [3, "1000"]], yticks: [[5], [10], [15], [20]] });
    const f = (lg) => 1 / (0.05 + 0.95 / 10 ** lg);
    for (let k = 0; k < 64; k++) { const a = (3 * k) / 64; const b = (3 * (k + 1)) / 64; inner += c.line(a, f(a), b, f(b), "fg-a"); }
    inner += c.line(0, 20, 3.2, 20, "fg-c", true) + c.text(1.3, 20.9, "limit 1/s = 20", label("fg-tc", "start", 11));
    [[1, 6.9], [2, 16.8], [3, 19.6]].forEach(([lg, v]) => { inner += c.point(lg, v, "fg-dot", 4) + c.text(lg + 0.08, v - 1.6, String(v), label("fg-tb", "start", 11)); });
    inner += c.text(1.5, 3, "5% serial work", label("fg-tm", "middle", 11));
    return c.wrap(inner, "Chart of Amdahl's law with a five percent serial fraction: the speedup is 6.9 on 10 machines, 16.8 on 100 and 19.6 on 1000, approaching the limit of 20");
  })();
  FIGURES["mapreduce-large-scale-data-processing-shuffle-fault-tolerance"] = [
    { section: "Key ideas", caption: "Word count in MapReduce: map, shuffle by key, reduce.", svg: pipeline },
    { section: "Worked examples", caption: "Amdahl's law: a 5% serial part caps the speedup at 20.", svg: amdahl },
  ];
})();
