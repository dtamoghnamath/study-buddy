// Built-in topics (Computer Science, undergraduate, batch 4: computer systems): architecture and the
// memory hierarchy, processes and scheduling, virtual memory.
(() => {
  const { chart, text, line, arrow, rect } = FG;
  const label = (cls, anchor = "middle", size = 12) => ({ cls, anchor, size });

  TOPICS.push(
    {
      id: "computer-architecture-pipelines-caches-memory-hierarchy",
      subject: "Computer Science",
      stage: "Undergraduate",
      title: "Computer Architecture: Pipelines, Caches and the Memory Hierarchy",
      keywords: ["computer architecture and the memory hierarchy", "cpu cache hit rate and miss penalty", "average memory access time formula", "direct mapped and set associative cache", "tag index and offset of a cache address", "iron law of processor performance", "instruction pipeline and hazards", "amdahl's law speedup", "locality of reference temporal and spatial", "cache friendly loop order", "what is a cpu cache", "how does a cache work", "what is cache memory", "what is a pipeline in a cpu", "what is amdahls law", "how does cpu cache work"],
      intro: [
        "**Computer architecture** is the design of the hardware that runs programs: the instruction set, the processor's internal organization, and the memory system. Its central question is how to make programs run fast within limits of cost, power and physics.",
        "Two facts shape everything. First, processors became much faster than main memory, so a modern core can execute hundreds of instructions in the time it takes to fetch one value from DRAM (the **memory wall**). Second, programs show **locality**: they reuse recently used data (temporal) and use data near recently used data (spatial). Architects exploit locality with a **hierarchy** of small fast **caches** in front of large slow memory, and exploit instruction-level parallelism with **pipelines**.",
        "Understanding these ideas explains why two programs that do the same arithmetic can differ in speed by a factor of ten, depending only on how they access memory.",
      ],
      key: [
        "**Iron law:** $\\text{CPU time}=\\text{instructions}\\times\\text{CPI}\\times\\text{cycle time}$, where CPI is the average cycles per instruction.",
        "**Amdahl's law:** if a fraction $p$ of the work is sped up by a factor $s$, the overall speedup is $\\dfrac{1}{(1-p)+p/s}$, which is at most $\\dfrac{1}{1-p}$.",
        "**Cache terms:** a **hit** finds the data in the cache; a **miss** goes to the next level. **AMAT** $=t_{\\text{hit}}+m\\cdot t_{\\text{penalty}}$ where $m$ is the miss rate.",
        "**Address split:** for a cache with $2^b$-byte blocks and $2^s$ sets, an address is divided into **offset** ($b$ bits), **index** ($s$ bits) and **tag** (the rest). The index picks the set; the tag identifies which block is stored.",
        "**Associativity:** a **direct-mapped** cache lets each block go in exactly one place; a **$k$-way set-associative** cache lets it go in any of $k$ places in its set; a **fully associative** cache allows any place.",
        "**Pipelining:** split an instruction into stages (fetch, decode, execute, memory, write-back) and overlap different instructions. Ideal CPI is $1$, but **hazards** (data, control, structural) cause stalls.",
        "**Three Cs of misses:** **compulsory** (first access), **capacity** (the working set does not fit) and **conflict** (too many blocks map to one set).",
      ],
      theory: [
        "**Locality and blocks.** Moving data in blocks (typically $64$ bytes) pays for the latency of a miss once and then serves the neighboring bytes at cache speed. Loops over arrays have excellent spatial locality; pointer-chasing through scattered nodes has almost none.",
        "**Why a hierarchy.** Fast memory is expensive and small, and cheap memory is large and slow. A hierarchy of registers, L1, L2, L3, DRAM and storage gives the **illusion** of a large memory that runs near the speed of the smallest level, provided most accesses hit near the top.",
        "**Pipelines and hazards.** A **data hazard** occurs when an instruction needs a result that an earlier one has not yet produced; **forwarding** passes the result directly between stages, and the pipeline **stalls** when that is not enough. A **control hazard** occurs at branches, because the next instruction is unknown until the branch resolves; **branch predictors** guess, and a wrong guess flushes the pipeline (a penalty of about $10$ to $20$ cycles in modern cores).",
        "**Beyond a single core.** Power limits stopped clock speeds near $4$ to $5$ GHz, so designers add **cores**. Several cores caching the same memory need a **coherence protocol** (such as MESI) so that a write by one core invalidates stale copies in others, and software needs care with shared data.",
      ],
      proofs: [
        "**Splitting an address.** Take a $32$ KB direct-mapped cache with $64$-byte blocks and $32$-bit addresses. The number of blocks is $\\frac{32{,}768}{64}=512=2^9$, so the index has $9$ bits; the block offset has $\\log_264=6$ bits; the tag has $32-9-6=17$ bits. A $4$-way set-associative cache of the same size has $\\frac{512}{4}=128=2^7$ sets, so the index shrinks to $7$ bits and the tag grows to $19$ bits.",
        "**Average memory access time.** With a $1$ ns hit time, a $5\\%$ miss rate and a $100$ ns miss penalty, $\\text{AMAT}=1+0.05\\times100=6$ ns. Halving the miss rate to $2.5\\%$ gives $3.5$ ns, so cache misses dominate. With two levels: L1 hit $1$ ns with $10\\%$ misses, L2 hit $5$ ns with $20\\%$ misses to memory at $100$ ns: $\\text{AMAT}=1+0.1\\times(5+0.2\\times100)=1+0.1\\times25=3.5$ ns.",
        "**Loop order matters.** Sum a $1024\\times1024$ array of $4$-byte integers stored row by row (row-major). A $64$-byte block holds $16$ integers. Row-by-row traversal touches consecutive addresses, so $1$ access in $16$ misses: a miss rate of $\\frac{1}{16}=6.25\\%$. Column-by-column traversal jumps $4096$ bytes between accesses, so each access lands in a different block; when the array is larger than the cache, nearly **every** access misses, about $16$ times as many misses for identical arithmetic.",
        "**A conflict miss.** In a $32$ KB direct-mapped cache, two arrays $A$ and $B$ whose addresses differ by exactly $32$ KB map `A[i]` and `B[i]` to the same index. A loop reading `A[i] + B[i]` evicts one block with the other on every access, giving a $100\\%$ miss rate even though the data would easily fit. A $2$-way set-associative cache keeps both blocks, and the misses drop to one per block.",
        "**The iron law at work.** A program executes $10^9$ instructions with an average CPI of $1.5$ on a $3$ GHz processor (cycle time $\\frac13$ ns): $10^9\\times1.5\\times\\frac{1}{3\\times10^9}=0.5$ s. Reducing CPI to $1.2$ (better caching) cuts it to $0.4$ s. Raising the clock to $4$ GHz at the same CPI gives $0.375$ s. Architects trade among the three factors.",
        "**Amdahl's law.** If $90\\%$ of a program can be accelerated $10$ times, the speedup is $\\frac{1}{0.1+0.9/10}=\\frac{1}{0.19}=5.26$, not $10$. Even with an infinite speedup of that part the total is limited to $\\frac{1}{0.1}=10$. The serial fraction dominates, so optimizing the common case matters most.",
        "**Pipeline speedup.** A $5$-stage pipeline needs $5+(n-1)$ cycles for $n$ instructions: for $n=1000$ that is $1004$ cycles, against $5000$ without overlap, a speedup of $4.98$. A data hazard with no forwarding that forces a $2$-cycle stall every $5$ instructions adds $\\frac{2}{5}=0.4$ to the CPI, so the real CPI is $1.4$.",
      ],
      example: [
        "**Matrix multiplication.** The naive triple loop strides through one matrix column-wise and runs several times slower than a **blocked (tiled)** version that works on small sub-blocks that fit in the cache, even though both do the same $2n^3$ operations.",
        "**Array of structs versus struct of arrays.** If a loop uses only one field of many records, storing each field in its own array packs the useful data together and uses every byte of every cache block.",
        "**Linked lists.** Traversing a linked list whose nodes are scattered in memory can miss on every node, around $100$ ns each, so a million nodes take $0.1$ s, while an array of a million integers is scanned in about a millisecond.",
      ],
      mistakes: [
        "Assuming two algorithms with the same operation count run equally fast. Cache behavior can change the speed tenfold.",
        "Quoting only the clock speed as a measure of performance, ignoring CPI and instruction count.",
        "Forgetting the miss penalty when computing AMAT, or adding miss rates of different levels instead of multiplying them.",
        "Applying Amdahl's law with the speedup of the improved part but the wrong fraction (it must be the fraction of **original** execution time).",
        "Thinking more cores make every program faster; the serial part and shared-data contention limit the gain.",
      ],
      formulas: [
        "CPU time $=\\text{IC}\\times\\text{CPI}\\times T_{\\text{cycle}}$",
        "speedup $=\\frac{1}{(1-p)+p/s}$",
        "AMAT $=t_{L1}+m_{L1}(t_{L2}+m_{L2}\\,t_{\\text{mem}})$",
        "offset bits $=\\log_2(\\text{block})$; index bits $=\\log_2(\\text{sets})$; tag $=$ rest",
        "pipeline cycles $=\\text{stages}+n-1$",
      ],
      deep: {
        intro: [
          "**Out-of-order and superscalar execution.** Modern cores fetch and issue several instructions per cycle and execute them **out of order** when their inputs are ready, using reorder buffers and register renaming to keep the results correct. CPI can fall below $1$ (IPC above $1$).",
          "**Prefetching and the TLB.** Hardware prefetchers detect sequential or strided access and fetch blocks before they are requested. The **translation lookaside buffer** is a cache of address translations; a TLB miss can cost as much as a cache miss.",
          "**Memory consistency.** With several cores, the order in which writes by one core become visible to another is defined by a **memory model**. Weak models (ARM, POWER) allow more reordering than x86's, so concurrent code needs memory barriers or atomic operations to be correct.",
        ],
        key: [
          "**Out-of-order execution:** instructions run when ready, retire in order.",
          "**Prefetching:** fetch data before it is requested.",
          "**Memory model:** rules about the visible order of writes across cores.",
        ],
        example: [
          "**IPC.** A core that executes $4$ instructions per cycle at $3$ GHz runs $12$ billion instructions per second when nothing stalls; real programs usually reach $1$ to $2$.",
          "**Prefetching in action.** A sequential array scan keeps the next several blocks arriving before they are needed, hiding most of the $100$ ns memory latency.",
          "**Why barriers matter.** On a weak memory model, one thread's `flag = 1` after `data = 5` can become visible to another core before `data` does, unless a barrier orders them.",
        ],
        mistakes: [
          "Assuming instructions execute strictly in program order inside the core; only their results appear in order.",
          "Writing lock-free code that is correct on x86 but breaks on ARM because of a weaker memory model.",
          "Ignoring false sharing: two threads writing different variables in the same cache block make that block bounce between cores.",
        ],
        formulas: [
          "IPC $=1/\\text{CPI}$",
          "false sharing: same $64$-byte block, different variables",
          "TLB reach $=\\text{entries}\\times\\text{page size}$",
        ],
      },
      quiz: [
        mc("Basics", "A cache hit means", "the requested data was found in the cache", ["the data must come from main memory", "the cache is full", "the processor is idle"], "A miss goes to the next level."),
        mc("Basics", "Programs exploit caches because of", "locality of reference", ["randomness", "recursion", "compilers"], "Recent and nearby data are reused."),
        mc("Key ideas", "The iron law of performance is", "time $=$ instructions $\\times$ CPI $\\times$ cycle time", ["time $=$ clock speed only", "time $=$ cores $\\times$ memory", "time $=$ cache size"], "Three factors multiply."),
        mc("Key ideas", "Amdahl's law bounds the overall speedup by", "$\\frac{1}{1-p}$, where $1-p$ is the part not improved", ["the number of cores", "the clock speed", "the cache size"], "The serial part dominates."),
        mc("Worked examples", "A $32$ KB direct-mapped cache with $64$-byte blocks and $32$-bit addresses has an index of", "$9$ bits", ["$6$ bits", "$17$ bits", "$15$ bits"], "$512$ blocks."),
        mc("Worked examples", "With hit time $1$ ns, miss rate $5\\%$ and miss penalty $100$ ns, AMAT is", "$6$ ns", ["$5$ ns", "$101$ ns", "$1.05$ ns"], "$1+0.05\\times100$."),
        mc("Worked examples", "Row-major traversal of an $int$ array with $64$-byte blocks has a miss rate of about", "$6.25\\%$", ["$100\\%$", "$50\\%$", "$0\\%$"], "One miss per $16$ integers.", true),
        mc("Theory and proofs", "A conflict miss occurs when", "too many blocks map to the same cache set", ["the data was never used before", "the working set exceeds the cache", "the cache is empty"], "A higher associativity helps."),
        mc("Theory and proofs", "Forwarding in a pipeline", "passes a result directly between stages to avoid a stall", ["flushes the pipeline", "speeds up the clock", "removes branches"], "It reduces data-hazard stalls."),
        mc("Theory and proofs", "A $5$-stage pipeline running $1000$ instructions needs about", "$1004$ cycles", ["$5000$ cycles", "$1000$ cycles exactly", "$200$ cycles"], "$5+999$.", true),
        mc("Common mistakes", "Two programs with the same number of operations", "can differ greatly in speed because of cache behavior", ["must run equally fast", "must use equal memory", "must have the same CPI"], "Memory access patterns matter."),
        mc("Common mistakes", "Adding more cores to a mostly serial program", "gives little speedup, as Amdahl's law shows", ["doubles its speed", "makes it parallel", "removes cache misses"], "The serial fraction limits it."),
        mc("Common mistakes", "In Amdahl's law, $p$ is the fraction of", "original execution time that is improved", ["instructions that are loads", "the final time", "cores used"], "Measured before the change.", true),
        mc("Quick reference", "The three Cs of cache misses are", "compulsory, capacity and conflict", ["clock, core and cache", "compile, cache and control", "copy, cut and clear"], "Each has a different remedy."),
        mc("Quick reference", "Out-of-order cores can reach", "more than one instruction per cycle", ["exactly one instruction per cycle", "less than one per cycle always", "no instructions per cycle"], "IPC can exceed $1$."),
      ],
    },
    {
      id: "processes-and-cpu-scheduling-algorithms",
      subject: "Computer Science",
      stage: "Undergraduate",
      title: "Processes and CPU Scheduling",
      keywords: ["cpu scheduling algorithms", "process states and context switch", "round robin time quantum", "shortest job first and srtf", "first come first served convoy effect", "turnaround time waiting time response time", "multilevel feedback queue", "priority inversion and priority inheritance", "rate monotonic and earliest deadline first", "process control block", "what is cpu scheduling", "how does cpu scheduling work", "what is a context switch", "what is round robin scheduling", "what is a process", "how does the os schedule processes"],
      intro: [
        "A **process** is a running program together with its state: its memory, its registers, its open files. The operating system keeps each process's state in a **process control block** (PCB). With many processes and few CPU cores, the OS must decide which process runs next and for how long; this is **CPU scheduling**.",
        "A process moves among states: **new**, **ready** (waiting for a CPU), **running**, **waiting** (blocked on input or output) and **terminated**. The scheduler chooses among the ready processes; switching the CPU from one process to another is a **context switch**: the OS saves the registers of the old process and loads those of the new one, which costs a few microseconds and disturbs the caches.",
        "Different algorithms optimize different goals, and no single schedule is best for all of them. Understanding the trade-offs explains why interactive systems feel responsive, why batch jobs finish when they do, and why real-time systems need special rules.",
      ],
      key: [
        "**Metrics:** **turnaround time** $=$ finish $-$ arrival; **waiting time** $=$ turnaround $-$ burst (time spent ready but not running); **response time** $=$ first run $-$ arrival; also throughput and CPU utilization.",
        "**FCFS** (first come, first served): simple, but a long job delays all others behind it (**convoy effect**).",
        "**SJF** (shortest job first) minimizes the average waiting time; its preemptive version **SRTF** (shortest remaining time first) is optimal among all schedules for average waiting time. It needs to know burst lengths and can **starve** long jobs.",
        "**Round robin** (RR): each process runs for at most a **time quantum** $q$, then goes to the back of the queue. Good response time; poor if $q$ is too large (acts like FCFS) or too small (context-switch overhead).",
        "**Priority scheduling** runs the highest-priority process; low-priority processes may starve, which **aging** (slowly raising the priority of waiting jobs) prevents.",
        "**Multilevel feedback queue:** several queues; a process that uses its whole quantum moves down, and one that blocks for I/O stays high. It approximates SJF without knowing burst lengths. Linux used the **Completely Fair Scheduler** for many years (newer kernels use a related scheduler), which runs the process with the least virtual runtime.",
      ],
      theory: [
        "**Preemptive versus non-preemptive.** A non-preemptive scheduler lets a process run until it finishes or blocks; a preemptive scheduler can take the CPU away (when a timer fires or a higher-priority process becomes ready). Interactive systems must be preemptive.",
        "**The cost of switching.** With a context switch cost $c$ and a quantum $q$, the fraction of time wasted is $\\frac{c}{q+c}$. Choosing $q$ trades response time (short is better) against efficiency (long is better); typical quanta are $1$ to $100$ ms, much larger than the microseconds a switch costs.",
        "**Real-time scheduling.** A real-time system must meet **deadlines**. For periodic tasks, **rate-monotonic** scheduling (shorter period means higher fixed priority) is optimal among fixed-priority schemes and meets all deadlines whenever total utilization is at most $n(2^{1/n}-1)$ (about $0.69$ for large $n$). **Earliest deadline first** (EDF) dynamically runs the task with the nearest deadline and succeeds whenever utilization is at most $1$.",
        "**Priority inversion.** If a low-priority process holds a lock needed by a high-priority one, and a medium-priority process preempts the low one, the high-priority process waits for the medium one. It happened on the Mars Pathfinder in $1997$. **Priority inheritance** temporarily raises the lock holder's priority to fix it.",
      ],
      proofs: [
        "**A four-process example.** Processes (arrival, burst): $P_1(0,8)$, $P_2(1,4)$, $P_3(2,9)$, $P_4(3,5)$. **FCFS** runs $P_1$ $0$-$8$, $P_2$ $8$-$12$, $P_3$ $12$-$21$, $P_4$ $21$-$26$. Waiting times are $0$, $7$, $10$, $18$: average $\\frac{35}{4}=8.75$.",
        "**Non-preemptive SJF.** $P_1$ starts at $0$ (the only one that has arrived) and runs to $8$. Then the shortest ready job is $P_2$ ($4$), then $P_4$ ($5$), then $P_3$ ($9$): finish times $8,12,17,26$. Waiting times are $0$, $7$, $15$, $9$: average $\\frac{31}{4}=7.75$.",
        "**SRTF (preemptive).** At time $1$ $P_2$ arrives with burst $4$, less than $P_1$'s remaining $7$, so it preempts. The timeline is $P_1$ $0$-$1$, $P_2$ $1$-$5$, $P_4$ $5$-$10$, $P_1$ $10$-$17$, $P_3$ $17$-$26$. Waiting times are $9$, $0$, $15$, $2$: average $\\frac{26}{4}=6.5$, the best of the four schedules, as the theorem says.",
        "**Round robin with $q=4$.** The timeline is $P_1$ $0$-$4$, $P_2$ $4$-$8$, $P_3$ $8$-$12$, $P_4$ $12$-$16$, $P_1$ $16$-$20$, $P_3$ $20$-$24$, $P_4$ $24$-$25$, $P_3$ $25$-$26$. Waiting times are $12$, $3$, $15$, $17$: average $11.75$, worse on average than SJF, but every process starts within $11$ time units of arriving, so response is good: $P_1$ starts at $0$, $P_2$ at $4$, $P_3$ at $8$, $P_4$ at $12$ (response times $0,3,6,9$).",
        "**SJF is optimal (exchange argument).** Suppose two adjacent jobs run in the order (long $L$, short $S$) with $S<L$. Their waiting times contribute $W+(W+L)$ where the second waits $L$ more. Swapping them gives $W+(W+S)$, which is smaller by $L-S>0$, and nothing else changes. Repeating the swap sorts the jobs by length, so the shortest-first order minimizes total (hence average) waiting time.",
        "**Context-switch overhead.** With $c=5$ microseconds and $q=4$ ms, the waste is $\\frac{0.005}{4.005}=0.12\\%$. With $q=0.05$ ms it would be $\\frac{0.005}{0.055}=9\\%$. So quanta far above the switch cost keep the overhead tiny while still giving users fast responses.",
        "**Rate-monotonic bound.** For $n=2$ tasks the guaranteed utilization is $2(\\sqrt2-1)=0.828$; for $n=3$, $3(2^{1/3}-1)=0.780$; it falls toward $\\ln2=0.693$. Two tasks with computation/period $(1,4)$ and $(2,5)$ have utilization $0.25+0.4=0.65\\leq0.828$, so rate-monotonic scheduling meets every deadline.",
      ],
      example: [
        "**A desktop.** A text editor is mostly waiting for keystrokes and uses short bursts; a compiler uses long bursts. A multilevel feedback queue keeps the editor in a high-priority queue (fast response) while the compiler sinks to a lower queue.",
        "**A web server.** Requests are short; round robin or a pool of threads serves many connections in turn so that no slow request makes the others wait.",
        "**An airbag controller.** A hard real-time task must run within a few milliseconds of a sensor event; the scheduler guarantees that using priorities and a proven utilization bound, not average-case speed.",
      ],
      mistakes: [
        "Treating the arrival time as zero for every process when computing waiting time.",
        "Believing SJF is usable directly: the burst length is not known in advance and must be estimated (for example by exponential averaging of past bursts).",
        "Choosing a time quantum so large that round robin degenerates into FCFS.",
        "Forgetting that SJF can starve long jobs.",
        "Confusing waiting time with turnaround time: turnaround includes the burst.",
      ],
      formulas: [
        "turnaround $=$ finish $-$ arrival; waiting $=$ turnaround $-$ burst",
        "RR overhead $=\\frac{c}{q+c}$",
        "SRTF minimizes average waiting time",
        "rate-monotonic bound: $U\\leq n(2^{1/n}-1)$; EDF: $U\\leq1$",
        "burst estimate: $\\tau_{n+1}=\\alpha t_n+(1-\\alpha)\\tau_n$",
      ],
      deep: {
        intro: [
          "**Linux CFS.** The Completely Fair Scheduler keeps runnable tasks in a red-black tree ordered by **virtual runtime**, the CPU time each has received scaled by its weight (niceness). It always runs the leftmost task, the one that has had the least, so over time every task gets a share proportional to its weight, and the pick-next operation costs $O(\\log n)$.",
          "**Multiprocessor scheduling.** With several cores, a scheduler also decides **where** to run a process. Keeping a process on the same core preserves its cache (**processor affinity**), while **load balancing** moves tasks between per-core queues to avoid idle cores.",
          "**Predicting bursts.** SJF needs the next CPU burst. An **exponential average** of past bursts estimates it: $\\tau_{n+1}=\\alpha t_n+(1-\\alpha)\\tau_n$, giving more weight to recent behavior.",
        ],
        key: [
          "**Virtual runtime:** CPU time received, scaled by weight; run the least.",
          "**Affinity versus balance:** cache warmth against idle cores.",
          "**Exponential averaging:** predicts the next burst from past ones.",
        ],
        example: [
          "**Burst prediction.** With $\\alpha=0.5$, $\\tau_0=10$ and actual bursts $6,4,6$: $\\tau_1=8$, $\\tau_2=6$, $\\tau_3=5$, a prediction that follows the shrinking bursts.",
          "**Weights.** A task with twice the weight accumulates virtual runtime half as fast, so it runs about twice as much as an equal-priority neighbor.",
          "**Affinity.** Moving a process between cores discards its warm cache; a rule of thumb is to migrate only when imbalance is large.",
        ],
        mistakes: [
          "Assuming a scheduler that is fair for one process per core is also fair across cores.",
          "Over-weighting recent bursts so that the estimate becomes noisy.",
          "Ignoring cache effects when migrating tasks.",
        ],
        formulas: [
          "virtual runtime advances by $\\frac{\\text{CPU time}}{\\text{weight}}$",
          "CFS pick-next: $O(\\log n)$ from the leftmost tree node",
          "$\\tau_{n+1}=\\alpha t_n+(1-\\alpha)\\tau_n$",
        ],
      },
      quiz: [
        mc("Basics", "A context switch", "saves one process's state and loads another's", ["terminates a process", "starts the computer", "allocates a file"], "It costs microseconds."),
        mc("Basics", "A process waiting for disk input is in the", "waiting (blocked) state", ["ready state", "running state", "terminated state"], "It cannot use the CPU yet."),
        mc("Key ideas", "Waiting time equals", "turnaround time minus burst time", ["finish time", "arrival time", "burst time"], "Time spent ready but not running."),
        mc("Key ideas", "Which algorithm minimizes average waiting time?", "SRTF (preemptive shortest job first)", ["FCFS", "round robin", "priority scheduling"], "Proved by an exchange argument."),
        mc("Worked examples", "For $P_1(0,8),P_2(1,4),P_3(2,9),P_4(3,5)$, the FCFS average waiting time is", "$8.75$", ["$6.5$", "$7.75$", "$11.75$"], "$(0+7+10+18)/4$."),
        mc("Worked examples", "The SRTF average waiting time for the same processes is", "$6.5$", ["$8.75$", "$11.75$", "$4$"], "$(9+0+15+2)/4$."),
        mc("Worked examples", "With a $5$ microsecond switch and a $4$ ms quantum, the overhead is about", "$0.12\\%$", ["$12\\%$", "$1.2\\%$", "$50\\%$"], "$0.005/4.005$.", true),
        mc("Theory and proofs", "SJF can lead to starvation of", "long jobs", ["short jobs", "the scheduler", "all jobs equally"], "Shorter jobs keep arriving."),
        mc("Theory and proofs", "Priority inversion is fixed by", "priority inheritance", ["increasing the quantum", "using FCFS", "adding RAM"], "The lock holder borrows the waiter's priority."),
        mc("Theory and proofs", "EDF can meet all deadlines of periodic tasks when utilization is at most", "$1$", ["$0.5$", "$0.693$", "$2$"], "Dynamic priority by deadline.", true),
        mc("Common mistakes", "Round robin with a very large quantum behaves like", "FCFS", ["SJF", "priority scheduling", "a real-time scheduler"], "Each process finishes within its quantum."),
        mc("Common mistakes", "SJF cannot be used directly because", "burst lengths are not known in advance", ["it is too slow", "it needs a quantum", "it is not preemptive"], "They must be estimated."),
        mc("Common mistakes", "Turnaround time differs from waiting time by", "the burst time", ["the arrival time", "the quantum", "nothing"], "Turnaround $=$ waiting $+$ burst.", true),
        mc("Quick reference", "Linux's Completely Fair Scheduler runs", "the task with the least virtual runtime", ["the newest task", "the largest task", "a random task"], "It keeps tasks in a red-black tree."),
        mc("Quick reference", "Aging prevents", "starvation of low-priority processes", ["context switches", "deadlock", "page faults"], "Waiting raises priority."),
      ],
    },
    {
      id: "virtual-memory-paging-tlb-page-replacement",
      subject: "Computer Science",
      stage: "Undergraduate",
      title: "Virtual Memory: Paging, the TLB and Page Replacement",
      keywords: ["virtual memory", "paging and page tables", "address translation virtual to physical", "translation lookaside buffer tlb", "page fault and demand paging", "page replacement lru fifo", "beladys anomaly", "multi level page tables", "effective access time with page faults", "thrashing and the working set", "what is virtual memory", "how does virtual memory work", "what is a page fault", "what is a tlb", "what is paging", "how does paging work"],
      intro: [
        "**Virtual memory** gives each process the illusion of its own large, private, contiguous memory, regardless of how much physical memory the computer has and where the data really sit. The hardware and operating system translate **virtual addresses** (what the program uses) into **physical addresses** (the actual RAM locations).",
        "Memory is divided into fixed-size blocks: **pages** in virtual space and **frames** in physical memory (typically $4$ KB). A **page table** maps each virtual page to a frame. Pages that are not in RAM live on disk and are brought in on demand (**demand paging**), so a program can use more memory than the machine has.",
        "Virtual memory provides **protection** (processes cannot touch each other's memory), **sharing** (the same physical frame can be mapped into several processes) and **flexibility** (memory need not be contiguous), at the cost of translation work that the hardware makes fast with a cache called the **TLB**.",
      ],
      key: [
        "**Address translation:** a virtual address splits into a **virtual page number** (VPN) and an **offset**. The page table maps the VPN to a frame number; the physical address is the frame number followed by the same offset.",
        "**Page table size:** with $32$-bit addresses and $4$ KB pages, the VPN has $20$ bits, so a flat table has $2^{20}$ entries of $4$ bytes: $4$ MB **per process**.",
        "**Multi-level page tables:** split the VPN so that the table is a tree; unused regions need no second-level tables, saving space. x86-64 uses four levels of $9$ bits each over a $48$-bit address.",
        "**TLB:** a small, fast cache of recent translations. A TLB hit avoids the page-table walk.",
        "**Page fault:** the page is not in memory; the OS reads it from disk, updates the page table and restarts the instruction. A fault costs milliseconds, about $10^5$ times a memory access.",
        "**Page replacement:** when memory is full, choose a victim page: **FIFO** (oldest), **LRU** (least recently used), **OPT** (used furthest in the future; optimal but needs the future). **Thrashing** happens when processes spend most of their time faulting.",
      ],
      theory: [
        "**Why pages.** Fixed-size pages eliminate external fragmentation and make allocation simple, at the cost of some **internal fragmentation** (on average half a page wasted per region). The offset passes through unchanged because page and frame sizes are equal powers of two.",
        "**Locality saves us.** Demand paging works only because programs use a small **working set** of pages at a time. If the working sets of all running processes fit in RAM, faults are rare; if not, the system thrashes. The OS may then suspend some processes or add memory.",
        "**Replacement in practice.** True LRU needs updating on every access, which is too costly, so systems use approximations: the **clock algorithm** keeps a **reference bit** per page and sweeps like a clock hand, giving each page with the bit set a \"second chance\". LRU belongs to the **stack algorithms**, which never exhibit Belady's anomaly; FIFO does not.",
        "**TLB reach and huge pages.** The TLB covers only $(\\text{entries})\\times(\\text{page size})$ of memory. Programs with large working sets can exceed this and suffer TLB misses, so systems offer **huge pages** ($2$ MB or $1$ GB) to enlarge the reach.",
      ],
      proofs: [
        "**Translating an address.** A $32$-bit virtual address with $4$ KB pages has a $12$-bit offset and a $20$-bit VPN. Take the address $\\text{0x00403A10}$: the offset is the low $12$ bits $\\text{A10}$ and the VPN is $\\text{0x00403}$. If the page table maps VPN $\\text{0x00403}$ to frame $\\text{0x1F2}$, the physical address is $\\text{0x1F2A10}$.",
        "**Why a flat table is too big.** $2^{20}$ entries $\\times4$ bytes $=4$ MB per process. With $100$ processes that is $400$ MB just for page tables, and most entries are unused. For $64$-bit addresses a flat table would be astronomically large, so multi-level tables are essential.",
        "**Two-level saving.** Split the $20$-bit VPN into $10+10$ bits. Each table has $2^{10}=1024$ entries of $4$ bytes $=4$ KB (one page). A process that uses $12$ MB contiguously needs one top-level table and $\\frac{12\\text{ MB}}{4\\text{ MB}}=3$ second-level tables (each second-level table maps $1024\\times4\\text{ KB}=4$ MB): $4+3\\times4=16$ KB instead of $4$ MB.",
        "**Effective access time with a TLB.** With a TLB lookup of $1$ ns, a memory access of $100$ ns and a $98\\%$ TLB hit rate: a hit costs $1+100=101$ ns and a miss costs $1+100+100=201$ ns (one extra memory access to read the page table). $\\text{EAT}=0.98\\times101+0.02\\times201=103$ ns, only $3\\%$ above a raw memory access.",
        "**The price of page faults.** If a page fault costs $8$ ms $=8{,}000{,}000$ ns and memory access is $100$ ns, then with fault rate $p$, $\\text{EAT}=(1-p)\\times100+p\\times8{,}000{,}000$. For $p=10^{-6}$ this is $108$ ns. To keep the slowdown under $10\\%$ ($\\text{EAT}\\leq110$ ns) we need $p\\leq\\frac{10}{7{,}999{,}900}=1.25\\times10^{-6}$: fewer than one fault in $800{,}000$ accesses.",
        "**Belady's anomaly.** For the reference string $1,2,3,4,1,2,5,1,2,3,4,5$, FIFO with $3$ frames has $9$ page faults but with $4$ frames has **$10$**: more memory made it worse. LRU gives $10$ faults with $3$ frames and $8$ with $4$, and OPT gives $7$ and $6$. LRU and OPT never get worse with more frames because the set of pages kept with $k$ frames is always contained in the set kept with $k+1$ (the stack property).",
        "**TLB reach.** A $64$-entry TLB with $4$ KB pages covers $64\\times4\\text{ KB}=256$ KB. A program scanning a $100$ MB array touches $25{,}600$ pages, so it keeps missing the TLB; with $2$ MB huge pages the reach grows to $128$ MB, and the whole array is covered.",
      ],
      example: [
        "**Starting a program.** The OS maps the executable into the virtual address space without reading it all; pages are loaded on first use (**lazy loading**), so a large program starts quickly.",
        "**Shared libraries.** Dozens of processes map the same frames of the C library read-only, so one physical copy serves them all.",
        "**`fork()`.** A new process initially shares its parent's pages, marked read-only; a page is copied only when either process writes to it (**copy-on-write**), so creating a process is cheap.",
      ],
      mistakes: [
        "Mixing up pages (virtual) and frames (physical), or forgetting that the offset is unchanged by translation.",
        "Computing page-table size from physical memory instead of the virtual address space.",
        "Forgetting the extra memory accesses of a page-table walk when computing effective access time.",
        "Assuming FIFO improves with more frames; Belady's anomaly shows it may not.",
        "Calling virtual memory \"swap\". Swap is just the disk area used when RAM is full; virtual memory also provides protection and sharing.",
      ],
      formulas: [
        "VPN bits $=\\text{address bits}-\\log_2(\\text{page size})$",
        "flat table size $=2^{\\text{VPN bits}}\\times\\text{entry size}$",
        "EAT (TLB) $=h(t_{tlb}+t_m)+(1-h)(t_{tlb}+2t_m)$",
        "EAT (faults) $=(1-p)t_m+p\\,t_{\\text{fault}}$",
        "TLB reach $=\\text{entries}\\times\\text{page size}$",
      ],
      deep: {
        intro: [
          "**Inverted page tables and hashing.** Instead of one entry per virtual page, an **inverted** page table has one entry per physical frame, found by hashing the virtual address; its size depends on physical memory, which suits very large address spaces.",
          "**Working-set and page-fault-frequency policies.** The **working set** $W(t,\\Delta)$ is the set of pages referenced in the last $\\Delta$ accesses. If the sum of working sets exceeds memory the OS suspends a process; page-fault-frequency control gives more frames to a process that faults too much and takes frames from one that faults rarely.",
          "**Virtualization.** A hypervisor adds another layer: guest virtual to guest physical to host physical. Hardware **nested page tables** perform both translations, making a TLB miss expensive, up to about $24$ memory accesses for four-level tables at each level.",
        ],
        key: [
          "**Inverted page table:** one entry per frame, found by hashing.",
          "**Working set:** pages used in the recent window $\\Delta$.",
          "**Nested paging:** two-level translation for virtual machines.",
        ],
        example: [
          "**Four-level walk.** x86-64 with $48$-bit addresses: $9+9+9+9$ bits of index plus $12$ of offset; a TLB miss reads up to $4$ page-table entries from memory.",
          "**Nested walk.** In virtualization, each of the $4$ guest page-table references needs its own $4$-level host translation: roughly $(4+1)\\times(4+1)-1=24$ accesses.",
          "**Thrashing control.** If processes' working sets total $5$ GB and RAM is $4$ GB, the OS suspends one process so the rest run without faulting.",
        ],
        mistakes: [
          "Ignoring the cost of nested translation in virtual machines.",
          "Setting the working-set window too small (misses reuse) or too large (counts stale pages).",
          "Assuming more processes always raise CPU utilization; beyond a point thrashing lowers it.",
        ],
        formulas: [
          "x86-64: $4$ levels $\\times9$ bits $+12$ offset $=48$-bit address",
          "nested walk $\\approx(n+1)^2-1$ for $n$ levels",
          "$\\sum$ working sets $>$ RAM $\\Rightarrow$ thrashing",
        ],
      },
      quiz: [
        mc("Basics", "Virtual memory gives each process", "its own private address space", ["direct access to disk", "a faster CPU", "shared registers"], "The hardware translates addresses."),
        mc("Basics", "A page fault occurs when", "the requested page is not in physical memory", ["the CPU overheats", "the page is read-only", "a program ends"], "The OS loads it from disk."),
        mc("Key ideas", "With $32$-bit addresses and $4$ KB pages, the page offset has", "$12$ bits", ["$20$ bits", "$10$ bits", "$32$ bits"], "$\\log_24096$."),
        mc("Key ideas", "The TLB is", "a cache of recent address translations", ["a type of disk", "the page table itself", "a replacement policy"], "It avoids walking the page table."),
        mc("Worked examples", "A flat page table for $32$-bit addresses with $4$ KB pages and $4$-byte entries is", "$4$ MB per process", ["$4$ KB", "$40$ MB", "$4$ GB"], "$2^{20}\\times4$ bytes."),
        mc("Worked examples", "With a $98\\%$ TLB hit rate, $1$ ns TLB and $100$ ns memory, EAT is about", "$103$ ns", ["$100$ ns", "$201$ ns", "$150$ ns"], "$0.98(101)+0.02(201)$."),
        mc("Worked examples", "For the string $1,2,3,4,1,2,5,1,2,3,4,5$, FIFO with $3$ frames and with $4$ frames has", "$9$ and $10$ faults", ["$9$ and $8$ faults", "$10$ and $9$ faults", "$12$ and $12$ faults"], "Belady's anomaly.", true),
        mc("Theory and proofs", "Demand paging works because of", "locality: programs use a small working set at a time", ["compiler optimization", "larger disks", "faster buses"], "Otherwise faults would be constant."),
        mc("Theory and proofs", "LRU never shows Belady's anomaly because", "it is a stack algorithm", ["it is random", "it uses a clock", "it is optimal"], "Pages kept with $k$ frames are a subset of those with $k+1$."),
        mc("Theory and proofs", "A multi-level page table saves memory because", "unused regions need no second-level tables", ["it compresses pages", "it removes the offset", "it avoids the TLB"], "Only mapped regions have tables.", true),
        mc("Common mistakes", "In address translation the offset", "passes through unchanged", ["is replaced by the frame number", "is discarded", "is doubled"], "Pages and frames have equal size."),
        mc("Common mistakes", "A page-table walk after a TLB miss costs", "extra memory accesses", ["nothing", "one CPU cycle exactly", "a disk read"], "Each level is a memory read."),
        mc("Common mistakes", "Thrashing means", "processes spend most of their time handling page faults", ["the CPU is idle because of too few processes", "the disk is full", "the TLB is empty"], "Working sets exceed RAM.", true),
        mc("Quick reference", "Copy-on-write lets `fork()`", "share pages until one process writes", ["copy all pages immediately", "avoid the page table", "skip the TLB"], "Cheap process creation."),
        mc("Quick reference", "TLB reach is", "entries $\\times$ page size", ["entries $+$ page size", "page size $\\div$ entries", "the page-table size"], "The memory the TLB can cover."),
      ],
    },
  );

  // ---------------------------------------------------------------- diagrams
  // Typical access latency at each level of the memory hierarchy (log scale).
  const latencyBars = (() => {
    const rows = [["L1 cache", 1, "about 1 ns"], ["L2 cache", 4, "about 4 ns"], ["L3 cache", 15, "about 15 ns"], ["DRAM", 80, "about 80 ns"], ["SSD", 100000, "about 100 µs"], ["hard disk", 10000000, "about 10 ms"]];
    let inner = text(20, 18, "typical access time (bar length = log₁₀ of nanoseconds)", label("fg-tm", "start", 11));
    rows.forEach(([name, ns, tag], i) => {
      const y = 28 + i * 34;
      const w = 20 + Math.log10(ns) * 40;
      inner += text(20, y + 14, name, label("fg-t", "start", 12)) + rect(100, y, w, 20, i < 3 ? "fg-fill-c" : i === 3 ? "fg-fill-a" : "fg-fill-b", 3) + text(106 + w, y + 15, tag, label("fg-ta", "start", 11));
    });
    return FG.svg(inner, "Bars showing the typical access time of each level of the memory hierarchy on a logarithmic scale: caches take a few nanoseconds, DRAM about eighty, an SSD about a hundred microseconds and a hard disk about ten milliseconds", { w: 480, h: 236 });
  })();
  // A 32-bit address split into tag, index and offset for a 32 KB direct-mapped cache with 64-byte blocks.
  const addressSplit = (() => {
    const fields = [["tag", 17, "fg-fill-d"], ["index", 9, "fg-fill-a"], ["offset", 6, "fg-fill-c"]];
    let x = 24, inner = text(240, 18, "32-bit address for a 32 KB direct-mapped cache, 64-byte blocks", label("fg-ta", "middle", 13));
    fields.forEach(([name, bits, cls]) => {
      const w = bits * 13;
      inner += rect(x, 36, w, 40, cls, 4) + text(x + w / 2, 62, `${name} (${bits} bits)`, label("fg-ta", "middle", 12));
      x += w;
    });
    inner += text(24, 100, "bit 31", label("fg-tm", "start", 10)) + text(456, 100, "bit 0", label("fg-tm", "end", 10));
    inner += text(24, 128, "offset: which byte inside a 64-byte block (log₂ 64 = 6 bits)", label("fg-t", "start", 12));
    inner += text(24, 148, "index: which of the 512 blocks (log₂ 512 = 9 bits)", label("fg-t", "start", 12));
    inner += text(24, 168, "tag: the remaining 17 bits, stored with the block to check a hit", label("fg-t", "start", 12));
    inner += text(24, 196, "4-way set-associative: 128 sets, so index 7 bits, tag 19 bits", label("fg-tb", "start", 12));
    return FG.svg(inner, "A thirty-two bit address divided into a seventeen bit tag, a nine bit index and a six bit block offset for a thirty-two kilobyte direct-mapped cache with sixty-four byte blocks", { w: 480, h: 210 });
  })();
  FIGURES["computer-architecture-pipelines-caches-memory-hierarchy"] = [
    { section: "Key ideas", caption: "Each step down the hierarchy is slower: the log scale hides a 10-million-fold range.", svg: latencyBars },
    { section: "Worked examples", caption: "The index picks the cache block; the tag checks it; the offset picks the byte.", svg: addressSplit },
  ];

  // Gantt charts for FCFS and SRTF on the four-process example.
  const ganttCharts = (() => {
    const x0 = 72, k = 12;
    const colors = { P1: "fg-fill-a", P2: "fg-fill-b", P3: "fg-fill-c", P4: "fg-fill-d" };
    const bar = (y, segments) => segments.map(([name, start, end]) => rect(x0 + start * k, y, (end - start) * k, 30, colors[name], 3) + (end - start >= 2 ? text(x0 + (start + end) * k / 2, y + 20, name, label("fg-ta", "middle", 11)) : "")).join("");
    let inner = text(240, 14, "P1(0,8)  P2(1,4)  P3(2,9)  P4(3,5):  (arrival, burst)", label("fg-tm", "middle", 11));
    inner += text(x0 - 6, 52, "FCFS", label("fg-t", "end", 12)) + bar(34, [["P1", 0, 8], ["P2", 8, 12], ["P3", 12, 21], ["P4", 21, 26]]) + text(x0 + 26 * k + 6, 54, "avg wait 8.75", label("fg-tb", "start", 11));
    inner += text(x0 - 6, 100, "SRTF", label("fg-t", "end", 12)) + bar(82, [["P1", 0, 1], ["P2", 1, 5], ["P4", 5, 10], ["P1", 10, 17], ["P3", 17, 26]]) + text(x0 + 26 * k + 6, 102, "avg wait 6.5", label("fg-tc", "start", 11));
    inner += text(x0 - 6, 144, "Round robin", label("fg-t", "end", 11)) + text(x0 - 6, 158, "q = 4", label("fg-tm", "end", 10)) + bar(130, [["P1", 0, 4], ["P2", 4, 8], ["P3", 8, 12], ["P4", 12, 16], ["P1", 16, 20], ["P3", 20, 24], ["P4", 24, 25], ["P3", 25, 26]]) + text(x0 + 26 * k + 6, 150, "avg wait 11.75", label("fg-tb", "start", 11));
    inner += line(x0, 176, x0 + 26 * k, 176, "fg-ink");
    for (let t = 0; t <= 26; t += 2) inner += line(x0 + t * k, 176, x0 + t * k, 181, "fg-ink") + text(x0 + t * k, 194, String(t), label("fg-tm", "middle", 10));
    inner += text(240, 218, "SRTF has the best average wait; round robin has the best response times", label("fg-ta", "middle", 12));
    return FG.svg(inner, "Gantt charts of four processes under first come first served with average waiting time 8.75, shortest remaining time first with 6.5, and round robin with quantum 4 with 11.75", { w: 480, h: 230 });
  })();
  // Process state diagram.
  const stateDiagram = (() => {
    const box = (x, y, w, txt, cls) => rect(x, y, w, 34, cls, 17) + text(x + w / 2, y + 22, txt, label("fg-ta", "middle", 13));
    return FG.svg(
      box(10, 96, 70, "new", "fg-fill-d") + box(120, 96, 80, "ready", "fg-fill-a") + box(290, 96, 90, "running", "fg-fill-c") + box(400, 96, 70, "done", "fg-fill-d") + box(205, 188, 100, "waiting", "fg-fill-b") +
      arrow(80, 113, 118, 113, "fg-ink") + text(99, 106, "admit", label("fg-tm", "middle", 9)) +
      arrow(202, 105, 288, 105, "fg-ink") + text(245, 98, "scheduler dispatch", label("fg-tm", "middle", 10)) +
      arrow(288, 125, 202, 125, "fg-ink") + text(245, 140, "timer: preempted", label("fg-tm", "middle", 10)) +
      arrow(380, 113, 398, 113, "fg-ink") + text(390, 92, "exit", label("fg-tm", "middle", 9)) +
      arrow(330, 132, 290, 188, "fg-ink") + text(338, 168, "waits for I/O", label("fg-tm", "start", 10)) +
      arrow(205, 205, 165, 132, "fg-ink") + text(120, 172, "I/O done", label("fg-tm", "middle", 10)) +
      text(240, 244, "A context switch moves a process between running and ready or waiting", label("fg-tm", "middle", 12)),
      "A state diagram of a process: new, ready, running, waiting and done, with arrows for admission, dispatch by the scheduler, preemption by a timer, waiting for input or output and completion of input or output", { w: 480, h: 258 });
  })();
  FIGURES["processes-and-cpu-scheduling-algorithms"] = [
    { section: "Key ideas", caption: "A process is ready, running or waiting; the scheduler moves processes between them.", svg: stateDiagram },
    { section: "Worked examples", caption: "The same four jobs under three schedules: SRTF waits least, round robin responds fastest.", svg: ganttCharts },
  ];

  // Address translation: virtual page number through the page table to a frame, offset unchanged.
  const translation = FG.svg(
    text(240, 16, "32-bit virtual address with 4 KB pages", label("fg-ta", "middle", 13)) +
    rect(24, 26, 232, 32, "fg-fill-a", 4) + text(140, 47, "virtual page number (20 bits)", label("fg-ta", "middle", 12)) + rect(256, 26, 112, 32, "fg-fill-c", 4) + text(312, 47, "offset (12 bits)", label("fg-ta", "middle", 12)) +
    arrow(140, 58, 140, 92, "fg-ink") + text(150, 78, "index", label("fg-tm", "start", 10)) +
    rect(60, 92, 160, 70, "fg-fill-d", 6) + text(140, 112, "page table", label("fg-ta", "middle", 12)) + text(140, 130, "VPN → frame number", label("fg-t", "middle", 11)) + text(140, 148, "(2²⁰ entries per process)", label("fg-tm", "middle", 10)) +
    arrow(220, 126, 238, 126, "fg-ink") +
    rect(238, 108, 112, 36, "fg-fill-b", 4) + text(294, 131, "frame number", label("fg-ta", "middle", 12)) +
    line(350, 58, 350, 90, "fg-ink") + line(350, 90, 386, 90, "fg-ink") + arrow(386, 90, 386, 176, "fg-ink") + text(394, 130, "offset", label("fg-tm", "start", 10)) + text(394, 144, "unchanged", label("fg-tm", "start", 10)) +
    arrow(294, 144, 294, 176, "fg-ink") +
    rect(238, 176, 112, 32, "fg-fill-b", 4) + rect(350, 176, 72, 32, "fg-fill-c", 4) + text(294, 197, "frame", label("fg-ta", "middle", 12)) + text(386, 197, "offset", label("fg-ta", "middle", 12)) +
    text(240, 232, "physical address = frame number followed by the unchanged offset", label("fg-tm", "middle", 12)),
    "A virtual address split into a twenty bit page number and a twelve bit offset; the page number indexes the page table to give a frame number, and the physical address is the frame number followed by the unchanged offset", { w: 480, h: 246 });
  // Belady's anomaly: page faults against number of frames for FIFO, LRU and OPT.
  const beladyChart = (() => {
    const c = chart({ x: [0.6, 6.4], y: [3, 13], pad: { l: 52, r: 16, t: 30, b: 44 } });
    const fifo = [12, 12, 9, 10, 5, 5], lru = [12, 12, 10, 8, 5, 5], opt = [12, 9, 7, 6, 5, 5];
    const series = (values, cls) => values.slice(1).map((v, i) => c.line(i + 1, values[i], i + 2, v, cls)).join("") + values.map((v, i) => c.point(i + 1, v, "fg-dot", 4)).join("");
    return c.wrap(c.axes({ xlabel: "number of frames", ylabel: "page faults", origin: false, xticks: [[1], [2], [3], [4], [5], [6]], yticks: [[4], [8], [12]] }) +
      series(fifo, "fg-b") + series(lru, "fg-a") + series(opt, "fg-c") +
      c.text(3, 12.2, "FIFO rises from 9 to 10: Belady's anomaly", label("fg-tb", "start", 10)) + c.text(6.3, 6.3, "FIFO", label("fg-tb", "end", 10)) + c.text(2.4, 6.2, "OPT", label("fg-tc", "start", 10)) + c.text(4, 7.2, "LRU", label("fg-ta", "start", 10)),
      "Page faults against the number of frames for the reference string 1 2 3 4 1 2 5 1 2 3 4 5: FIFO has nine faults with three frames and ten with four, LRU falls from ten to eight and the optimal policy from seven to six");
  })();
  FIGURES["virtual-memory-paging-tlb-page-replacement"] = [
    { section: "Key ideas", caption: "The page table replaces the virtual page number with a frame number; the offset is unchanged.", svg: translation },
    { section: "Worked examples", caption: "With FIFO, more memory can cause more faults; LRU and the optimal policy never do.", svg: beladyChart },
  ];
})();
