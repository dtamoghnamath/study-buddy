// Built-in topics (Computer Science, undergraduate, batch 5: computer systems): concurrency and
// locks, file systems, assembly and machine code.
(() => {
  const { text, line, arrow, rect, circle } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });
  const python = (...lines) => "```python\n" + lines.join("\n") + "\n```";
  const plain = (...lines) => "```text\n" + lines.join("\n") + "\n```";

  TOPICS.push(
    {
      id: "concurrency-threads-locks-deadlock",
      subject: "Computer Science",
      stage: "Undergraduate",
      title: "Concurrency: Threads, Locks, Semaphores and Deadlock",
      keywords: ["concurrency and threads", "race condition and critical section", "mutex lock and mutual exclusion", "semaphore producer consumer problem", "deadlock and the four coffman conditions", "dining philosophers problem", "lock ordering to prevent deadlock", "peterson's algorithm", "compare and swap atomic operations", "banker's algorithm safe state", "what is a race condition", "what is a deadlock", "what is a mutex", "what is a semaphore", "what is a thread", "how do locks work", "what is a critical section"],
      intro: [
        "A **thread** is a sequence of instructions that the operating system can schedule; threads of one process share the same memory. Using several threads lets a program overlap waiting with computing and use several cores, but sharing memory brings a new class of bugs: the result can depend on the **timing** of the threads.",
        "A **race condition** occurs when the outcome depends on the order in which threads interleave their operations on shared data. A **critical section** is a piece of code that must not be executed by more than one thread at a time; enforcing that is **mutual exclusion**. Tools for it include **locks** (mutexes), **semaphores** and **condition variables**.",
        "Locks create their own danger. If threads wait for each other in a cycle, none can proceed: **deadlock**. Writing correct concurrent code means reasoning about all possible interleavings, which is why it is among the hardest parts of programming.",
      ],
      key: [
        "**Race condition:** an increment such as `count += 1` is really three steps (load, add, store), and two threads can interleave them so that one update is lost.",
        "**Requirements for mutual exclusion:** **safety** (at most one thread in the critical section), **progress** (if no one is inside, a waiting thread eventually enters) and **bounded waiting** (no thread waits forever while others repeatedly enter).",
        "**Mutex (lock):** `acquire` before and `release` after the critical section. **Atomic hardware instructions** such as **test-and-set** and **compare-and-swap** (CAS) make the lock itself safe.",
        "**Semaphore:** an integer with two atomic operations: `wait` (decrement, blocking if it would go below zero) and `signal` (increment, waking a waiter). A semaphore initialized to $1$ acts as a lock; counting semaphores track resources.",
        "**Deadlock** needs all four **Coffman conditions**: mutual exclusion, hold and wait, no preemption and circular wait. Breaking any one prevents it; the usual method is a global **lock ordering**.",
        "**Classic problems:** producer-consumer (bounded buffer), readers-writers and dining philosophers.",
      ],
      theory: [
        "**Why interleavings explode.** Two threads of $m$ and $n$ instructions can interleave in $\\binom{m+n}{m}$ ways. Even tiny programs have too many to test, and a bug may appear once in a million runs. Correctness must be argued, not just tested, using invariants and well-known patterns.",
        "**Locks versus lock-free.** A lock serializes access and can block other threads (and risks deadlock or priority inversion). **Lock-free** structures use CAS in a retry loop, so some thread always makes progress, but they are hard to design and to prove correct.",
        "**Memory visibility.** Modern processors and compilers reorder operations, and each core caches data. A write by one thread may not be visible to another unless there is a synchronization operation (a lock, an atomic or a memory barrier) that creates a **happens-before** relation. Synchronization provides ordering as well as exclusion.",
        "**Handling deadlock.** **Prevention** breaks one of the four conditions (for example by ordering locks). **Avoidance** (the **banker's algorithm**) grants a request only if the system stays in a **safe state**. **Detection** looks for cycles in the resource-allocation graph and then recovers by killing or rolling back a process. Most systems prevent it by design and otherwise ignore it.",
      ],
      proofs: [
        "**Counting the bad interleavings.** Each of two threads runs `load`, `add`, `store` on a shared counter starting at $0$. There are $\\binom63=20$ interleavings. Simulating all of them gives the final value $2$ in only $2$ (the two fully serial orders) and $1$ in the other $18$: a lost update. One bad interleaving: T1 loads $0$; T2 loads $0$; T1 adds, giving $1$; T1 stores $1$; T2 adds to its stale copy, giving $1$; T2 stores $1$.",
        "**Fixing it with a lock.**\n" + python("import threading", "", "count = 0", "lock = threading.Lock()", "", "def work():", "    global count", "    for _ in range(100000):", "        with lock:          # critical section", "            count += 1", "", "threads = [threading.Thread(target=work) for _ in range(2)]", "for t in threads: t.start()", "for t in threads: t.join()", "print(count)") + "With the lock, the load-add-store of each thread runs without interruption by the other, so the output is always `200000`. (CPython's global interpreter lock does not make `count += 1` atomic; a thread switch can happen between its bytecodes.)",
        "**Peterson's algorithm gives mutual exclusion.** For two threads $0$ and $1$, with `flag[i]` meaning \"thread $i$ wants in\" and `turn` naming who must yield: thread $i$ sets `flag[i] = True`, sets `turn = 1 - i`, and waits while `flag[1-i]` is true and `turn == 1-i`. Suppose both were in the critical section, so both flags are true. Let $A$ be the thread that wrote `turn` **last** (and $B$ the other). That write set `turn` to $B$'s number, and nothing wrote it afterwards before $A$'s check, so when $A$ tested the condition it saw `flag[B]` true and `turn == B`, and had to wait. $A$ could proceed only after `flag[B]` became false, that is, after $B$ left the critical section. So the two cannot be inside together. (On modern hardware it also needs memory barriers.)",
        "**Deadlock with two locks.** Thread $T_1$ locks $A$ then $B$; thread $T_2$ locks $B$ then $A$. If $T_1$ takes $A$ and $T_2$ takes $B$, then $T_1$ waits for $B$ and $T_2$ waits for $A$: a cycle in the resource-allocation graph, and all four Coffman conditions hold. **Lock ordering** fixes it: if every thread acquires locks in a fixed global order ($A$ before $B$), a cycle is impossible, because a cycle would need some thread to hold a later lock while waiting for an earlier one.",
        "**Producer-consumer with semaphores.** A bounded buffer of size $N$ uses three semaphores: `empty` $=N$ (free slots), `full` $=0$ (filled slots) and `mutex` $=1$.\n" + plain("producer:  wait(empty); wait(mutex); add item; signal(mutex); signal(full)", "consumer:  wait(full);  wait(mutex); remove item; signal(mutex); signal(empty)") + "The producer blocks when the buffer is full (`empty` is $0$), the consumer when it is empty (`full` is $0$), and `mutex` protects the buffer's internal structure. Swapping the order of the two `wait`s in the producer can deadlock: it could hold `mutex` while waiting for `empty` that only a consumer (who needs `mutex`) can signal.",
        "**The banker's algorithm.** Take $12$ units of a resource and three processes with (allocated, maximum): $P_0(5,10)$, $P_1(2,4)$, $P_2(2,9)$, so $3$ units are free. The remaining needs are $5,2,7$. The system is **safe** because the order $P_1,P_0,P_2$ works: $P_1$ needs $2\\leq3$, finishes and returns $2$ (available $5$); $P_0$ needs $5\\leq5$, finishes (available $10$); $P_2$ needs $7\\leq10$. If $P_2$ were granted one more unit (available $2$), only $P_1$ could finish, then $P_0$ still needs $5>4$: the state is **unsafe**, so the request is delayed.",
        "**Dining philosophers.** Five philosophers share five forks; each needs both neighbors' forks to eat. If every philosopher picks up the left fork at the same time, each holds one fork and waits for the right one: deadlock. Fixes: number the forks and always pick up the lower-numbered fork first (breaking circular wait; one philosopher then reaches for the right fork first), or allow at most four philosophers to sit at once (then some philosopher always has both forks available).",
      ],
      example: [
        "**A bank transfer.** Moving money between two accounts locks both. If one thread transfers $A\\to B$ and another $B\\to A$ and each locks its source first, they deadlock; locking accounts in order of account number avoids it.",
        "**A web server.** A thread pool takes requests from a shared queue; the queue is a bounded buffer guarded by a mutex and condition variables, so idle workers sleep instead of spinning.",
        "**A shared counter.** Statistics counters updated by many threads use an **atomic increment** (a single hardware instruction) instead of a lock, which is faster.",
      ],
      mistakes: [
        "Assuming `count += 1` is atomic because it is one line of code.",
        "Locking too little (races) or too much (a single global lock that removes the parallelism).",
        "Acquiring locks in different orders in different places, which risks deadlock.",
        "Holding a lock while doing slow work (such as input or output), blocking all other threads.",
        "Testing concurrent code by running it a few times; races may show only rarely.",
        "Forgetting to release a lock on every path, including error paths; use `with` or `try/finally`.",
      ],
      formulas: [
        "interleavings of two threads: $\\binom{m+n}{m}$",
        "mutual exclusion: safety, progress, bounded waiting",
        "Coffman: mutual exclusion, hold and wait, no preemption, circular wait",
        "bounded buffer: `empty` $=N$, `full` $=0$, `mutex` $=1$",
        "safe state: some order lets every process finish",
      ],
      deep: {
        intro: [
          "**Compare-and-swap.** `CAS(address, expected, new)` atomically sets the location to `new` only if it still holds `expected`, and reports success. A lock-free counter reads the value, computes the new value and retries the CAS until it succeeds; a failure means another thread got there first. The **ABA problem** arises when a value changes from $A$ to $B$ and back to $A$, fooling the CAS.",
          "**Condition variables and monitors.** A condition variable lets a thread sleep until a condition holds (such as \"the queue is not empty\"), releasing the associated lock while it waits. A **monitor** bundles data, the lock and condition variables into one abstraction, as in Java's `synchronized` methods.",
          "**Higher-level models.** **Software transactional memory** runs critical sections as transactions that are retried on conflict; **message passing** (actors, channels) avoids shared memory altogether; **futures** and **async** code structure concurrency without explicit locks.",
        ],
        key: [
          "**CAS retry loop:** lock-free updates; beware the ABA problem.",
          "**Condition variable:** wait for a condition without spinning.",
          "**Message passing:** share nothing, communicate by sending.",
        ],
        example: [
          "**Lock-free increment.** Read $v=5$; compute $6$; `CAS(address, 5, 6)` succeeds only if no other thread changed the value meanwhile; otherwise reread and retry.",
          "**ABA.** A stack's top pointer goes from node $X$ to $Y$ and back to $X$ while a thread is paused; its CAS on $X$ succeeds although the stack changed beneath it.",
          "**Channels.** In Go, producers send on a channel and consumers receive from it; the channel handles the synchronization.",
        ],
        mistakes: [
          "Using `if` instead of `while` when waiting on a condition variable (spurious wakeups and changed conditions).",
          "Assuming lock-free code is always faster; contention on a single variable can be worse than locking.",
          "Mixing lock-free and locked access to the same data.",
        ],
        formulas: [
          "`CAS(addr, expected, new)`: atomic, succeeds only if `*addr == expected`",
          "wait on a condition inside a `while` loop",
          "ABA: value returns to its old value while changed in between",
        ],
      },
      quiz: [
        mc("Basics", "A race condition means the result depends on", "the timing of threads' operations on shared data", ["the number of cores", "the size of memory", "the compiler version"], "Interleavings matter."),
        mc("Basics", "A mutex ensures that", "only one thread is in the critical section at a time", ["threads run in parallel", "the CPU is faster", "memory is shared"], "Mutual exclusion."),
        mc("Key ideas", "`count += 1` is not atomic because it is really", "a load, an add and a store", ["a single instruction always", "a system call", "a compiler feature"], "Threads can interleave between them."),
        mc("Key ideas", "Which is NOT one of the four Coffman conditions?", "starvation", ["hold and wait", "circular wait", "no preemption"], "Starvation is a different problem."),
        mc("Worked examples", "Two threads each do load, add, store. Of the $20$ interleavings, how many give the correct total?", "$2$", ["$20$", "$18$", "$10$"], "Only the two serial orders."),
        mc("Worked examples", "Which locking order prevents deadlock between two locks $A$ and $B$?", "every thread takes $A$ before $B$", ["each thread takes its favorite first", "take $B$ then $A$ only sometimes", "never unlock"], "A global order forbids cycles."),
        mc("Worked examples", "In the bounded-buffer solution, `empty` starts at", "$N$, the number of slots", ["$0$", "$1$", "$N-1$"], "All slots are free initially.", true),
        mc("Theory and proofs", "Deadlock prevention by lock ordering breaks the condition of", "circular wait", ["mutual exclusion", "no preemption", "hold and wait"], "A cycle would violate the order."),
        mc("Theory and proofs", "A state is safe if", "some order of execution lets every process finish", ["no process is running", "memory is empty", "all locks are free"], "The banker's algorithm checks this."),
        mc("Theory and proofs", "Peterson's algorithm works because the last thread to write `turn`", "yields to the other and waits", ["enters first", "sets all flags", "sleeps forever"], "That prevents both entering.", true),
        mc("Common mistakes", "Holding a lock during slow input/output", "blocks other threads that need the lock", ["speeds up the program", "prevents deadlock", "is required"], "Keep critical sections short."),
        mc("Common mistakes", "If code passes a few test runs, then", "races may still exist and appear only rarely", ["it is race-free", "it is deadlock-free", "it is lock-free"], "Testing cannot show absence."),
        mc("Common mistakes", "Swapping the `wait(empty)` and `wait(mutex)` in the producer can cause", "deadlock", ["faster runs", "a stack overflow", "a race on `empty`"], "It holds the mutex while blocking.", true),
        mc("Quick reference", "Compare-and-swap succeeds only if the location still holds", "the expected value", ["zero", "the new value", "a lock"], "Otherwise retry."),
        mc("Quick reference", "To wait on a condition variable you should use", "a `while` loop around the wait", ["an `if` around the wait", "no lock", "a busy loop with no lock"], "Conditions can change before wakeup."),
      ],
    },
    {
      id: "file-systems-inodes-journaling-raid",
      subject: "Computer Science",
      stage: "Undergraduate",
      title: "File Systems: Inodes, Journaling and RAID",
      keywords: ["file systems and inodes", "inode direct and indirect pointers", "file system journaling and crash consistency", "raid levels and parity", "hard link and symbolic link", "free space bitmap", "disk access time seek and rotational latency", "directory structure and file allocation", "copy on write file system", "ext4 and fat file systems", "what is an inode", "what is a file system", "how do file systems work", "what is journaling", "what is raid", "what is a hard link"],
      intro: [
        "A **file system** organizes the raw blocks of a storage device into named **files** and **directories**. It provides the abstraction of a tree of files with names, sizes and permissions, hiding the fact that the device is just a long array of fixed-size blocks.",
        "The file system must solve several problems at once: **mapping** a file's contents to blocks, **naming** (directories), **allocating** and freeing space, **caching** for speed and **surviving crashes** without corrupting its structures. Because a disk write may be interrupted by a power failure at any moment, crash consistency is a central design issue.",
        "Storage is also unreliable. **RAID** combines several disks to gain speed and tolerate the failure of one, using mirroring or parity.",
      ],
      key: [
        "**Inode:** a per-file structure holding the metadata (owner, permissions, size, timestamps, link count) and pointers to the file's data blocks. The file's **name** is not in the inode; it lives in a directory entry.",
        "**Directory:** a file whose content is a table of (name, inode number) pairs. A **path** is resolved one component at a time, reading a directory block per step.",
        "**Pointers in an inode:** typically $12$ **direct** pointers, one **single-indirect** (a block of pointers), one **double-indirect** and one **triple-indirect**. Small files need no extra blocks; huge files can be addressed.",
        "**Links:** a **hard link** is another directory entry for the same inode (the inode keeps a **link count**); a **symbolic link** is a small file containing a path.",
        "**Free space:** tracked by a **bitmap** (one bit per block) or a free list.",
        "**Journaling:** before changing the file system's structures, write the intended changes to a **log** (journal) and commit; after a crash, replay committed transactions. **Copy-on-write** file systems never overwrite in place.",
        "**RAID:** level $0$ stripes data (speed, no redundancy), level $1$ mirrors (survives one failure, half the capacity), level $5$ stripes with parity (survives one failure, loses one disk's capacity).",
      ],
      theory: [
        "**Allocation methods.** **Contiguous** allocation is fast to read but fragments. **Linked** allocation (each block points to the next, as in FAT) allows growth but makes random access slow. **Indexed** allocation (inodes) gives fast random access with a modest overhead and is used by Unix file systems such as ext4.",
        "**Why disks are slow at random access.** A hard disk must **seek** (move the head, about $9$ ms) and wait for the platter to rotate to the right sector (on average half a revolution). Reading sequentially avoids both after the first block. This is why file systems try to keep a file's blocks together and read ahead, and why SSDs, with no moving parts, handle random reads far better.",
        "**Crash consistency.** Creating a file updates several structures (the inode bitmap, the inode, the directory entry, the directory's inode). A crash in the middle can leave them inconsistent: an inode allocated but unreferenced, or a directory entry pointing to an unallocated inode. The old fix, **fsck**, scans the whole disk after a crash, which takes hours on a large disk; journaling reduces recovery to replaying the log.",
        "**Caching and the page cache.** The OS keeps recently used blocks in memory, so most reads never touch the disk, and delays writes (**write-back**) to batch them. That is fast but risky if power is lost, which is why programs call `fsync` when data must be durable.",
      ],
      proofs: [
        "**Maximum file size with inode pointers.** Take $4$ KB blocks, $4$-byte block pointers and the layout of $12$ direct, $1$ single-, $1$ double- and $1$ triple-indirect pointers. An indirect block holds $\\frac{4096}{4}=1024$ pointers. Direct: $12\\times4\\text{ KB}=48$ KB. Single indirect: $1024\\times4\\text{ KB}=4$ MB. Double: $1024^2\\times4\\text{ KB}=4$ GB. Triple: $1024^3\\times4\\text{ KB}=4$ TB. The total is about $4$ TB (the $4$-byte pointer size, not the layout, usually limits it in practice).",
        "**Reading one byte of a big file.** To read a byte at offset $10$ GB, the file system walks the triple-indirect structure (the double-indirect range ends near $4$ GB): reading the triple-indirect block, then a double-indirect block, then a single-indirect block, then the data block: $4$ disk reads in the worst case if nothing is cached, but the upper-level blocks are almost always cached, so usually only the data block is read.",
        "**The free-space bitmap.** A $1$ TiB disk with $4$ KiB blocks has $\\frac{2^{40}}{2^{12}}=2^{28}=268{,}435{,}456$ blocks. One bit per block gives a bitmap of $2^{28}$ bits $=2^{25}$ bytes $=32$ MiB, a tiny fraction ($0.003\\%$) of the disk.",
        "**Hard disk access time.** A $7200$ RPM disk rotates once in $\\frac{60}{7200}=8.33$ ms, so the average rotational latency is $4.17$ ms. With a $9$ ms average seek, a random $4$ KB read takes about $9+4.17=13.2$ ms, so the disk completes about $\\frac{1000}{13.2}=76$ random reads per second, a throughput of only $76\\times4\\text{ KB}=0.3$ MB/s. The same disk streams sequentially at about $150$ MB/s, around $500$ times faster. An SSD does random reads in roughly $0.1$ ms.",
        "**Why a crash is dangerous without a journal.** Appending a block to a file needs three writes: the data block, the inode (new size and pointer) and the block bitmap. If the system crashes after the inode update but before the data block is written, the file's inode points to a block with garbage. If it crashes after the bitmap but before the inode, the block is marked used but belongs to no file (a leak).",
        "**How journaling fixes it.** The file system first writes a **transaction** (the new inode, bitmap and data) to the journal, then writes a **commit** record, and only then **checkpoints**: writes the changes to their real locations. If the crash comes before the commit, the transaction is ignored and the old state remains intact; if after, recovery **replays** the transaction. Either way the update is all-or-nothing. The cost is that metadata is written twice; many systems journal only metadata and order the data writes first.",
        "**RAID $5$ parity.** With $4$ disks of $1$ TB, RAID $5$ stores data on $3$ and parity (the XOR of the data blocks of a stripe) spread across all, giving $3$ TB of usable space; RAID $1$ would give $2$ TB. For a stripe with data blocks $1010$, $0110$, $1100$, the parity is $1010\\oplus0110\\oplus1100=0000$. If the second disk fails, its block is rebuilt as $1010\\oplus1100\\oplus0000=0110$ ✓. Each small write needs the old data and old parity to update the parity (reading two blocks and writing two), the **small-write penalty**.",
      ],
      example: [
        "**Hard links versus symbolic links.** `ln a b` makes `b` a second name for the same inode, so the link count becomes $2$; deleting `a` leaves the data reachable through `b`. A symbolic link `b -> a` stores the path text, and breaks if `a` is deleted.",
        "**Photos on a laptop.** Copying thousands of small photos is slower than copying one large file of the same total size, because each file needs its own inode, directory entry and (on a hard disk) seeks.",
        "**Copy-on-write snapshots.** In ZFS, Btrfs or APFS, writing a file creates new blocks and a new tree of pointers; the old tree remains valid until it is freed, so a **snapshot** costs almost nothing and a crash can never leave a half-updated tree.",
      ],
      mistakes: [
        "Thinking the file name is stored in the file's inode. It is in the directory entry.",
        "Assuming a deleted file's data is erased. Deleting only drops a link and frees the blocks; the bytes remain until they are overwritten.",
        "Treating RAID as a backup. It protects against a disk failure, not against deletion, corruption or fire.",
        "Believing `write()` returning means the data is on disk. It is usually still in the cache until `fsync` or a later flush.",
        "Ignoring the difference between random and sequential access on hard disks.",
      ],
      formulas: [
        "pointers per indirect block $=\\frac{\\text{block size}}{\\text{pointer size}}$",
        "max file size $=(\\text{direct}+p+p^2+p^3)\\times\\text{block size}$",
        "bitmap size $=\\frac{\\text{disk size}}{\\text{block size}}$ bits",
        "random access $\\approx$ seek $+\\frac12$ rotation $+$ transfer",
        "RAID $5$ usable capacity $=(n-1)$ disks; parity $=$ XOR of the stripe",
      ],
      deep: {
        intro: [
          "**Log-structured and SSD-aware designs.** A **log-structured file system** writes all changes sequentially to a log, turning random writes into sequential ones, and uses a cleaner to reclaim space. SSDs have a similar internal design: a **flash translation layer** remaps writes to fresh pages because flash must be erased in large blocks before rewriting, and wear-leveling spreads the writes.",
          "**Extents and B-trees.** Modern file systems replace per-block pointers with **extents** (a start block and a length), so a large contiguous file needs one entry. XFS and Btrfs organize metadata in B-trees for fast lookups in huge directories.",
          "**Integrity and erasure codes.** Checksums on every block (as in ZFS) detect silent corruption, and the redundancy repairs it. Large storage systems replace RAID with **erasure codes** (such as Reed-Solomon) that tolerate several failures with less overhead than mirroring.",
        ],
        key: [
          "**Extent:** (start block, length) instead of one pointer per block.",
          "**Flash translation layer:** remaps writes because flash is erased in blocks.",
          "**Erasure code:** tolerate several failures with less overhead.",
        ],
        example: [
          "**Extent savings.** A $1$ GB contiguous file with $4$ KB blocks needs $262{,}144$ block pointers, but a single extent entry.",
          "**Erasure code overhead.** Splitting data into $10$ blocks plus $4$ parity blocks tolerates any $4$ failures at $1.4\\times$ storage, whereas $3$-way mirroring tolerates $2$ at $3\\times$.",
          "**Write amplification.** To rewrite $4$ KB on an SSD whose erase block is $256$ KB, the drive may have to move up to $256$ KB of other data, a write amplification of up to $64$.",
        ],
        mistakes: [
          "Believing an SSD can overwrite a page in place like a hard disk.",
          "Using RAID $5$ with very large disks without considering the long rebuild time and the risk of a second failure during it.",
          "Trusting a drive's reports of success without checksums to detect silent corruption.",
        ],
        formulas: [
          "extent $=(\\text{start},\\text{length})$",
          "erasure code $(k+m)$: tolerates $m$ failures, overhead $\\frac{k+m}{k}$",
          "write amplification $=\\frac{\\text{data written to flash}}{\\text{data written by the host}}$",
        ],
      },
      quiz: [
        mc("Basics", "An inode stores", "a file's metadata and pointers to its data blocks", ["the file's name", "the directory path", "the file's text only"], "The name is in the directory."),
        mc("Basics", "A directory is a file that contains", "name-to-inode-number entries", ["only text", "only block pointers", "a copy of every file"], "It maps names to inodes."),
        mc("Key ideas", "A hard link is", "another directory entry for the same inode", ["a copy of the file", "a file containing a path", "a deleted file"], "The link count goes up."),
        mc("Key ideas", "Journaling makes a multi-step update", "all-or-nothing after a crash", ["slower to recover", "unnecessary", "visible to users"], "Replay committed transactions."),
        mc("Worked examples", "With $4$ KB blocks and $4$-byte pointers, one indirect block holds", "$1024$ pointers", ["$4096$ pointers", "$12$ pointers", "$256$ pointers"], "$4096/4$."),
        mc("Worked examples", "A $7200$ RPM disk's average rotational latency is about", "$4.17$ ms", ["$8.33$ ms", "$1$ ms", "$12$ ms"], "Half of $8.33$ ms."),
        mc("Worked examples", "RAID $5$ on $4$ disks of $1$ TB gives usable capacity of", "$3$ TB", ["$4$ TB", "$2$ TB", "$1$ TB"], "One disk's worth goes to parity.", true),
        mc("Theory and proofs", "Without a journal, a crash during file creation can leave", "an inconsistent file system (for example an unreferenced inode)", ["no change", "extra free space only", "faster boots"], "Several structures are updated separately."),
        mc("Theory and proofs", "A random read on a hard disk is slow mainly because of", "seek time and rotational latency", ["CPU speed", "network delay", "the block size"], "Mechanical movement."),
        mc("Theory and proofs", "The RAID $5$ parity of blocks $1010$, $0110$, $1100$ is", "$0000$", ["$1111$", "$1010$", "$0110$"], "XOR of all three.", true),
        mc("Common mistakes", "The name of a file is stored in", "its directory entry", ["its inode", "its data blocks", "the bitmap"], "The inode has no name."),
        mc("Common mistakes", "RAID is not a backup because it", "does not protect against deletion or corruption", ["is too slow", "costs too much", "stores no data"], "A deleted file is deleted on all disks."),
        mc("Common mistakes", "When `write()` returns, the data is", "usually still in the cache until flushed", ["certainly on disk", "certainly lost", "encrypted"], "Use `fsync` for durability.", true),
        mc("Quick reference", "A symbolic link stores", "a path", ["an inode copy", "a parity block", "a bitmap"], "It breaks if the target is deleted."),
        mc("Quick reference", "Copy-on-write file systems never", "overwrite data in place", ["use directories", "store metadata", "use inodes"], "They write new blocks."),
      ],
    },
    {
      id: "assembly-machine-code-risc-v-instruction-encoding",
      subject: "Computer Science",
      stage: "Undergraduate",
      title: "Assembly and Machine Code: RISC-V Instructions and the Stack",
      keywords: ["assembly language and machine code", "risc v instruction encoding", "instruction set architecture", "registers and memory addressing", "little endian and big endian byte order", "function calls stack frame and calling convention", "risc versus cisc", "compiling a loop to assembly", "r type and i type instruction formats", "reading disassembly", "what is assembly language", "what is machine code", "what is endianness", "what is a stack frame", "how does assembly work", "what is risc v"],
      intro: [
        "A processor understands only **machine code**: numbers that encode simple operations such as \"add two registers\" or \"load a word from memory\". **Assembly language** is a human-readable notation for machine code, with one text instruction per machine instruction (`add x5, x6, x7`). An **assembler** translates it into the binary form. The set of instructions, registers and rules a processor implements is its **instruction set architecture** (ISA).",
        "Compilers translate high-level languages into assembly, and understanding the result helps with performance tuning, debugging, security (buffer overflows) and understanding what the language really costs. In this guide we use **RISC-V**, a clean modern ISA with a fixed $32$-bit instruction format, the same ideas as ARM (phones, Apple silicon) and, with more complexity, x86 (most PCs).",
        "Machine code has no variables, loops or types: only registers, memory addresses, arithmetic, comparisons and jumps. Every high-level construct becomes a pattern of these.",
      ],
      key: [
        "**Registers:** RISC-V has $32$ integer registers `x0`-`x31`, each $32$ or $64$ bits; `x0` is always $0$. Operands of arithmetic must be in registers; only `load` and `store` instructions access memory (a **load-store** architecture).",
        "**Formats:** every instruction is $32$ bits. **R-type** (register-register: `add`, `sub`) has fields funct7, rs2, rs1, funct3, rd, opcode (7, 5, 5, 3, 5, 7 bits). **I-type** (immediate, loads: `addi`, `lw`) has a $12$-bit immediate. Others: **S** (stores), **B** (branches), **U** and **J**.",
        "**Memory addressing:** memory is an array of bytes; a word is $4$ bytes at an address divisible by $4$. `lw x7, 8(x6)` loads the word at address (value of `x6`) $+8$.",
        "**Endianness:** a **little-endian** machine stores the least significant byte first at the lowest address (RISC-V, x86, most ARM); **big-endian** stores the most significant first. The value `0x12345678` is stored as the bytes `78 56 34 12`.",
        "**Control flow:** branches like `bge a, b, label` compare and jump; `j` jumps; **loops** and **ifs** are built from these.",
        "**Calls:** `jal` saves the return address in `ra` and jumps; `ret` jumps back. By the **calling convention** arguments go in `a0`-`a7`, the result in `a0`; the **stack** (growing toward lower addresses) holds saved registers and local variables in each call's **frame**.",
      ],
      theory: [
        "**RISC versus CISC.** RISC ISAs (RISC-V, ARM) have a small set of simple, fixed-length instructions that are easy to decode and pipeline. CISC ISAs (x86) have many complex, variable-length instructions ($1$ to $15$ bytes) that can do more per instruction but need more decoding hardware; modern x86 chips translate them internally into simple micro-operations.",
        "**Why fixed fields.** In RISC-V the register fields (rs1, rs2, rd) are in the same bit positions in every format, so the hardware can read the registers **while** it is still decoding the opcode. Design simplicity buys speed, a theme of the RISC philosophy.",
        "**Immediates and sign extension.** A $12$-bit immediate holds $-2048$ to $2047$ in two's complement and is **sign-extended** to the register width. Larger constants are built in two steps (`lui` loads the upper $20$ bits, `addi` adds the lower $12$).",
        "**The stack and security.** Local arrays live in the frame next to the saved return address. Writing past the end of an array can overwrite the return address, letting an attacker redirect execution (**stack buffer overflow**). Modern systems add canaries, non-executable stacks and randomization as defenses.",
      ],
      proofs: [
        "**Encoding an R-type instruction.** `add x5, x6, x7` means rd $=5$, rs1 $=6$, rs2 $=7$. The fields are funct7 $=0000000$, rs2 $=00111$, rs1 $=00110$, funct3 $=000$, rd $=00101$, opcode $=0110011$. Concatenated: `0000000 00111 00110 000 00101 0110011`, which is `0x007302B3`. Changing funct7 to `0100000` gives `sub x5, x6, x7`, encoded `0x407302B3`.",
        "**Encoding an I-type instruction.** `addi x5, x6, 10` has immediate $10=000000001010$, rs1 $=6$, funct3 $=000$, rd $=5$, opcode $=0010011$: `000000001010 00110 000 00101 0010011` $=$ `0x00A30293`. The load `lw x7, 8(x6)` has immediate $8$, rs1 $=6$, funct3 $=010$, rd $=7$, opcode $=0000011$, giving `0x00832383`.",
        "**Compiling a loop.** The C loop `for (i = 0; i < n; i++) sum += a[i];` with `a0` $=$ address of `a` and `a1` $=$ `n`:\n" + plain("      li   t0, 0         # sum = 0", "      li   t1, 0         # i = 0", "loop: bge  t1, a1, done  # if i >= n, leave the loop", "      slli t2, t1, 2     # t2 = i * 4  (bytes per int)", "      add  t2, a0, t2    # t2 = address of a[i]", "      lw   t3, 0(t2)     # t3 = a[i]", "      add  t0, t0, t3    # sum += a[i]", "      addi t1, t1, 1     # i++", "      j    loop", "done: mv   a0, t0       # return sum", "      ret") + "The index is multiplied by $4$ because each `int` is $4$ bytes (`slli` shifts left by $2$). For $n=3$ the loop body runs $3$ times, $7$ instructions each: the total is $2+3\\times7+1+2=26$ instructions to sum an array of three numbers (for example $3+5+7=15$).",
        "**Byte order.** Store the $32$-bit value `0x12345678` at address $100$. A little-endian machine puts `78` at address $100$, `56` at $101$, `34` at $102$ and `12` at $103$; a big-endian machine puts `12` first. Reading the same bytes as a number on a machine of the other kind gives `0x78563412`, which is why network protocols fix a byte order (big-endian, **network byte order**) and programs convert at the boundary.",
        "**A recursive call and the stack.** A function `fact(n)` that calls itself saves `ra` and `n` in its frame before the recursive call. With $4$-byte values, each frame takes $8$ bytes, so `fact(10)` has $10$ frames $=80$ bytes on the stack at its deepest point; `fact(1000000)` would need $8$ MB, which is why very deep recursion overflows the stack. On entry the function does `addi sp, sp, -8` (grow the stack), stores `ra` and `a0`, and on exit reloads them, does `addi sp, sp, 8` and `ret`.",
        "**Why instructions are $32$ bits and what a branch can reach.** A branch instruction has a $13$-bit signed offset (in multiples of $2$ bytes), so it reaches $\\pm4$ KiB from the branch. A longer jump needs an instruction pair (`auipc` plus `jalr`) that builds a $32$-bit offset. These limits come from fitting an opcode, two registers and an immediate into $32$ bits.",
      ],
      example: [
        "**Immediate loading.** To load the constant `0x12345678` into a register: `lui x5, 0x12345` puts `0x12345000` in `x5`, then `addi x5, x5, 0x678` adds the low bits, giving `0x12345678`. (If the low $12$ bits were negative when read as signed, `lui` is adjusted by one.)",
        "**A conditional.** The C statement `if (x > y) z = 1; else z = 2;` becomes: a branch `ble x, y, else_label` (skip if $x\\leq y$), then `li z, 1` and a jump `j end`, then `else_label: li z, 2`, then `end:`.",
        "**Reading a compiler's output.** Compiling a function that returns `a + b` produces `add a0, a0, a1` followed by `ret`: arguments arrive in `a0` and `a1`, and the result is returned in `a0`.",
      ],
      mistakes: [
        "Forgetting that memory addresses count bytes, so `a[i]` is at `base + 4*i` for $4$-byte elements, not `base + i`.",
        "Mixing up the operand order: in RISC-V the destination comes first (`add rd, rs1, rs2`); in some other assemblers it is last.",
        "Assuming a $12$-bit immediate can hold $4095$; as a signed value it ranges only from $-2048$ to $2047$.",
        "Ignoring byte order when reading binary data written by another machine.",
        "Forgetting to save `ra` before calling another function, so the return address is lost.",
      ],
      formulas: [
        "R-type: funct7 (7) | rs2 (5) | rs1 (5) | funct3 (3) | rd (5) | opcode (7)",
        "`add x5, x6, x7` $=$ `0x007302B3`; `addi x5, x6, 10` $=$ `0x00A30293`",
        "address of `a[i]` $=\\text{base}+i\\times\\text{element size}$",
        "$12$-bit signed immediate range: $-2048$ to $2047$",
        "stack frame: `addi sp, sp, -n` on entry, `addi sp, sp, n` on exit",
      ],
      deep: {
        intro: [
          "**Compilers and optimization.** A compiler keeps variables in registers, removes redundant loads, unrolls loops and schedules instructions to avoid pipeline stalls. At optimization level $-\\text{O2}$ the loop above might be transformed into a pointer that is incremented directly, avoiding the shift and add for the address.",
          "**Atomic and system instructions.** RISC-V has load-reserved and store-conditional instructions and atomic memory operations to build locks, and `ecall` to enter the operating system. Privileged instructions manage page tables and interrupts, and are available only in kernel mode.",
          "**Vector and extension instructions.** ISAs grow by **extensions** such as floating point (F, D), compressed $16$-bit instructions (C) and vectors (V), which process many data elements per instruction (SIMD).",
        ],
        key: [
          "**Optimization:** keep values in registers, unroll loops, schedule instructions.",
          "**`ecall`:** a system call from user code into the operating system.",
          "**SIMD/vector:** one instruction operates on many values.",
        ],
        example: [
          "**Strength reduction.** The compiler replaces `i * 4` by a pointer that advances by $4$ each time, removing the shift.",
          "**Unrolling.** Processing $4$ array elements per loop pass cuts the branch and increment instructions by about $4$ and exposes parallelism to the pipeline.",
          "**SIMD.** An instruction adding $8$ floats at once speeds up array arithmetic up to $8$ times.",
        ],
        mistakes: [
          "Reading optimized assembly as if it followed the source line by line.",
          "Assuming wider SIMD always speeds a loop up; memory bandwidth may be the limit.",
          "Forgetting that privileged instructions trap in user mode.",
        ],
        formulas: [
          "compressed extension: $16$-bit forms of common instructions",
          "SIMD speedup $\\leq$ vector width",
          "`ecall` enters the operating system",
        ],
      },
      quiz: [
        mc("Basics", "Assembly language is", "a readable notation for machine instructions", ["a high-level language", "a type of compiler", "a kind of cache"], "One line per instruction."),
        mc("Basics", "In a load-store architecture, arithmetic instructions operate on", "registers", ["disk blocks", "memory addresses directly", "files"], "Only loads and stores touch memory."),
        mc("Key ideas", "A RISC-V instruction is", "$32$ bits long", ["$8$ bits long", "$1$ to $15$ bytes long", "$64$ bytes long"], "Fixed-length."),
        mc("Key ideas", "A little-endian machine stores the least significant byte", "at the lowest address", ["at the highest address", "in a register only", "nowhere"], "The value `0x12345678` is `78 56 34 12`."),
        mc("Worked examples", "`add x5, x6, x7` has the machine code", "`0x007302B3`", ["`0x407302B3`", "`0x00A30293`", "`0x00832383`"], "`sub` has funct7 `0100000`."),
        mc("Worked examples", "In the array-sum loop, `slli t2, t1, 2` computes", "$i\\times4$, the byte offset of `a[i]`", ["$i+2$", "$i/4$", "the sum"], "Shift left by $2$ multiplies by $4$."),
        mc("Worked examples", "The array-sum loop on $3$ elements executes", "$26$ instructions", ["$3$ instructions", "$21$ instructions", "$11$ instructions"], "$2+3\\times7+1+2$.", true),
        mc("Theory and proofs", "RISC-V keeps register fields in the same bit positions in all formats so that", "registers can be read while decoding the opcode", ["programs are shorter", "memory is faster", "the clock is slower"], "Simple, fast decode."),
        mc("Theory and proofs", "A $12$-bit signed immediate can hold", "$-2048$ to $2047$", ["$0$ to $4095$", "$-4096$ to $4095$", "$0$ to $2047$"], "Two's complement."),
        mc("Theory and proofs", "A stack buffer overflow can let an attacker change", "the saved return address", ["the clock speed", "the register count", "the file system"], "It sits next to local arrays.", true),
        mc("Common mistakes", "The address of `a[i]` for $4$-byte integers is", "`base + 4*i`", ["`base + i`", "`base + 4`", "`4 * base + i`"], "Addresses count bytes."),
        mc("Common mistakes", "Reading little-endian bytes `78 56 34 12` as big-endian gives", "`0x78563412`", ["`0x12345678`", "`0x00000012`", "an error"], "Byte order matters."),
        mc("Common mistakes", "A function that calls another must first save", "its return address (`ra`)", ["the file system", "the clock", "nothing"], "Otherwise it is overwritten.", true),
        mc("Quick reference", "By the calling convention, a function's result is returned in", "`a0`", ["`x0`", "`sp`", "`ra`"], "Arguments use `a0`-`a7`."),
        mc("Quick reference", "RISC compared with CISC has", "simple, fixed-length instructions", ["only variable-length instructions", "no registers", "no loads"], "Easy to decode and pipeline."),
      ],
    },
  );

  // ---------------------------------------------------------------- diagrams
  // The lost-update interleaving of two threads incrementing a shared counter.
  const lostUpdate = (() => {
    const steps = [["load count", 0, 0], ["load count", 1, 0], ["add 1", 0, 1], ["store 1", 0, 1], ["add 1", 1, 1], ["store 1", 1, 1]];
    let inner = text(130, 18, "Thread 1", label("fg-ta", "middle", 13)) + text(300, 18, "Thread 2", label("fg-tb", "middle", 13)) + text(420, 18, "count in memory", label("fg-tm", "middle", 11));
    const memory = [0, 0, 0, 1, 1, 1];
    steps.forEach(([op, thread, value], i) => {
      const y = 30 + i * 30;
      const x = thread === 0 ? 70 : 240;
      inner += rect(x, y, 120, 24, thread === 0 ? "fg-fill-a" : "fg-fill-b", 4) + text(x + 60, y + 17, op + (op.startsWith("load") ? ` (= ${value})` : ""), label("fg-t", "middle", 11)) + text(420, y + 17, String(memory[i]), label("fg-ta", "middle", 13));
    });
    inner += text(240, 226, "Two increments, but the counter ends at 1: one update was lost", label("fg-tb", "middle", 12));
    inner += text(240, 246, "Of the 20 possible interleavings, only 2 give the correct 2", label("fg-tm", "middle", 11));
    return FG.svg(inner, "A timeline of two threads incrementing a shared counter: both load zero, each adds one, and both store one, so the counter ends at one instead of two", { w: 480, h: 258 });
  })();
  // Deadlock: two threads and two locks waiting in a cycle.
  const deadlockCycle = (() => {
    const lock = (x, y, name) => rect(x - 28, y - 18, 56, 36, "fg-fill-c", 4) + text(x, y + 5, name, label("fg-ta", "middle", 13));
    const thread = (x, y, name, cls) => circle(x, y, 28, cls) + text(x, y + 5, name, label("fg-ta", "middle", 13));
    return FG.svg(
      thread(100, 60, "T1", "fg-fill-a") + thread(380, 60, "T2", "fg-fill-b") + lock(100, 190, "lock A") + lock(380, 190, "lock B") +
      arrow(100, 168, 100, 90, "fg-ink") + text(112, 134, "T1 holds A", label("fg-tm", "start", 10)) +
      arrow(380, 168, 380, 90, "fg-ink") + text(368, 134, "T2 holds B", label("fg-tm", "end", 10)) +
      arrow(128, 66, 352, 184, "fg-b") + text(136, 50, "T1 waits for B", label("fg-tb", "start", 10)) +
      arrow(352, 66, 128, 184, "fg-b") + text(344, 50, "T2 waits for A", label("fg-tb", "end", 10)) +
      text(240, 238, "A cycle of waiting: neither thread can ever continue", label("fg-tb", "middle", 12)),
      "Two threads and two locks: thread one holds lock A and waits for lock B while thread two holds lock B and waits for lock A, forming a cycle", { w: 480, h: 252 });
  })();
  FIGURES["concurrency-threads-locks-deadlock"] = [
    { section: "Key ideas", caption: "Both threads read the old value, so one increment overwrites the other.", svg: lostUpdate },
    { section: "Worked examples", caption: "Each thread holds one lock and waits for the other: a circular wait, which a global lock order forbids.", svg: deadlockCycle },
  ];

  // An inode with direct, single-, double- and triple-indirect pointers and the sizes they reach.
  const inodeDiagram = (() => {
    const row = (y, name, size, cls) => rect(20, y, 130, 26, cls, 4) + text(85, y + 18, name, label("fg-ta", "middle", 12)) + text(160, y + 18, size, label("fg-t", "start", 12));
    let inner = text(20, 16, "inode (4 KB blocks, 4-byte pointers)", label("fg-tb", "start", 12)) + rect(20, 24, 130, 30, "fg-fill-d", 4) + text(85, 44, "owner, size, times, links", label("fg-t", "middle", 10));
    inner += row(60, "12 direct", "→ data: 48 KB", "fg-fill-a") + row(90, "single indirect", "→ 1024 pointers → 4 MB", "fg-fill-a") + row(120, "double indirect", "→ 1024² pointers → 4 GB", "fg-fill-b") + row(150, "triple indirect", "→ 1024³ pointers → 4 TB", "fg-fill-c");
    inner += text(20, 204, "small files need no extra blocks; huge files can still be reached", label("fg-tm", "start", 11));
    inner += text(20, 224, "a lookup follows at most 3 levels of pointer blocks (usually cached)", label("fg-tm", "start", 11));
    return FG.svg(inner, "An inode with metadata, twelve direct pointers reaching forty eight kilobytes, a single indirect pointer reaching four megabytes, a double indirect pointer reaching four gigabytes and a triple indirect pointer reaching four terabytes", { w: 480, h: 238 });
  })();
  // Journaling: write the log, commit, checkpoint, and what happens at each possible crash point.
  const journalTimeline = (() => {
    const steps = [["1 write the transaction to the journal", "fg-fill-a"], ["2 write the commit record", "fg-fill-b"], ["3 checkpoint: write to the real locations", "fg-fill-c"], ["4 free the journal space", "fg-fill-d"]];
    let inner = text(20, 16, "journaling: all-or-nothing updates", label("fg-ta", "start", 13));
    steps.forEach(([name, cls], i) => { inner += rect(20, 28 + i * 40, 250, 30, cls, 6) + text(145, 48 + i * 40, name, label("fg-ta", "middle", 11)); if (i < 3) inner += arrow(145, 58 + i * 40, 145, 68 + i * 40, "fg-ink"); });
    inner += text(290, 60, "crash before step 2:", label("fg-tb", "start", 11)) + text(290, 76, "transaction ignored,", label("fg-t", "start", 11)) + text(290, 90, "old state intact", label("fg-t", "start", 11));
    inner += text(290, 124, "crash after step 2:", label("fg-tc", "start", 11)) + text(290, 140, "recovery replays the", label("fg-t", "start", 11)) + text(290, 154, "journal: update done", label("fg-t", "start", 11));
    inner += text(20, 206, "metadata is written twice (journal, then real place): the price of safety", label("fg-tm", "start", 11));
    return FG.svg(inner, "The four steps of journaling: write the transaction to the journal, write the commit record, checkpoint to the real locations and free the journal; a crash before the commit leaves the old state, a crash after it is repaired by replaying the journal", { w: 480, h: 222 });
  })();
  FIGURES["file-systems-inodes-journaling-raid"] = [
    { section: "Key ideas", caption: "An inode reaches tiny files directly and huge ones through levels of indirect blocks.", svg: inodeDiagram },
    { section: "Worked examples", caption: "A crash before the commit record leaves the old state; after it, replay finishes the update.", svg: journalTimeline },
  ];

  // The fields of an R-type instruction filled in for add x5, x6, x7.
  const rTypeFields = (() => {
    const fields = [["funct7", "0000000", 7, "fg-fill-d"], ["rs2", "00111", 5, "fg-fill-a"], ["rs1", "00110", 5, "fg-fill-a"], ["funct3", "000", 3, "fg-fill-d"], ["rd", "00101", 5, "fg-fill-b"], ["opcode", "0110011", 7, "fg-fill-c"]];
    let x = 24, inner = text(240, 18, "add x5, x6, x7   =   R-type instruction (32 bits)", label("fg-ta", "middle", 13));
    fields.forEach(([name, bits, width, cls]) => {
      const w = width * 13.6;
      inner += rect(x, 32, w, 38, cls, 3) + text(x + w / 2, 55, bits, label("fg-t", "middle", 11)) + text(x + w / 2, 86, name, label("fg-tb", "middle", 11)) + text(x + w / 2, 100, `${width} bits`, label("fg-tm", "middle", 9));
      x += w;
    });
    inner += text(24, 132, "rs2 = x7 = 00111     rs1 = x6 = 00110     rd = x5 = 00101", label("fg-t", "start", 12));
    inner += text(24, 154, "in hexadecimal:  0x007302B3", label("fg-ta", "start", 13));
    inner += text(24, 176, "sub x5, x6, x7 differs only in funct7 = 0100000:  0x407302B3", label("fg-tm", "start", 12));
    inner += text(24, 198, "the register fields sit in the same places in every format", label("fg-tm", "start", 11));
    return FG.svg(inner, "The thirty two bit encoding of the RISC-V instruction add x5, x6, x7 split into funct7, rs2, rs1, funct3, rd and opcode fields, which together make the hexadecimal value 0x007302B3", { w: 480, h: 212 });
  })();
  // Little-endian and big-endian layouts of 0x12345678.
  const endianness = (() => {
    const cell = (x, y, v, cls) => rect(x, y, 52, 30, cls, 3) + text(x + 26, y + 20, v, label("fg-ta", "middle", 13));
    let inner = text(240, 18, "the 32-bit value 0x12345678 stored at addresses 100 to 103", label("fg-ta", "middle", 13));
    inner += text(20, 66, "little-endian", label("fg-tb", "start", 12)) + text(20, 82, "(RISC-V, x86)", label("fg-tm", "start", 10));
    inner += text(20, 156, "big-endian", label("fg-tc", "start", 12)) + text(20, 172, "(network order)", label("fg-tm", "start", 10));
    ["78", "56", "34", "12"].forEach((v, i) => { inner += cell(150 + i * 70, 50, v, "fg-fill-b") + text(176 + i * 70, 98, String(100 + i), label("fg-tm", "middle", 10)); });
    ["12", "34", "56", "78"].forEach((v, i) => { inner += cell(150 + i * 70, 140, v, "fg-fill-c") + text(176 + i * 70, 188, String(100 + i), label("fg-tm", "middle", 10)); });
    inner += text(240, 218, "little-endian: the least significant byte is at the lowest address", label("fg-tm", "middle", 12));
    return FG.svg(inner, "The value 0x12345678 laid out in memory: little-endian machines store the bytes 78, 56, 34, 12 at increasing addresses and big-endian machines store 12, 34, 56, 78", { w: 480, h: 232 });
  })();
  FIGURES["assembly-machine-code-risc-v-instruction-encoding"] = [
    { section: "Key ideas", caption: "An instruction is just 32 bits split into fields; fields for registers are in fixed places.", svg: rTypeFields },
    { section: "Worked examples", caption: "The same number is stored with its bytes in opposite order on little- and big-endian machines.", svg: endianness },
  ];
})();
