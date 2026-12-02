// Free-response questions for guides added after the first library (batch 49: computer science, undergraduate, computer systems I).

(() => {
  Object.assign(FREE_RESPONSE, {
    "computer-architecture-pipelines-caches-memory-hierarchy": [
      fr(
        "(a) A $64$ KB two-way set-associative cache has $32$-byte blocks and $32$-bit addresses. Give the number of sets and the sizes of the tag, index and offset. (b) Find the AMAT for hit time $2$ ns, miss rate $4\\%$ and miss penalty $80$ ns. (c) With two levels (L1: $1$ ns, $8\\%$ misses; L2: $6$ ns, $25\\%$ misses to memory at $90$ ns), find the AMAT. (d) $80\\%$ of a program is sped up by $4$; what is the overall speedup and its limit?",
        "**(a)** The cache has $\\frac{65{,}536}{32}=2048$ blocks and $\\frac{2048}{2}=1024$ sets. The offset has $\\log_232=5$ bits, the index $\\log_21024=10$ bits, and the tag $32-10-5=17$ bits.",
        "**(b)** $\\text{AMAT}=2+0.04\\times80=5.2$ ns.",
        "**(c)** $\\text{AMAT}=1+0.08\\times(6+0.25\\times90)=1+0.08\\times28.5=3.28$ ns. The L2 absorbs most of the L1 misses, so the memory penalty is seen only $0.08\\times0.25=2\\%$ of the time.",
        "**(d)** Speedup $=\\frac{1}{(1-0.8)+0.8/4}=\\frac{1}{0.2+0.2}=2.5$. The limit with an infinitely fast improved part is $\\frac{1}{0.2}=5$, set by the $20\\%$ that was not improved.",
      ),
      fr(
        "(a) A $2048\\times2048$ array of $8$-byte doubles is summed in row-major and in column-major order, with $64$-byte cache blocks and an array larger than the cache. Estimate the miss rates and the ratio. (b) A program has $2\\times10^9$ instructions, CPI $1.25$ and a $2.5$ GHz clock. How long does it run? (c) A $5$-stage pipeline runs $200$ instructions with an extra $1$-cycle stall for $20\\%$ of them. Find the cycles and the CPI. (d) Explain a conflict miss and how to fix it.",
        "**(a)** A block holds $\\frac{64}{8}=8$ doubles. Row-major order walks consecutive addresses, so one access in $8$ misses: $12.5\\%$. Column-major order jumps $2048\\times8=16{,}384$ bytes each time, so every access lands in a different block and almost all miss: about $100\\%$. The ratio is about $8$: the column-major loop causes roughly $8$ times as many misses for the same arithmetic.",
        "**(b)** $\\text{time}=\\frac{2\\times10^9\\times1.25}{2.5\\times10^9}=1.0$ s.",
        "**(c)** Ideal cycles: $5+199=204$. The stalls add $0.2\\times200=40$ cycles: $244$ cycles in all, so the CPI is $\\frac{244}{200}=1.22$ (the pipeline fill adds a little over the ideal $1$).",
        "**(d)** A conflict miss occurs when several blocks in active use map to the same cache set, so they keep evicting each other even though the cache has room elsewhere (for example two arrays whose addresses differ by the cache size, in a direct-mapped cache). Fixes: use a higher associativity, pad the arrays so they map to different sets, or restructure the loop.",
      ),
    ],
    "processes-and-cpu-scheduling-algorithms": [
      fr(
        "Processes (arrival, burst): $P_1(0,6)$, $P_2(2,3)$, $P_3(4,2)$, $P_4(5,4)$. Find the average waiting time under (a) FCFS, (b) non-preemptive SJF, (c) SRTF, and (d) round robin with $q=3$, and give the response time of each process under round robin.",
        "**(a)** FCFS runs $P_1$ $0$-$6$, $P_2$ $6$-$9$, $P_3$ $9$-$11$, $P_4$ $11$-$15$. Waiting times: $0,4,5,6$. Average $3.75$.",
        "**(b)** SJF: $P_1$ runs $0$-$6$. At $6$ the ready jobs are $P_2(3)$, $P_3(2)$, $P_4(4)$: run $P_3$ ($6$-$8$), then $P_2$ ($8$-$11$), then $P_4$ ($11$-$15$). Waiting times: $P_1{:}0$, $P_3{:}2$, $P_2{:}6$, $P_4{:}6$. Average $3.5$.",
        "**(c)** SRTF: $P_1$ runs $0$-$2$; $P_2$ ($3$) preempts $P_1$ (remaining $4$) and runs $2$-$5$; at $5$, $P_3$ ($2$) runs $5$-$7$ (it arrived at $4$ and is shorter than $P_4$ and $P_1$'s remaining $4$); then $P_1$ runs $7$-$11$ (remaining $4$ ties with $P_4$'s $4$, and $P_1$ goes first by order), then $P_4$ $11$-$15$. The waiting times are $P_1{:}5$, $P_2{:}0$, $P_3{:}1$, $P_4{:}6$, average $3.0$, the smallest.",
        "**(d)** Round robin with $q=3$: $P_1$ $0$-$3$, $P_2$ $3$-$6$, $P_1$ $6$-$9$, $P_3$ $9$-$11$, $P_4$ $11$-$14$, $P_4$ $14$-$15$. Waiting times: $P_1{:}3$, $P_2{:}1$, $P_3{:}5$, $P_4{:}6$, average $3.75$. Response times (first run minus arrival): $P_1{:}0$, $P_2{:}1$, $P_3{:}5$, $P_4{:}6$.",
      ),
      fr(
        "(a) Three periodic tasks have (computation, period) $=(1,4),(2,6),(1,8)$. Can rate-monotonic scheduling guarantee the deadlines? Can EDF? (b) Predict the next CPU burst using exponential averaging with $\\alpha=0.5$, $\\tau_0=8$ and measured bursts $6,4,8$. (c) A system has a context-switch cost of $10$ microseconds. What is the overhead for a $20$ ms quantum, and for a $0.1$ ms quantum? (d) Describe priority inversion and its fix.",
        "**(a)** The utilization is $\\frac14+\\frac26+\\frac18=0.708$. The rate-monotonic guarantee for $n=3$ is $3(2^{1/3}-1)=0.780$, and $0.708\\leq0.780$, so the deadlines are guaranteed. EDF needs only $U\\leq1$, which also holds.",
        "**(b)** $\\tau_1=0.5(6)+0.5(8)=7$; $\\tau_2=0.5(4)+0.5(7)=5.5$; $\\tau_3=0.5(8)+0.5(5.5)=6.75$. The next burst is predicted to be $6.75$.",
        "**(c)** For $q=20$ ms the waste is $\\frac{0.01}{20.01}=0.05\\%$. For $q=0.1$ ms it is $\\frac{0.01}{0.11}=9.1\\%$. Short quanta give faster response but waste noticeable time.",
        "**(d)** Priority inversion occurs when a high-priority process $H$ waits for a lock held by a low-priority process $L$, while a medium-priority process $M$ preempts $L$ and runs for a long time, so $H$ effectively waits for $M$. **Priority inheritance** temporarily raises $L$'s priority to $H$'s while it holds the lock, so $M$ cannot preempt it, $L$ finishes quickly, and $H$ proceeds.",
      ),
    ],
    "virtual-memory-paging-tlb-page-replacement": [
      fr(
        "A system has $32$-bit virtual addresses and $4$ KB pages. (a) Translate $\\text{0x00402B7C}$ if virtual page $\\text{0x00402}$ maps to frame $\\text{0x0A3}$. (b) How big is the page table of a process with a two-level table (10+10 bits and $4$-byte entries) that uses $6$ MB of contiguous low addresses and a $1$ MB stack at the top of the address space? (c) Find the EAT with a TLB lookup of $2$ ns, memory access $80$ ns and a $95\\%$ hit rate.",
        "**(a)** The offset is the low $12$ bits, $\\text{B7C}$, and the page number is $\\text{0x00402}$. With frame $\\text{0x0A3}$, the physical address is frame followed by offset: $\\text{0xA3B7C}$.",
        "**(b)** Each second-level table has $1024$ entries of $4$ bytes $=4$ KB and maps $4$ MB. The $6$ MB region spans $2$ second-level tables, and the $1$ MB stack needs $1$ more. Plus the top-level table: $4+3\\times4=16$ KB, compared with $4$ MB for a flat table.",
        "**(c)** A hit costs $2+80=82$ ns and a miss costs $2+80+80=162$ ns. $\\text{EAT}=0.95\\times82+0.05\\times162=77.9+8.1=86$ ns.",
      ),
      fr(
        "For the reference string $7,0,1,2,0,3,0,4,2,3,0,3,2,1,2,0,1,7,0,1$ with $3$ frames: (a) count the page faults for FIFO, LRU and OPT. (b) Memory access takes $200$ ns and a page fault $10$ ms. What fault rate keeps the slowdown below $20\\%$? (c) Explain thrashing and one remedy. (d) Why do real systems use the clock algorithm rather than true LRU?",
        "**(a)** FIFO has $15$ faults, LRU has $12$ and OPT has $9$ (the optimal policy gives a lower bound that no real policy can beat).",
        "**(b)** $\\text{EAT}=(1-p)\\times200+p\\times10^7\\leq240$ ns gives $p\\times(10^7-200)\\leq40$, so $p\\leq4.0\\times10^{-6}$: fewer than one fault per $250{,}000$ accesses.",
        "**(c)** Thrashing occurs when the combined working sets of the running processes exceed physical memory, so processes constantly fault, evict pages that are needed again soon, and spend most of their time waiting for the disk; CPU utilization collapses. Remedies: suspend some processes so the others' working sets fit, add memory, or use a working-set or page-fault-frequency policy.",
        "**(d)** True LRU must record the time of every memory reference (or reorder a list on every access), which hardware cannot do cheaply. The clock algorithm uses one **reference bit** per page set by the hardware and a sweeping hand that gives a page a second chance, approximating LRU at almost no cost.",
      ),
    ],
  });
})();
