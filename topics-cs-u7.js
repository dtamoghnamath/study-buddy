// Built-in topics (Computer Science, undergraduate, batch 7: databases): normalization, transactions
// and ACID, indexes and query plans, NoSQL databases.
(() => {
  const { chart, text, line, arrow, rect, circle } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const block = (language, ...lines) => "```" + language + "\n" + lines.join("\n") + "\n```";
  const sql = (...lines) => block("sql", ...lines);
  const plain = (...lines) => block("text", ...lines);

  TOPICS.push(
    {
      id: "database-normalization-functional-dependencies",
      subject: "Computer Science",
      stage: "Undergraduate",
      title: "Database Normalization: Functional Dependencies and Normal Forms",
      keywords: ["database normalization", "functional dependency and attribute closure", "first second and third normal form", "boyce codd normal form bcnf", "update insert and delete anomalies", "candidate keys and superkeys", "lossless join decomposition", "dependency preserving decomposition", "armstrong's axioms", "denormalization trade offs", "what is database normalization", "what is a functional dependency", "what is 3nf", "what is bcnf", "what is a candidate key", "why normalize a database"],
      intro: [
        "A relational database stores data in **tables** (relations). A badly designed table repeats the same facts in many rows, which wastes space and causes **anomalies**: changing a fact in one row but not the others leaves the data inconsistent. **Normalization** is the discipline of splitting tables so that each fact is stored exactly once.",
        "The theory rests on **functional dependencies**. We write $X\\to Y$ when the values of the attributes $X$ determine the values of $Y$: if two rows agree on $X$, they must agree on $Y$. For example $\\text{StudentID}\\to\\text{StudentName}$. Normal forms (1NF, 2NF, 3NF, BCNF) state increasingly strict conditions on the dependencies, and each removes a kind of redundancy.",
        "Good design starts from the dependencies of the real world, not from the shape of a spreadsheet. The result is a schema that is smaller, easier to keep consistent and easier to change, at the cost of needing joins to reassemble the data in queries.",
      ],
      key: [
        "**Functional dependency (FD):** $X\\to Y$ means any two rows with equal $X$ have equal $Y$. **Armstrong's axioms:** reflexivity (if $Y\\subseteq X$ then $X\\to Y$), augmentation (if $X\\to Y$ then $XZ\\to YZ$) and transitivity (if $X\\to Y$ and $Y\\to Z$ then $X\\to Z$).",
        "**Closure** $X^+$: the set of all attributes determined by $X$. Compute it by repeatedly adding the right-hand side of any FD whose left side is already in the set. $X$ is a **superkey** if $X^+$ is all attributes, and a **candidate key** if it is a minimal superkey.",
        "**1NF:** every attribute holds a single atomic value (no lists or repeating groups).",
        "**2NF:** 1NF, and no non-key attribute depends on only **part** of a composite candidate key (no partial dependency).",
        "**3NF:** 2NF, and no non-key attribute depends on another non-key attribute (no **transitive** dependency). Formally, for every FD $X\\to A$, either $X$ is a superkey or $A$ belongs to some candidate key.",
        "**BCNF:** for every nontrivial FD $X\\to Y$, $X$ is a superkey. It is stricter than 3NF.",
        "**Anomalies:** the **update anomaly** (a fact stored in many rows must be changed everywhere), the **insertion anomaly** (a fact cannot be stored without an unrelated one) and the **deletion anomaly** (deleting a row loses an unrelated fact).",
      ],
      theory: [
        "**Why decompose.** If a table mixes facts about two things (students and courses), then a fact about one is repeated for every row of the other. Splitting the table along the dependencies removes the repetition. The decomposition must be **lossless**: joining the pieces must give back exactly the original rows, with no missing or spurious rows.",
        "**Lossless-join test.** Splitting $R$ into $R_1$ and $R_2$ is lossless if and only if the shared attributes determine all of $R_1$ or all of $R_2$: $(R_1\\cap R_2)\\to R_1$ or $(R_1\\cap R_2)\\to R_2$. Otherwise joining may create **spurious tuples**.",
        "**Dependency preservation.** A decomposition **preserves dependencies** if every original FD can be checked within a single table; otherwise enforcing it requires a join. Every relation has a lossless, dependency-preserving 3NF decomposition, but a BCNF decomposition may lose dependency preservation, so designers sometimes accept 3NF.",
        "**When to denormalize.** Joins cost time. Read-heavy systems (data warehouses, caches, document stores) deliberately duplicate data to avoid joins, accepting the anomaly risk and handling consistency in the application. The skill is to normalize first, understand the redundancy, and then denormalize on purpose where measurements justify it.",
      ],
      proofs: [
        "**Computing a closure.** Let $R(A,B,C,D,E)$ with $A\\to B$, $B\\to C$, $CD\\to E$. Start with $\\{A,D\\}^+=\\{A,D\\}$. $A\\to B$ applies: add $B$. $B\\to C$ applies: add $C$. Now $CD\\subseteq$ the set, so add $E$. The closure is $\\{A,B,C,D,E\\}$, all attributes, so $AD$ is a superkey; no proper subset works ($\\{A\\}^+=\\{A,B,C\\}$ and $\\{D\\}^+=\\{D\\}$), so $AD$ is the only candidate key.",
        "**Anomalies in one big table.** Take `Enrollment(StudentID, CourseID, StudentName, CourseTitle, Instructor, Grade)` with the FDs $\\text{StudentID}\\to\\text{StudentName}$, $\\text{CourseID}\\to\\text{CourseTitle,Instructor}$, $(\\text{StudentID},\\text{CourseID})\\to\\text{Grade}$. A student in $5$ courses has the name stored $5$ times: renaming the student means $5$ updates (update anomaly). A new course cannot be recorded until a student enrolls (insertion anomaly). Deleting the last enrollment of a course erases the course's title and instructor (deletion anomaly).",
        "**Reaching 2NF.** The key is $(\\text{StudentID},\\text{CourseID})$. The name depends on only part of it, and the title and instructor depend on only part of it: **partial dependencies**. Decompose into `Student(StudentID, StudentName)`, `Course(CourseID, CourseTitle, Instructor)` and `Enrollment(StudentID, CourseID, Grade)`.\n" + sql("CREATE TABLE Student (StudentID INT PRIMARY KEY, StudentName TEXT);", "CREATE TABLE Course (CourseID INT PRIMARY KEY, CourseTitle TEXT, Instructor TEXT);", "CREATE TABLE Enrollment (", "  StudentID INT REFERENCES Student,", "  CourseID  INT REFERENCES Course,", "  Grade     TEXT,", "  PRIMARY KEY (StudentID, CourseID)", ");") + "The join of the three tables reproduces the original, and the names are stored once. For $10{,}000$ students with $100$ enrollments each ($10^6$ rows) and a $20$-byte name, the wasted repetition is $20$ MB versus $200$ KB in `Student`.",
        "**Reaching 3NF.** Suppose `Course(CourseID, Title, Instructor, Office)` with $\\text{CourseID}\\to\\text{Instructor}$ and $\\text{Instructor}\\to\\text{Office}$. Then $\\text{Office}$ depends on the key only **through** the non-key attribute $\\text{Instructor}$: a transitive dependency, and the office is repeated for every course the instructor teaches. Decompose into `Course(CourseID, Title, Instructor)` and `Instructor(Instructor, Office)`.",
        "**BCNF is stricter.** Let `Teaching(Student, Course, Instructor)` with $\\text{Instructor}\\to\\text{Course}$ (each instructor teaches one course) and $(\\text{Student},\\text{Course})\\to\\text{Instructor}$. The candidate keys are $\\{\\text{Student},\\text{Course}\\}$ and $\\{\\text{Student},\\text{Instructor}\\}$, so every attribute is part of a key and the relation is in 3NF. But $\\text{Instructor}$ is not a superkey ($\\text{Instructor}^+=\\{\\text{Instructor},\\text{Course}\\}$), so it violates BCNF: the pair (instructor, course) is repeated for every student. BCNF decomposition gives `(Instructor, Course)` and `(Student, Instructor)`, which is lossless (the shared attribute $\\text{Instructor}\\to\\text{Course}$) but **cannot enforce** $(\\text{Student},\\text{Course})\\to\\text{Instructor}$ in a single table.",
        "**Lossless and lossy.** Splitting $R(A,B,C)$ into $R_1(A,B)$ and $R_2(B,C)$ is lossless when $B\\to A$ or $B\\to C$. If $B$ determines neither (for example rows $(1,x,p)$ and $(2,x,q)$ where $B=x$ in both), then $R_1=\\{(1,x),(2,x)\\}$ and $R_2=\\{(x,p),(x,q)\\}$ join to **four** rows, two of which, $(1,x,q)$ and $(2,x,p)$, were never in the original: spurious tuples.",
        "**Transitivity and closure.** Given $A\\to B$ and $B\\to C$, the transitivity axiom gives $A\\to C$. Semantically: if two rows agree on $A$, they agree on $B$ (first FD), and therefore on $C$ (second FD). Closure computation follows exactly this chain, which is why it finds every dependency that the given ones imply (it is sound and complete).",
      ],
      example: [
        "**A spreadsheet to tables.** A sheet listing orders with the customer's address in every row becomes `Customer(CustomerID, Name, Address)`, `Order(OrderID, CustomerID, Date)` and `OrderLine(OrderID, ProductID, Quantity)`, plus `Product(ProductID, Name, Price)`. An address change touches one row.",
        "**Why a 1NF violation hurts.** A column `Phones` holding `555-1234, 555-9876` cannot be searched, indexed or constrained properly; move the phones to a table `Phone(PersonID, Number)`.",
        "**Denormalizing a report.** A reporting table repeats the customer name in every order row so that dashboards avoid a join; it is rebuilt nightly from the normalized tables, which remain the source of truth.",
      ],
      mistakes: [
        "Treating normalization as a mechanical formatting step instead of analyzing the real dependencies of the data.",
        "Decomposing without checking that the join is lossless.",
        "Calling a table 3NF because it \"looks clean\" without computing the keys and checking every dependency.",
        "Declaring FDs from the current sample data (a dependency that happens to hold today) rather than from what must always be true.",
        "Storing derived values (such as a total) alongside their sources, creating anomalies.",
        "Over-normalizing into many tiny tables that make every query a long chain of joins.",
      ],
      formulas: [
        "$X\\to Y$: equal $X$ implies equal $Y$",
        "closure: add $Y$ whenever $X\\to Y$ and $X\\subseteq$ the current set",
        "superkey: $X^+=$ all attributes",
        "3NF: for every FD $X\\to A$, $X$ is a superkey or $A$ is in a candidate key; BCNF: $X$ is a superkey",
        "lossless if $(R_1\\cap R_2)\\to R_1$ or $(R_1\\cap R_2)\\to R_2$",
      ],
      deep: {
        intro: [
          "**Multivalued dependencies and 4NF.** A multivalued dependency $X\\twoheadrightarrow Y$ says the set of $Y$ values for a given $X$ is independent of the other attributes. A table recording each student's languages and hobbies together has every combination as a row; **4NF** splits it into `(Student, Language)` and `(Student, Hobby)`.",
          "**Minimal cover and synthesis.** The **3NF synthesis algorithm** computes a **minimal cover** of the FDs (no redundant FDs or attributes), makes one relation per left-hand side, and adds a relation containing a key if none is present. It gives a lossless, dependency-preserving 3NF design.",
          "**Normalization in practice.** Entity-relationship modeling usually yields 3NF or BCNF schemas directly. Constraints beyond functional dependencies (such as foreign keys, check constraints and triggers) enforce the rest of the rules in the database itself.",
        ],
        key: [
          "**4NF:** removes multivalued redundancy.",
          "**Minimal cover:** the FDs with nothing redundant; the starting point for synthesis.",
          "**ER modeling:** a good conceptual model usually gives a normalized schema.",
        ],
        example: [
          "**4NF.** A student with $3$ languages and $4$ hobbies has $3\\times4=12$ rows in a combined table, but only $3+4=7$ rows in the two decomposed tables.",
          "**Redundant FD.** From $A\\to B$, $B\\to C$ and $A\\to C$, the last is redundant (it follows by transitivity) and is dropped from a minimal cover.",
          "**Foreign key.** `Enrollment.StudentID REFERENCES Student` ensures that no enrollment names a nonexistent student, a rule beyond FDs.",
        ],
        mistakes: [
          "Assuming BCNF always preserves dependencies.",
          "Keeping redundant dependencies in the design process.",
          "Relying on application code to maintain consistency that the database could enforce.",
        ],
        formulas: [
          "4NF: split independent multivalued facts ($3+4$ rows instead of $3\\times4$)",
          "minimal cover: single-attribute right sides, no redundant FD or attribute",
          "3NF synthesis: one relation per FD in the cover, plus a key",
        ],
      },
      quiz: [
        mc("Basics", "A functional dependency $X\\to Y$ means", "rows with equal $X$ must have equal $Y$", ["$X$ is smaller than $Y$", "$Y$ is a key", "$X$ and $Y$ are the same"], "For example StudentID determines StudentName."),
        mc("Basics", "An update anomaly occurs when", "a fact stored in many rows is changed in only some of them", ["a table has no key", "two tables are joined", "an index is missing"], "The data become inconsistent."),
        mc("Key ideas", "1NF requires that", "every attribute holds a single atomic value", ["there are no keys", "there are no foreign keys", "all tables have one column"], "No lists or repeating groups."),
        mc("Key ideas", "3NF removes", "transitive dependencies of non-key attributes on the key", ["all indexes", "all joins", "foreign keys"], "A non-key attribute should not depend on another non-key attribute."),
        mc("Worked examples", "For $A\\to B$, $B\\to C$, $CD\\to E$ the closure of $\\{A,D\\}$ is", "$\\{A,B,C,D,E\\}$", ["$\\{A,D\\}$", "$\\{A,B,C\\}$", "$\\{D,E\\}$"], "Apply the FDs repeatedly."),
        mc("Worked examples", "In `Enrollment(StudentID, CourseID, StudentName, ..., Grade)` the dependency StudentID $\\to$ StudentName is a", "partial dependency, violating 2NF", ["transitive dependency", "multivalued dependency", "trivial dependency"], "It depends on part of the key."),
        mc("Worked examples", "Splitting $R(A,B,C)$ into $(A,B)$ and $(B,C)$ is lossless when", "$B\\to A$ or $B\\to C$", ["$A\\to C$ only", "the tables are equal size", "never"], "The shared attributes must determine one side.", true),
        mc("Theory and proofs", "A relation in 3NF but not BCNF has a dependency whose left side is", "not a superkey, while the right side is part of a key", ["a superkey", "empty", "the whole relation"], "The Teaching example."),
        mc("Theory and proofs", "A decomposition that is not lossless can produce", "spurious tuples when rejoined", ["fewer columns", "faster joins", "no rows"], "Extra rows that were never in the original."),
        mc("Theory and proofs", "A BCNF decomposition may fail to", "preserve some functional dependencies", ["be lossless", "remove redundancy", "use keys"], "They cannot all be checked in one table.", true),
        mc("Common mistakes", "A column holding `555-1234, 555-9876` violates", "1NF", ["2NF", "3NF", "BCNF"], "Values must be atomic."),
        mc("Common mistakes", "Deriving functional dependencies from a small sample of data is risky because", "they may hold only by coincidence", ["samples are encrypted", "SQL forbids it", "keys are unknown"], "FDs must hold for all possible data."),
        mc("Common mistakes", "Storing a total alongside the numbers that sum to it", "creates a risk of inconsistency", ["is required by 3NF", "saves nothing", "is the same as an index"], "Derived data should be computed.", true),
        mc("Quick reference", "A superkey is a set of attributes whose closure is", "all attributes of the relation", ["empty", "a single attribute", "the foreign keys"], "A candidate key is a minimal superkey."),
        mc("Quick reference", "Systems like data warehouses denormalize to", "avoid joins in read-heavy queries", ["save disk space", "satisfy 3NF", "remove keys"], "They accept redundancy for speed."),
      ],
    },
    {
      id: "transactions-acid-isolation-concurrency-control",
      subject: "Computer Science",
      stage: "Undergraduate",
      title: "Transactions: ACID, Isolation Levels and Concurrency Control",
      keywords: ["database transactions", "acid properties", "isolation levels and anomalies", "dirty read non repeatable read phantom", "conflict serializability and precedence graph", "two phase locking", "write ahead logging and recovery", "multiversion concurrency control mvcc", "lost update and write skew", "two phase commit protocol", "what is a database transaction", "what is acid", "what are isolation levels", "what is mvcc", "what is write skew", "what is two phase commit"],
      intro: [
        "A **transaction** is a group of database operations that must be treated as a single unit of work. Transferring money from one account to another is the standard example: debit one account and credit the other. If the system fails after the debit but before the credit, money has vanished; if two transfers run at once and interleave badly, balances can be wrong. A **transaction manager** prevents both problems.",
        "The guarantees are summarized by **ACID**: **atomicity** (all or nothing), **consistency** (a transaction takes the database from one valid state to another), **isolation** (concurrent transactions do not interfere, as if they ran one at a time) and **durability** (once committed, a change survives crashes).",
        "Atomicity and durability are implemented with a **log** and recovery; isolation with **concurrency control**, either **locking** or **multiversioning**. Weaker isolation levels trade some safety for speed.",
      ],
      key: [
        "**Atomicity:** if a transaction aborts or the system crashes, all its changes are undone. **Durability:** after the commit succeeds, the changes are on stable storage.",
        "**Write-ahead logging (WAL):** before a change reaches the data pages, a log record describing it is written to disk; a commit is made durable by flushing the log. After a crash, recovery **redoes** committed work and **undoes** uncommitted work from the log.",
        "**Schedule:** an interleaving of the operations of several transactions. A schedule is **serializable** if its outcome equals that of some serial (one at a time) execution. It is **conflict serializable** if its **precedence graph** (an edge $T_i\\to T_j$ when an operation of $T_i$ conflicts with and precedes one of $T_j$) has **no cycle**.",
        "**Conflicts:** two operations conflict if they come from different transactions, access the same item and at least one is a write (read-write, write-read, write-write).",
        "**Anomalies:** **dirty read** (reading uncommitted data), **non-repeatable read** (a row changes between two reads), **phantom** (new rows appear in a repeated query), **lost update** (two updates overwrite each other), **write skew**.",
        "**Isolation levels (SQL standard):** read uncommitted, read committed, repeatable read and serializable, each preventing more anomalies.",
        "**Two-phase locking (2PL):** a transaction acquires all its locks before releasing any (a growing phase, then a shrinking phase); this guarantees conflict serializability. **Strict 2PL** holds write locks until commit.",
      ],
      theory: [
        "**Locking versus multiversioning.** Locking blocks conflicting transactions and can deadlock (detected with a wait-for graph, after which a victim is aborted). **MVCC** keeps several versions of each row, so readers see a consistent **snapshot** without blocking writers and writers without blocking readers. It is used by PostgreSQL, Oracle and MySQL's InnoDB. **Snapshot isolation** prevents most anomalies but allows **write skew**.",
        "**Write skew.** Two doctors on call each check that at least one other doctor is on duty and then each takes themselves off call. Both transactions read a snapshot with both doctors on duty and write **different** rows, so no write-write conflict is detected, yet the result (nobody on duty) violates the constraint. Only full serializability, or an explicit lock on the constraint, prevents it.",
        "**Recovery with ARIES.** Recovery runs three passes after a crash: **analysis** (find which transactions were active and which pages were dirty), **redo** (repeat all logged changes, including those of transactions that later aborted, to restore the state at the crash) and **undo** (roll back the transactions that had not committed, logging each undo). Each log record has a sequence number, so redo is **idempotent**.",
        "**Distributed transactions.** When a transaction spans several databases, **two-phase commit** (2PC) makes them agree: in the **prepare** phase the coordinator asks every participant whether it can commit and each votes (promising to be able to do either), and in the **commit** phase the coordinator tells all to commit if everyone voted yes, otherwise to abort. A crashed coordinator can leave participants **blocked** while holding locks.",
      ],
      proofs: [
        "**A bank transfer.** Move $100$ from account $A$ ($500$) to account $B$ ($200$):\n" + sql("BEGIN;", "UPDATE accounts SET balance = balance - 100 WHERE id = 'A';", "UPDATE accounts SET balance = balance + 100 WHERE id = 'B';", "COMMIT;") + "If the system crashes after the first `UPDATE`, atomicity requires that recovery restore $A$ to $500$ using the log (undo). After the `COMMIT` returns, durability requires that both new balances ($400$ and $300$) survive a power failure, which the flushed log record guarantees. The invariant $\\text{total}=700$ is the consistency condition.",
        "**Counting schedules.** Two transactions, each \"read $A$, write $A$\", have $\\binom{4}{2}=6$ interleavings. Only $2$ are conflict serializable: the two serial orders. In the other four, both read before either writes, so $T_1$'s read precedes $T_2$'s write and $T_2$'s read precedes $T_1$'s write: edges $T_1\\to T_2$ and $T_2\\to T_1$, a cycle. These four schedules produce a **lost update**: both read the old value and one write overwrites the other.",
        "**The precedence graph test.** For the schedule $R_1(A),W_1(A),R_2(A),W_2(A),R_1(B),W_1(B),R_2(B),W_2(B)$ every conflict goes from $T_1$ to $T_2$ (on $A$ and on $B$), so the graph has the single edge $T_1\\to T_2$ and no cycle: the schedule is equivalent to the serial order $T_1,T_2$. If instead $T_2$ accessed $B$ before $T_1$, edges $T_1\\to T_2$ (via $A$) and $T_2\\to T_1$ (via $B$) would form a cycle, and the schedule would not be serializable.",
        "**Why 2PL gives serializability.** Suppose a 2PL schedule had a cycle $T_1\\to T_2\\to\\dots\\to T_1$. Each edge $T_i\\to T_{i+1}$ means $T_i$ released a lock that $T_{i+1}$ later acquired. A transaction's **lock point** (the moment it holds all its locks) comes no later than any of its releases and no earlier than any of its acquisitions, so $\\text{lock point}(T_i)<\\text{lock point}(T_{i+1})$. Around the cycle this would give $\\text{lock point}(T_1)<\\text{lock point}(T_1)$, which is impossible. So there is no cycle, and the schedule is conflict serializable, equivalent to running the transactions in lock-point order.",
        "**Which anomalies each level prevents (SQL standard).** *Read uncommitted* prevents none. *Read committed* prevents dirty reads. *Repeatable read* also prevents non-repeatable reads. *Serializable* also prevents phantoms. Many real systems differ in details: PostgreSQL's repeatable read is snapshot isolation (it also prevents phantoms but allows write skew), and its serializable level adds checks to detect dangerous patterns.",
        "**Write-ahead logging in action.** A transaction changes a page in the buffer pool and appends the log record `<T1, page 7, old=500, new=400>`. The rules are: the log record reaches disk **before** the modified page (so undo is possible), and all of a transaction's log records are on disk **before** its commit is acknowledged (so redo is possible). The log is written sequentially, which is fast (one disk flush per commit, often batched across transactions), while the changed data pages can be written back lazily.",
        "**Two-phase commit and blocking.** The coordinator sends `PREPARE` to $3$ participants; all vote yes and each logs its promise. If the coordinator crashes before sending its decision, every participant is stuck: it voted yes, so it may not abort on its own, but it does not know whether to commit, so it keeps its locks until the coordinator recovers. This is why 2PC is called a **blocking** protocol and why distributed databases use replicated coordinators or consensus protocols.",
      ],
      example: [
        "**Ticket booking.** Two customers try to buy the last seat. With `SELECT ... FOR UPDATE` (a write lock) the second waits, then sees the seat gone; without it both could read \"1 seat\" and both succeed (a lost update or oversell).",
        "**A long report.** A report that reads many tables for $10$ minutes under snapshot isolation sees a consistent picture as of its start, even while orders keep being inserted, and neither blocks.",
        "**Retries.** Databases may abort a transaction (deadlock or a serialization failure) and expect the application to **retry** it, so transaction code should be safe to repeat.",
      ],
      mistakes: [
        "Assuming `autocommit` makes a multi-statement operation atomic; each statement commits on its own unless wrapped in a transaction.",
        "Running at a weak isolation level without considering which anomalies the code can tolerate.",
        "Believing snapshot isolation is the same as serializable; write skew can still occur.",
        "Holding transactions open for a long time (while waiting for a user), which blocks others or bloats version storage.",
        "Doing slow work (network calls) inside a transaction, extending lock time.",
        "Forgetting to handle deadlock and serialization errors with a retry.",
      ],
      formulas: [
        "ACID: atomicity, consistency, isolation, durability",
        "conflict: different transactions, same item, at least one write",
        "conflict serializable $\\Leftrightarrow$ precedence graph is acyclic",
        "2PL: all acquires before any release; strict 2PL: hold write locks to commit",
        "WAL: log before data; log flushed before commit",
      ],
      deep: {
        intro: [
          "**Optimistic concurrency control.** Instead of locking, a transaction works on private copies and at commit time **validates** that no conflicting transaction committed in the meantime; if one did, it aborts and retries. It works well when conflicts are rare and underlies many web-application frameworks (version columns).",
          "**Serializable snapshot isolation.** PostgreSQL's serializable level runs on snapshot isolation but tracks **read-write dependencies**; if it finds a dangerous structure (two consecutive read-write edges forming a possible cycle) it aborts a transaction. This gives serializability without read locks.",
          "**Consensus and replicated logs.** Modern distributed databases replicate the transaction log with a consensus protocol such as **Raft** or **Paxos**, so that a majority of replicas must agree on each entry; this replaces the single coordinator of 2PC and survives failures of a minority of nodes.",
        ],
        key: [
          "**Optimistic control:** validate at commit, retry on conflict.",
          "**Serializable snapshot isolation:** detect dangerous dependency patterns.",
          "**Raft/Paxos:** majority agreement on a replicated log.",
        ],
        example: [
          "**Version column.** `UPDATE docs SET text = ?, version = version + 1 WHERE id = ? AND version = 7` affects $0$ rows if someone else changed it, telling the application to reload and retry.",
          "**Majority.** With $5$ replicas, $3$ must acknowledge each log entry; any two majorities overlap in at least one replica, so no committed entry is lost when up to $2$ replicas fail.",
          "**Cost of retries.** If conflicts occur in $1\\%$ of transactions and each is retried once, throughput falls only about $1\\%$; if $50\\%$ conflict, optimistic control wastes much work.",
        ],
        mistakes: [
          "Using optimistic control for highly contended items, causing repeated aborts.",
          "Assuming a majority protocol needs all replicas to be alive.",
          "Forgetting that retries must be idempotent with respect to external effects.",
        ],
        formulas: [
          "majority of $n$ replicas: $\\lfloor n/2\\rfloor+1$; tolerates $\\lfloor(n-1)/2\\rfloor$ failures",
          "optimistic validation: abort if a conflicting commit occurred",
          "any two majorities intersect",
        ],
      },
      quiz: [
        mc("Basics", "Atomicity means a transaction", "either happens completely or not at all", ["runs very fast", "uses one table", "never fails"], "Undo from the log on failure."),
        mc("Basics", "Durability means", "committed changes survive crashes", ["data is encrypted", "queries are cached", "tables never change"], "The log is flushed at commit."),
        mc("Key ideas", "Two operations conflict if they", "are from different transactions on the same item and at least one is a write", ["are both reads", "are in the same transaction", "touch different tables"], "Read-read does not conflict."),
        mc("Key ideas", "A schedule is conflict serializable if its precedence graph", "has no cycle", ["has a cycle", "is empty always", "has one node"], "A cycle means no serial order matches."),
        mc("Worked examples", "Of the $6$ interleavings of two read-then-write transactions on one item, how many are conflict serializable?", "$2$", ["$6$", "$4$", "$0$"], "Only the serial orders."),
        mc("Worked examples", "In a transfer of $100$ from $A$ to $B$, a crash after debiting $A$ but before crediting $B$ is handled by", "undoing the debit using the log", ["ignoring it", "crediting $B$ twice", "deleting $B$"], "Atomicity."),
        mc("Worked examples", "Which level prevents dirty reads but not non-repeatable reads?", "read committed", ["read uncommitted", "repeatable read", "serializable"], "The next level adds repeatable reads.", true),
        mc("Theory and proofs", "Two-phase locking guarantees", "conflict serializability", ["no deadlocks", "no aborts", "faster queries"], "Lock points order the transactions."),
        mc("Theory and proofs", "In write-ahead logging, the log record must reach disk", "before the modified data page and before the commit is acknowledged", ["after the commit", "never", "only at shutdown"], "So recovery can undo and redo."),
        mc("Theory and proofs", "Snapshot isolation can still allow", "write skew", ["dirty reads", "lost commits", "all anomalies are prevented"], "Different rows are written."),
        mc("Common mistakes", "With autocommit on, a multi-statement operation", "is not atomic unless wrapped in a transaction", ["is always atomic", "cannot be run", "is read-only"], "Each statement commits separately."),
        mc("Common mistakes", "A transaction that waits for user input while holding locks", "blocks other transactions", ["speeds everything up", "is required by ACID", "is serializable"], "Keep transactions short."),
        mc("Common mistakes", "Two-phase commit is called blocking because", "participants may wait holding locks if the coordinator crashes", ["it uses two phases", "it needs a log", "it aborts always"], "They cannot decide alone.", true),
        mc("Quick reference", "MVCC lets readers", "see a consistent snapshot without blocking writers", ["lock the whole table", "skip the log", "write without locks only"], "Several versions of each row."),
        mc("Quick reference", "A majority of $5$ replicas is", "$3$", ["$2$", "$4$", "$5$"], "$\\lfloor5/2\\rfloor+1$."),
      ],
    },
    {
      id: "database-indexes-query-plans-joins",
      subject: "Computer Science",
      stage: "Undergraduate",
      title: "Database Indexes and Query Plans",
      keywords: ["database index b tree b plus tree", "query execution plan explain", "full table scan versus index scan", "selectivity and cardinality estimation", "join algorithms nested loop hash join merge join", "clustered and covering index", "composite index leftmost prefix", "query optimization cost based", "index overhead on writes", "sql explain analyze", "what is a database index", "how do database indexes work", "what is a query plan", "what is explain in sql", "how does a hash join work", "why is my query slow"],
      intro: [
        "A database table may hold millions or billions of rows. Without help, finding the rows that match `WHERE email = 'ana@example.com'` means reading every row: a **full table scan**. An **index** is an extra data structure, usually a **B+ tree**, that maps column values to the locations of the rows, so a lookup takes a handful of page reads instead of millions.",
        "SQL says **what** result is wanted, not **how** to compute it. The **query optimizer** chooses a **query plan**: which indexes to use, in what order to join tables and with which join algorithm. It estimates the cost of many candidate plans using statistics about the data and picks the cheapest. Reading a plan with `EXPLAIN` is the key skill for making queries fast.",
        "Indexes are not free: they take space and must be updated on every insert, update and delete. Good design chooses indexes for the queries that matter.",
      ],
      key: [
        "**B+ tree index:** a balanced tree whose leaves hold the keys (in sorted order, linked together) and pointers to rows. A lookup reads one page per level; with a fan-out of several hundred, $3$ to $4$ levels cover billions of rows. It supports equality, **range** and **ORDER BY** queries.",
        "**Clustered index:** determines the physical order of the table's rows (one per table); **non-clustered (secondary)** indexes store pointers to rows. A **covering index** contains all the columns a query needs, so the table is not touched.",
        "**Composite index** on $(a,b)$: sorted by $a$ then $b$. It helps queries that filter on $a$, or on $a$ and $b$ (the **leftmost prefix** rule), but not on $b$ alone.",
        "**Selectivity:** the fraction of rows a condition selects. An index pays off for **selective** conditions (few rows). For conditions that return a large fraction of the table, a sequential scan is faster.",
        "**Join algorithms:** **nested loop** (for each row of the outer table, search the inner), **hash join** (build a hash table on the smaller input, probe with the other) and **sort-merge join** (sort both, merge).",
        "**`EXPLAIN`** shows the chosen plan and estimated costs; **`EXPLAIN ANALYZE`** also runs the query and shows actual times and row counts.",
      ],
      theory: [
        "**Cost model.** The dominant cost is disk (or memory) page reads. A sequential scan reads pages in order, which is fast; an index lookup reads one **random** page per row fetched. Random reads are far slower than sequential ones on a hard disk (and still slower on an SSD), so the optimizer weighs the two.",
        "**Statistics and cardinality estimation.** The optimizer keeps statistics: the number of rows, the number of distinct values and **histograms** of the value distribution. It estimates how many rows each step produces ($\\text{rows}\\times\\text{selectivity}$) and chooses plans accordingly. Wrong estimates (from stale statistics or correlated columns) are the most common cause of a bad plan, and `ANALYZE` refreshes them.",
        "**Join ordering.** For $n$ tables there are exponentially many join orders; the optimizer uses dynamic programming over subsets to find a good one, assuming it is best to join small intermediate results first. Joining the two most selective tables first keeps the intermediate results small.",
        "**Costs of indexes.** Each index must be updated whenever indexed columns change, so a table with many indexes writes more and slows inserts; indexes also consume memory in the cache. A common rule is to index columns used in `WHERE`, `JOIN` and `ORDER BY` clauses of frequent queries and to drop unused indexes.",
      ],
      proofs: [
        "**Scan versus index lookup.** A table of $10^7$ rows with $100$ rows per $8$ KB page has $10^5$ pages, about $800$ MB. A full scan at $150$ MB/s takes about $5.5$ s. A B+ tree with fan-out $400$ has height $\\lceil\\log_{400}10^7\\rceil=3$ (since $400^3=6.4\\times10^7$): $3$ index pages plus $1$ data page, $4$ random reads. At $10$ ms each on a hard disk, a lookup costs $40$ ms, about $140$ times faster than the scan, and in practice the top levels are cached so only $1$ to $2$ reads reach the disk.",
        "**The crossover point.** Fetching $k$ rows through a non-clustered index costs about $k$ random reads. On a hard disk at $10$ ms each, the index is no better than the $5.5$ s scan when $k\\times0.01\\text{ s}=5.5\\text{ s}$, that is $k\\approx550$ rows: only $0.005\\%$ of the table. On an SSD with $0.1$ ms random reads the crossover is about $55{,}000$ rows ($0.55\\%$). A query returning $5\\%$ of the table should therefore scan, even though an index exists, and a good optimizer chooses the scan.",
        "**Reading a plan.**\n" + plain("EXPLAIN SELECT name FROM users WHERE email = 'ana@example.com';", "", "Index Scan using users_email_idx on users", "  Index Cond: (email = 'ana@example.com')", "  (cost=0.43..8.45 rows=1)", "", "-- without the index:", "Seq Scan on users", "  Filter: (email = 'ana@example.com')", "  (cost=0.00..180000 rows=1)") + "The plan with the index estimates a cost of about $8$ units, compared with $180{,}000$ for a sequential scan: a factor of more than $20{,}000$. `rows=1` is the optimizer's estimate of the result size, which it knows because `email` is unique.",
        "**The leftmost-prefix rule.** An index on $(\\text{last\\_name},\\text{first\\_name})$ is sorted by last name, then by first name within each last name. A query `WHERE last_name = 'Lee'` or `WHERE last_name = 'Lee' AND first_name = 'Ana'` can use it. A query `WHERE first_name = 'Ana'` cannot, since the matching entries are scattered through the whole index. Column order should put equality-tested, selective columns first.",
        "**Join algorithms compared.** Join $R$ ($10^6$ rows) with $S$ ($10^5$ rows) on a key. A **naive nested loop** compares every pair: $10^6\\times10^5=10^{11}$ comparisons. A **nested loop with an index** on $S$ costs $10^6$ index lookups (about $3$ page reads each). A **hash join** reads each table once, building a hash table on $S$ and probing with the rows of $R$: about $10^6+10^5=1.1\\times10^6$ row operations. A **sort-merge join** costs about $n\\log n$ for the sorts plus a linear merge, and is best when inputs are already sorted or an ordered result is needed.\n" + sql("SELECT o.id, c.name", "FROM orders o JOIN customers c ON c.id = o.customer_id", "WHERE o.created > '2026-01-01';"),
        "**A covering index.** For `SELECT order_id, total FROM orders WHERE customer_id = 7`, an index on $(\\text{customer\\_id},\\text{order\\_id},\\text{total})$ contains every column the query needs, so the plan is an **index-only scan**: the matching entries are adjacent in the leaves and no table page is read. For a customer with $200$ orders, that is $1$ or $2$ leaf pages instead of up to $200$ random table pages.",
        "**Estimating selectivity.** A table has $10^6$ rows and the column `status` has $4$ values with $1$ common, so `status = 'active'` is estimated as $\\frac{1}{4}$ of the rows, $250{,}000$, if values are uniform. A **histogram** records that $90\\%$ of rows are `active`, so the better estimate is $900{,}000$ rows, making a scan clearly better than an index. If a **correlation** exists (for example `city` and `postcode`), multiplying the selectivities of both conditions as if independent underestimates the result, which can lead the optimizer to a poor plan.",
      ],
      example: [
        "**Slow search page.** A page filters `orders` by `customer_id` and sorts by `created`. An index on $(\\text{customer\\_id},\\text{created})$ finds the customer's rows and returns them already sorted, avoiding a separate sort step.",
        "**An unused index.** The query `WHERE LOWER(email) = 'ana@example.com'` cannot use an index on `email`, because the function is applied to the column. An **expression index** on `LOWER(email)` fixes it.",
        "**Bulk loading.** Loading $10^7$ rows into a table with $5$ indexes is far faster if the indexes are dropped first and rebuilt after, since building a B+ tree in sorted order is much cheaper than inserting one row at a time.",
      ],
      mistakes: [
        "Indexing every column; the indexes slow writes and use memory without helping the actual queries.",
        "Expecting an index to be used when the condition applies a function or type conversion to the column, or when the condition is not selective.",
        "Ignoring the column order of a composite index.",
        "Judging a plan without looking at actual row counts (`EXPLAIN ANALYZE`), or trusting a plan made from stale statistics.",
        "Selecting all columns (`SELECT *`) where a narrower list could use a covering index.",
        "Testing performance on a tiny table: with few rows a scan is always as fast, so differences appear only at scale.",
      ],
      formulas: [
        "B+ tree height $\\approx\\lceil\\log_{f}n\\rceil$ for fan-out $f$",
        "full scan cost $\\approx\\text{pages}$ (sequential); index fetch $\\approx k$ random reads for $k$ rows",
        "estimated rows $=\\text{rows}\\times\\text{selectivity}$",
        "nested loop $O(|R||S|)$; hash join $O(|R|+|S|)$; sort-merge $O(n\\log n)$",
        "leftmost prefix: an index on $(a,b)$ serves $a$ and $a,b$ but not $b$ alone",
      ],
      deep: {
        intro: [
          "**Bitmap and partial indexes.** A **bitmap index** stores one bit vector per distinct value of a low-cardinality column (such as gender or status), and combining conditions is a bitwise AND or OR, which is very fast in analytic systems. A **partial index** covers only rows meeting a condition (`WHERE active`), staying small.",
          "**Column stores.** Analytical databases store each column separately and compressed, so a query touching $3$ of $100$ columns reads only those. Sorting and run-length encoding make scans over billions of rows fast, which is why warehouses scan rather than index.",
          "**Adaptive and learned techniques.** Modern optimizers use feedback from past executions to correct cardinality estimates, and research systems replace parts of the index structure with learned models that predict a key's position.",
        ],
        key: [
          "**Bitmap index:** a bit vector per value; AND/OR to combine.",
          "**Column store:** read only the needed columns, compressed.",
          "**Partial index:** index only the rows that matter.",
        ],
        example: [
          "**Bitmap AND.** For $10^8$ rows, a bitmap per value takes $12.5$ MB, and combining `region = 'EU' AND status = 'new'` is one pass over two $12.5$ MB bit vectors.",
          "**Columnar savings.** A table of $100$ columns and $10^9$ rows where a query reads $3$ columns touches only about $3\\%$ of the data.",
          "**Partial index.** An index on `orders(created) WHERE status = 'open'` indexes only the small fraction of open orders, so it is tiny and fast to maintain.",
        ],
        mistakes: [
          "Using bitmap indexes on tables with heavy concurrent updates.",
          "Expecting a column store to be fast for single-row lookups or updates.",
          "Building a partial index whose condition does not match the query's `WHERE` clause.",
        ],
        formulas: [
          "bitmap index size $=\\frac{\\text{rows}}{8}$ bytes per distinct value",
          "column store reads only the needed columns",
          "partial index: index $\\ldots$ `WHERE condition`",
        ],
      },
      quiz: [
        mc("Basics", "An index speeds up queries because", "it avoids reading every row to find matches", ["it stores the whole database", "it compresses the data", "it removes duplicates"], "A tree lookup reads a few pages."),
        mc("Basics", "`EXPLAIN` shows", "the query plan chosen by the optimizer", ["the table's rows", "the database users", "the server's memory"], "`EXPLAIN ANALYZE` also runs it."),
        mc("Key ideas", "A composite index on $(a,b)$ helps a query filtering on", "$a$ alone", ["$b$ alone only", "neither", "any column"], "Leftmost prefix rule."),
        mc("Key ideas", "A covering index lets a query", "avoid reading the table at all", ["skip the WHERE clause", "return all rows", "avoid joins"], "All needed columns are in the index."),
        mc("Worked examples", "A B+ tree with fan-out $400$ over $10^7$ rows has about how many levels?", "$3$", ["$1$", "$10$", "$100$"], "$400^3=6.4\\times10^7$."),
        mc("Worked examples", "On a hard disk the index beats a scan of $10^7$ rows only when fewer than about", "$550$ rows are returned", ["$5$ million rows", "$5$ rows", "$50$ million rows"], "Random reads at $10$ ms versus a $5.5$ s scan."),
        mc("Worked examples", "A hash join of tables with $10^6$ and $10^5$ rows needs about", "$1.1\\times10^6$ row operations", ["$10^{11}$ operations", "$10^{5}$ operations", "$10^{12}$ operations"], "Read each once."),
        mc("Theory and proofs", "The dominant cost in the optimizer's model is", "page reads (disk or memory accesses)", ["CPU registers", "network packets", "table names"], "Sequential versus random."),
        mc("Theory and proofs", "Wrong plans most often come from", "inaccurate row-count estimates", ["too many indexes only", "short queries", "SQL syntax"], "Stale statistics or correlated columns."),
        mc("Theory and proofs", "`WHERE LOWER(email) = ...` cannot use a plain index on `email` because", "a function is applied to the indexed column", ["emails are text", "indexes are unordered", "LOWER is slow"], "Use an expression index.", true),
        mc("Common mistakes", "Indexing every column of a table", "slows writes and wastes space", ["always speeds up queries", "is required by SQL", "removes the need for statistics"], "Each index must be updated."),
        mc("Common mistakes", "A query returning $20\\%$ of a table is best served by", "a sequential scan", ["a non-clustered index", "a covering index", "a hash index"], "Random reads would be far slower."),
        mc("Common mistakes", "Testing queries on a tiny table", "can hide problems that appear at scale", ["always shows the real plan", "proves the index works", "is required"], "A scan is cheap on few rows.", true),
        mc("Quick reference", "A clustered index", "determines the physical order of rows", ["is stored separately from the table", "exists many per table", "stores no keys"], "One per table."),
        mc("Quick reference", "A sort-merge join is best when", "inputs are already sorted or sorted output is needed", ["one table has one row", "no indexes exist", "tables are tiny"], "The merge is linear."),
      ],
    },
    {
      id: "nosql-databases-cap-theorem-consistency-sharding",
      subject: "Computer Science",
      stage: "Undergraduate",
      title: "NoSQL Databases: CAP, Replication, Sharding and LSM Trees",
      keywords: ["nosql databases", "cap theorem consistency availability partition tolerance", "eventual consistency and quorum reads and writes", "consistent hashing and sharding", "key value document column family and graph databases", "lsm tree and sstables", "bloom filter false positive rate", "replication and read quorum plus write quorum", "base versus acid", "distributed database partitioning", "what is nosql", "what is the cap theorem", "what is sharding", "what is eventual consistency", "what is consistent hashing", "what is a bloom filter", "what is an lsm tree"],
      intro: [
        "**NoSQL** (\"not only SQL\") is a family of databases that give up some of the features of the relational model, such as fixed schemas, joins or full ACID transactions, in exchange for **scalability**, **availability** and flexible data. They emerged because a single server cannot hold or serve the data of the largest web applications; the data must be spread over many machines.",
        "Four data models are common: **key-value** stores (a giant dictionary: Redis, DynamoDB), **document** stores (JSON-like records: MongoDB), **wide-column** stores (rows with flexible columns grouped in families: Cassandra, HBase) and **graph** databases (nodes and edges: Neo4j). Each fits different access patterns.",
        "Distributing data raises hard questions that a single server avoids: how to split it (**sharding**), how to copy it for safety (**replication**), and what clients see when machines or networks fail (**consistency**). The **CAP theorem** and **quorums** give the vocabulary.",
      ],
      key: [
        "**CAP theorem:** a distributed system cannot guarantee all three of **consistency** (every read sees the latest write), **availability** (every request gets a non-error response) and **partition tolerance** (it keeps working when the network splits). Since partitions happen, the real choice is between consistency and availability **during** a partition.",
        "**BASE** (basically available, soft state, eventually consistent) contrasts with ACID: replicas may disagree temporarily but **converge** if no new writes arrive (**eventual consistency**).",
        "**Replication and quorums:** keep $N$ copies of each item. A write waits for $W$ acknowledgements and a read contacts $R$ replicas. If $R+W>N$, the read and write sets overlap, so a read sees the latest write (**strong consistency**).",
        "**Sharding (partitioning):** split the data across machines by a **partition key**. **Hash partitioning** spreads keys evenly; **range partitioning** keeps ranges together (good for scans, risky for hot spots).",
        "**Consistent hashing:** servers and keys are placed on a circle (ring); a key belongs to the next server clockwise. Adding or removing a server moves only the keys of its neighbor, about $\\frac{1}{n}$ of the data.",
        "**LSM tree (log-structured merge tree):** writes go to an in-memory table and a log, are flushed as sorted immutable files (**SSTables**) and are merged by **compaction**. It makes writes fast and sequential. A **Bloom filter** per file avoids reading files that cannot contain a key.",
      ],
      theory: [
        "**Choosing consistency.** A bank needs strong consistency (a withdrawal must see the latest balance); a social network's \"like\" counter can be briefly stale. Systems let you tune it per operation by choosing $R$ and $W$: $W=N$ makes writes slow but reads fast; $R=1,W=1$ is fast but may read stale data.",
        "**Why hash partitioning needs consistent hashing.** Placing key $k$ on server $k\\bmod n$ is simple, but when $n$ changes almost every key moves, causing a huge data migration. Consistent hashing moves only a small fraction. **Virtual nodes** (each server placed at many points on the ring) smooth out the load.",
        "**Data modeling differs.** Relational design normalizes and joins at query time. Document and wide-column stores usually **denormalize**: embed related data in one document (a blog post with its comments) so that a query reads one record, because joins across shards are expensive. The design starts from the queries.",
        "**Conflicts and reconciliation.** If two replicas accept different writes to the same item during a partition, the system must reconcile them: **last-write-wins** (simple, may lose data), **vector clocks** (detect concurrent writes and let the application merge), or **CRDTs** (data types designed so that all merges converge, such as counters and sets).",
      ],
      proofs: [
        "**Why quorums give consistency.** With $N=3$ replicas and $W=2$, $R=2$: any write set and any read set are subsets of $3$ replicas of sizes $2$ and $2$, so they must share at least $2+2-3=1$ replica. That replica has the latest write, so the read returns it. In general $R+W>N$ forces an overlap. With $W=1,R=1$ ($1+1\\not>3$) a read can miss the replica that received the write.",
        "**Failures tolerated.** With $N=3$, $W=2$ and $R=2$, the system tolerates $1$ unavailable replica for both reads and writes (two replicas remain). With $W=3$ (all replicas) a single failure blocks all writes. Choosing $W$ and $R$ trades latency, availability and consistency.",
        "**Why the CAP choice is real.** Suppose a network partition splits two replicas of an item. A client writes to one side and another client reads from the other. The system must either **refuse** the read (or write) because it cannot confirm the latest value, sacrificing availability (a **CP** system), or **answer** with possibly stale data, sacrificing consistency (an **AP** system). There is no way to do both, because the two sides cannot communicate. Without a partition, a system can offer both, so CAP describes behavior only under partition.",
        "**Consistent hashing versus modulo.** Hash keys to numbers and place them on servers by $k\\bmod n$. When $n$ grows from $4$ to $5$, a key stays only if $k\\bmod4=k\\bmod5$, which holds for $20\\%$ of keys, so **$80\\%$ of the keys move**. With a consistent-hash ring, adding the fifth server takes over roughly $\\frac15=20\\%$ of the keys, all from neighbors, and nothing else moves: four times less movement.",
        "**The LSM write path.** A write is appended to a **commit log** (sequential disk write, durability) and inserted into the in-memory **memtable**. When the memtable is full, it is written as an immutable sorted **SSTable**. Reads check the memtable and then SSTables from newest to oldest; **compaction** merges SSTables, dropping overwritten and deleted entries. Appending sequentially is much faster than the random in-place updates of a B-tree, so LSM trees suit write-heavy workloads, at the cost of **read amplification** (more files to check) and **write amplification** (data is rewritten during compactions).",
        "**Bloom filter arithmetic.** A Bloom filter of $m$ bits with $k$ hash functions holding $n$ keys has a false-positive probability $p\\approx\\left(1-e^{-kn/m}\\right)^k$ (it never gives false negatives). With $m=10n$ (ten bits per key) and $k=7$: $p=(1-e^{-0.7})^7\\approx0.0082$, under $1\\%$. So the database checks the filter first and skips about $99\\%$ of the unnecessary SSTable reads, using only $10$ bits per key. The optimal $k$ is $\\frac mn\\ln2=6.9$.",
        "**A document model.** A blog post stored as one document:\n" + block("json", "{", "  \"_id\": 101,", "  \"title\": \"Why indexes matter\",", "  \"author\": {\"id\": 7, \"name\": \"Ana\"},", "  \"tags\": [\"databases\", \"performance\"],", "  \"comments\": [{\"user\": \"Ben\", \"text\": \"Great post!\"}]", "}") + "One read returns the post with its author name, tags and comments; a relational design would join $4$ tables. The cost is duplication: the author's name is copied into every post, so renaming an author means updating many documents (the anomaly that normalization avoids).",
      ],
      example: [
        "**A shopping cart.** A key-value store with the key `cart:42` and the cart as the value is read and written in $1$ ms, scales by adding servers, and tolerates a brief inconsistency; the checkout itself uses a transactional database.",
        "**Time-series metrics.** A wide-column store keyed by (sensor, day) with one column per timestamp absorbs millions of writes per second and reads a day's data in one range.",
        "**A social graph.** \"Friends of friends who like jazz\" is a short traversal in a graph database but a costly multi-way self-join in a relational one.",
      ],
      mistakes: [
        "Choosing NoSQL because it is fashionable, when a single relational database would serve the workload with stronger guarantees.",
        "Treating \"eventual consistency\" as if reads were always correct; applications must tolerate stale or conflicting data.",
        "Picking a partition key with skewed values (such as a country or date), creating a **hot shard**.",
        "Misreading CAP as \"pick any two\" at all times; it concerns behavior during a network partition.",
        "Modeling data without knowing the queries; a document design that suits one query pattern may be very awkward for another.",
        "Ignoring that denormalized copies must be kept in sync by the application.",
      ],
      formulas: [
        "quorum: $R+W>N$ gives overlap and strong consistency",
        "mod hashing: $n\\to n+1$ moves about $\\frac{n}{n+1}$ of the keys; consistent hashing about $\\frac{1}{n+1}$",
        "Bloom filter: $p\\approx(1-e^{-kn/m})^k$; optimal $k=\\frac mn\\ln2$",
        "LSM: write to log and memtable, flush to SSTables, compact",
        "CAP: during a partition choose consistency or availability",
      ],
      deep: {
        intro: [
          "**Dynamo-style systems.** Amazon's Dynamo (and Cassandra, Riak) combine consistent hashing, replication to the next $N$ servers on the ring, tunable quorums, **hinted handoff** (another node holds writes for a down replica) and **anti-entropy** with Merkle trees (hash trees that quickly find the differing parts of two replicas).",
          "**NewSQL and global consistency.** Google Spanner offers strongly consistent distributed transactions across continents by combining Paxos replication with synchronized clocks (TrueTime), which bound clock uncertainty so that commit timestamps are ordered. It shows that the CAP trade-off can be softened with engineering, at the cost of latency.",
          "**PACELC.** An extension of CAP: **if** there is a **P**artition, choose between **A**vailability and **C**onsistency; **E**lse (normal operation), choose between **L**atency and **C**onsistency. It explains why even healthy systems trade consistency for speed.",
        ],
        key: [
          "**Merkle tree:** compare hashes top-down to find differing data.",
          "**Spanner:** synchronized clocks give global ordering.",
          "**PACELC:** latency versus consistency even without partitions.",
        ],
        example: [
          "**Merkle tree.** Two replicas of $10^6$ keys compare root hashes; if they differ, they descend only into the differing subtrees, finding one stale key in about $\\log_2 10^6\\approx20$ comparisons.",
          "**Hinted handoff.** Replica $C$ is down; the write goes to $A$, $B$ and a temporary node $D$ that stores a \"hint\" and forwards it when $C$ returns.",
          "**Latency versus consistency.** A read from the nearest replica takes $5$ ms but may be stale; a read confirmed by a majority across regions takes $80$ ms but is current.",
        ],
        mistakes: [
          "Assuming clock synchronization is free; without bounded uncertainty, timestamps cannot order events globally.",
          "Using last-write-wins without thinking about clock skew, which can discard the newer write.",
          "Skipping repair processes; replicas diverge silently without anti-entropy.",
        ],
        formulas: [
          "Merkle tree: find a difference in $O(\\log n)$ comparisons",
          "PACELC: P $\\to$ A or C; else L or C",
          "hinted handoff: a temporary node stores writes for a down replica",
        ],
      },
      quiz: [
        mc("Basics", "NoSQL databases typically trade some relational features for", "scalability and availability", ["slower queries", "joins everywhere", "fixed schemas"], "They spread data over many machines."),
        mc("Basics", "In a key-value store, data is accessed by", "a key", ["a SQL join", "a foreign key", "a schema"], "Like a giant dictionary."),
        mc("Key ideas", "The CAP theorem says that during a network partition a system must choose between", "consistency and availability", ["speed and size", "security and privacy", "reads and writes"], "Partitions cannot be avoided."),
        mc("Key ideas", "With $N$ replicas, reads see the latest write when", "$R+W>N$", ["$R+W<N$", "$R=W=1$", "$N=1$ only"], "The read and write sets overlap."),
        mc("Worked examples", "With $N=3$, $W=2$, $R=2$, how many replicas do the read and write sets share at minimum?", "$1$", ["$0$", "$2$", "$3$"], "$2+2-3$."),
        mc("Worked examples", "Going from $4$ to $5$ servers with modulo hashing moves about", "$80\\%$ of the keys", ["$20\\%$", "$5\\%$", "none"], "A key stays only if $k\\bmod4=k\\bmod5$."),
        mc("Worked examples", "A Bloom filter with $10$ bits per key and $7$ hashes has a false-positive rate of about", "$0.8\\%$", ["$50\\%$", "$10\\%$", "$0\\%$"], "$(1-e^{-0.7})^7$.", true),
        mc("Theory and proofs", "A CP system during a partition", "refuses some requests to stay consistent", ["answers with possibly stale data", "ignores partitions", "loses data silently"], "It sacrifices availability."),
        mc("Theory and proofs", "LSM trees make writes fast because", "writes are sequential appends to a log and memtable", ["they update disk pages in place", "they skip durability", "they avoid sorting"], "Compaction merges files later."),
        mc("Theory and proofs", "Consistent hashing is preferred because", "adding a server moves only about $1/n$ of the keys", ["it needs no hash function", "it avoids replication", "it sorts the keys"], "The ring limits movement.", true),
        mc("Common mistakes", "Partitioning data by country when most users are in one country creates", "a hot shard", ["an even load", "a better index", "stronger consistency"], "Choose a partition key with many values."),
        mc("Common mistakes", "\"Eventually consistent\" means", "replicas converge if writes stop, but reads may be stale meanwhile", ["reads are always current", "writes are lost", "the database is offline"], "Applications must tolerate staleness."),
        mc("Common mistakes", "Last-write-wins conflict resolution can", "discard a legitimate write", ["merge all writes", "detect conflicts", "guarantee consistency"], "Clock skew can pick the wrong one.", true),
        mc("Quick reference", "In a document store, related data is usually", "embedded in one document", ["split across many normalized tables", "never stored", "stored only in indexes"], "Avoids cross-shard joins."),
        mc("Quick reference", "A Bloom filter can give", "false positives but no false negatives", ["false negatives only", "both kinds equally", "neither"], "It says \"maybe present\" or \"definitely absent\"."),
      ],
    },
  );

  // ---------------------------------------------------------------- diagrams
  // Normalization: one wide table split into three along the functional dependencies.
  const splitTables = (() => {
    const table = (x, y, w, title, cols, cls) => rect(x, y, w, 24, cls, 4) + text(x + w / 2, y + 17, title, label("fg-ta", "middle", 12)) + cols.map((s, i) => rect(x, y + 28 + i * 20, w, 20, "fg-box", 2) + text(x + 8, y + 42 + i * 20, s, label("fg-t", "start", 11))).join("");
    return FG.svg(
      table(10, 24, 150, "Enrollment (one big table)", ["StudentID", "CourseID", "StudentName", "CourseTitle", "Instructor", "Grade"], "fg-fill-b") +
      arrow(168, 90, 216, 90, "fg-ink") + text(192, 82, "split by", label("fg-tm", "middle", 10)) + text(192, 108, "FDs", label("fg-tm", "middle", 10)) +
      table(224, 14, 120, "Student", ["StudentID (key)", "StudentName"], "fg-fill-a") +
      table(224, 100, 120, "Course", ["CourseID (key)", "CourseTitle", "Instructor"], "fg-fill-c") +
      table(356, 56, 118, "Enrollment", ["StudentID", "CourseID", "Grade"], "fg-fill-d") +
      text(240, 226, "each fact is stored once: the name once per student, the title once per course", label("fg-tm", "middle", 11)) +
      text(240, 246, "joining the three tables on StudentID and CourseID rebuilds the original", label("fg-ta", "middle", 11)),
      "A single wide Enrollment table with student, course and grade columns split into three tables, Student, Course and Enrollment, following the functional dependencies", { w: 480, h: 256 });
  })();
  // Closure computation for {A, D} with A->B, B->C, CD->E.
  const closureSteps = (() => {
    const steps = [["start", "{A, D}"], ["A → B applies", "{A, B, D}"], ["B → C applies", "{A, B, C, D}"], ["C, D ⊆ set, CD → E applies", "{A, B, C, D, E}"]];
    let inner = text(240, 16, "FDs:  A → B,   B → C,   CD → E      closure of {A, D}", label("fg-ta", "middle", 13));
    steps.forEach(([rule, set], i) => {
      const y = 30 + i * 40;
      inner += rect(20, y, 200, 30, "fg-fill-a", 5) + text(120, y + 20, rule, label("fg-t", "middle", 11)) + arrow(222, y + 15, 250, y + 15, "fg-ink") + rect(252, y, 200, 30, i === 3 ? "fg-fill-c" : "fg-fill-b", 5) + text(352, y + 20, set, label("fg-ta", "middle", 13));
    });
    inner += text(240, 206, "the closure is every attribute, so AD is a superkey (and a candidate key)", label("fg-tm", "middle", 11));
    return FG.svg(inner, "Four steps computing the closure of A and D: add B by A determines B, add C by B determines C, add E by C and D determine E, reaching all five attributes", { w: 480, h: 220 });
  })();
  FIGURES["database-normalization-functional-dependencies"] = [
    { section: "Key ideas", caption: "Splitting along the dependencies stores each fact once.", svg: splitTables },
    { section: "Worked examples", caption: "Closure: keep adding what the known attributes determine, until nothing new appears.", svg: closureSteps },
  ];

  // The write-ahead log protocol around a transfer, with the possible crash points.
  const walTimeline = (() => {
    const steps = [["BEGIN", "fg-fill-d"], ["log: A 500 → 400", "fg-fill-a"], ["log: B 200 → 300", "fg-fill-a"], ["log: COMMIT, flush to disk", "fg-fill-c"], ["data pages written later", "fg-fill-b"]];
    let inner = text(20, 16, "transfer of 100 from A to B", label("fg-ta", "start", 13));
    steps.forEach(([name, cls], i) => { inner += rect(20, 28 + i * 34, 210, 26, cls, 5) + text(125, 46 + i * 34, name, label("fg-ta", "middle", 11)); if (i < 4) inner += arrow(125, 54 + i * 34, 125, 62 + i * 34, "fg-ink"); });
    inner += text(250, 62, "crash before COMMIT is on disk:", label("fg-tb", "start", 11)) + text(250, 78, "recovery undoes the debit", label("fg-t", "start", 11)) + text(250, 92, "(atomicity)", label("fg-tm", "start", 10));
    inner += text(250, 130, "crash after COMMIT is on disk:", label("fg-tc", "start", 11)) + text(250, 146, "recovery redoes from the log,", label("fg-t", "start", 11)) + text(250, 160, "even if data pages were lost", label("fg-t", "start", 11)) + text(250, 174, "(durability)", label("fg-tm", "start", 10));
    return FG.svg(inner, "The write ahead log steps of a bank transfer: begin, log the debit, log the credit, log the commit and flush, write data pages later; a crash before the commit reaches disk is undone, and a crash after it is redone", { w: 480, h: 206 });
  })();
  // Anomalies prevented by each SQL isolation level.
  const isolationMatrix = (() => {
    const levels = ["read uncommitted", "read committed", "repeatable read", "serializable"];
    const anomalies = ["dirty read", "non-repeatable read", "phantom"];
    const allowed = [[1, 1, 1], [0, 1, 1], [0, 0, 1], [0, 0, 0]];
    let inner = text(20, 18, "anomalies each isolation level can allow (SQL standard)", label("fg-ta", "start", 12));
    anomalies.forEach((a, c) => { inner += text(190 + c * 92 + 44, 44, a, label("fg-tb", "middle", 10)); });
    levels.forEach((l, r) => {
      const y = 54 + r * 38;
      inner += text(20, y + 22, l, label("fg-t", "start", 12));
      anomalies.forEach((a, c) => { inner += rect(190 + c * 92, y, 88, 30, allowed[r][c] ? "fg-fill-b" : "fg-fill-c", 4) + text(190 + c * 92 + 44, y + 20, allowed[r][c] ? "possible" : "prevented", label("fg-ta", "middle", 11)); });
    });
    inner += text(240, 222, "stronger levels prevent more anomalies but allow less concurrency", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A grid of four isolation levels against three anomalies: read uncommitted allows dirty reads, non-repeatable reads and phantoms; read committed prevents dirty reads; repeatable read also prevents non-repeatable reads; serializable prevents all three", { w: 480, h: 236 });
  })();
  FIGURES["transactions-acid-isolation-concurrency-control"] = [
    { section: "Key ideas", caption: "Write-ahead logging: the log reaches disk first, so a crash can always be repaired.", svg: walTimeline },
    { section: "Worked examples", caption: "Each stronger level rules out one more anomaly.", svg: isolationMatrix },
  ];

  // A B+ tree lookup path of three levels.
  const bPlusPath = (() => {
    const nodeBox = (x, y, w, txt, cls) => rect(x, y, w, 28, cls, 4) + text(x + w / 2, y + 19, txt, label("fg-ta", "middle", 11));
    return FG.svg(
      nodeBox(170, 14, 140, "root: 399 keys", "fg-fill-b") +
      line(240, 42, 110, 70, "fg-ink") + line(240, 42, 240, 70, "fg-ink") + line(240, 42, 370, 70, "fg-ink") +
      nodeBox(60, 70, 100, "internal", "fg-fill-a") + nodeBox(180, 70, 120, "internal (visited)", "fg-fill-b") + nodeBox(320, 70, 100, "internal", "fg-fill-a") +
      line(240, 98, 110, 128, "fg-ink") + line(240, 98, 240, 128, "fg-ink") + line(240, 98, 370, 128, "fg-ink") +
      nodeBox(60, 128, 100, "leaf", "fg-fill-a") + nodeBox(190, 128, 100, "leaf (found)", "fg-fill-b") + nodeBox(320, 128, 100, "leaf", "fg-fill-a") +
      arrow(160, 142, 188, 142, "fg-ink") + arrow(290, 142, 318, 142, "fg-ink") +
      line(240, 156, 240, 176, "fg-ink") + arrow(240, 176, 240, 188, "fg-ink") + rect(170, 188, 140, 24, "fg-fill-c", 4) + text(240, 204, "table row (data page)", label("fg-ta", "middle", 11)) +
      text(330, 196, "leaves are linked:", label("fg-tm", "start", 10)) + text(330, 210, "range scans follow", label("fg-tm", "start", 10)) +
      text(20, 30, "3 index pages", label("fg-tb", "start", 11)) + text(20, 44, "+ 1 data page", label("fg-tb", "start", 11)),
      "A B plus tree lookup that visits the root, one internal node and one leaf, then reads the table row; the leaves are linked in order for range scans", { w: 480, h: 226 });
  })();
  // Scan versus index cost against the number of rows returned (log-log).
  const crossover = (() => {
    const c = chart({ x: [0, 7], y: [-2, 4], pad: { l: 56, r: 16, t: 30, b: 44 } });
    const scan = Math.log10(5.46);
    return c.wrap(c.axes({ xlabel: "rows returned (log₁₀)", ylabel: "time in seconds (log₁₀)", origin: false, xticks: [[0, "1"], [2, "100"], [4, "10⁴"], [6, "10⁶"]], yticks: [[-2, "0.01"], [0, "1"], [2, "100"], [4, "10⁴"]] }) +
      c.line(0, scan, 7, scan, "fg-b") + c.curve((x) => x - 2, "fg-a", { from: 0, to: 6 }) +
      c.point(Math.log10(546), scan, "fg-dot", 5) +
      c.text(0.2, scan + 0.45, "full scan: about 5.5 s, whatever the result size", label("fg-tb", "start", 10)) + c.text(3.3, -1.1, "index: 10 ms per row fetched", label("fg-ta", "start", 10)) +
      c.text(2.9, scan - 0.55, "crossover ≈ 550 rows", label("fg-t", "start", 10)),
      "A log log chart of query time against rows returned: a full table scan stays at about five and a half seconds while an index costs ten milliseconds per row, so they cross at about 550 rows, or 0.005 percent of a ten million row table");
  })();
  FIGURES["database-indexes-query-plans-joins"] = [
    { section: "Key ideas", caption: "A lookup reads one page per level, then the row: about 4 page reads for 10 million rows.", svg: bPlusPath },
    { section: "Worked examples", caption: "An index wins only while few rows are returned; beyond about 550 rows a scan is faster on a hard disk.", svg: crossover },
  ];

  // Consistent hashing ring with servers and keys.
  const hashRing = (() => {
    const cx = 120, cy = 118, r = 82;
    const pt = (deg) => [cx + r * Math.cos((deg - 90) * Math.PI / 180), cy + r * Math.sin((deg - 90) * Math.PI / 180)];
    const servers = [[10, "S1", "fg-fill-a"], [100, "S2", "fg-fill-b"], [190, "S3", "fg-fill-c"], [280, "S4", "fg-fill-d"]];
    const keys = [[40, "k1"], [70, "k2"], [140, "k3"], [230, "k4"], [310, "k5"]];
    let inner = circle(cx, cy, r, "fg-grid");
    servers.forEach(([deg, name, cls]) => { const [x, y] = pt(deg); inner += circle(x, y, 15, cls) + text(x, y + 4, name, label("fg-ta", "middle", 11)); });
    keys.forEach(([deg, name]) => { const [x, y] = pt(deg); inner += circle(x, y, 5, "fg-solid-a") + text(x + (x > cx ? 9 : -9), y + 4, name, label("fg-tm", x > cx ? "start" : "end", 10)); });
    inner += text(262, 40, "a key belongs to the", label("fg-t", "start", 11)) + text(262, 56, "next server clockwise", label("fg-t", "start", 11));
    inner += text(262, 96, "add S5 between S2 and S3:", label("fg-tb", "start", 11)) + text(262, 112, "only the keys just before", label("fg-t", "start", 11)) + text(262, 128, "it move (about 1/5)", label("fg-t", "start", 11));
    inner += text(262, 160, "modulo hashing would move", label("fg-t", "start", 11)) + text(262, 176, "80% of the keys", label("fg-tb", "start", 11));
    return FG.svg(inner, "A ring with four servers and five keys: each key is stored on the next server clockwise; adding a server moves only the keys between it and its predecessor, about one fifth, whereas modulo hashing would move eighty percent", { w: 480, h: 232 });
  })();
  // A quorum: three replicas, write to two, read from two, always overlapping.
  const quorumDiagram = (() => {
    const replica = (x, name, state, cls) => rect(x, 70, 100, 50, cls, 8) + text(x + 50, 92, name, label("fg-ta", "middle", 13)) + text(x + 50, 110, state, label("fg-t", "middle", 11));
    return FG.svg(
      text(240, 18, "N = 3 replicas, write quorum W = 2, read quorum R = 2", label("fg-ta", "middle", 13)) +
      replica(40, "replica 1", "value v2", "fg-fill-c") + replica(190, "replica 2", "value v2", "fg-fill-c") + replica(340, "replica 3", "value v1 (stale)", "fg-fill-b") +
      line(90, 62, 290, 62, "fg-a") + text(190, 52, "write acknowledged by 1 and 2", label("fg-ta", "middle", 10)) +
      line(240, 128, 390, 128, "fg-b") + text(320, 146, "read from 2 and 3", label("fg-tb", "middle", 10)) +
      text(240, 176, "replica 2 is in both sets, so the read sees v2 (the newest version)", label("fg-tc", "middle", 11)) +
      text(240, 198, "overlap guaranteed because R + W = 4 > N = 3", label("fg-tm", "middle", 11)),
      "Three replicas where a write reaches replicas one and two and a read contacts replicas two and three; replica two is in both sets, so the read returns the latest value even though replica three is stale", { w: 480, h: 212 });
  })();
  FIGURES["nosql-databases-cap-theorem-consistency-sharding"] = [
    { section: "Key ideas", caption: "Consistent hashing: adding a server takes over only a neighbor's keys.", svg: hashRing },
    { section: "Worked examples", caption: "When R + W > N, every read set overlaps every write set, so reads see the latest write.", svg: quorumDiagram },
  ];
})();
