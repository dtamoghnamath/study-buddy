// Free-response questions for guides added after the first library (batch 60: computer science, graduate, distributed systems).

(() => {
  Object.assign(FREE_RESPONSE, {
    "consensus-paxos-raft-flp-quorums-replicated-log": [
      fr(
        "(a) For $n=7$ nodes, give the majority quorum size and the number of crash failures tolerated; how many nodes does a Byzantine system need to tolerate $f=2$ liars? (b) A Paxos proposer with ballot $5$ receives promises reporting accepted values $(1,X)$ from $A_1$, $(3,Y)$ from $A_2$ and nothing from $A_3$. Which value must it propose? (c) A Raft leader of $5$ servers has match indices $9,8,8,5,2$. What is the commit index? (d) State FLP and explain why Raft is still usable.",
        "**(a)** Quorum $4$, tolerating $f=3$ crashes. A Byzantine system tolerating $f=2$ needs $3f+1=7$ nodes (with quorums of $2f+1=5$).",
        "**(b)** The value with the **highest ballot** among the reports: $(3,Y)$ beats $(1,X)$, so it must propose $Y$ (only if no acceptor had reported a value could it propose its own).",
        "**(c)** Sort in decreasing order: $9,8,8,5,2$. A majority is $3$ servers; the third largest value is $8$, so entries up to index $8$ are on at least $3$ servers: commit index $8$ (provided entry $8$ is from the leader's current term).",
        "**(d)** FLP: no deterministic protocol can guarantee termination in an asynchronous system if one node may crash. Raft keeps safety (no two different values decided) under any delays or failures, and obtains liveness only when the network is eventually timely enough, using randomized election timeouts so that a leader is elected with probability $1$.",
      ),
      fr(
        "(a) Election timeouts are uniform in $[150,300]$ ms. What is the chance that two given followers pick timeouts within $15$ ms of each other? (b) Why prefer $5$ nodes to $6$? (c) A voter's last log entry is (term $3$, index $7$). Does it grant its vote to a candidate whose last entry is (term $3$, index $5$)? To one with (term $4$, index $2$)? (d) Why must replicated commands be deterministic?",
        "**(a)** $1-(135/150)^2=1-0.81=0.19$ (about $19\\%$); in that case they may split the vote and a new term starts.",
        "**(b)** Six nodes need a quorum of $4$ and so tolerate only $2$ crashes, the same as $5$ nodes (quorum $3$), while costing more messages and adding the risk of a $3$-$3$ split with no majority. Odd sizes are more efficient.",
        "**(c)** For (term $3$, index $5$): same last term, shorter log: the voter's log is more up to date, so it **refuses**. For (term $4$, index $2$): a higher last term wins regardless of length, so it **grants** the vote.",
        "**(d)** Replicas stay identical only if they start in the same state and apply the same commands in the same order **with the same results**. A command using the local clock or a random number would give different results on different replicas; the leader must fix such values before logging the command.",
      ),
    ],
    "cap-theorem-linearizability-pacelc-partition-tradeoffs": [
      fr(
        "(a) Client $A$ writes $x=1$ (time $1$ to $2$). Client $B$ reads $0$ (i) from time $3$ to $4$ and (ii) from time $1.5$ to $2.5$. Which histories are linearizable? (b) Compute the availability of a majority quorum of $3$ and of $5$ nodes if each is up with probability $0.95$. (c) Five replicas have round trips of $0$ (the leader), $8$, $90$, $95$ and $180$ ms. How long does a majority commit take? (d) What is the minimum round-trip time over $10{,}000$ km of fibre?",
        "**(a)** (i) is **not** linearizable: the write finished before the read started, so the read must return $1$. (ii) **is** linearizable: the read overlaps the write, so it may be ordered before it and return $0$.",
        "**(b)** For $3$ nodes: $3(0.95)^2(0.05)+0.95^3=0.99275$. For $5$ nodes: $0.99884$. The failure probability falls from $0.0072$ to $0.0012$.",
        "**(c)** A majority is $3$ of $5$: the leader plus two followers. The commit waits for the second-fastest acknowledgement: $8$ ms (first) and $90$ ms (second), so about $90$ ms.",
        "**(d)** Light in fibre covers about $200$ km per millisecond, so $10{,}000$ km takes $50$ ms one way and at least $100$ ms round trip, whatever the engineering.",
      ),
      fr(
        "(a) With $N=5$ replicas do $W=2$, $R=3$ guarantee that a read sees the latest write? What about $W=3$, $R=3$? (b) Classify a Dynamo-style store and a Spanner-style store in PACELC. (c) Explain why \"CA\" is not a real choice. (d) Why can set union be done without coordination but \"balance never below zero\" cannot?",
        "**(a)** $R+W=5$ is not greater than $N=5$, so a read quorum can miss the write quorum entirely: **no** guarantee. With $W=R=3$, $R+W=6>5$ so every read quorum overlaps every write quorum: yes (ignoring sloppy quorums and concurrent writes).",
        "**(b)** A Dynamo-style store is **PA/EL**: available during partitions and low latency otherwise. A Spanner-style store is **PC/EC**: consistent during partitions and else pays latency for consistency.",
        "**(c)** A \"CA\" system must assume the network never partitions. Real networks do, and when one occurs such a system cannot keep both properties: it simply fails to be one of them at that moment. Partition tolerance is a fact of the environment, not an option; the real choice is between C and A during a partition.",
        "**(d)** Set union is **monotonic** (commutative, associative, idempotent): any order of merging gives the same result (CALM). A non-negativity constraint depends on the **total** of all withdrawals, so concurrent withdrawals at different replicas can jointly violate it; preventing that needs agreement (coordination) or a reserved share (escrow).",
      ),
    ],
    "replication-consistency-models-vector-clocks-crdts": [
      fr(
        "(a) Compare the vector clocks $(1,2,0)$ with $(1,3,1)$ and $(2,0,1)$ with $(1,1,1)$. (b) Merge the G-counter states $[2,0,5]$ and $[1,3,5]$ and give the value. (c) Why does last-write-wins lose data? (d) Why is asynchronous replication risky for durability?",
        "**(a)** $(1,2,0)\\leq(1,3,1)$ componentwise with some strict, so the first **happened before** the second. $(2,0,1)$ versus $(1,1,1)$: the first is larger in component $1$, the second in component $2$, so they are **concurrent**.",
        "**(b)** Componentwise maximum: $[2,3,5]$ with value $10$.",
        "**(c)** Concurrent writes are resolved by keeping only the one with the larger timestamp, so the other is silently discarded; and because physical clocks are skewed, even the **later** write can lose (a clock a few milliseconds slow is enough).",
        "**(d)** The leader acknowledges a write before the followers have it. If the leader crashes and a follower is promoted, the acknowledged write may exist nowhere else: data the client was told were safe are lost.",
      ),
      fr(
        "(a) What anomalies can replication lag cause and which session guarantees fix them? (b) Explain how an OR-Set resolves a concurrent add and remove of the same element. (c) How many gossip rounds spread an update to $1000$ replicas? (d) What does a Merkle tree save during anti-entropy?",
        "**(a)** Reading your own write from a stale replica (fix: **read-your-writes**), seeing data go backwards between two reads from different replicas (**monotonic reads**), and seeing an effect before its cause (**consistent prefix** / causal order). They can be provided with sticky sessions or by passing version tokens with requests.",
        "**(b)** Each add creates a unique tag; a remove deletes only the tags it has **observed**. A concurrent add has a tag the remover never saw, so after merging the new tag survives and the element is in the set: \"add wins\".",
        "**(c)** The number of informed replicas roughly doubles each round, so about $\\log_2 1000\\approx10$ rounds.",
        "**(d)** Two replicas compare the root hashes of their Merkle trees and descend only into subtrees whose hashes differ: for $10^6$ keys (depth about $20$) a single differing key is found with about $20$ hash comparisons instead of exchanging all keys.",
      ),
    ],
    "mapreduce-large-scale-data-processing-shuffle-fault-tolerance": [
      fr(
        "(a) How long does it take $2000$ machines reading at $200$ MB/s each to scan $10$ TB? (b) Write the map and reduce for counting how many times each word appears and say what a combiner does. (c) A cluster of $2000$ machines each fails on average once in $1095$ days: how many failures per day? (d) With a serial fraction $10\\%$ what is the speedup on $100$ machines and the limit?",
        "**(a)** $\\frac{10^{13}}{2000\\cdot2\\times10^8}=25$ seconds.",
        "**(b)** Map: for each word in the line emit $(\\text{word},1)$. Reduce: for each word emit $(\\text{word},\\text{sum of the counts})$. A **combiner** is a local reduce on each mapper's output (summing its own ones) before the shuffle, so each mapper sends one pair per distinct word instead of one per occurrence, cutting network traffic; it is valid because addition is associative and commutative.",
        "**(c)** $\\frac{2000}{1095}\\approx1.8$ failures per day, so a long job nearly always sees a failure; re-executing the lost tasks makes this routine.",
        "**(d)** Amdahl: $\\frac1{0.1+0.9/100}=9.17$ on $100$ machines, with limit $\\frac1{0.1}=10$.",
      ),
      fr(
        "(a) Why is it safe to re-run a map task? (b) A key holds $40\\%$ of all values. What goes wrong and how can salting help? (c) Why is the average of averages wrong in a combiner, and what should the mapper emit? (d) Compare a broadcast join with a shuffle join for a $10$ TB table and a $50$ MB table on $1000$ mappers.",
        "**(a)** Map tasks are deterministic functions of their input block and have no side effects, so running one twice gives the same output; the framework just uses whichever copy finishes (or the new one after a failure).",
        "**(b)** The single reducer for that key must process $40\\%$ of the data while the others are idle: it is the bottleneck (**skew**). Salting appends a random suffix (say $0$ to $9$) to the key so the hot key is split over $10$ reducers, and a second small step merges the $10$ partial results.",
        "**(c)** An average is not associative: $\\text{avg}(\\text{avg}(1,2),3)=2.25\\neq\\text{avg}(1,2,3)=2$. The combiner should emit **(sum, count)** pairs, which can be added; the reducer divides the total sum by the total count at the end.",
        "**(d)** A broadcast join copies the $50$ MB table to every mapper: $1000\\times50$ MB $=50$ GB moved, with the big table read locally. A shuffle join moves the $10$ TB table across the network (about $200$ times more data).",
      ),
    ],
  });
})();
